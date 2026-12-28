---
title: "Fonctionnalités : recherche géographique et filtres"
description: "Moteur de recherche géographique, filtres, vue liste et carte, widget intégrable, multi-tenant et analytics. Valorisez les données de votre territoire."
---

::page-header
---
title: Une carte interactive pensée pour valoriser votre territoire
description: "Plus qu'une carte interactive, CartoGuide est un moteur de recherche géographique local qui connecte vos données territoriales à vos usagers, sur tous leurs appareils."
---
::

:::section-tabs
---
tabs:
  - Fonctionnalités principales
  - Fonctionnalités avancées
  - Administration et configuration
  - Sources de données prises en charge
---

::feature-section
---
anchor: Fonctionnalités principales
title: Tout ce dont vos usagers ont besoin pour trouver, filtrer et se déplacer
---

  ::feature-item
  ---
  icon: i-lucide-search
  title: Recherche géographique
  video: /images/features/search.webm
  imagePosition: top
  ---
  Retrouvez n'importe quel point d'intérêt ou adresse ([Base Adresse Nationale](https://adresse.data.gouv.fr)) grâce à l'autocomplétion en temps réel. Naviguez directement vers le résultat sur la carte.
  ::

  ::feature-item
  ---
  icon: i-lucide-radar
  title: Recherche isochrone
  video: /images/features/isochrone.webm
  imagePosition: top right
  ---
  Lancez une recherche isochrone à 15, 30 ou 60 minutes à vélo, en voiture ou à pied pour identifier les ressources accessibles depuis n'importe quel point.
  ::

  ::feature-item
  ---
  icon: i-lucide-filter
  title: Affichage par catégorie
  video: /images/features/filters.webm
  imagePosition: top left
  imagePosition: top left
  ---
  Filtrez les points d'intérêt par catégorie et sous-catégorie : hébergements, restaurants, activités, services publics, transports… Affinez votre sélection grâce à la navigation multi-niveaux et aux filtres par valeur (ex : type de cuisine, équipements disponibles).
  ::

  ::feature-item
  ---
  icon: i-lucide-database
  title: Données multisources connectées
  image: /images/features/multisource-api.svg
  imagePosition: top left
  ---
  Agrégez [OpenStreetMap](https://www.openstreetmap.org), [Apidae](https://www.apidae-tourisme.com), [Tourinsoft](https://www.tourinsoft.com), [Geotrek](https://geotrek.fr), [Open Agenda](https://openagenda.com), [GTFS](https://gtfs.org) et vos données propriétaires ([Elasa](https://github.com/teritorio/elasa)) en une seule carte. Un [ETL](https://github.com/teritorio/elasa-datasources) synchronise automatiquement toutes les sources chaque soir.
  ::

  ::feature-item
  ---
  icon: i-lucide-list
  title: Vue liste et export
  video: /images/features/list-export.webm
  contain: true
  ---
  Basculez entre la vue carte et la vue liste pour explorer ou comparer les points d'intérêt d'une catégorie. Exportez les résultats en CSV ou GeoJSON pour les réutiliser dans vos outils métier.
  ::

  ::feature-item
  ---
  icon: i-lucide-smartphone
  title: Mobile-first pour le terrain
  video: /images/features/mobile.webm
  imagePosition: top
  contain: true
  ---
  Interface conçue pour les agents de terrain, les bureaux d'information touristique et les visiteurs en déplacement. Navigation fluide sur smartphone, même en zone de faible connectivité.
  ::

  ::feature-item
  ---
  icon: i-lucide-share-2
  title: Favoris, partage et QR code
  video: /images/features/share.webm
  imagePosition: top
  ---
  Sauvegardez vos points d'intérêt préférés, constituez des listes et partagez-les via URL ou QR code. Les agents de terrain peuvent générer des QR codes à distribuer sur place pour valoriser des sites spécifiques.
  ::

  ::feature-item
  ---
  icon: i-lucide-navigation
  title: Itinéraire vers un point d'intérêt
  image: /images/features/routing-external.svg
  imagePosition: top left
  ---
  Depuis la fiche de n'importe quel point d'intérêt, lancez la navigation directement dans [Google Maps](https://maps.google.com) ou [Géovélo](https://geovelo.app). L'application s'ouvre avec la destination préremplie — idéal depuis un smartphone en déplacement.
  ::

  ::feature-item
  ---
  icon: i-lucide-code
  title: Widget et API ouverte
  image: /images/features/placeholder.svg
  ---
  Intégrez CartoGuide sur votre site web sous forme de widget carte, liste ou favoris en quelques lignes. L'API ouverte permet d'alimenter d'autres applications et de construire des visualisations personnalisées — consultez le [guide d'intégration](https://documentation.communecarte.org/fr/cartoguide/integration-cartoguide.html).
  ::

  ::feature-item
  ---
  icon: i-lucide-earth
  title: Mode contributeur et liens OSM
  video: /images/features/contributor-osm.webm
  imagePosition: top left
  ---
  Activez le mode contributeur pour afficher, sur chaque fiche POI, des liens vers iD et JOSM ainsi qu'un lien pour ajouter une note OSM. Les contributions profitent à tout l'écosystème : Organic Maps, Géovélo, Komoot, France Bleu, SNCF, Apple Maps, IGN et bien d'autres.
  ::

::

::feature-section
---
anchor: Fonctionnalités avancées
title: Enrichissez l'expérience cartographique
description: "Des options avancées pour adapter CartoGuide à chaque contexte territorial."
variant: secondary
---

  ::feature-item
  ---
  icon: i-lucide-route
  title: Parcours vélo et randonnée
  video: /images/features/routes.webm
  imagePosition: top center
  ---
  Affichez des itinéraires avec leurs points de passage, le dénivelé et les équipements à proximité. Les traces GPX issues de Geotrek ou d'autres sources sont intégrées nativement.
  ::

  ::feature-item
  ---
  icon: i-lucide-layers
  title: Styles de carte et vue 3D
  video: /images/features/map-styles.webm
  imagePosition: top right
  ---
  Choisissez parmi plusieurs fonds vectoriels MapLibre (tourisme, ville, alimentation, vélo) ou l'orthophoto IGN — plus de 500 types de POI représentés. Basculez en vue 3D pour une immersion territoriale complète.
  ::

  ::feature-item
  ---
  icon: i-lucide-mouse-pointer-click
  title: Mode explorer
  video: /images/features/explore.webm
  imagePosition: top right
  ---
  Cliquez directement sur n'importe quel POI visible sur la carte, sans passer par le menu de navigation. Particulièrement apprécié sur les bornes interactives et les écrans tactiles en libre-service.
  ::

  ::feature-item
  ---
  icon: i-lucide-languages
  title: Interface multilingue
  image: /images/features/multilingual.png
  imagePosition: top right
  ---
  Interface disponible en français, anglais et espagnol, avec adaptation automatique à la langue du navigateur. Idéal pour les territoires transfrontaliers accueillant des publics de plusieurs nationalités.
  ::

  ::feature-item
  ---
  icon: i-lucide-shapes
  title: Clusters et polygones
  video: /images/features/clusters.webm
  imagePosition: top right
  ---
  Les marqueurs se regroupent automatiquement en clusters à certains niveaux de zoom pour une carte lisible, même avec de nombreux POI. Les zones géographiques (communes, intercommunalités) peuvent être affichées sous forme de polygones.
  ::

  ::feature-item
  ---
  icon: i-lucide-crop
  title: Délimitation de territoire
  image: /images/features/territory.png
  imagePosition: top right
  ---
  Définissez un périmètre géographique pour recentrer l'expérience sur votre territoire : mise en valeur de la zone, grisage du reste, ou filtrage strict des POI affichés.
  ::

  ::feature-item
  ---
  icon: i-lucide-refresh-cw
  title: Synchronisation automatique des données
  image: /images/features/etl-sync.svg
  imagePosition: top left
  ---
  Un ETL robuste met à jour les données depuis toutes vos sources connectées chaque soir. Fini la double saisie et les informations obsolètes.
  ::

::

::feature-section
---
anchor: Administration et configuration
title: Administrez et personnalisez chaque aspect de votre carte
description: "CartoGuide s'administre entièrement depuis le back-office Elasa, sans développement."
variant: accent
---

  ::feature-card-grid
    :::feature-card
    ---
    icon: i-lucide-layers-2
    title: Thèmes multi-tenant
    ---
    Un même projet peut proposer plusieurs cartographies thématiques — tourisme, alimentation, mobilité — chacune avec sa propre couche de données, son menu et son identité visuelle. Idéal pour les territoires qui gèrent plusieurs dispositifs cartographiques.
    :::

    :::feature-card
    ---
    icon: i-lucide-palette
    title: Personnalisation graphique
    ---
    Configurez le logo, le favicon et les fonds de carte pour chaque thème. Votre carte reflète l'identité visuelle de votre territoire ou de votre organisation.
    :::

    :::feature-card
    ---
    icon: i-lucide-bar-chart-2
    title: Analytics à la demande
    ---
    Activez Matomo (hébergement souverain) ou Google Tag Manager selon votre politique de données. Google Search Console est également configurable par thème.
    :::

    :::feature-card
    ---
    icon: i-lucide-toggle-right
    title: Activation de services par thème
    ---
    Activez ou désactivez les favoris, le mode explorer, les isochrones et le signalement de problème indépendamment pour chaque thème. Adaptez les fonctionnalités disponibles à chaque usage et à chaque public.
    :::

    :::feature-card
    ---
    icon: i-lucide-layout-grid
    title: Configuration des menus
    ---
    Organisez les catégories, sous-catégories et filtres depuis le back-office. Choisissez entre 4, 8, 12 ou 16 items par bloc, en disposition horizontale ou verticale.
    :::

    :::feature-card
    ---
    icon: i-lucide-table
    title: Gestion des filtres et des champs
    ---
    Définissez les filtres par valeur, les champs affichés en pop-up et en fiche détail, et les colonnes visibles en vue liste. Chaque thème dispose de sa propre configuration.
    :::
  ::

::

::feature-section
---
anchor: Sources de données prises en charge
title: Connectez vos données, quelle que soit leur origine
description: "CartoGuide s'intègre nativement avec les principaux systèmes d'information touristiques et de données territoriales utilisés en France et en Europe."
---

  ::feature-item
  ---
  icon: i-lucide-map-pin
  title: OpenStreetMap
  image: /images/features/clearance-schema.svg
  imagePosition: center left
  contain: true
  ---
  Base libre et collaborative avec plus de 500 types de POI, contrôlées par [Clearance](https://clearance.teritorio.xyz). Le mode contributeur facilite l'accès aux éditeurs OSM depuis chaque fiche POI pour enrichir la base mondiale.
  ::

  ::feature-item
  ---
  icon: i-lucide-building
  title: Système d'Information Touristique
  image: /images/features/placeholder.svg
  ---
  Compatible avec Sirtaqui, Apidae, Tourinsoft et tout système d'information touristique disposant d'une API ou d'un export structuré. Fiches hébergements et loisirs synchronisées automatiquement chaque soir.
  ::

  ::feature-item
  ---
  icon: i-lucide-tent
  title: Intégrations tierces
  image: /images/features/placeholder.svg
  ---
  Itinéraires de randonnée et sites naturels (Geotrek) + événements culturels et sportifs (Open Agenda) — synchronisation quotidienne automatique.
  ::

  ::feature-item
  ---
  icon: i-lucide-bus
  title: GTFS — Transports en commun
  image: /images/features/gtfs.webp
  imagePosition: top left
  ---
  Arrêts de bus, tramway, métro et train affichés à proximité de chaque point d'intérêt pour faciliter la mobilité sans voiture. Un lien vers l'application web du transporteur est affiché lorsqu'il est disponible, pour consulter les horaires en temps réel.
  ::

  ::feature-item
  ---
  icon: i-lucide-pencil
  title: Back-office Elasa
  image: /images/features/placeholder.svg
  ---
  Saisissez et gérez vos données propriétaires directement dans CartoGuide, sans dépendre d'un SIT régional. [→ Découvrir Elasa](https://documentation.communecarte.org/fr/cartoguide/backoffice.html)
  ::

::

:::

::cta-section
---
title: Vous souhaitez voir CartoGuide en action ?
description: "Découvrez comment d'autres organisations territoriales utilisent CartoGuide, ou échangez directement avec notre équipe."
primaryLabel: Voir les cas d'usage
primaryTo: /use-cases
secondaryLabel: Parler de mon projet
secondaryTo: /contact
---
::
