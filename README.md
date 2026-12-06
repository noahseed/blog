# Site personnel de Sébastien Rondeau Cameira

Développement web, mobile et DevOps. Site réalisé avec Vinext et hébergé sur Sites.

Site public : https://sebastien-rondeau-cameira-perso.nimblefrog2049.chatgpt.site

## Développement

Node.js 22.13 ou ultérieur.

```sh
npm ci
npm run dev
```

## Construction

```sh
npm run build
```

La configuration de publication Sites est conservée dans `.openai/hosting.json`.

## Vérifier l’export GitHub Pages

```sh
npm run lint
PAGES_BASE_PATH=/blog node scripts/build-pages.mjs
PAGES_BASE_PATH=/blog python3 scripts/check-pages.py
```

Utiliser le même préfixe pour la construction et le contrôle (une chaîne vide
pour un site à la racine). Le contrôle ne visite pas les liens externes.
