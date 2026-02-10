# [NOM_HOTEL] - Demo site vitrine

## Remplacer les placeholders (rapide)

Recherchez et remplacez dans les fichiers HTML/JS :
- `[NOM_HOTEL]` : Nom de l'hotel
- `[VILLE]` : Ville
- `[QUARTIER]` : Quartier
- `[URL_SITE]` : URL du site (ex: https://exemple.com)
- `[TEL]` : Telephone au format international (ex: +33123456789)
- `[WHATSAPP]` : Numero WhatsApp au format international (ex: 33123456789)
- `[EMAIL]` : Email de contact
- `[ADRESSE]` : Adresse complete
- `[REGION]` : Region
- `[CODE_POSTAL]` : Code postal
- `[PAYS]` : Pays
- `[LAT]` / `[LNG]` : Coordonnees geo
- `[PRIX_STANDARD]` : Prix Standard (ex: 180 EUR)
- `[PRIX_DELUXE]` : Prix Deluxe (ex: 240 EUR)
- `[PRIX_SUITE]` : Prix Suite (ex: 320 EUR)
- `[PRIX_STARTER]` : Prix pack Starter
- `[PRIX_PRO]` : Prix pack Pro
- `[PRIX_PREMIUM]` : Prix pack Premium

Astuce : remplacez d'abord dans `data/site.json` pour alimenter tout le site.

## Configuration centralisee (sans framework)

Le site lit `data/site.json` via JS et remplace automatiquement les placeholders.
- Modifier les textes/prix/services : editez `data/site.json`.
- Laisser les placeholders si vous n'avez pas encore les infos.

## Ajouter une chambre

1. Dupliquez une carte dans `rooms.html`.
2. Ajoutez un prix dans `data/site.json` si besoin.
3. Ajoutez l'image dans `assets/images/rooms/`.
4. Ajoutez un bouton WhatsApp avec `data-wa-template="standard_dates"` ou un nouveau template dans `js/main.js`.

## Ajouter une langue

1. Ajoutez un fichier `data/i18n/en.json` (deja present, vide).
2. Copiez les cles de `data/i18n/fr.json` et traduisez.
3. Mettez `lang="en"` dans la page HTML cible.
4. Les labels de navigation sont remplaces automatiquement.

## Blog (pret pour extension)

- Page prete : `blog.html`
- Dossier pre-cree : `blog/`

Vous pouvez ajouter vos articles dans `blog/` et les lier depuis `blog.html`.

## Lancer un serveur local

Exemple avec Python :

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000 dans le navigateur.

## Remplacer les placeholders d'images

1. Remplacez les fichiers dans `assets/` par vos vraies images.
2. Conservez exactement les memes noms de fichiers pour eviter de modifier le HTML.
3. Formats recommandes :
- Logos : SVG ou PNG haute resolution.
- Hero et chambres : JPG/WEBP 1600px de large minimum.
- Galerie : JPG/WEBP 1200px de large minimum.

## Structure

- `index.html` : page d'accueil.
- `rooms.html` : chambres & tarifs.
- `dining.html` : restaurant & bar.
- `contact.html` : contact + localisation.
- `blog.html` : page blog prete.
- `data/site.json` : configuration centrale.
- `data/i18n/` : fichiers de langue.
- `css/styles.css` : styles globaux.
- `js/main.js` : interactions et messages WhatsApp.
- `js/templates.js` : header/footer partages.
- `assets/` : logos, images, favicons.

## Checklist contenus a demander au client

- Nom de l'hotel + baseline
- Adresse complete + quartier
- Telephone + WhatsApp + email
- URL du site
- 3 a 6 photos de chambres (standard, deluxe, suite)
- 6 photos ambiance / espaces communs
- Prix par type de chambre
- Services inclus (Wi-Fi, clim, parking, spa...)
- Horaires (check-in/check-out, restaurant/bar)
- Conditions d'annulation
- Localisation / acces (transports, parking)
- Avis clients (2 a 4 citations)
- Liens sociaux
