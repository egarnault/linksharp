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
