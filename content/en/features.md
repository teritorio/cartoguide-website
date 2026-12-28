---
title: "Features: geographic search, filters and data sharing"
description: "Geographic search engine, filters, map view, embeddable widget, multi-tenant themes and on-demand analytics. Showcase your territorial data."
---

::page-header
---
title: An interactive map designed to showcase your territory
description: "More than an interactive map, CartoGuide is a local geographic search engine that connects your territorial data to your users, on all their devices."
---
::

:::section-tabs
---
tabs:
  - Core features
  - Advanced features
  - Administration and configuration
  - Supported data sources
---

::feature-section
---
anchor: Core features
title: Everything your users need to find, filter and get around
---

  ::feature-item
  ---
  icon: i-lucide-search
  title: Geographic search
  video: /images/features/search.webm
  imagePosition: top
  ---
  Find any point of interest or address ([National Address Database](https://adresse.data.gouv.fr)) with real-time autocomplete. Navigate directly to the result on the map.
  ::

  ::feature-item
  ---
  icon: i-lucide-radar
  title: Isochrone search
  video: /images/features/isochrone.webm
  imagePosition: top right
  ---
  Run an isochrone search within 15, 30 or 60 minutes by bike, car or on foot to identify resources accessible from any given point.
  ::

  ::feature-item
  ---
  icon: i-lucide-filter
  title: Category display
  video: /images/features/filters.webm
  imagePosition: top left
  imagePosition: top left
  ---
  Filter points of interest by category and sub-category: accommodation, restaurants, activities, public services, transport… Refine your selection with multi-level navigation and value-based filters (e.g. cuisine type, available facilities).
  ::

  ::feature-item
  ---
  icon: i-lucide-database
  title: Connected multi-source data
  image: /images/features/multisource-api.svg
  imagePosition: top left
  ---
  Aggregate [OpenStreetMap](https://www.openstreetmap.org), [Apidae](https://www.apidae-tourisme.com), [Tourinsoft](https://www.tourinsoft.com), [Geotrek](https://geotrek.fr), [Open Agenda](https://openagenda.com), [GTFS](https://gtfs.org) and your proprietary data ([Elasa](https://github.com/teritorio/elasa)) into a single map. An [ETL](https://github.com/teritorio/elasa-datasources) automatically synchronizes all sources every evening.
  ::

  ::feature-item
  ---
  icon: i-lucide-list
  title: List view and export
  video: /images/features/list-export.webm
  contain: true
  ---
  Switch between map view and list view to browse or compare points of interest in a category. Export results as CSV or GeoJSON to reuse in your own tools.
  ::

  ::feature-item
  ---
  icon: i-lucide-smartphone
  title: Mobile-first for the field
  video: /images/features/mobile.webm
  imagePosition: top
  contain: true
  ---
  Interface designed for field agents, tourist information offices and visitors on the move. Smooth navigation on smartphones, even in low-connectivity areas.
  ::

  ::feature-item
  ---
  icon: i-lucide-share-2
  title: Favorites, sharing and QR codes
  video: /images/features/share.webm
  imagePosition: top
  ---
  Save your favorite points of interest, build lists and share them instantly via URL or QR code. Field agents can generate QR codes to distribute on-site to highlight specific locations.
  ::

  ::feature-item
  ---
  icon: i-lucide-navigation
  title: Directions to a point of interest
  image: /images/features/routing-external.svg
  imagePosition: top left
  ---
  From any point of interest, launch turn-by-turn navigation directly in [Google Maps](https://maps.google.com) or [Géovélo](https://geovelo.app). The app opens with the destination pre-filled — perfect on a smartphone while on the go.
  ::

  ::feature-item
  ---
  icon: i-lucide-code
  title: Widget and open API
  image: /images/features/placeholder.svg
  ---
  Embed CartoGuide on your website as a map, list or favorites widget in just a few lines. The open API lets you feed other applications and build custom visualizations — see the [integration guide](https://documentation.communecarte.org/fr/cartoguide/integration-cartoguide.html).
  ::

  ::feature-item
  ---
  icon: i-lucide-earth
  title: Contributor mode and OSM links
  video: /images/features/contributor-osm.webm
  imagePosition: top left
  ---
  Enable contributor mode to display links to iD and JOSM as well as an OSM note creation link on each POI sheet. Contributions benefit the entire ecosystem: Organic Maps, Géovélo, Komoot, France Bleu, SNCF, Apple Maps, IGN and many others.
  ::

::

::feature-section
---
anchor: Advanced features
title: Enrich the mapping experience
description: "Advanced options to tailor CartoGuide to each territorial context."
variant: secondary
---

  ::feature-item
  ---
  icon: i-lucide-route
  title: Cycling and hiking routes
  video: /images/features/routes.webm
  imagePosition: top center
  ---
  Display routes with waypoints, elevation profiles and nearby facilities. GPX tracks from Geotrek or other sources are natively integrated.
  ::

  ::feature-item
  ---
  icon: i-lucide-layers
  title: Map styles and 3D view
  video: /images/features/map-styles.webm
  imagePosition: top right
  ---
  Choose from several MapLibre vector basemaps (tourism, city, food, cycling) or IGN orthophoto — over 500 POI types represented. Switch to 3D view for a full territorial immersion.
  ::

  ::feature-item
  ---
  icon: i-lucide-mouse-pointer-click
  title: Explorer mode
  video: /images/features/explore.webm
  imagePosition: top right
  ---
  Click directly on any POI visible on the map, without going through the navigation menu. Especially appreciated on interactive kiosks and self-service touchscreens.
  ::

  ::feature-item
  ---
  icon: i-lucide-languages
  title: Multilingual interface
  image: /images/features/multilingual.png
  imagePosition: top right
  ---
  Interface available in French, English and Spanish, automatically adapting to the visitor's browser language. Ideal for cross-border territories welcoming audiences from multiple countries.
  ::

  ::feature-item
  ---
  icon: i-lucide-shapes
  title: Clusters and polygons
  video: /images/features/clusters.webm
  imagePosition: top right
  ---
  Markers automatically cluster at certain zoom levels for a readable map, even with many POIs. Geographic areas (municipalities, inter-municipalities) can be displayed as polygons.
  ::

  ::feature-item
  ---
  icon: i-lucide-crop
  title: Territory boundary
  image: /images/features/territory.png
  imagePosition: top right
  ---
  Define a geographic perimeter to focus the experience on your territory: highlight the zone, grey out the rest, or strictly filter the POIs displayed.
  ::

  ::feature-item
  ---
  icon: i-lucide-refresh-cw
  title: Automatic data synchronization
  image: /images/features/etl-sync.svg
  imagePosition: top left
  ---
  A robust ETL updates data from all your connected sources every evening. No more double entry or stale information.
  ::

::

::feature-section
---
anchor: Administration and configuration
title: Manage and customize every aspect of your map
description: "CartoGuide is fully administered from the Elasa back-office, with no development required."
variant: accent
---

  ::feature-card-grid
    :::feature-card
    ---
    icon: i-lucide-layers-2
    title: Multi-tenant themes
    ---
    A single project can offer multiple thematic maps — tourism, food, mobility — each with its own data layer, menu and visual identity. Ideal for territories managing several mapping deployments.
    :::

    :::feature-card
    ---
    icon: i-lucide-palette
    title: Visual customization
    ---
    Configure the logo, favicon and basemaps for each theme. Your map reflects the visual identity of your territory or organization.
    :::

    :::feature-card
    ---
    icon: i-lucide-bar-chart-2
    title: On-demand analytics
    ---
    Enable Matomo (sovereign hosting) or Google Tag Manager according to your data policy. Google Search Console is also configurable per theme.
    :::

    :::feature-card
    ---
    icon: i-lucide-toggle-right
    title: Per-theme service activation
    ---
    Independently enable or disable favorites, explorer mode, isochrones and issue reporting for each theme. Tailor available features to each use case and audience.
    :::

    :::feature-card
    ---
    icon: i-lucide-layout-grid
    title: Menu configuration
    ---
    Organize categories, sub-categories and filters from the back-office. Choose between 4, 8, 12 or 16 items per block, in horizontal or vertical layout.
    :::

    :::feature-card
    ---
    icon: i-lucide-table
    title: Filter and field management
    ---
    Define value-based filters, fields displayed in pop-ups and detail sheets, and columns visible in list view. Each theme has its own configuration.
    :::
  ::

::

::feature-section
---
anchor: Supported data sources
title: Connect your data, whatever its origin
description: "CartoGuide integrates natively with the main tourism information and territorial data systems used in France and Europe."
---

  ::feature-item
  ---
  icon: i-lucide-map-pin
  title: OpenStreetMap
  image: /images/features/clearance-schema.svg
  imagePosition: center left
  contain: true
  ---
  Free and collaborative base with over 500 POI types, quality-controlled by [Clearance](https://clearance.teritorio.xyz). Contributor mode makes it easy to access OSM editors from each POI sheet to enrich the global database.
  ::

  ::feature-item
  ---
  icon: i-lucide-building
  title: Tourism Information System
  image: /images/features/placeholder.svg
  ---
  Compatible with Sirtaqui, Apidae, Tourinsoft and any tourism information system with an API or structured export. Accommodation and leisure listings automatically synchronized every evening.
  ::

  ::feature-item
  ---
  icon: i-lucide-tent
  title: Third-party integrations
  image: /images/features/placeholder.svg
  ---
  Hiking routes and natural sites (Geotrek) + cultural and sports events (Open Agenda) — automatic daily synchronization.
  ::

  ::feature-item
  ---
  icon: i-lucide-bus
  title: GTFS — Public transport
  image: /images/features/gtfs.webp
  imagePosition: top left
  ---
  Bus, tram, metro and train stops displayed near every point of interest to support car-free visitor mobility. A link to the carrier's web application is shown when available, for real-time schedule information.
  ::

  ::feature-item
  ---
  icon: i-lucide-pencil
  title: Elasa back-office
  image: /images/features/placeholder.svg
  ---
  Enter and manage your proprietary data directly in CartoGuide, without depending on a regional TIS. [→ Discover Elasa](https://documentation.communecarte.org/fr/cartoguide/backoffice.html)
  ::

::

:::

::cta-section
---
title: Want to see CartoGuide in action?
description: "Discover how other territorial organizations use CartoGuide, or speak directly with our team."
primaryLabel: See use cases
primaryTo: /use-cases
secondaryLabel: Talk about my project
secondaryTo: /contact
---
::
