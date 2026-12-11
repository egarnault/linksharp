/* LinkSharp — Les signaux de la semaine.
   Pour publier une nouvelle semaine : ajouter un objet EN TÊTE de « semaines ».
   La page d'accueil affiche les 3 premiers signaux de la semaine la plus récente.
   Chaque signal doit avoir une source publique, datée. Pas de source, pas de signal.
   Le bloc « en » de chaque semaine et de chaque signal sert à la version anglaise.
   Après chaque modification, lancer : node scripts/prerender-signaux.js
   (écrit les signaux en dur dans index.html, en.html, signaux.html et en-signals.html,
   pour que Google et les IA les lisent sans JavaScript). */
window.SIGNAUX = {
  "semaines": [
    {
      "id": "2026-s50",
      "titre": "Semaine du 7 au 11 décembre 2026",
      "court": "7–11 déc. 2026",
      "publie": "11/12/2026",
      "signaux": [
        {
          "entreprise": "Dotfile",
          "lieu": "Paris",
          "secteur": "Conformité financière (IA)",
          "type": "Ouverture de marché",
          "date": "08/12/2026",
          "resume": "12 M$ et un premier bureau à New York",
          "quoi": "Lève 12 M$ en série A, menée par les fonds américains Proofpoint Capital et Companyon Ventures, avec Seaya Ventures, Serena et Hexa. Ses agents d'IA automatisent la vérification des clients et la conformité des institutions financières. Plus de 100 clients dans 15 pays, plus de 80 % du chiffre d'affaires hors de France, dont plus d'un tiers aux États-Unis. Un premier bureau à New York est prévu début 2027, après Londres en 2024.",
          "qui": "Conseil et avocats pour une implantation aux États-Unis, recruteurs de profils commerciaux américains, immobilier de bureaux à New York, agences de marketing B2B pour la finance.",
          "contact": "Vasco Alexandre et Titouan Benoit, cofondateurs",
          "objet": "Votre bureau à New York",
          "accroche": "Bonjour Vasco, j'ai lu que Dotfile ouvrait un premier bureau à New York début 2027, alors que plus d'un tiers de votre chiffre d'affaires vient déjà des États-Unis. Monter une équipe sur place en quelques mois, c'est souvent là que le calendrier se joue.",
          "source": {
            "nom": "Maddyness",
            "url": "https://www.maddyness.com/2026/12/08/dotfile-leve-12-millions-de-dollars-pour-automatiser-la-conformite-grace-a-lia/"
          },
          "en": {
            "secteur": "Financial compliance (AI)",
            "type": "New market",
            "resume": "$12M and a first office in New York",
            "quoi": "Raises $12M in a Series A led by US funds Proofpoint Capital and Companyon Ventures, with Seaya Ventures, Serena and Hexa. Its AI agents automate client verification and compliance for financial institutions. Over 100 clients in 15 countries, over 80% of revenue outside France, more than a third of it in the US. A first New York office is planned for early 2027, after London in 2024.",
            "qui": "US expansion advisers and lawyers, recruiters for US sales profiles, office space in New York, B2B marketing agencies for finance.",
            "contact": "Vasco Alexandre and Titouan Benoit, co-founders",
            "objet": "Your New York office",
            "accroche": "Hi Vasco, I read that Dotfile is opening a first office in New York in early 2027, with over a third of your revenue already coming from the US. Building a local team within a few months is often where the timeline is won or lost.",
            "date": "8 Dec 2026",
            "lieu": "Paris"
          }
        },
        {
          "entreprise": "ThrillStage",
          "lieu": "Lyon",
          "secteur": "Salles de spectacle et événements",
          "type": "Levée de fonds",
          "date": "11/12/2026",
          "resume": "25 M€ pour grandir en France et en Europe",
          "quoi": "L'exploitant de la LDLC Arena (Décines-Charpieu, plus de 2,5 millions de spectateurs depuis 2023) boucle une augmentation de capital de 25 M€ menée par Holnest, avec 13 partenaires. Trois axes : concevoir et construire des salles, exploiter des salles existantes, prendre des participations dans des événements culturels et sportifs. 60 salariés, dont une partie devient actionnaire. Objectif affiché : se développer en France et en Europe.",
          "qui": "Constructeurs et bureaux d'études pour salles de spectacle, équipements scéniques et billetterie, prestataires événementiels, conseil en implantation à l'étranger.",
          "contact": "Alexandre Aulas, directeur général",
          "objet": "Vos prochaines salles",
          "accroche": "Bonjour Alexandre, j'ai lu que ThrillStage levait 25 M€ pour concevoir et exploiter de nouvelles salles en France et en Europe. Quand on prépare plusieurs projets de salles à la fois, le choix des partenaires se fait souvent très en amont.",
          "source": {
            "nom": "Lyon Éco et Culture",
            "url": "https://www.lyonecoetculture.fr/thrillstage-leve-25-millions-deuros-pour-accelerer-en-europe/"
          },
          "en": {
            "secteur": "Live venues and events",
            "type": "Funding round",
            "resume": "€25M to grow in France and Europe",
            "quoi": "The operator of the LDLC Arena (Décines-Charpieu, over 2.5 million spectators since 2023) closes a €25M capital increase led by Holnest, with 13 partners. Three focus areas: designing and building venues, operating existing venues, and taking stakes in cultural and sporting events. 60 employees, some of whom become shareholders. Stated goal: grow in France and Europe.",
            "qui": "Venue builders and design firms, stage equipment and ticketing providers, event services, advisers for expanding abroad.",
            "contact": "Alexandre Aulas, CEO",
            "objet": "Your next venues",
            "accroche": "Hi Alexandre, I read that ThrillStage raised €25M to design and run new venues in France and Europe. When several venue projects are in the works at once, partners are often chosen very early.",
            "date": "11 Dec 2026",
            "lieu": "Lyon"
          }
        },
        {
          "entreprise": "Biohap",
          "lieu": "Bretagne",
          "secteur": "Traitement des eaux industrielles",
          "type": "Ouverture de site",
          "date": "07/12/2026",
          "resume": "Premier site industriel à Vitré",
          "quoi": "La start-up rennaise ouvre son premier site industriel à Vitré : plus de 300 m², extensible à 600 m² d'ici trois ans, avec deux ateliers et une zone de stockage pouvant garder jusqu'à 10 tonnes de produit conditionné. Son matériau breveté retire le chrome, le cuivre, le plomb, le zinc et le cadmium des eaux industrielles. Plusieurs tonnes déjà commandées pour début 2027, livraison en 48 h dans toute la France métropolitaine.",
          "qui": "Fournisseurs d'emballages et de conditionnement, transporteurs et logisticiens, équipements d'atelier, recruteurs pour la production.",
          "contact": "Maxence Seillery, cofondateur et directeur général",
          "objet": "Votre site de Vitré",
          "accroche": "Bonjour Maxence, j'ai vu que Biohap ouvrait son premier site industriel à Vitré, avec plusieurs tonnes déjà commandées pour début 2027. Tenir des livraisons en 48 h partout en France dès le démarrage, ça se prépare souvent avant les premiers volumes.",
          "source": {
            "nom": "Bretagne Économique",
            "url": "https://www.bretagne-economique.com/actualites/biohap-ouvre-son-premier-site-industriel-a-vitre/"
          },
          "en": {
            "secteur": "Industrial wastewater treatment",
            "type": "New site",
            "resume": "First industrial site in Vitré",
            "quoi": "The Rennes start-up opens its first industrial site in Vitré: over 300 m², expandable to 600 m² within three years, with two workshops and a storage area holding up to 10 tonnes of packaged product. Its patented material removes chromium, copper, lead, zinc and cadmium from industrial wastewater. Several tonnes already ordered for early 2027, 48-hour delivery across mainland France.",
            "qui": "Packaging suppliers, carriers and logistics providers, workshop equipment, production recruiters.",
            "contact": "Maxence Seillery, co-founder and CEO",
            "objet": "Your Vitré site",
            "accroche": "Hi Maxence, I saw that Biohap is opening its first industrial site in Vitré, with several tonnes already ordered for early 2027. Holding 48-hour delivery across France from day one usually needs preparing before the first volumes.",
            "date": "7 Dec 2026",
            "lieu": "Brittany"
          }
        },
        {
          "entreprise": "Quobly",
          "lieu": "France",
          "secteur": "Ordinateurs quantiques sur silicium",
          "type": "Levée de fonds",
          "date": "08/12/2026",
          "resume": "+25 M€, série A portée à 140 M€",
          "quoi": "Ajoute 25 M€ à sa série A (ISALT, ALC Capital, Fonds Innovation Défense), qui atteint 140 M€. Les fonds servent à renforcer ses équipes commerciales et techniques à l'international et à déployer ses premiers systèmes : Alloy Pioneer entre en test sur la plateforme quantique d'OVHcloud fin décembre 2026, ouverture au public prévue au premier trimestre 2027. Une commande ferme pour une machine.",
          "qui": "Recruteurs d'ingénieurs et de commerciaux à l'international, centres de calcul et hébergeurs, conseil pour la mise sur le marché, agences de marketing tech.",
          "contact": "Maud Vinet, cofondatrice et directrice générale",
          "objet": "Vos équipes à l'international",
          "accroche": "Bonjour Maud, j'ai lu que Quobly portait sa série A à 140 M€ et allait renforcer ses équipes commerciales et techniques à l'international. Recruter ces profils au moment où Alloy Pioneer arrive sur le cloud, ça fait deux chantiers en même temps.",
          "source": {
            "nom": "Tech.eu",
            "url": "https://tech.eu/2026/12/08/quobly-brings-series-a-to-eur140m-to-scale-its-silicon-based-quantum-computers/"
          },
          "en": {
            "secteur": "Silicon-based quantum computers",
            "type": "Funding round",
            "resume": "+€25M, Series A now at €140M",
            "quoi": "Adds €25M to its Series A (ISALT, ALC Capital, French Defense Innovation Fund), bringing it to €140M. The money will grow its international sales and technical teams and deploy its first systems: Alloy Pioneer enters testing on OVHcloud's quantum platform in late December 2026, with public availability planned for Q1 2027. One firm order for a machine.",
            "qui": "Recruiters for international engineering and sales roles, data centres and hosting providers, go-to-market advisers, tech marketing agencies.",
            "contact": "Maud Vinet, co-founder and CEO",
            "objet": "Your international teams",
            "accroche": "Hi Maud, I read that Quobly brought its Series A to €140M and will grow its international sales and technical teams. Hiring those profiles just as Alloy Pioneer reaches the cloud means two big projects at once.",
            "date": "8 Dec 2026",
            "lieu": "France"
          }
        },
        {
          "entreprise": "Trame Labs",
          "lieu": "France",
          "secteur": "Logiciel pour directions financières",
          "type": "Levée de fonds",
          "date": "09/12/2026",
          "resume": "4 M$ pour renforcer tech et ventes",
          "quoi": "Lève 4 M$ menés par Sistafund, avec Passion Capital, Arāya Ventures et des business angels. Sa plateforme permet aux équipes financières de créer leurs propres outils de reporting et de prévision avec l'IA, en se connectant à plus de 120 logiciels et 1 000 banques. Lancée en septembre 2026, une vingtaine de clients (dont Indy, Typology, Sunrise). Les fonds servent à renforcer les équipes techniques et commerciales et à préparer l'international.",
          "qui": "Recruteurs tech et commerciaux, agences d'acquisition B2B pour la finance, intégrateurs et éditeurs partenaires, conseil pour l'international.",
          "contact": "Mathilde Dujon, cofondatrice et directrice générale",
          "objet": "Votre équipe commerciale",
          "accroche": "Bonjour Mathilde, j'ai vu que Trame Labs levait 4 M$ pour renforcer ses équipes techniques et commerciales, trois mois après son lancement. Au-delà des vingt premiers clients, c'est souvent là que la première équipe commerciale se dessine.",
          "source": {
            "nom": "Maddyness",
            "url": "https://www.maddyness.com/2026/12/09/deux-anciennes-de-qonto-et-de-sumup-levent-4-millions-de-dollars-pour-trame-labs/"
          },
          "en": {
            "secteur": "Software for finance teams",
            "type": "Funding round",
            "resume": "$4M to grow tech and sales",
            "quoi": "Raises $4M led by Sistafund, with Passion Capital, Arāya Ventures and business angels. Its platform lets finance teams build their own reporting and forecasting tools with AI, connecting to over 120 software tools and 1,000 banks. Launched in September 2026, about twenty clients (including Indy, Typology, Sunrise). The money will strengthen technical and sales teams and prepare international expansion.",
            "qui": "Tech and sales recruiters, B2B acquisition agencies for finance, integration and software partners, international expansion advisers.",
            "contact": "Mathilde Dujon, co-founder and CEO",
            "objet": "Your sales team",
            "accroche": "Hi Mathilde, I saw that Trame Labs raised $4M to strengthen its technical and sales teams, three months after launch. Moving on from the first twenty clients is often when the first sales team takes shape.",
            "date": "9 Dec 2026",
            "lieu": "France"
          }
        }
      ],
      "en": {
        "titre": "Week of 7–11 December 2026",
        "court": "7–11 Dec 2026",
        "publie": "11 Dec 2026"
      }
    },
    {
      "id": "2026-s49",
      "titre": "Semaine du 30 novembre au 4 décembre 2026",
      "court": "30 nov.–4 déc. 2026",
      "publie": "04/12/2026",
      "signaux": [
        {
          "entreprise": "Quandela",
          "lieu": "Île-de-France",
          "secteur": "Informatique quantique",
          "type": "Levée de fonds",
          "date": "01/12/2026",
          "resume": "130 M€ pour produire à grande échelle",
          "quoi": "Lève 130 M€ (notamment Bpifrance, le fonds du Conseil européen de l'innovation, Equans et Habert Dassault Finance) pour passer de plusieurs milliers à plusieurs millions de composants par an : triplement de la ligne de Paris-Saclay et future salle blanche à Munich. Cinq machines déjà installées.",
          "qui": "Équipementiers et intégrateurs de salles blanches, sous-traitants industriels, recruteurs d'ingénieurs, conseil pour une implantation en Allemagne.",
          "contact": "Niccolo Somaschi, cofondateur et PDG",
          "objet": "Votre salle blanche à Munich",
          "accroche": "Bonjour Niccolo, j'ai lu que Quandela triplait sa ligne de Paris-Saclay et préparait une salle blanche à Munich. Monter deux chantiers de production en parallèle, c'est souvent le choix des partenaires qui fixe le calendrier.",
          "source": {
            "nom": "Alliancy",
            "url": "https://alliancy.fr/quandela-leve-130-millions-deuros-pour-industrialiser-lordinateur-quantique-82f479b4-be69-4542-a329-fea839409379"
          },
          "en": {
            "secteur": "Quantum computing",
            "type": "Funding round",
            "resume": "€130M to manufacture at scale",
            "quoi": "Raises €130M (including Bpifrance, the European Innovation Council fund, Equans and Habert Dassault Finance) to go from several thousand to several million components a year: tripling its Paris-Saclay line and a future clean room in Munich. Five machines already installed.",
            "qui": "Clean-room equipment makers and integrators, industrial subcontractors, engineering recruiters, advisers for setting up in Germany.",
            "contact": "Niccolo Somaschi, co-founder and CEO",
            "objet": "Your clean room in Munich",
            "accroche": "Hi Niccolo, I read that Quandela is tripling its Paris-Saclay line and preparing a clean room in Munich. When you build two production sites in parallel, the choice of partners often sets the timeline.",
            "date": "1 Dec 2026",
            "lieu": "Île-de-France"
          }
        },
        {
          "entreprise": "Fundora",
          "lieu": "Paris",
          "secteur": "Plateforme d'investissement",
          "type": "Levée de fonds",
          "date": "03/12/2026",
          "resume": "10 M€ pour partir aux États-Unis",
          "quoi": "Lève 10 M€, dont la moitié en non-dilutif, avec notamment le family office de la famille Pariente. Objectif : accélérer aux États-Unis, lancer Fundora Prime pour les grands patrimoines et un marché secondaire. Une équipe anglophone doit être recrutée à Paris. 43 000 utilisateurs, plus de 100 M€ collectés depuis juin 2025.",
          "qui": "Recruteurs de profils anglophones, avocats et conseil réglementaire pour les États-Unis, agences d'acquisition et de marketing financier.",
          "contact": "Bradley Lafond et Alan Huet, cofondateurs",
          "objet": "Votre équipe anglophone",
          "accroche": "Bonjour Bradley, j'ai vu que Fundora levait 10 M€ et allait recruter une équipe anglophone à Paris pour partir aux États-Unis. Trouver ces profils pendant le lancement de Fundora Prime et du marché secondaire, ça fait beaucoup de chantiers en même temps.",
          "source": {
            "nom": "Maddyness",
            "url": "https://www.maddyness.com/2026/12/03/fundora-leve-10-me-et-veut-partir-a-la-conquete-des-investisseurs-americains/"
          },
          "en": {
            "secteur": "Investment platform",
            "type": "Funding round",
            "resume": "€10M to expand into the US",
            "quoi": "Raises €10M, half of it non-dilutive, notably with the Pariente family office. Goal: speed up in the US, launch Fundora Prime for high-net-worth clients and a secondary market. An English-speaking team is to be hired in Paris. 43,000 users, over €100M collected since June 2025.",
            "qui": "Recruiters for English-speaking profiles, US legal and regulatory advisers, acquisition and financial marketing agencies.",
            "contact": "Bradley Lafond and Alan Huet, co-founders",
            "objet": "Your English-speaking team",
            "accroche": "Hi Bradley, I saw Fundora raised €10M and will hire an English-speaking team in Paris to expand into the US. Finding those people while launching Fundora Prime and a secondary market is a lot to run at once.",
            "date": "3 Dec 2026",
            "lieu": "Paris"
          }
        },
        {
          "entreprise": "InSpace",
          "lieu": "Eindhoven (Pays-Bas)",
          "secteur": "IA pour la visibilité des PME",
          "type": "Levée de fonds",
          "date": "03/12/2026",
          "resume": "7,5 M€, de 20 à 120 salariés en un an",
          "quoi": "Lève 7,5 M€ en capital-développement (tour mené par ALLSAFE Group et Rabobank) pour Nova, sa plateforme d'IA qui aide les PME à être visibles sur Google et dans les réponses de ChatGPT, Gemini ou Perplexity. Effectifs passés de 20 à 120 en un an, plus de 500 clients, un bureau récemment ouvert aux États-Unis.",
          "qui": "Recruteurs et outils d'onboarding pour une équipe qui grossit vite, agences et revendeurs auprès des PME, conseil pour l'implantation aux États-Unis.",
          "contact": "Jelle Engels, cofondateur",
          "objet": "De 20 à 120 personnes",
          "accroche": "Bonjour Jelle, passer de 20 à 120 personnes en un an tout en ouvrant un bureau aux États-Unis, c'est rare. À ce rythme, l'intégration des nouveaux arrivants devient souvent un sujet à part entière.",
          "source": {
            "nom": "Communiqué InSpace (GlobeNewswire)",
            "url": "https://www.globenewswire.com/news-release/2026/12/03/3414490/0/fr/l-entreprise-technologique-inspace-l%C3%A8ve-7-5-millions-d-euros-en-capital-d%C3%A9veloppement.html"
          },
          "en": {
            "secteur": "AI for SME online visibility",
            "type": "Funding round",
            "resume": "€7.5M, from 20 to 120 staff in a year",
            "quoi": "Raises €7.5M in growth capital (led by ALLSAFE Group and Rabobank) for Nova, its AI platform that helps SMEs get found on Google and in answers from ChatGPT, Gemini or Perplexity. Headcount grew from 20 to 120 in a year, over 500 clients, a US office recently opened.",
            "qui": "Recruiters and onboarding tools for a fast-growing team, agencies and resellers serving SMEs, advisers for US expansion.",
            "contact": "Jelle Engels, co-founder",
            "objet": "From 20 to 120 people",
            "accroche": "Hi Jelle, going from 20 to 120 people in a year while opening a US office is rare. At that pace, onboarding new hires often becomes a project of its own.",
            "date": "3 Dec 2026",
            "lieu": "Eindhoven (Netherlands)"
          }
        },
        {
          "entreprise": "Silent Waves",
          "lieu": "Grenoble",
          "secteur": "Composants pour ordinateurs quantiques",
          "type": "Industrialisation",
          "date": "03/12/2026",
          "resume": "8 M€ pour une salle blanche, livrée en 2027",
          "quoi": "Première levée : 8 M€ menée par Pléiade Venture et French Tech Seed (Bpifrance), avec BNP Paribas Développement, le fonds Avenir Industrie Auvergne-Rhône-Alpes et C2AD. Elle finance L'Arsenal, une salle blanche qui doit multiplier par cinq la production de ses amplificateurs pour ordinateurs quantiques. Fin du chantier prévue en 2027.",
          "qui": "Équipements et maintenance de salles blanches, cryogénie, construction industrielle, recrutement de techniciens.",
          "contact": "Luca Planat, cofondateur et directeur général",
          "objet": "Le chantier de L'Arsenal",
          "accroche": "Bonjour Luca, félicitations pour cette première levée. Construire L'Arsenal sans interrompre les livraisons en cours demande un vrai équilibre jusqu'à la fin du chantier en 2027.",
          "source": {
            "nom": "Bpifrance (communiqué)",
            "url": "https://presse.bpifrance.fr/silent-waves-leve-8-millions-deuros-pour-accelerer-son-developpement-industriel/?lang=fra"
          },
          "en": {
            "secteur": "Components for quantum computers",
            "type": "Scaling production",
            "resume": "€8M for a clean room, due in 2027",
            "quoi": "First funding round: €8M led by Pléiade Venture and French Tech Seed (Bpifrance), with BNP Paribas Développement, the Avenir Industrie Auvergne-Rhône-Alpes fund and C2AD. It pays for L'Arsenal, a clean room meant to multiply by five the output of its amplifiers for quantum computers. Construction due to finish in 2027.",
            "qui": "Clean-room equipment and maintenance, cryogenics, industrial construction, technician recruitment.",
            "contact": "Luca Planat, co-founder and CEO",
            "objet": "The L'Arsenal build",
            "accroche": "Hi Luca, congratulations on this first round. Building L'Arsenal without interrupting current deliveries takes real balance until construction ends in 2027.",
            "date": "3 Dec 2026",
            "lieu": "Grenoble"
          }
        },
        {
          "entreprise": "AUM-Biosync",
          "lieu": "France",
          "secteur": "Logiciels pour les services de secours",
          "type": "Recrutements",
          "date": "03/12/2026",
          "resume": "Une vingtaine de recrutements d'ici fin 2027",
          "quoi": "L'éditeur, dont les logiciels équipent surtout les services départementaux d'incendie et de secours (SDIS), prévoit une vingtaine de recrutements d'ici fin 2027 pour doubler ses 18 salariés : développeurs, cybersécurité, data et IA agentique. Il vise aussi la santé, les transports et la logistique ; l'export pèse 10 à 12 % de son activité.",
          "qui": "Recruteurs tech et cybersécurité, conseil export (Benelux, pays germanophones), agences B2B pour aborder la santé et la logistique.",
          "contact": "Marc Riedel, Martial Boulesteix et Sebastian Grauwin, fondateurs",
          "objet": "Vos vingt recrutements",
          "accroche": "Bonjour, j'ai lu qu'AUM-Biosync voulait doubler ses effectifs d'ici fin 2027. Recruter en cybersécurité et en IA tout en ouvrant de nouveaux secteurs, c'est souvent là que le temps manque.",
          "source": {
            "nom": "J'aime les startups",
            "url": "https://www.jaimelesstartups.fr/aum-biosync-biosynchronisation-sante-innovation/"
          },
          "en": {
            "secteur": "Software for emergency services",
            "type": "Hiring",
            "resume": "About 20 hires by end of 2027",
            "quoi": "The software maker, whose tools are mainly used by French fire and rescue services (SDIS), plans about 20 hires by end of 2027 to double its 18 staff: developers, cybersecurity, data and agentic AI. It is also targeting healthcare, transport and logistics; exports account for 10 to 12% of its business.",
            "qui": "Tech and cybersecurity recruiters, export advisers (Benelux, German-speaking countries), B2B agencies to enter healthcare and logistics.",
            "contact": "Marc Riedel, Martial Boulesteix and Sebastian Grauwin, founders",
            "objet": "Your twenty hires",
            "accroche": "Hello, I read that AUM-Biosync wants to double its headcount by end of 2027. Hiring in cybersecurity and AI while entering new sectors is often where time runs short.",
            "date": "3 Dec 2026",
            "lieu": "France"
          }
        }
      ],
      "en": {
        "titre": "Week of 30 November–4 December 2026",
        "court": "30 Nov–4 Dec 2026",
        "publie": "4 Dec 2026"
      }
    },
    {
      "id": "2026-s48",
      "titre": "Semaine du 23 au 27 novembre 2026",
      "court": "23–27 nov. 2026",
      "publie": "28/11/2026",
      "signaux": [
        {
          "entreprise": "Korben",
          "lieu": "France",
          "secteur": "Logiciel pour robots de service",
          "type": "Levée de fonds",
          "date": "26/11/2026",
          "resume": "10,2 M€ en seed, environ 70 recrutements prévus",
          "quoi": "Lève 10,2 M€ en seed pour sa plateforme qui pilote des robots de service. Prévoit environ 70 recrutements : 35 profils techniques d'abord, puis 35 en vente, marketing et opérations.",
          "qui": "Cabinets de recrutement tech et commerciaux, outils d'onboarding, formation à la vente.",
          "contact": "Lucas Goumarre, cofondateur",
          "objet": "Vos 70 recrutements",
          "accroche": "Bonjour Lucas, j'ai vu que Korben venait de lever 10,2 M€ et prévoyait environ 70 recrutements, dont 35 en vente, marketing et opérations. Monter une équipe commerciale aussi vite, c'est souvent là que ça coince.",
          "source": {
            "nom": "J'aime les startups",
            "url": "https://www.jaimelesstartups.fr/news/korben-levee-de-fonds/"
          },
          "en": {
            "secteur": "Software for service robots",
            "type": "Funding round",
            "resume": "€10.2M seed, about 70 hires planned",
            "quoi": "Raises €10.2M in seed funding for its platform that runs service robots. Plans about 70 hires: 35 technical roles first, then 35 in sales, marketing and operations.",
            "qui": "Tech and sales recruiters, onboarding tools, sales training.",
            "contact": "Lucas Goumarre, co-founder",
            "objet": "Your 70 hires",
            "accroche": "Hi Lucas, I saw Korben just raised €10.2M and plans around 70 hires, 35 of them in sales, marketing and operations. Building a sales team that fast is usually where things get stuck.",
            "date": "26 Nov 2026",
            "lieu": "France"
          }
        },
        {
          "entreprise": "VirtualBrain",
          "lieu": "France",
          "secteur": "IA pour cabinets de conseil",
          "type": "Levée de fonds",
          "date": "24/11/2026",
          "resume": "Série A de 4 M€, recrute pour l'Europe",
          "quoi": "Série A de 4 M€ menée par Odyssée Venture. Sa plateforme transforme les méthodes des cabinets de conseil en applications et agents IA. Déjà dans une cinquantaine d'entreprises, une vingtaine de salariés, recrute ingénieurs, commerciaux et spécialistes du déploiement.",
          "qui": "Recruteurs, juristes et experts-comptables pour l'expansion européenne, agences de contenu B2B.",
          "contact": "Terence Mahier et Kata Nyitrai, cofondateurs",
          "objet": "Votre déploiement en Europe",
          "accroche": "Bonjour Terence, félicitations pour la série A. Passer d'une vingtaine de personnes à des équipes de déploiement dans plusieurs pays européens, c'est presque un autre métier.",
          "source": {
            "nom": "J'aime les startups",
            "url": "https://www.jaimelesstartups.fr/news/virtualbrain-levee-de-fonds-4-millions-euros/"
          },
          "en": {
            "secteur": "AI for consulting firms",
            "type": "Funding round",
            "resume": "€4M Series A, hiring for Europe",
            "quoi": "€4M Series A led by Odyssée Venture. Its platform turns consulting firms' methods into business apps and AI agents. Already used by about fifty companies, around 20 staff, hiring engineers, sales people and deployment specialists.",
            "qui": "Recruiters, lawyers and accountants for European expansion, B2B content agencies.",
            "contact": "Terence Mahier and Kata Nyitrai, co-founders",
            "objet": "Your rollout across Europe",
            "accroche": "Hi Terence, congratulations on the Series A. Going from about twenty people to deployment teams in several European countries is almost a different job.",
            "date": "24 Nov 2026",
            "lieu": "France"
          }
        },
        {
          "entreprise": "Sonomind",
          "lieu": "Paris",
          "secteur": "Dispositif médical",
          "type": "Industrialisation",
          "date": "24/11/2026",
          "resume": "20 M€ sur 3 ans : essai clinique et production",
          "quoi": "Programme de 20 M€ sur trois ans, retenu à Choose France 2026 : un essai clinique de phase IIb et les premières capacités de production au PariSanté Campus. 20 emplois qualifiés prévus d'ici 2029.",
          "qui": "Recherche clinique (CRO), affaires réglementaires, équipements et qualité de production médicale.",
          "contact": "Direction générale et direction des opérations",
          "objet": "Votre production au PariSanté Campus",
          "accroche": "Bonjour, j'ai lu que Sonomind lançait son essai de phase IIb tout en installant sa production au PariSanté Campus. Mener les deux de front, avec une équipe encore réduite, demande de bien choisir ce qu'on fait soi-même.",
          "source": {
            "nom": "J'aime les startups",
            "url": "https://www.jaimelesstartups.fr/news/sonomind-levee-de-fonds-20-millions-euros-neuromodulation-cerebrale/"
          },
          "en": {
            "secteur": "Medical device",
            "type": "Scaling production",
            "resume": "€20M over 3 years: clinical trial and production",
            "quoi": "A €20M, three-year programme selected for Choose France 2026: a phase IIb clinical trial and first production capacity at PariSanté Campus. 20 skilled jobs planned by 2029.",
            "qui": "Clinical research (CROs), regulatory affairs, medical production equipment and quality.",
            "contact": "Management and operations",
            "objet": "Your production at PariSanté Campus",
            "accroche": "Hello, I read that Sonomind is launching its phase IIb trial while setting up production at PariSanté Campus. Running both at once with a small team means choosing carefully what you do in-house.",
            "date": "24 Nov 2026",
            "lieu": "Paris"
          }
        },
        {
          "entreprise": "Kosme",
          "lieu": "Rennes",
          "secteur": "Carrières des soignants",
          "type": "Levée de fonds",
          "date": "24/11/2026",
          "resume": "1 M€, lancement de l'application début 2027",
          "quoi": "Lève environ 1 M€ (Bpifrance, Région Bretagne, MBA Mutuelle) pour passer sa version bêta à grande échelle. L'application, gratuite pour les soignants, doit sortir début 2027.",
          "qui": "Agences mobile et tests, marketing santé, établissements qui recrutent des soignants.",
          "contact": "Stéphane Guivarc'h, cofondateur",
          "objet": "Le lancement de Kosme",
          "accroche": "Bonjour Stéphane, une sortie sur les stores début 2027, c'est dans quelques semaines. Le passage de la bêta au grand public est souvent le moment où les premiers retours des soignants comptent le plus.",
          "source": {
            "nom": "J'aime les startups",
            "url": "https://www.jaimelesstartups.fr/news/kosme-levee-de-fonds-1-millions-euros-soignants-lieu-exercice/"
          },
          "en": {
            "secteur": "Careers for healthcare workers",
            "type": "Funding round",
            "resume": "€1M, app launch in early 2027",
            "quoi": "Raises about €1M (Bpifrance, Brittany Region, MBA Mutuelle) to take its beta to scale. The app, free for healthcare workers, is due in early 2027.",
            "qui": "Mobile and QA agencies, healthcare marketing, employers hiring healthcare staff.",
            "contact": "Stéphane Guivarc'h, co-founder",
            "objet": "The Kosme launch",
            "accroche": "Hi Stéphane, an App Store launch in early 2027 is only weeks away. Moving from beta to the public is often when the first feedback from healthcare workers matters most.",
            "date": "24 Nov 2026",
            "lieu": "Rennes"
          }
        }
      ],
      "en": {
        "titre": "Week of 23–27 November 2026",
        "court": "23–27 Nov 2026",
        "publie": "28 Nov 2026"
      }
    },
    {
      "id": "2026-s46",
      "titre": "Semaine du 9 au 13 novembre 2026",
      "court": "9–13 nov. 2026",
      "publie": "15/11/2026",
      "signaux": [
        {
          "entreprise": "triPica",
          "lieu": "France",
          "secteur": "CRM et facturation",
          "type": "Levée de fonds",
          "date": "15/11/2026",
          "resume": "12,4 M€ pour son CRM énergie et télécoms",
          "quoi": "Lève 12,4 M€ auprès de TiLT Capital Partners pour sa plateforme de CRM et de facturation destinée aux fournisseurs d'énergie et aux opérateurs télécoms.",
          "qui": "Intégrateurs, cabinets de conseil en énergie, recruteurs de profils SaaS B2B.",
          "contact": "Mathieu Horn, Walid Bounar et Christophe Ruzé, fondateurs",
          "objet": "Après votre levée",
          "accroche": "Bonjour, j'ai vu la levée de 12,4 M€ de triPica. Un CRM qui va de la souscription au paiement touche beaucoup d'équipes chez vos clients : c'est souvent le déploiement qui décide de la vitesse de croissance.",
          "source": {
            "nom": "Les Pépites Tech",
            "url": "https://lespepitestech.com/node/35148"
          },
          "en": {
            "secteur": "CRM and billing",
            "type": "Funding round",
            "resume": "€12.4M for its energy and telecom CRM",
            "quoi": "Raises €12.4M from TiLT Capital Partners for its CRM and billing platform for energy suppliers and telecom operators.",
            "qui": "Integrators, energy consultants, SaaS recruiters.",
            "contact": "Mathieu Horn, Walid Bounar and Christophe Ruzé, founders",
            "objet": "After your round",
            "accroche": "Hello, I saw triPica's €12.4M round. A CRM that runs from sign-up to payment touches many teams at your clients: rollout often sets the pace of growth.",
            "date": "15 Nov 2026",
            "lieu": "France"
          }
        },
        {
          "entreprise": "Humbird",
          "lieu": "Nantes",
          "secteur": "Vélobus en bois",
          "type": "Levée de fonds",
          "date": "15/11/2026",
          "resume": "1,1 M€ pour ses vélobus à assistance électrique",
          "quoi": "Le fabricant nantais de vélobus en bois à pédalage assisté lève 1,1 M€ auprès de business angels.",
          "qui": "Fournisseurs de composants et d'atelier, collectivités et écoles, financement de matériel.",
          "contact": "Jean-François Robert et Jérémy Jeusset, fondateurs",
          "objet": "Vos vélobus",
          "accroche": "Bonjour, j'ai vu que Humbird venait de lever 1,1 M€. Passer de quelques vélobus à une production régulière change souvent la façon d'acheter les composants.",
          "source": {
            "nom": "Les Pépites Tech",
            "url": "https://lespepitestech.com/node/35148"
          },
          "en": {
            "secteur": "Wooden pedal buses",
            "type": "Funding round",
            "resume": "€1.1M for its e-assisted pedal buses",
            "quoi": "The Nantes-based maker of wooden, electrically assisted pedal buses raises €1.1M from business angels.",
            "qui": "Component and workshop suppliers, local authorities and schools, equipment financing.",
            "contact": "Jean-François Robert and Jérémy Jeusset, founders",
            "objet": "Your pedal buses",
            "accroche": "Hello, I saw Humbird just raised €1.1M. Going from a few pedal buses to regular production often changes how you buy components.",
            "date": "15 Nov 2026",
            "lieu": "Nantes"
          }
        },
        {
          "entreprise": "Armor Check",
          "lieu": "Bretagne",
          "secteur": "Défense",
          "type": "Levée de fonds",
          "date": "15/11/2026",
          "resume": "1 M€ pour ses capteurs de plaques balistiques",
          "quoi": "Lève 1 M€ (Socomore Ventures, Defense Angels, Breizh Up) pour ses capteurs RFID intégrés aux plaques balistiques, qui détectent les dommages invisibles.",
          "qui": "Sous-traitants électroniques, conseil en marchés publics de défense, certification.",
          "contact": "Clémentine Beutier, Morgann Jacob et Mathieu Richard, fondateurs",
          "objet": "Vos premiers marchés défense",
          "accroche": "Bonjour, félicitations pour la levée d'Armor Check. Les premiers marchés publics de défense se gagnent souvent sur le dossier autant que sur le produit.",
          "source": {
            "nom": "Les Pépites Tech",
            "url": "https://lespepitestech.com/node/35148"
          },
          "en": {
            "secteur": "Defence",
            "type": "Funding round",
            "resume": "€1M for its body-armour sensors",
            "quoi": "Raises €1M (Socomore Ventures, Defense Angels, Breizh Up) for RFID sensors built into ballistic plates that detect invisible damage.",
            "qui": "Electronics subcontractors, defence procurement consultants, certification.",
            "contact": "Clémentine Beutier, Morgann Jacob and Mathieu Richard, founders",
            "objet": "Your first defence contracts",
            "accroche": "Hello, congratulations on Armor Check's round. First public defence contracts are often won on the file as much as on the product.",
            "date": "15 Nov 2026",
            "lieu": "Brittany"
          }
        }
      ],
      "en": {
        "titre": "Week of 9–13 November 2026",
        "court": "9–13 Nov 2026",
        "publie": "15 Nov 2026"
      }
    }
  ]
};
