"""Offline smoke checks for the GitHub Pages export."""
from collections import Counter
from html.parser import HTMLParser
import os
from pathlib import Path
import re
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = Counter()
        self.ids = Counter()
        self.refs = []
        self.doctype = False
        self.language = None
        self.in_title = False
        self.title = []

    def handle_decl(self, decl):
        self.doctype |= decl.lower() == 'doctype html'

    def handle_starttag(self, tag, attributes):
        self.tags[tag] += 1
        attrs = dict(attributes)
        if tag == 'html':
            self.language = attrs.get('lang')
        if tag == 'title':
            self.in_title = True
        if attrs.get('id'):
            self.ids[attrs['id']] += 1
        for key in ('href', 'src'):
            if attrs.get(key):
                self.refs.append((attrs[key], '', tag == 'link' and attrs.get('rel') == 'stylesheet'))

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)


def check(output, base):
    origin = 'https://pages-check.invalid'
    prefix = base + '/'
    page = Page()
    page.feed((output / 'index.html').read_text(encoding='utf-8'))
    page.close()
    failures = []
    if not page.doctype or page.language != 'fr' or not ''.join(page.title).strip():
        failures.append('Expected an HTML document in French with a title')
    for tag in ('html', 'head', 'body', 'main', 'h1'):
        if page.tags[tag] != 1:
            failures.append(f'Expected exactly one <{tag}>')
    for anchor, count in page.ids.items():
        if count > 1:
            failures.append(f'Duplicate id: {anchor}')
    if 'contenu' not in page.ids:
        failures.append('Skip-link target #contenu is missing')

    found_stylesheet = False
    for target, relative_to, stylesheet in page.refs:
        ref = urlsplit(target)
        if ref.scheme or ref.netloc:
            continue  # Do not fetch external links.
        url = urlsplit(urljoin(origin + prefix + relative_to, target))
        path = unquote(url.path)
        if not path.startswith(prefix):
            failures.append(f'URL escapes the Pages base path: {target}')
            continue
        relative_path = path.removeprefix(prefix)
        local = (output / relative_path).resolve()
        if path.endswith('/'):
            local /= 'index.html'
        if not local.is_relative_to(output) or not local.is_file():
            failures.append(f'Missing local target: {target}')
        elif local == output / 'index.html' and url.fragment and unquote(url.fragment) not in page.ids:
            failures.append(f'Missing anchor: {target}')
        if stylesheet and local.is_relative_to(output) and local.is_file():
            found_stylesheet = True
            css = local.read_text(encoding='utf-8')
            for match in re.finditer(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""", css):
                css_ref = match.group(1).strip()
                if css_ref and not css_ref.startswith('#'):
                    page.refs.append((css_ref, relative_path, False))
    if not found_stylesheet:
        failures.append('Expected a local stylesheet')
    if failures:
        raise SystemExit('Invalid Pages export:\n- ' + '\n- '.join(failures))
    print(f'Pages HTML, local assets and anchors verified (base: {base or "/"})')


if __name__ == '__main__':
    check(Path('out').resolve(), os.environ.get('PAGES_BASE_PATH', '/sebastien-site-personnel'))
