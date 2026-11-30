# montage — consignes pour Claude

Le dépôt monte des vidéos verticales face caméra, une par dossier `video-N`,
avec HyperFrames. Lire `README.md` pour la chaîne d'outils et l'identité
visuelle.

## Conteneur neuf

Si `hyperframes` n'est pas dans le PATH : `bash scripts/setup.sh` puis
`export PATH="$HOME/.local/bin:$PATH"`.

## Quand l'utilisateur veut monter une nouvelle vidéo

1. **Ouvrir le dossier** : `bash scripts/nouvelle-video.sh "<sujet>"`, commit
   (« Ouvrir video-N »), push, et lui dire où déposer le rush :
   `video-N/assets/rush.MOV` (ou `.mp4`), ajouté avec `git add -f`. S'il a
   déjà `transcript.json` fait sur le Mac, il le pose à la racine de `video-N`.
2. **Attendre le rush** : `git pull` sur la branche de travail ; tant que
   `video-N/assets/rush.*` n'y est pas, rien d'autre à faire.
3. **Monter toute la vidéo**, sans redemander :
   - `bash scripts/monter.sh video-N` — coupe des blancs (`cuts.json`,
     `rush-coupe.mp4`), transcription si besoin, sous-titres mot par mot
     (`compositions/subtitles.html`) ;
   - relire le transcript, corriger les mots mal entendus (`corrections.json`
     comme dans video-2/3) ;
   - écrire le **motion design** dans `index.html` au fil du propos, dans la
     grammaire des montages précédents (s'inspirer de `video-4/index.html`) :
     accroche en typo cinétique, cartes qui entrent par la droite et sortent
     par la gauche, compteurs et chiffres, pastilles, punchline, cartouche de
     fin, sons discrets de `assets/sfx/`, sous-titres en bas ;
   - `hyperframes check` à 0 erreur, puis
     `hyperframes render -o montage-<sujet>.mp4` ;
   - commit du montage et du rendu (`git add -f` sur le mp4), push, et
     envoyer le rendu à l'utilisateur.
4. **Style demandé par l'utilisateur (à partir de video-9)** : plus de jauge
   de progression en haut, plus de coins « REC » autour du cadre. Un motion
   design plus premium, plus animé, qui illustre ce qu'il dit au mot près
   (typo cinétique, chiffres qui comptent, captures intégrées en scène,
   transitions soignées) plutôt que des cartes posées. Référence validée
   par l'utilisateur : `video-10/index.html` (+ `scenes.css`), et
   `premium.css` (Inter 900 + Instrument Serif
   italique embarquées, révélations au masque, panneaux de verre, compteurs,
   cadrage du rush qui alterne d'une prise à l'autre).
   Lèvres calées sur la voix : la coupe trim/concat de `cut-silences.mjs`
   s'en charge ; vérifier que l'image et le son de `rush-coupe.mp4` ont la
   même durée. Les sous-titres se font sur la transcription de la vidéo
   coupée (`hyperframes transcribe assets/rush-coupe.mp4`, puis
   `subtitles.mjs --transcript transcript-coupe.json`, sans `--coupes`) :
   les timings du rush recalés dérivent et empilent des mots sur les coupes.
   Une phrase dite deux fois (prise ratée) : ne garder que la dernière, avec
   `RETIRER="début-fin" bash scripts/monter.sh video-N` (secondes du rush).
   **À partir de video-19** : il veut plus d'illustration animée, moins de
   texte. Ne pas se contenter d'écrire en gros ce qu'il dit : dessiner en
   motion design ce dont il parle (objets, icônes, schémas, petites scènes
   animées en SVG/CSS — un téléphone qui reçoit des commandes, un graphique
   qui monte, une boutique qui se construit, des flèches, des personnages
   simples…), le texte ne servant que d'appoint.
   Référence validée par l'utilisateur : `video-19/index.html` (+ la
   section « video-19 » de `scenes.css`).
   **À partir de video-21** : montage calme, pas agressif — fondus lents,
   pas de rebonds ni de gros sons (au plus quelques clics à 0,15) ; le
   motion design sert surtout à visualiser les chiffres qu'il donne
   (compteurs, barres, avant/après). Référence : `video-21/index.html`.
   **À partir de video-24 : nouvelle DA « Apple / morphing »** (référence :
   un TikTok qu'il a montré, captures dans `modeles/reference-apple/`).
   `modeles/apple.css` (à copier dans `video-N/`) et `modeles/apple.js`
   (aides `morpheEntre`, `morpheSort`, `sortDuBas`, `changeTexte`) : une
   « île » en verre dépoli clair en haut qui naît d'une pilule et s'étire en
   carte titre (icône, titre, sous-titre gris, étape « 1/3 » avec anneau),
   des cartes en verre clair qui sortent du bas, tout en fondus flous, pas de
   voile sombre (`.voile-apple`), couleurs désaturées. Sous-titres :
   `subtitles.mjs --style apple` (minuscules blanches, flou → net, milieu
   bas, pas de karaoké). Sons : de vrais whooshes doux qu'il télécharge
   (`video-N/assets/sfx-pro/`), pas les sons synthétisés de `make-sfx` ;
   une première série Mixkit est dans `modeles/sfx-pro/` (à copier).
   Référence validée par l'utilisateur (« parfait ») : `video-24/index.html`.
   **À partir de video-27 : DA Apple « épurée »** — plus naturel, pas de
   montage chargé. **Aucun son** (ni sfx-pro ni sfx). Le début de la vidéo :
   juste les cuts et les sous-titres apple, rien d'autre. Un seul moment de
   motion design (deux au maximum), placé sur le passage qui s'y prête (là
   où il donne son avis, explique un concept, cite des chiffres), dans la
   grammaire Apple (île + carte en verre). Les captures qu'il envoie sont
   intégrées au moment où il en parle, en carte de verre.
5. **Captures d'écran** : il les dépose dans `video-N/assets/` avec le rush
   (png, jpg, heic). Un HEIC d'iPhone est en tuiles, ffmpeg n'en lit qu'une :
   le convertir avec `pip install pillow-heif` puis PIL. Ne garder que la
   partie utile (recadrer les autres notifications, paiements, adresses)
   et les faire apparaître au moment où il en parle.
6. Ne jamais inventer de chiffres ou de noms : ce qui n'est pas dans le
   transcript est signalé comme « à vérifier » dans le message de commit.
