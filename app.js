/* 887 Studio · site bilingue FR / EN
   Le HTML porte le texte français (référencement). Ce fichier porte les deux langues,
   les fiches projets, les filtres et la fenêtre de détail. Aucune dépendance. */

const translations = {
  fr: {
    "meta.title": "887 Studio · Venture & Growth Studio à Nice, Côte d’Azur",
    "meta.description": "Venture studio indépendant à Nice : nouvelles activités dans le voyage, le sport et le bien-être sur la Côte d’Azur, et développement des entreprises internationales en France.",
    "meta.ogDescription": "Nouvelles activités dans le voyage, le sport et le bien-être sur la Côte d’Azur, et développement des entreprises internationales en France.",

    "nav.aria": "Navigation principale",
    "nav.activities": "Activités",
    "nav.travel": "Travel",
    "nav.ventures": "Projets",
    "nav.founder": "Fondateur",
    "nav.contact": "Contact",

    "hero.title": "Créer des entreprises et des expériences qui donnent envie de vivre davantage.",
    "hero.copy": "Basé sur la Côte d’Azur, 887 Studio développe de nouvelles activités dans le voyage, le sport, les loisirs et la santé, et accompagne les entreprises dans leur croissance et leur développement international.",
    "hero.subcopy": "Depuis Nice, nous explorons notamment le potentiel du tourisme expérientiel, des activités outdoor et des nouvelles formes d’hospitalité.",
    "hero.ctaPrimary": "Découvrir nos projets",
    "hero.ctaSecondary": "Entrer en contact",

    "pillars.label": "Nos activités",
    "pillars.title": "Ventures &amp; Growth",
    "pillars.copy": "Deux activités complémentaires : créer de nouvelles entreprises, et accompagner les entreprises existantes dans leur croissance.",
    "ventures.title": "Identifier, concevoir et lancer de nouvelles activités.",
    "ventures.copy1": "887 Studio identifie des opportunités de marché, conçoit de nouvelles offres et étudie leur faisabilité économique et opérationnelle.",
    "ventures.copy2": "Le studio intervient sur l’ensemble des étapes de création d’une activité :",
    "ventures.step1": "Étude de marché",
    "ventures.step2": "Conception de l’expérience client",
    "ventures.step3": "Développement de l’offre",
    "ventures.step4": "Modèle économique",
    "ventures.step5": "Stratégie de distribution",
    "ventures.step6": "Identification de partenaires",
    "ventures.step7": "Prototypage",
    "ventures.step8": "Lancement commercial",
    "growth.title": "Accompagner la croissance des entreprises, en France et à l’international.",
    "growth.copy1": "887 Studio accompagne les dirigeants et les entreprises dans leurs projets de croissance en France et à l’international.",
    "growth.copy2": "Les interventions couvrent notamment :",
    "growth.item1": "Entrée sur de nouveaux marchés",
    "growth.item2": "Développement commercial",
    "growth.item3": "Recherche de partenaires locaux",
    "growth.item4": "Représentation commerciale",
    "growth.item5": "Structuration d’activités",
    "growth.item6": "Transformation des organisations",
    "growth.item7": "Pilotage opérationnel",
    "growth.calloutLabel": "Groupes internationaux",
    "growth.calloutTitle": "Se développer en France",
    "growth.calloutCopy": "887 Studio accompagne les groupes étrangers qui souhaitent s’implanter en France : lecture du marché, identification de partenaires locaux, représentation commerciale sur place, mise en place de l’activité et pilotage opérationnel des premiers mois. Une approche nourrie par quatre années de conseil aux États-Unis et par des projets menés avec des équipes en Amérique du Nord, en Europe et en Asie.",
    "sectors.label": "Secteurs",
    "sectors.s1": "Voyage &amp; destination management",
    "sectors.s2": "Tourisme expérientiel",
    "sectors.s3": "Sports outdoor &amp; aventure",
    "sectors.s4": "Santé, fitness &amp; bien-être",
    "sectors.s5": "Luxe &amp; art de vivre premium",
    "sectors.s6": "Technologie &amp; produits digitaux",

    "travel.label": "Axe prioritaire",
    "travel.subtitle": "Explorer de nouvelles façons de vivre la Côte d’Azur.",
    "travel.status": "En phase de conception et d’étude de faisabilité",
    "travel.intro": "887 Studio étudie la création d’une Destination Management Company (DMC), une agence réceptive, sur la Côte d’Azur. Le point de départ est simple : la région accueille chaque année une clientèle internationale nombreuse, et elle réunit sur un territoire resserré la mer, la montagne, des villes connues dans le monde entier, des villages perchés et un parc national. Les travaux en cours portent sur les offres, les clientèles, la coordination locale des prestations et les modèles de distribution.",
    "travel.disclaimer": "887 Studio n’exploite pas d’agence de voyages et ne vend aucun séjour à ce jour. Une telle activité suppose l’immatriculation au registre des opérateurs de voyages et de séjours tenu par Atout France, une garantie financière et une assurance de responsabilité civile professionnelle. Ces démarches seraient engagées avant tout lancement commercial.",
    "travel.territoryTitle": "Le territoire",
    "travel.territoryCopy": "Moins de deux heures de route séparent le littoral des vallées du Mercantour.",
    "travel.t1": "Aéroport international, port et vieille ville : le point de départ.",
    "travel.t2": "Congrès, festivals et îles de Lérins.",
    "travel.t3": "Cap d’Antibes, port Vauban et sentier du littoral.",
    "travel.t4name": "Monaco et ses environs",
    "travel.t4": "La Principauté et les trois Corniches.",
    "travel.t5": "Presqu’île, villas et sentiers en bord de mer.",
    "travel.t6name": "L’arrière-pays niçois",
    "travel.t6": "Villages perchés et cols cyclistes : Madone, Turini, Vence.",
    "travel.t7name": "Les Alpes-Maritimes",
    "travel.t7": "Du niveau de la mer à plus de 3 000 mètres d’altitude.",
    "travel.t8name": "Le Mercantour",
    "travel.t8": "Parc national, lacs d’altitude et faune sauvage.",
    "travel.t9name": "Le littoral méditerranéen",
    "travel.t9": "Nage en eau libre, sentiers côtiers et sports nautiques.",
    "travel.axesTitle": "Six axes à l’étude",
    "travel.a1title": "Réceptif &amp; destination management",
    "travel.a1copy": "Conception de séjours et d’expériences sur mesure pour les voyageurs internationaux, les agences de voyages et les tour-opérateurs étrangers. Étude de la coordination locale des prestations : hébergement, transports, activités, guides et prestataires.",
    "travel.a2title": "Voyage premium &amp; expérientiel",
    "travel.a2copy": "Création d’expériences pour découvrir autrement la Côte d’Azur : son patrimoine, ses paysages, son art de vivre, ses savoir-faire et les personnes qui les font vivre.",
    "travel.a3title": "Voyage actif &amp; outdoor",
    "travel.a3copy": "Développement d’expériences autour du cyclisme, du trail, de la randonnée, de la natation en mer et des sports de montagne.",
    "travel.a4title": "Bien-être &amp; longévité",
    "travel.a4copy": "Conception de séjours associant activité physique, récupération, nutrition, bien-être et découverte du territoire.",
    "travel.a5title": "Voyages d’entreprise &amp; MICE",
    "travel.a5copy": "Étude de formats de séminaires, voyages de motivation, retraites de dirigeants et expériences collectives pour les entreprises internationales.",
    "travel.a6title": "Distribution internationale",
    "travel.a6copy": "Étude des modèles de distribution B2B et B2C, et des partenariats possibles avec les hôtels indépendants, les groupes hôteliers, les conciergeries, les agences réceptives et les tour-opérateurs internationaux.",
    "travel.nextCopy": "Premier projet issu de ces travaux",

    "ventures.label": "Nos projets",
    "ventures.copy": "Des projets à différents niveaux de maturité, de l’étude de faisabilité au produit en ligne. Le statut de chacun est indiqué tel qu’il est aujourd’hui. Les concepts à l’étude ne sont ni des sociétés constituées, ni des activités commercialisées.",
    "filters.aria": "Filtrer les projets",
    "filters.all": "Tous",
    "filters.travel": "Voyage &amp; expériences",
    "filters.sports": "Sport &amp; bien-être",
    "filters.digital": "Produits digitaux",
    "cat.travel": "Voyage &amp; expériences",
    "cat.sports": "Sport &amp; bien-être",
    "cat.digital": "Produits digitaux",
    "cat.travelDigital": "Voyage &amp; expériences · Produits digitaux",
    "cat.sportsDigital": "Sport &amp; bien-être · Produits digitaux",
    "status.feasibility": "Étude de faisabilité",
    "status.concept": "Concept en développement",
    "status.dev": "En développement",
    "status.ongoing": "En cours",
    "status.live": "En ligne",
    "status.appstore": "Sur l’App Store",
    "status.writing": "En écriture",
    "loc.online": "En ligne · 2026",
    "project.cta": "Voir le projet",
    "project.bluehour.short": "Des expériences outdoor premium sur la Côte d’Azur.",
    "project.goodyears.short": "Aider les adultes à vivre les plus belles années de leur vie.",
    "project.otiumly.short": "Le back-office des retraites, stages sportifs et séjours bien-être.",
    "project.lifeclub.short": "Un club de proximité pour la santé, la longévité et la vie active.",
    "project.homgym.short": "Des espaces sportifs privatifs, réservables à l’heure par les coachs.",
    "project.muscule.short": "L’application iPhone de la salle de musculation.",
    "project.science.short": "Veille scientifique utile pour les praticiens.",
    "project.ymmobility.short": "Le site du coaching sportif en entreprise.",
    "project.emmanuelle.short": "Praticienne en santé fonctionnelle à Nice.",
    "project.culturesante.short": "Un livre pour comprendre sa santé et agir au quotidien.",
    "project.askmarie.short": "Le tirage de tarot guidé par la voix de Marie.",

    "founder.label": "Fondateur",
    "founder.role": "Fondateur de 887 Studio, Nice",
    "founder.educationLabel": "Formation",
    "founder.languagesLabel": "Langues",
    "founder.languages": "Français, langue maternelle<br />Anglais courant",
    "founder.basedLabel": "Expérience",
    "founder.based": "Paris, San Francisco, New York, Nice",
    "founder.bio1": "Dirigeant et entrepreneur français installé à Nice, Vincent Benoist a plus de quinze ans d’expérience en stratégie, direction générale, innovation et développement international, en France et pendant quatre ans aux États-Unis, à San Francisco et New York.",
    "founder.bio2": "Chez PwC Strategy&amp;, puis au Boston Consulting Group, il a accompagné des groupes internationaux et des investisseurs dans leurs décisions stratégiques, leurs acquisitions et leurs transformations opérationnelles. Chez Sephora, groupe LVMH, il a travaillé sur les projets internationaux d’innovation, les nouvelles activités, les partenariats stratégiques et les expériences clients digitales et en magasin, avec les équipes américaines, européennes et asiatiques. Il a ensuite dirigé Office-In, une entreprise de plus de 10 millions d’euros de chiffre d’affaires, avec la responsabilité complète du compte de résultat et une croissance annuelle de 20 %.",
    "founder.bio3": "Passionné de voyages, de cyclisme, de course à pied, de trail, de montagne et de santé, il s’est installé sur la Côte d’Azur pour y développer des projets autour de ces sujets, en s’appuyant sur l’attractivité internationale du territoire. Il fonde 887 Studio en 2026.",
    "founder.careerTitle": "Parcours",

    "expertise.label": "Expertise",
    "expertise.title": "Six domaines, entre expérience acquise et terrains explorés.",
    "expertise.copy": "Chaque domaine indique d’où vient la compétence : une expérience professionnelle, les projets du studio, ou les deux.",
    "tag.experience": "Expérience professionnelle",
    "tag.explored": "Exploré par le studio depuis 2026",
    "tag.both": "Expérience et projets du studio",
    "tag.studio": "Projets du studio",
    "expertise.e1": "Quatre années aux États-Unis pour PwC Strategy&amp;, à San Francisco et New York, puis des projets menés chez Sephora avec les équipes américaines, européennes et asiatiques. Chez BCG et Strategy&amp;, accompagnement de groupes internationaux et d’investisseurs dans leurs décisions stratégiques et leurs acquisitions. Aujourd’hui, 887 Studio met cette expérience au service des entreprises étrangères qui veulent se développer en France.",
    "expertise.e2": "Un domaine que 887 Studio étudie depuis 2026, sans antécédent professionnel dans le secteur. Les travaux portent sur un projet de DMC sur la Côte d’Azur : clientèles internationales, formats de séjours, coordination des prestataires locaux et distribution auprès des hôtels, conciergeries et tour-opérateurs. Blue Hour Outdoor Club en est la première application.",
    "expertise.e3": "Trois années chez Sephora, groupe LVMH, sur l’innovation internationale, les nouvelles activités, les partenariats stratégiques et les expériences clients, en ligne comme en magasin. Des parcours conçus pour plusieurs marchés à la fois, avec les exigences de service d’une clientèle internationale.",
    "expertise.e4": "Direction de l’innovation et des nouvelles activités chez Sephora, puis création de produits au sein de 887 Studio : une application iPhone publiée sur l’App Store, un service de veille scientifique en ligne et plusieurs concepts à l’étude. Chaque projet passe par l’étude de marché, le prototype, le test auprès d’utilisateurs réels, puis la décision de poursuivre ou d’arrêter.",
    "expertise.e5": "Direction générale d’Office-In de 2024 à 2026 : plus de 10 millions d’euros de chiffre d’affaires, responsabilité complète du compte de résultat et croissance annuelle de 20 %. Auparavant, chez BCG et Strategy&amp;, conduite de transformations opérationnelles pour des groupes internationaux.",
    "expertise.e6": "Muscule, application de musculation sur iPhone, et Essore, veille scientifique pour les praticiens de santé, sont en ligne. Life Club, Hom Gym et le volet bien-être de Blue Hour sont à l’étude. Un domaine que Vincent pratique aussi au quotidien : cyclisme, course à pied, trail et montagne.",

    "working.label": "Notre manière de travailler",
    "working.title": "Étudier avant de lancer.",
    "working.copy": "Chaque projet suit le même chemin : étude du marché, conception de l’offre, modèle économique, test auprès de premiers utilisateurs, puis décision de lancer, de modifier ou d’arrêter. Les projets présentés ici en sont à des étapes différentes, et leur statut est indiqué tel quel.",

    "contact.label": "Contact",
    "contact.title": "Un projet d’implantation en France, une expérience à créer sur la Côte d’Azur, un partenariat à étudier ?",
    "contact.copy": "Dirigeants, groupes touristiques, hôteliers, investisseurs, entrepreneurs : écrivez-nous.",
    "form.name": "Nom",
    "form.company": "Entreprise",
    "form.subject": "Sujet",
    "form.message": "Message",
    "form.submit": "Envoyer",
    "form.note": "Nous revenons vers vous rapidement.",

    "modal.close": "Fermer",
    "modal.description": "Description",
    "modal.opportunity": "Opportunité identifiée",
    "modal.offerPlanned": "Offre envisagée",
    "modal.offer": "Offre",
    "modal.work": "Travaux réalisés ou en cours",
    "modal.next": "Prochaines étapes",
    "modal.link": "Lien à venir",
    "modal.noLink": "Projet à l’étude, pas encore en ligne",
    "footer.legal": "Mentions légales"
  },

  en: {
    "meta.title": "887 Studio · Venture & Growth Studio on the French Riviera",
    "meta.description": "Independent venture studio in Nice, France. New ventures in experiential travel, outdoor sports and wellness on the French Riviera, and market entry support for international companies in France.",
    "meta.ogDescription": "New ventures in experiential travel, outdoor sports and wellness on the French Riviera, and market entry support for international companies in France.",

    "nav.aria": "Main navigation",
    "nav.activities": "What we do",
    "nav.travel": "Travel",
    "nav.ventures": "Ventures",
    "nav.founder": "Founder",
    "nav.contact": "Contact",

    "hero.title": "Building businesses and experiences that inspire people to live more fully.",
    "hero.copy": "Based on the French Riviera, 887 Studio develops new ventures across travel, sports, leisure and health, and supports companies in their growth and international expansion.",
    "hero.subcopy": "From Nice, we explore opportunities in experiential travel, outdoor recreation and emerging forms of hospitality.",
    "hero.ctaPrimary": "Explore our ventures",
    "hero.ctaSecondary": "Get in touch",

    "pillars.label": "What we do",
    "pillars.title": "Ventures &amp; Growth",
    "pillars.copy": "Two complementary activities: building new businesses, and supporting established companies as they grow.",
    "ventures.title": "Identifying, designing and launching new businesses.",
    "ventures.copy1": "887 Studio identifies market opportunities, designs new offers and assesses their economic and operational feasibility.",
    "ventures.copy2": "The studio covers every stage of building a business:",
    "ventures.step1": "Market research",
    "ventures.step2": "Customer experience design",
    "ventures.step3": "Offer development",
    "ventures.step4": "Business model",
    "ventures.step5": "Distribution strategy",
    "ventures.step6": "Partner identification",
    "ventures.step7": "Prototyping",
    "ventures.step8": "Commercial launch",
    "growth.title": "Supporting company growth, in France and internationally.",
    "growth.copy1": "887 Studio works with business leaders and companies on their growth projects in France and abroad.",
    "growth.copy2": "Our work typically covers:",
    "growth.item1": "Entering new markets",
    "growth.item2": "Business development",
    "growth.item3": "Finding local partners",
    "growth.item4": "Commercial representation",
    "growth.item5": "Setting up new business units",
    "growth.item6": "Organisational transformation",
    "growth.item7": "Operational management",
    "growth.calloutLabel": "International groups",
    "growth.calloutTitle": "Market entry France",
    "growth.calloutCopy": "887 Studio supports foreign companies that want to establish themselves in France: market assessment, identification of local partners, commercial representation on the ground, setting up operations and running them through the first months. This draws on four years of consulting in the United States and on projects run with teams across North America, Europe and Asia.",
    "sectors.label": "Sectors",
    "sectors.s1": "Travel &amp; Destination Management",
    "sectors.s2": "Experiential Tourism",
    "sectors.s3": "Outdoor Sports &amp; Adventure",
    "sectors.s4": "Health, Fitness &amp; Wellness",
    "sectors.s5": "Luxury &amp; Premium Lifestyle",
    "sectors.s6": "Technology &amp; Digital Products",

    "travel.label": "Priority focus",
    "travel.subtitle": "Exploring new ways to experience the French Riviera.",
    "travel.status": "Concept and feasibility stage",
    "travel.intro": "887 Studio is studying the creation of a Destination Management Company (DMC), an inbound tourism business, on the French Riviera. The starting point is straightforward: the region welcomes a large international clientele every year, and within a compact area it brings together the sea, the mountains, world-famous towns, hilltop villages and a national park. Current work covers the offers, target clienteles, local coordination of services and distribution models.",
    "travel.disclaimer": "887 Studio does not operate a travel agency and does not sell any trips at this stage. Such an activity requires registration with the Atout France register of travel and holiday operators, a financial guarantee and professional liability insurance. These steps would be completed before any commercial launch.",
    "travel.territoryTitle": "The territory",
    "travel.territoryCopy": "Less than two hours’ drive separates the coastline from the valleys of the Mercantour.",
    "travel.t1": "International airport, harbour and old town: the natural starting point.",
    "travel.t2": "Conferences, festivals and the Lérins Islands.",
    "travel.t3": "Cap d’Antibes, Port Vauban and the coastal path.",
    "travel.t4name": "Monaco and surroundings",
    "travel.t4": "The Principality and the three Corniche roads.",
    "travel.t5": "A peninsula of villas and seaside trails.",
    "travel.t6name": "The Nice hinterland",
    "travel.t6": "Hilltop villages and cycling climbs: Madone, Turini, Vence.",
    "travel.t7name": "The Alpes-Maritimes",
    "travel.t7": "From sea level to over 3,000 metres.",
    "travel.t8name": "The Mercantour",
    "travel.t8": "National park, high-altitude lakes and wildlife.",
    "travel.t9name": "The Mediterranean coast",
    "travel.t9": "Open water swimming, coastal trails and water sports.",
    "travel.axesTitle": "Six areas under study",
    "travel.a1title": "Inbound travel &amp; destination management",
    "travel.a1copy": "Tailor-made trips and experiences for international travellers, travel agencies and overseas tour operators. Study of how local services would be coordinated: accommodation, transport, activities, guides and suppliers.",
    "travel.a2title": "Premium &amp; experiential travel",
    "travel.a2copy": "Experiences that show the French Riviera from a different angle: its heritage, landscapes, way of life, craftsmanship and the local people behind them.",
    "travel.a3title": "Active &amp; outdoor travel",
    "travel.a3copy": "Experiences built around road cycling, trail running, hiking, open water swimming and mountain sports.",
    "travel.a4title": "Wellness &amp; longevity travel",
    "travel.a4copy": "Stays that combine physical activity, recovery, nutrition, wellbeing and discovery of the region.",
    "travel.a5title": "Corporate travel &amp; MICE",
    "travel.a5copy": "Formats for seminars, incentive trips, executive retreats and group experiences for international companies.",
    "travel.a6title": "International distribution",
    "travel.a6copy": "B2B and B2C distribution models, and possible partnerships with independent hotels, hotel groups, concierge services, inbound agencies and international tour operators.",
    "travel.nextCopy": "First project to come out of this work",

    "ventures.label": "Our ventures",
    "ventures.copy": "Projects at different stages, from feasibility study to live product. Each status reflects where the project stands today. Concepts under study are not incorporated companies and are not on sale.",
    "filters.aria": "Filter ventures",
    "filters.all": "All",
    "filters.travel": "Travel &amp; Experiences",
    "filters.sports": "Sports &amp; Wellness",
    "filters.digital": "Digital Products",
    "cat.travel": "Travel &amp; Experiences",
    "cat.sports": "Sports &amp; Wellness",
    "cat.digital": "Digital Products",
    "cat.travelDigital": "Travel &amp; Experiences · Digital Products",
    "cat.sportsDigital": "Sports &amp; Wellness · Digital Products",
    "status.feasibility": "Feasibility study",
    "status.concept": "Concept development",
    "status.dev": "In development",
    "status.ongoing": "In progress",
    "status.live": "Live",
    "status.appstore": "On the App Store",
    "status.writing": "Being written",
    "loc.online": "Online · 2026",
    "project.cta": "View project",
    "project.bluehour.short": "Premium outdoor experiences on the French Riviera.",
    "project.goodyears.short": "Helping adults live the best years of their lives.",
    "project.otiumly.short": "The back office for retreats, sports camps and wellness stays.",
    "project.lifeclub.short": "A neighbourhood club for health, longevity and an active life.",
    "project.homgym.short": "Private training spaces that coaches book by the hour.",
    "project.muscule.short": "The iPhone app for the weight room.",
    "project.science.short": "Useful scientific intelligence for practitioners.",
    "project.ymmobility.short": "The website for corporate sports coaching.",
    "project.emmanuelle.short": "Functional health practitioner in Nice.",
    "project.culturesante.short": "A book to understand your health and act on it every day.",
    "project.askmarie.short": "A tarot reading guided by Marie’s voice.",

    "founder.label": "Founder",
    "founder.role": "Founder of 887 Studio, Nice",
    "founder.educationLabel": "Education",
    "founder.languagesLabel": "Languages",
    "founder.languages": "French, native<br />English, fluent",
    "founder.basedLabel": "Experience",
    "founder.based": "Paris, San Francisco, New York, Nice",
    "founder.bio1": "Vincent Benoist is a French executive and entrepreneur based in Nice, with more than fifteen years of experience in strategy, general management, innovation and international development, in France and for four years in the United States, in San Francisco and New York.",
    "founder.bio2": "At PwC Strategy&amp; and then Boston Consulting Group, he advised international groups and investors on strategic decisions, acquisitions and operational transformations. At Sephora, part of the LVMH Group, he worked on international innovation projects, new businesses, strategic partnerships and digital and in-store customer experiences, alongside teams in the Americas, Europe and Asia. He then ran Office-In, a company with more than €10 million in revenue, with full P&amp;L responsibility and 20% annual growth.",
    "founder.bio3": "A keen traveller, cyclist, runner and trail runner, drawn to the mountains and to health, he settled on the French Riviera to build ventures around these interests and the region’s international appeal. He founded 887 Studio in 2026.",
    "founder.careerTitle": "Career",

    "expertise.label": "Expertise",
    "expertise.title": "Six areas, from hands-on experience to new ground.",
    "expertise.copy": "Each area shows where the expertise comes from: professional experience, the studio’s own ventures, or both.",
    "tag.experience": "Professional experience",
    "tag.explored": "Explored by the studio since 2026",
    "tag.both": "Experience and studio ventures",
    "tag.studio": "Studio ventures",
    "expertise.e1": "Four years in the United States with PwC Strategy&amp;, in San Francisco and New York, then projects at Sephora with teams in the Americas, Europe and Asia. At BCG and Strategy&amp;, advising international groups and investors on strategic decisions and acquisitions. Today, 887 Studio puts this experience to work for foreign companies looking to grow in France.",
    "expertise.e2": "An area 887 Studio has been studying since 2026, with no prior professional track record in the sector. The work focuses on a DMC project on the French Riviera: international clienteles, trip formats, coordination of local suppliers and distribution through hotels, concierge services and tour operators. Blue Hour Outdoor Club is its first application.",
    "expertise.e3": "Three years at Sephora, part of the LVMH Group, working on international innovation, new businesses, strategic partnerships and customer experience, online and in store. Customer journeys designed for several markets at once, to the service standards an international clientele expects.",
    "expertise.e4": "Leading innovation and new ventures at Sephora, then building products within 887 Studio: an iPhone app published on the App Store, an online scientific intelligence service and several concepts under study. Every project goes through market research, prototyping and testing with real users, followed by a decision to continue or stop.",
    "expertise.e5": "General Manager of Office-In from 2024 to 2026: more than €10 million in revenue, full P&amp;L responsibility and 20% annual growth. Before that, at BCG and Strategy&amp;, leading operational transformations for international groups.",
    "expertise.e6": "Muscule, a strength-training app for iPhone, and Essore, a scientific intelligence service for health practitioners, are live. Life Club, Hom Gym and the wellness side of Blue Hour are under study. Vincent also practises this every day: cycling, running, trail running and the mountains.",

    "working.label": "How we work",
    "working.title": "Study first, then launch.",
    "working.copy": "Every project follows the same path: market research, offer design, business model, testing with early users, then a decision to launch, adjust or stop. The projects shown here are at different stages, and each status is stated as it is.",

    "contact.label": "Contact",
    "contact.title": "Expanding into France, creating an experience on the French Riviera, exploring a partnership?",
    "contact.copy": "Executives, travel groups, hoteliers, investors, entrepreneurs: get in touch.",
    "form.name": "Name",
    "form.company": "Company",
    "form.subject": "Subject",
    "form.message": "Message",
    "form.submit": "Send",
    "form.note": "We’ll get back to you shortly.",

    "modal.close": "Close",
    "modal.description": "Description",
    "modal.opportunity": "Opportunity",
    "modal.offerPlanned": "Planned offer",
    "modal.offer": "Offer",
    "modal.work": "Work completed or under way",
    "modal.next": "Next steps",
    "modal.link": "Link coming soon",
    "modal.noLink": "Under study, not yet online",
    "footer.legal": "Legal notice"
  }
};

/* Fiches projets.
   Champs : title, category, location, year, status, baseline, description, opportunity,
   offer, offerGroups [{label, items}], work [], next [], link, live.
   live = true : produit en ligne ou réalisé, l'offre s'intitule « Offre » et non « Offre envisagée ». */
const projects = {
  fr: {
    bluehour: {
      title: "Blue Hour Outdoor Club",
      category: "Voyage & expériences",
      location: "Nice, Côte d’Azur",
      year: "2026",
      status: "Étude de faisabilité",
      baseline: "Des expériences outdoor premium sur la Côte d’Azur.",
      description: "Concept de réceptif sportif premium destiné à une clientèle française et internationale qui souhaite découvrir la Côte d’Azur par le sport et les activités de pleine nature. Les expériences se déroulent en petits groupes, sont personnalisées et encadrées par des professionnels qualifiés.",
      opportunity: "La Côte d’Azur réunit sur quelques dizaines de kilomètres des routes cyclistes réputées, des sentiers de trail et de randonnée, la haute montagne et la mer. Pour un visiteur de passage, ce terrain reste difficile d’accès sans connaître les itinéraires, les encadrants et la logistique nécessaires.",
      offer: "Des sorties en petits groupes ou en privé, au départ d’un lieu à Nice. Le concept inclut l’étude de ce lieu, près du port ou du littoral, qui servirait de point de départ et d’arrivée des expériences.",
      offerGroups: [
        { label: "Activités étudiées", items: ["Cyclisme sur route", "Trail", "Course à pied", "Randonnée", "Nage en eau libre", "Via ferrata", "Aventures en montagne"] },
        { label: "Formats envisagés", items: ["Demi-journée", "Journée", "Week-end sportif", "Séjour sur mesure", "Expérience privée", "Événement d’entreprise"] }
      ],
      work: ["Analyse concurrentielle", "Définition des segments de clientèle", "Conception des offres et des formats", "Modélisation économique et tarifaire", "Étude des coûts et des seuils de rentabilité", "Étude des canaux de distribution hôteliers et touristiques", "Analyse des contraintes réglementaires", "Recherche de locaux commerciaux"],
      next: ["Arrêter le choix du lieu à Nice", "Tester les premiers formats auprès d’un groupe pilote", "Préciser le cadre réglementaire : encadrement sportif et statut d’opérateur de voyages"],
      link: "#"
    },
    goodyears: {
      title: "The Good Years",
      category: "Voyage & expériences",
      location: "Nice, France",
      year: "2026",
      status: "Concept en développement",
      baseline: "Aider les adultes à vivre les plus belles années de leur vie.",
      description: "The Good Years explore de nouvelles façons de voyager, d’apprendre, de rencontrer et de vivre des aventures à l’âge adulte. Le projet s’adresse d’abord aux adultes de 35 ans et plus, actifs, parents, entrepreneurs ou cadres, qui veulent consacrer davantage de temps à leurs projets personnels, à leurs passions et à leurs expériences de vie.",
      opportunity: "Passé 35 ans, les projets personnels passent souvent après le travail et la famille. Les offres existantes traitent un sujet à la fois : un voyage, une formation, un club de sport. Peu d’entre elles aident à mener un projet personnel à son terme, avec d’autres.",
      offer: "Des expériences qui associent aventure, découverte, apprentissage, création, rencontres et dépassement de soi. Le projet étudie aussi les voyages en petits groupes, les expériences immersives et les séjours qui permettent de découvrir un métier, une passion ou un autre mode de vie.",
      offerGroups: [
        { label: "Trois offres étudiées", items: ["Un club de membres et un lieu physique", "Des aventures, des expéditions et des week-ends thématiques", "Des programmes et des séjours pour les entreprises et leurs dirigeants"] }
      ],
      work: ["Étude des offres et des lieux comparables en France, en Europe et aux États-Unis", "Définition des publics", "Conception des trois offres"],
      next: ["Tester le concept auprès d’un premier groupe avant tout engagement sur un lieu"],
      link: "#"
    },
    otiumly: {
      title: "Otiumly",
      category: "Voyage & expériences · Produits digitaux",
      location: "France",
      year: "2026",
      status: "En cours",
      baseline: "Le back-office des retraites, stages sportifs et séjours bien-être.",
      description: "Otiumly est un projet de solution digitale pour les organisateurs de retraites, de stages sportifs et de séjours bien-être.",
      opportunity: "Les organisateurs de ces séjours pilotent toute l’intendance dans des tableurs et des virements dispersés : échéanciers de paiement, relances, régimes et allergies, attribution des chambres, communication avant le séjour. Le segment, fait surtout d’indépendants et de petites structures, s’organise encore largement avec des outils généralistes, ce qui en fait un terrain de digitalisation du tourisme.",
      offer: "Réunir cette intendance dans un seul back-office : paiements et relances, régimes, chambres et préparation du séjour, dans le respect du cadre français.",
      link: "#"
    },
    lifeclub: {
      title: "Life Club",
      category: "Sport & bien-être",
      location: "Nice, France",
      year: "2026",
      status: "Concept en développement",
      baseline: "Un club de proximité pour la santé, la longévité et la vie active.",
      description: "Concept de club de proximité consacré à la santé, à la longévité et à la vie active, qui réunit sous un même toit l’entraînement, l’évaluation, la nutrition et la récupération.",
      opportunity: "L’offre de proximité se partage entre des salles de sport centrées sur l’équipement et des praticiens de santé qui travaillent seuls. Peu de lieux réunissent l’entraînement, l’évaluation des capacités physiques, la nutrition et la récupération autour d’un même suivi.",
      offerGroups: [
        { label: "Ce que le club associe", items: ["Renforcement musculaire", "Santé fonctionnelle", "Nutrition", "Évaluation des capacités physiques", "Récupération", "Activités outdoor", "Accompagnement individuel et collectif"] }
      ],
      work: ["Conception de l’expérience membre", "Étude de l’aménagement des espaces", "Modèles d’abonnement", "Services complémentaires", "Recherche d’un emplacement à Nice"],
      next: ["Étudier la reproduction du concept dans d’autres destinations propices aux sports de plein air et au bien-être"],
      link: "#"
    },
    homgym: {
      title: "Hom Gym",
      category: "Sport & bien-être",
      location: "Nice, France",
      year: "2026",
      status: "Étude de faisabilité",
      baseline: "Des espaces sportifs privatifs, réservables à l’heure par les coachs.",
      description: "Concept d’espaces sportifs privatifs, équipés et réservables à l’heure, destinés aux coachs indépendants et à leurs clients. Le projet explore de nouveaux modèles d’exploitation des espaces de fitness, inspirés du coworking, de l’hospitalité et de la réservation à la demande.",
      opportunity: "Beaucoup de coachs indépendants manquent d’un lieu adapté pour recevoir leurs clients : les salles commerciales se prêtent mal au suivi individuel, et le domicile ou l’extérieur limitent l’équipement disponible.",
      offer: "Des studios privatifs et équipés, que le coach réserve à la séance pour y recevoir ses propres clients, sans engagement de loyer.",
      work: ["Étude du marché local", "Benchmark international", "Conception des espaces", "Définition de l’expérience utilisateur", "Modélisation économique", "Étude des équipements", "Recherche de locaux", "Analyse du potentiel de duplication"],
      next: ["Valider le modèle auprès de coachs indépendants à Nice"],
      link: "#"
    },
    muscule: {
      title: "Muscule",
      category: "Sport & bien-être · Produits digitaux",
      location: "France et Belgique",
      year: "2026",
      status: "Sur l’App Store",
      baseline: "L’application iPhone de la salle de musculation.",
      opportunity: "En salle, entre deux séries, on a une minute et les mains prises. Les carnets d’entraînement demandent trop d’écrans et trop de réglages pour ce moment-là.",
      offer: "Muscule tient la série en trois choses : une charge, des reps, un timer. Autour, 418 exercices, un score de force sur 100 qui suit la progression, et la séance résumée en une image à partager. Gratuit, sur iPhone.",
      link: "https://muscule.app",
      live: true
    },
    science: {
      title: "Essore",
      category: "Produits digitaux",
      location: "France",
      year: "2026",
      status: "En ligne",
      baseline: "Veille scientifique utile pour les praticiens.",
      opportunity: "Les praticiens manquent de temps pour suivre la littérature scientifique utile à leur métier et transformer cette veille en quelque chose de lisible, prudent et exploitable.",
      offer: "Essore transforme les publications récentes en briefs courts, prudents et actionnables. Le produit aide les praticiens à gagner du temps, rester à jour et distinguer ce qui est solide, prometteur ou encore incertain.",
      link: "https://essore.fr",
      live: true
    },
    ymmobility: {
      title: "YM Mobility at Work",
      category: "Sport & bien-être",
      location: "Paris, France",
      year: "2026",
      status: "En développement",
      baseline: "Site vitrine, coaching sportif en entreprise.",
      opportunity: "Une entreprise qui veut faire bouger ses équipes doit comprendre vite ce qu’on lui propose : le format, le cadre, le prix, et qui viendra dans ses locaux.",
      offer: "Le site de YM Mobility at Work présente les séances collectives de Yannis Martinon à Paris : functional training, running et mobilité dans les locaux de l’entreprise, encadrés par un coach. Chaque chiffre cité renvoie à sa source.",
      offerLabel: "Le site",
      link: "#",
      live: true
    },
    emmanuelle: {
      title: "Emmanuelle Benoist",
      category: "Sport & bien-être",
      location: "Nice, France",
      year: "2026",
      status: "En ligne",
      baseline: "Praticienne en santé fonctionnelle à Nice.",
      opportunity: "Fatigue persistante, troubles digestifs, sommeil perturbé, variations de poids : ces signaux ont souvent plusieurs origines qui se répondent. Regardés un par un, ils se comprennent mal.",
      offer: "Emmanuelle Benoist accompagne en prévention santé globale, santé hormonale et santé musculaire, au cabinet à Nice ou en visio. Sa démarche LIVE FULLY repose sur six piliers : milieu, nutrition et micronutrition, repos, souffle, pensées, mouvement. Le site propose un test de cinq minutes pour situer son profil. Cet accompagnement ne remplace pas un avis, un diagnostic ou un traitement médical.",
      link: "https://emmanuellebenoist.com",
      live: true
    },
    culturesante: {
      title: "Culture Santé",
      category: "Sport & bien-être · Livre",
      location: "France",
      year: "2026",
      status: "En écriture",
      baseline: "Un livre pour comprendre sa santé et agir au quotidien.",
      opportunity: "Les conseils de santé arrivent par morceaux, souvent contradictoires. Il manque un ouvrage qui dise simplement ce qu’être en bonne santé veut dire et par où commencer.",
      offer: "Culture Santé explique comment le corps répond, puis montre où agir au quotidien, sur six terrains, et comment tenir dans la durée. Un livre en six parties, nourri par la littérature scientifique et par la pratique d’Emmanuelle Benoist.",
      offerLabel: "Le livre",
      link: "#",
      live: true
    },
    askmarie: {
      title: "Ask Marie",
      category: "Produits digitaux · Loisir et divertissement",
      location: "En ligne",
      year: "2026",
      status: "En ligne",
      baseline: "Le tirage de tarot guidé par la voix de Marie.",
      opportunity: "Se faire tirer les cartes, c’est d’abord un moment avec quelqu’un. Les applications de tarot donnent un texte générique, sans voix et sans personne en face.",
      offer: "Ask Marie recrée une séance avec Marie, tireuse de cartes à Madrid. Elle parle du début à la fin : on choisit un thème, on respire, on mélange, on coupe, on choisit trois arcanes du Tarot de Marseille, puis elle les lit une à une. En espagnol et en français.",
      link: "https://ask-marie.vercel.app",
      live: true
    }
  },

  en: {
    bluehour: {
      title: "Blue Hour Outdoor Club",
      category: "Travel & Experiences",
      location: "Nice, French Riviera",
      year: "2026",
      status: "Feasibility study",
      baseline: "Premium outdoor experiences on the French Riviera.",
      description: "A premium inbound sports travel concept for French and international guests who want to discover the French Riviera through sport and the outdoors. Experiences run in small groups, are tailored to each guest and are led by qualified professionals.",
      opportunity: "Within a few dozen kilometres, the French Riviera offers renowned cycling roads, trail and hiking routes, high mountains and the sea. For visitors passing through, much of this is hard to access without knowing the routes, the guides and the logistics involved.",
      offer: "Small-group or private outings starting from a base in Nice. The concept includes the study of this venue, near the harbour or the seafront, which would serve as the starting and finishing point for every experience.",
      offerGroups: [
        { label: "Activities under study", items: ["Road cycling", "Trail running", "Running", "Hiking", "Open water swimming", "Via ferrata", "Mountain adventures"] },
        { label: "Formats under consideration", items: ["Half-day experiences", "Day trips", "Sports weekends", "Tailor-made stays", "Private experiences", "Corporate events"] }
      ],
      work: ["Competitive analysis", "Customer segment definition", "Offer and format design", "Economic and pricing model", "Cost and break-even analysis", "Study of hotel and tourism distribution channels", "Regulatory analysis", "Search for commercial premises"],
      next: ["Select the venue in Nice", "Test the first formats with a pilot group", "Clarify the regulatory framework: sports supervision and travel operator status"],
      link: "#"
    },
    goodyears: {
      title: "The Good Years",
      category: "Travel & Experiences",
      location: "Nice, France",
      year: "2026",
      status: "Concept development",
      baseline: "Helping adults live the best years of their lives.",
      description: "The Good Years explores new ways to travel, learn, meet people and take on adventures as an adult. It is aimed primarily at adults aged 35 and over, whether working professionals, parents, entrepreneurs or managers, who want to give more time to their personal projects, their passions and their life experiences.",
      opportunity: "After 35, personal projects often come after work and family. Existing offers address one thing at a time: a trip, a course, a sports club. Few of them help people see a personal project through, alongside others.",
      offer: "Experiences that combine adventure, discovery, learning, creative work, meeting people and personal challenge. The project also looks at small-group travel, immersive experiences and stays that let people discover a trade, a passion or a different way of life.",
      offerGroups: [
        { label: "Three offers under study", items: ["A members’ club with a physical space", "Adventures, expeditions and themed weekends", "Programmes and stays for companies and their leaders"] }
      ],
      work: ["Review of comparable offers and venues in France, Europe and the United States", "Definition of target audiences", "Design of the three offers"],
      next: ["Test the concept with a first group before committing to a venue"],
      link: "#"
    },
    otiumly: {
      title: "Otiumly",
      category: "Travel & Experiences · Digital Products",
      location: "France",
      year: "2026",
      status: "In progress",
      baseline: "The back office for retreats, sports camps and wellness stays.",
      description: "Otiumly is a digital solution project for organisers of retreats, sports camps and wellness stays.",
      opportunity: "Organisers of these stays run all the logistics across spreadsheets and scattered bank transfers: payment schedules, reminders, diets and allergies, room allocation, pre-stay communication. The segment is made up mostly of independents and small operators, and still relies largely on general-purpose tools, which makes it a clear case for digitising part of the tourism sector.",
      offer: "Bringing all of this into a single back office: payments and reminders, diets, rooms and stay preparation, in line with French regulations.",
      link: "#"
    },
    lifeclub: {
      title: "Life Club",
      category: "Sports & Wellness",
      location: "Nice, France",
      year: "2026",
      status: "Concept development",
      baseline: "A neighbourhood club for health, longevity and an active life.",
      description: "A neighbourhood club concept dedicated to health, longevity and active living, bringing training, assessment, nutrition and recovery under one roof.",
      opportunity: "Local options are split between gyms built around equipment and health practitioners who work on their own. Few places bring together training, physical assessment, nutrition and recovery within a single programme.",
      offerGroups: [
        { label: "What the club combines", items: ["Strength training", "Functional health", "Nutrition", "Physical capacity assessment", "Recovery", "Outdoor activities", "One-to-one and group coaching"] }
      ],
      work: ["Member experience design", "Space planning", "Membership models", "Additional services", "Search for a location in Nice"],
      next: ["Assess how the concept could be replicated in other destinations suited to outdoor sports and wellness"],
      link: "#"
    },
    homgym: {
      title: "Hom Gym",
      category: "Sports & Wellness",
      location: "Nice, France",
      year: "2026",
      status: "Feasibility study",
      baseline: "Private training spaces that coaches book by the hour.",
      description: "A concept for private, fully equipped training spaces bookable by the hour, designed for independent coaches and their clients. The project explores new ways of operating fitness spaces, drawing on coworking, hospitality and on-demand booking.",
      opportunity: "Many independent coaches lack a suitable place to see their clients: commercial gyms are poorly suited to one-to-one work, while homes and outdoor spaces limit the equipment available.",
      offer: "Private, equipped studios that coaches book per session to train their own clients, with no lease commitment.",
      work: ["Local market study", "International benchmark", "Space design", "User experience definition", "Economic modelling", "Equipment study", "Search for premises", "Assessment of replication potential"],
      next: ["Validate the model with independent coaches in Nice"],
      link: "#"
    },
    muscule: {
      title: "Muscule",
      category: "Sports & Wellness · Digital Products",
      location: "France and Belgium",
      year: "2026",
      status: "On the App Store",
      baseline: "The iPhone app for the weight room.",
      opportunity: "In the gym, between two sets, you have a minute and your hands are full. Training logs ask for too many screens and too many settings for that moment.",
      offer: "Muscule keeps a set down to three things: a load, reps, a timer. Around it, 418 exercises, a strength score out of 100 that tracks progress, and the session summed up in one image to share. Free, on iPhone.",
      link: "https://muscule.app",
      live: true
    },
    science: {
      title: "Essore",
      category: "Digital Products",
      location: "France",
      year: "2026",
      status: "Live",
      baseline: "Useful scientific intelligence for practitioners.",
      opportunity: "Practitioners lack time to follow the scientific literature that matters to them and turn it into something readable, cautious and useful.",
      offer: "Essore turns recent publications into short, cautious and actionable briefs. The product helps practitioners save time, stay up to date and distinguish what is solid, promising or still uncertain.",
      link: "https://essore.fr",
      live: true
    },
    ymmobility: {
      title: "YM Mobility at Work",
      category: "Sports & Wellness",
      location: "Paris, France",
      year: "2026",
      status: "In development",
      baseline: "Showcase website, corporate sports coaching.",
      opportunity: "A company that wants its teams to move needs to grasp the offer quickly: the format, the setting, the price, and who will come to its offices.",
      offer: "The YM Mobility at Work website presents Yannis Martinon’s group sessions in Paris: functional training, running and mobility in the company’s own offices, led by a coach. Every figure quoted links to its source.",
      offerLabel: "The website",
      link: "#",
      live: true
    },
    emmanuelle: {
      title: "Emmanuelle Benoist",
      category: "Sports & Wellness",
      location: "Nice, France",
      year: "2026",
      status: "Live",
      baseline: "Functional health practitioner in Nice.",
      opportunity: "Persistent fatigue, digestive troubles, disrupted sleep, weight changes: these signals often have several causes that feed one another. Looked at one by one, they are hard to understand.",
      offer: "Emmanuelle Benoist supports people in overall preventive health, hormonal health and muscle health, at her practice in Nice or by video call. Her LIVE FULLY approach rests on six pillars: environment, nutrition and micronutrition, rest, breath, thoughts, movement. The site offers a five-minute test to place your own profile. This support does not replace medical advice, diagnosis or treatment.",
      link: "https://emmanuellebenoist.com",
      live: true
    },
    culturesante: {
      title: "Culture Santé",
      category: "Sports & Wellness · Book",
      location: "France",
      year: "2026",
      status: "Being written",
      baseline: "A book to understand your health and act on it every day.",
      opportunity: "Health advice arrives in pieces, often contradictory. What is missing is a book that says simply what being healthy means and where to start.",
      offer: "Culture Santé explains how the body responds, then shows where to act every day, across six areas, and how to keep going over time. A book in six parts, built on the scientific literature and on Emmanuelle Benoist’s practice.",
      offerLabel: "The book",
      link: "#",
      live: true
    },
    askmarie: {
      title: "Ask Marie",
      category: "Digital Products · Leisure and entertainment",
      location: "Online",
      year: "2026",
      status: "Live",
      baseline: "A tarot reading guided by Marie’s voice.",
      opportunity: "Having your cards read is first a moment with someone. Tarot apps hand out generic text, with no voice and no one across the table.",
      offer: "Ask Marie recreates a session with Marie, a card reader in Madrid. She speaks from start to finish: you pick a theme, breathe, shuffle, cut, choose three Tarot de Marseille arcana, and she reads them one by one. In Spanish and French.",
      link: "https://ask-marie.vercel.app",
      live: true
    }
  }
};

/* ---------- Langue ---------- */

const SUPPORTED = ["fr", "en"];

function initialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (SUPPORTED.includes(fromUrl)) return fromUrl;
  let stored = null;
  try { stored = localStorage.getItem("887-lang"); } catch (e) { /* stockage indisponible */ }
  return SUPPORTED.includes(stored) ? stored : "fr";
}

let currentLang = initialLanguage();
let openProjectKey = null;

function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute("content", value);
}

function setLanguage(lang, { updateUrl = false } = {}) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  try { localStorage.setItem("887-lang", lang); } catch (e) { /* stockage indisponible */ }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value) el.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = dict[el.dataset.i18nAria];
    if (value) el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-lang-option]").forEach((el) => {
    el.classList.toggle("active", el.dataset.langOption === lang);
  });

  document.title = dict["meta.title"];
  setMeta('meta[name="description"]', dict["meta.description"]);
  setMeta('meta[property="og:title"]', dict["meta.title"]);
  setMeta('meta[property="og:description"]', dict["meta.ogDescription"]);
  setMeta('meta[property="og:locale"]', lang === "fr" ? "fr_FR" : "en_GB");
  setMeta('meta[property="og:locale:alternate"]', lang === "fr" ? "en_GB" : "fr_FR");

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    if (lang === "fr") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url.toString());
  }

  if (openProjectKey) renderProject(openProjectKey);
}

document.querySelectorAll(".lang-toggle, .mobile-lang-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    setLanguage(currentLang === "fr" ? "en" : "fr", { updateUrl: true });
  });
});

/* ---------- Apparition au défilement ---------- */

const revealEls = document.querySelectorAll("[data-reveal]");
revealEls.forEach((el) => {
  const delay = el.dataset.revealDelay;
  if (delay) el.style.setProperty("--delay", `${delay}ms`);
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Filtres des projets ---------- */

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".participation-card[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    projectCards.forEach((card) => {
      const cats = card.dataset.category.split(" ");
      const visible = filter === "all" || cats.includes(filter);
      card.classList.toggle("is-hidden", !visible);
      if (visible) card.classList.add("is-visible");
    });
  });
});

/* ---------- Fiche projet ---------- */

const modal = document.querySelector(".modal");
const modalCard = modal ? modal.querySelector(".modal-card") : null;
const modalTitle = document.getElementById("modal-title");
const modalStatus = document.getElementById("modal-status");
const modalYear = document.getElementById("modal-year");
const modalLocation = document.getElementById("modal-location");
const modalBaseline = document.getElementById("modal-baseline");
const modalCategory = document.getElementById("modal-category");
const modalBody = document.getElementById("modal-body");
const modalLink = document.getElementById("modal-link");
let lastTrigger = null;

function unlockScroll() {
  document.body.style.overflow = "";
  document.documentElement.style.overflow = "";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function section(title, ...children) {
  const wrap = el("div", "modal-section");
  wrap.appendChild(el("h3", null, title));
  children.filter(Boolean).forEach((c) => wrap.appendChild(c));
  return wrap;
}

function list(items, className = "modal-list") {
  if (!items || !items.length) return null;
  const ul = el("ul", className);
  items.forEach((item) => ul.appendChild(el("li", null, item)));
  return ul;
}

function renderProject(projectKey) {
  const dict = translations[currentLang];
  const project = (projects[currentLang] || projects.fr)[projectKey];
  if (!project) return false;

  modalTitle.textContent = project.title || "";
  modalStatus.textContent = project.status || "";
  modalLocation.textContent = project.location || "";
  modalYear.textContent = project.year || "";
  modalBaseline.textContent = project.baseline || "";
  modalCategory.textContent = project.category || "";

  modalBody.replaceChildren();
  if (project.description) {
    modalBody.appendChild(section(dict["modal.description"], el("p", null, project.description)));
  }
  if (project.opportunity) {
    modalBody.appendChild(section(dict["modal.opportunity"], el("p", null, project.opportunity)));
  }
  if (project.offer || project.offerGroups) {
    const offerTitle = project.offerLabel || (project.live ? dict["modal.offer"] : dict["modal.offerPlanned"]);
    const parts = [];
    if (project.offer) parts.push(el("p", null, project.offer));
    (project.offerGroups || []).forEach((group) => {
      parts.push(el("h4", "modal-subhead", group.label));
      parts.push(list(group.items, "modal-tags"));
    });
    modalBody.appendChild(section(offerTitle, ...parts));
  }
  if (project.work && project.work.length) {
    modalBody.appendChild(section(dict["modal.work"], list(project.work)));
  }
  if (project.next && project.next.length) {
    modalBody.appendChild(section(dict["modal.next"], list(project.next)));
  }

  const hasLink = project.link && project.link !== "#";
  modalLink.href = hasLink ? project.link : "#";
  modalLink.textContent = hasLink
    ? project.link.replace(/^https?:\/\//, "")
    : (project.live ? dict["modal.link"] : dict["modal.noLink"]);
  modalLink.classList.toggle("is-disabled", !hasLink);
  modalLink.setAttribute("aria-disabled", String(!hasLink));
  modalLink.tabIndex = hasLink ? 0 : -1;
  return true;
}

function openProject(projectKey, trigger) {
  if (!modal || !renderProject(projectKey)) {
    unlockScroll();
    return;
  }
  openProjectKey = projectKey;
  lastTrigger = trigger || null;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (modalCard) modalCard.scrollTop = 0;
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function closeModal() {
  if (!modal || !modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  openProjectKey = null;
  unlockScroll();
  if (lastTrigger) lastTrigger.focus({ preventScroll: true });
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openProject(card.dataset.project, card);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((node) => {
  node.addEventListener("click", (event) => {
    event.preventDefault();
    closeModal();
  });
});

if (modalLink) {
  modalLink.addEventListener("click", (event) => {
    if (modalLink.classList.contains("is-disabled")) event.preventDefault();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (event.key === "Tab" && modal && modal.classList.contains("is-open")) {
    const focusables = Array.from(modal.querySelectorAll("button, a[href]:not(.is-disabled)"));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

// Sécurité : si la fenêtre est masquée par un souci CSS ou JS, ne jamais laisser le défilement bloqué.
window.addEventListener("pageshow", unlockScroll);

/* ---------- Divers ---------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const orb = document.querySelector(".cursor-orb");
if (orb && window.matchMedia("(pointer: fine)").matches) {
  let orbVisible = false;
  window.addEventListener("pointermove", (event) => {
    if (!orbVisible) { orb.style.opacity = ".9"; orbVisible = true; }
    orb.style.left = `${event.clientX}px`;
    orb.style.top = `${event.clientY}px`;
  });
  window.addEventListener("pointerleave", () => { orb.style.opacity = "0"; orbVisible = false; });
}

setLanguage(currentLang);
