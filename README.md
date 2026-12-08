# ai-anime – Reconnaissance de logos d'animes par webcam

Application web qui reconnaît, grâce à la webcam, le **logo d'un anime** qu'on lui montre, puis affiche sa fiche et joue un de ses openings.

La reconnaissance utilise un modèle de classification d'images entraîné avec [Teachable Machine](https://teachablemachine.withgoogle.com/) (Google) et exécuté dans le navigateur avec TensorFlow.js.

## Fonctionnement

1. On clique sur **Commencer** : le modèle est téléchargé depuis Teachable Machine et la webcam s'allume.
2. À chaque image de la webcam, le modèle calcule la probabilité de chaque classe.
3. Quand une classe dépasse **50 %** de confiance (et qu'elle change par rapport à la précédente), la page affiche :
   - le titre de l'anime,
   - un résumé,
   - son type (shōnen…),
   - un opening choisi au hasard, lu automatiquement.

Animes reconnus : **One Piece**, **Hunter x Hunter**, **My Hero Academia**, **Dandadan**, **Food Wars**, plus une classe bonus « Moi » (qui joue Nyan Cat 🐱).

Les fiches et les chemins des musiques sont définis dans l'objet `animeInfos` de `sketch.js`.

## Technologies

- HTML, SCSS compilé en CSS
- JavaScript natif
- [TensorFlow.js](https://www.tensorflow.org/js) et la bibliothèque `@teachablemachine/image` (chargées depuis un CDN)

## Structure

```
ai-anime/
├── index.html    # page (bouton Commencer, zone webcam, fiche de l'anime)
├── sketch.js     # chargement du modèle, webcam, prédiction, affichage et audio
├── style.scss    # styles source
├── style.css     # styles compilés
└── audio/        # openings des animes (mp3)
```

## Lancer le projet

Il faut une webcam et une connexion internet (pour charger TensorFlow.js et le modèle).

L'accès à la webcam n'est autorisé que sur une page servie en `http://localhost` ou en HTTPS : il ne faut donc pas ouvrir `index.html` directement par double-clic, mais lancer un petit serveur local.

```bash
git clone https://github.com/herm09/ai-anime.git
cd ai-anime
npx serve .
```

Puis ouvrir l'adresse affichée (par exemple http://localhost:3000), cliquer sur **Commencer** et autoriser l'accès à la caméra. L'extension *Live Server* de VS Code fonctionne aussi.

## Utiliser un autre modèle

1. Entraîner un modèle « Image Project » sur Teachable Machine, avec une classe par anime.
2. L'exporter (*Upload my model*) et copier le lien obtenu dans la constante `URL` en haut de `sketch.js`.
3. Ajouter une entrée dans `animeInfos` pour chaque classe, avec **le même nom que la classe** (en minuscules) dans le modèle.
