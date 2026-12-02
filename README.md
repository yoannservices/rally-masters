# Ornières

Ancien nom : Rally Masters (le dossier et les clés de sauvegarde gardent l'ancien nom).

Jeu de rallye 3D en **Three.js r186** (import map, aucun `node_modules`, aucun build). **Aucun asset externe** : modèles, textures, sons et voix sont générés par le code (primitives, `CanvasTexture`, Web Audio, Web Speech).

Lancer : servir le dossier `web/` (`npx --yes http-server . -p 5180 -c-1 -o`) puis ouvrir `loisirs/rally-masters/index.html`.

## Contenu
- **4 voitures** (traction compacte, 4x4 turbo, propulsion classique, groupe B) avec modèle 3D, intérieur à compteurs et comportement propres.
- **Physique** faite main : adhérence par surface et par pneu, transfert de masse, sous/survirage, différentiels, frein à main, turbo, suspension simulée, sauts.
- **Spéciales par graine** : épingles, enchaînements, sauts, ponts, gués ; 4 terrains (forêt de terre, neige et glace, asphalte de montagne, gravier méditerranéen) ; 6 surfaces ; météo (soleil, pluie, brouillard, neige) ; jour, crépuscule, nuit avec phares.
- **Copilote** : notes annoncées en avance (« gauche 3 serré, 50, droite 5 »), voix Web Speech, anticipation et fréquence réglables, icônes dans le HUD.
- **Chrono** : départ, 3 points de passage, écart au meilleur temps, fantôme, pénalités de coupure.
- **Dégâts** : pare-chocs, direction, moteur, pneus crevés, bosses sur la carrosserie ; **assistance** de 30 min entre les spéciales ; pas de remise en piste gratuite (`T` = +45 s, `R` = +60 s en championnat).
- **Championnat** : 5 rallyes de 4 à 6 spéciales, pilotes IA par temps réalistes, argent, boutique (voitures et 4 améliorations), déblocages, sauvegarde `localStorage`.

## Touches (AZERTY)
`Z S Q D` / flèches, `Espace` frein à main, `C` vue (poursuite, capot, pare-chocs), `M` carte, `L` phares, `V` voix du copilote, `R` redémarrer (double appui), `T` remise en piste (double appui), `Échap` pause. Manette ou volant via l'API Gamepad.

## Arborescence
```
src/core     util, input, save, data
src/surfaces surfaces (adhérence), textures (canvas)
src/stage    spline (génération), track (maillage, tronçons à la volée), scenery, weather
src/car      physics, model
src/camera   views
src/fx       particles
src/rally    codriver, timing, service, championship
src/audio    audio
src/ui       hud, menus, tulip
src/main.js  boucle et enchaînement
```

## Fiche technique

Résumé de ce que fait le code, tenu à jour à chaque modification : le lire suffit pour vérifier une information sans relire tout le jeu.

- **Code** : modules `src/` ; voiture `src/car/model.js` (+ `src/car/physics.js`), caméras `src/camera/views.js`, décor `src/stage/`, menus `src/ui/menus.js`, sauvegarde `src/core/save.js`.
- **Voitures** : `rally-peugeot-205`, `rally-subaru-impreza`, `rally-ford-escort`, `rally-lancia-s4` (`.glb`, pack DisneyCars, CC-BY) ; roues par `rigWheels`.
- **Caméras (C)** : Poursuite, Capot, Pare-chocs. Pas de vue cabine : les modèles n'ont pas d'habitacle (vitres peintes). Le réglage « Vue au départ » du menu propose les trois mêmes.
- **Spectateurs** : `proportional_low_poly_man__free_download.glb`.
- **DA** (passe 2) : carnet de copilote posé de nuit. Papier ivoire, encre noire, rouge d'annotation sourd ; pages du carnet pour l'accueil, la pause, le championnat, le garage, les réglages et l'aide (page gauche = titre et actions, page droite = contenu) ; notes en tulipes fines (`src/ui/tulip.js`) ; HUD : petites notes ivoire, compteur sombre. Polices : Source Serif 4 (titres), Barlow (interface).
- **DA** (passe 1, historique) : road-book du copilote (concept imposé). Accueil et pause en carnet ouvert (page gauche menu, page droite cases de route SVG) ; autres menus en cases (distance | tulipe SVG | remarques) sur papier jaune à spirale ; cartons poinçonnés pour les résultats ; boue séchée en fond. HUD : compteur de trip à rouleaux (`#h-trip`, km = progression × longueur) et notes du copilote en tulipes (`src/ui/tulip.js`). Polices : Barlow Condensed et Barlow (Google Fonts, secours système). CSS : `style.css` (tokens `:root`). Barre du site et chargement habillés dans `style.css`.
- **Graphismes** : menu Réglages (accueil et pause), écrit dans `Q` de `assets/quality.js` ; le niveau alimente aussi `save.settings.quality` (décor).
- **Pause** : bouton `#rm-pause` du HUD (`data-hk-skip="map compass pause"`) ; menu « Repartir » au lieu de « Reprendre ».
- **Sauvegarde** : `rally-masters:v1` (réglages, progression).

## Crédits des modèles 3D

Véhicules réels sous licence CC-BY (Sketchfab) : auteurs et licences dans `assets/models/CREDITS.md`.
