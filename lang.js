/* ==========================================================================
   TRADUCTION FR / EN (persistante entre les pages via localStorage)
   ========================================================================== */

const translations = {
  fr: {
    // Menu & Footer communs
    "nav.home": "Accueil",
    "nav.projects": "Projets",
    "nav.lab": "Laboratoire",
    "nav.contact": "Contact",
    "footer.legal": "Mentions légales",

    // Libellés communs pages projets
    "project.role": "RÔLE",
    "project.skills": "QUALITÉS",
    "project.tools": "OUTILS",
    "project.tool": "OUTIL",
    "project.date": "DATE",
    "project.dates": "DATES",
    "project.context": "CONTEXTES &amp; OBJECTIF",
    "project.back": "← Retour aux projets",

    // Page Accueil (index.html)
    "home.status": "Actuellement à la recherche d'un stage",
    "home.copy.p1": "De la <span class=\"text-pink\">réalisation</span> aux <span class=\"text-pink\">arts graphiques</span>, mon but est toujours le même : <span class=\"text-underline\">vous raconter des histoires grâce à mes visuels.</span>",
    "home.copy.p2": "Ce qui me passionne avant tout, c’est de <em>concevoir des esthétiques, d’imaginer et d’immerger les gens dans des univers uniques.</em> Que ce soit à travers une affiche, un dépliant print, une interface ou un court-métrage, <strong class=\"text-pink\">j’aime donner du sens aux images.</strong>",
    "home.cta.projects": "Voir mes projets",
    "home.tools.title": "LOGICIELS",
    "home.skills.title": "COMPÉTENCES",
    "home.skills.1": "Réalisation &amp; Écriture AV",
    "home.skills.2": "Illustration",
    "home.skills.3": "Identité visuelle",
    "home.skills.4": "Affiches &amp; Édition",
    "home.skills.5": "Graphisme",
    "home.education.title": "FORMATIONS",
    "home.education.1.title": "BUT MMI (Métiers du multimédia et de l’internet)",
    "home.education.1.school": "IUT de Tarbes",
    "home.education.2.title": "Bac STMG - Mention Assez Bien - Option RH",
    "home.education.2.school": "Lycée Charles Despiau, Mont-de-Marsan",

    // Page Projets (projets.html)
    "projects.title": "Projets",
    "projects.shortfilm": "COURT-METRAGE",
    "projects.poster": "Affiche Interactive",
    "projects.fanzine": "FANZINE",
    "projects.cycleup": "CYCLE' UP",
    "projects.coloring": "CARTES<br>COLORIAGE",

    // Page Contact (contact.html)
    "contact.title": "Vous voulez me contacter ?",
    "contact.name": "NOM &nbsp; PRÉNOM",
    "contact.email": "MAIL",
    "contact.message": "VOTRE DEMANDE",
    "contact.sending": "Envoi en cours...",
    "contact.success": "Merci ! Ton message a bien été envoyé.",
    "contact.error": "Oups, l'envoi a échoué. Tu peux aussi écrire à pro.mespledeanais@gmail.com.",
    "contact.network": "Erreur réseau. Réessaie ou écris à pro.mespledeanais@gmail.com.",

    // Page Laboratoire (laboratoire.html)
    "lab.title": "Laboratoire",
    "lab.caption.biches": "Biches - procreate",
    "lab.caption.portrait": "Portrait - Traditionnel",
    "lab.caption.mixed": "Mixed media resident evil - Procreate et Davinci",
    "lab.caption.tomates": "Tomates - feutres acryliques",
    "lab.caption.myrtilles": "Myrtilles - feutres acryliques",
    "lab.caption.crybaby": "Cry BABY - Aquarelle + feutres acryliques",
    "lab.caption.animations": "Animations - Procreate",
    "lab.caption.photos": "Photos - Sony coolpix",
    "lab.caption.posters": "Affiches - Affinity",

    // Page Coloriages (coloriages.html)
    "coloring.title": "COLORIAGES",
    "coloring.role.p1": "J'ai dessiné l'ensemble des éléments et motifs présents sur mes visuels, puis j'ai vectorisé certains tracés sur Illustrator avant de travailler la mise en page sur Photoshop et de réaliser des tests d'impression.",
    "coloring.skills.1": "Créativité et sens de l'illustration",
    "coloring.skills.2": "Autonomie &amp; initiative",
    "coloring.skills.3": "Expérimentation &amp; mise en page print",
    "coloring.date": "Janvier 2026",
    "coloring.hint": "Cliquer pour colorier",
    "coloring.context.p1": "Projet personnel mené pour m'entraîner au print et développer mon propre style graphique, avec l'idée d'imaginer des cartes de coloriage (par exemple à glisser dans un mail club ou à imprimer).",
    "coloring.context.p2": "L'objectif était d'explorer des univers visuels illustrés et de tester le rendu du trait et de la mise en page sur support imprimé.",
    "coloring.tool.size": "Taille",
    "coloring.tool.opacity": "Opacité",
    "coloring.tool.pencil": "Crayon",
    "coloring.tool.brush": "Pinceau",
    "coloring.tool.eraser": "Gomme",
    "coloring.tool.undo": "Annuler",
    "coloring.tool.clear": "Effacer",

    // Page Affiche Interactive (affiche-interactive.html)
    "poster.title": "AFFICHE INTERACTIVE",
    "poster.role.p1": "Les violences conjugales faites aux femmes étant au cœur de notre sujet, nous avons assuré une veille et des recherches documentaires afin de cadrer le propos avec justesse et de trouver un angle éditorial impactant. À partir de cette base, j'ai conçu l'affiche imprimée hors normes DIN (dans la limite d'un A3), en travaillant la hiérarchie de l'information, la lisibilité à distance et l'intégration naturelle du QR code. J'ai également suivi la chaîne prépresse (CMJN, fonds perdus, traits de coupe, résolution adaptée, impression laser et découpe).",
    "poster.skills.1": "Créativité",
    "poster.skills.2": "Rigueur technique (rendu du dossier d'impression …)",
    "poster.skills.3": "Capacité d'argumentation (journal de bord &amp; soutenance)",
    "poster.skills.4": "Esprit de synthèse et sens du récit visuel",
    "poster.date": "Du 30 novembre au 4 décembre 2026",
    "poster.context.p1": "Réalisée dans le cadre de la SAE 303, cette semaine en binôme avait pour objectif de concevoir une <strong>affiche physique interactive</strong> sur un sujet carte blanche.",
    "poster.context.p2": "Le projet crée un pont transmédia entre le print et le numérique : l'affiche capte l'attention dans l'espace physique, tandis qu'un <strong>QR code</strong> intégré prolonge l'expérience sur mobile pour explorer, filtrer ou interroger les données liées au message.",
    "poster.context.p3": "Avec ma binôme nous avons décidée de créer une affiche ciblant les violences conjugales, notamment celles faites aux femmes.",
    "poster.animation.heading": "Visuels pour créer l'animation",

    // Page Court-Métrage (court-metrage.html)
    "shortfilm.title": "COURT - MÉTRAGE",
    "shortfilm.role.p1": "J'ai assuré la réalisation complète du film en rédigeant le synopsis, la note d'intention, le scénario et le découpage technique.",
    "shortfilm.role.p2": "Le jour du tournage, une panne du matériel caméra nous a contraints à revoir nos plans dans l'urgence : j'ai pris la décision de basculer sur un tournage à l'iPhone et d'adapter immédiatement le scénario pour le rendre réalisable dans le temps imparti.",
    "shortfilm.role.p3": "Une fois les rushes en boîte, j'ai pris en charge le montage et l'étalonnage sous DaVinci Resolve.",
    "shortfilm.skills.1": "Autonomie &amp; prise d'initiative",
    "shortfilm.skills.2": "Adaptabilité sous pression",
    "shortfilm.skills.3": "Gestion de projet",
    "shortfilm.date": "Fin mai 2026",
    "shortfilm.context.p1": "Dans le cadre de mon cours d'audiovisuel, j'ai dû concevoir et réaliser un court-métrage d'une durée minimale de trois minutes autour du thème imposé : « Entre les lignes ».",
    "shortfilm.context.p2": "L'objectif était de mener à bien l'intégralité de la chaîne de production cinématographique, de l'écriture initiale jusqu'à la post-production, tout en respectant un calendrier de rendu très serré.",

    // Page Cycle'up (cycle-up.html)
    "cycleup.title": "CYCLE'UP",
    "cycleup.role.p1": "Au sein du pôle Direction Artistique, j'ai participé à la création de l'identité de marque de Cycle'Up. J'ai d'abord mené des recherches visuelles et réalisé des moodboards pour définir l'univers graphique, les couleurs et le logo. Dès le premier jour, j'ai dessiné des croquis que nous avons ensuite numérisés et vectorisés sur Illustrator. Suite aux retours des enseignants, nous avons conçu plusieurs déclinaisons jusqu'à la validation finale.",
    "cycleup.role.p2": "Durant la deuxième semaine, nous avons réalisé le design d'habillage de la Rosalie ainsi que ses mockups de mise en situation. En parallèle, j'ai appliqué notre charte graphique sur la maquette interactive sous Figma.",
    "cycleup.skills.1": "Créativité",
    "cycleup.skills.2": "Respect d'un cahier des charges",
    "cycleup.skills.3": "Adaptabilité aux critères d'un client",
    "cycleup.skills.4": "Travail en équipe pluridisciplinaire",
    "cycleup.date": "Du 2 au 13 novembre 2026",
    "cycleup.press.caption": "Article sur Cycle'up ayant apparue sur le journal (Midi-Pyrénées et Espagne) — cliquer pour lire l'article",
    "cycleup.context.p1": "Réalisé dans le cadre d'une SAE (Situation d'Apprentissage et d'Évaluation) en équipe de 5 personnes. Structurée en trois pôles : direction artistique, communication et développement web. Ce projet portait sur Cycle'Up, une initiative autour des mobilités douces et responsables.",
    "cycleup.context.p2": "Notre objectif était de concevoir l'identité visuelle complète du projet ainsi que l'expérience utilisateur (UX/UI) d'un site web dédié à la concertation citoyenne, tout en imaginant l'habillage graphique d'une Rosalie.",
    "cycleup.logos.title": "Déclinaisons du logo Cycle'up",

    // Page Fanzine (fanzine.html)
    "fanzine.title": "FANZINE",
    "fanzine.role.p1": "J'ai réalisé les recherches documentaires et éditoriales pour rédiger les textes, puis sélectionné et détouré les visuels afin de construire l'univers graphique et la mise en page du fanzine.",
    "fanzine.skills.1": "Recherche documentaire et synthèse",
    "fanzine.skills.2": "Sens de l'édition et de la mise en page",
    "fanzine.skills.3": "Créativité",
    "fanzine.date": "Février 2026",
    "fanzine.context.p1": "Dans le cadre d'un cours de design graphique, nous devions concevoir un fanzine destiné à promouvoir un événement sur sa quatrième de couverture (le dos), avec un thème libre et une mise en page obligatoire sous InDesign.",
    "fanzine.context.p2": "J'ai choisi de centrer mon fanzine sur <strong>Bad Bunny</strong>, en lien avec son album <em>Debí Tirar Más Fotos</em>, sa performance à la mi-temps du Super Bowl et les enjeux culturels et géopolitiques liés à Porto Rico et en Amérique en générale.",
    "fanzine.hint": "Cliquez sur l'image pour en voir plus",
    "fanzine.close": "Fermer ✕",
    "fanzine.prev": "Précédent",
    "fanzine.next": "Suivant",

    // Page Mentions légales (mentions-legales.html)
    "legal.title": "Mentions légales",
    "legal.subtitle": "Informations réglementaires du portfolio",
    "legal.general.title": "Informations Générales",
    "legal.general.p1": "Ce site est un portfolio personnel présentant les projets et travaux d'études réalisés par <strong>Anaïs Mesplède</strong> dans le cadre personnel et de sa formation en BUT Métiers du Multimédia et de l'Internet (MMI).",
    "legal.general.owner": "<strong>Responsable de la publication :</strong> Anaïs Mesplède",
    "legal.general.location": "Nouvelle-Aquitaine / Occitanie, France",
    "legal.general.host": "<strong>Hébergeur :</strong> [À compléter — nom, adresse et téléphone de l'hébergeur]",
    "legal.ip.title": "Propriété Intellectuelle",
    "legal.ip.p1": "L’ensemble des contenus présents sur ce site (textes, images, vidéos, graphismes, logos, etc.) sont la propriété exclusive de Anaïs Mesplède, sauf mention contraire explicite. Toute reproduction, distribution ou utilisation des éléments du site sans autorisation préalable est strictement interdite.",
    "legal.ip.p2": "Certaines images ou ressources présentées dans les sections Projets ou Laboratoire peuvent être inspirées de films ou séries. Ces visuels sont élaborés à des fins artistiques et non commerciales.",
    "legal.credits.title": "Crédits visuels",
    "legal.credits.p1": "Certaines images utilisées sur ce site proviennent de Pinterest et sont utilisées uniquement à des fins illustratives et non commerciales. Tous les droits appartiennent à leurs auteurs respectifs.",
    "legal.privacy.title": "Protection des Données Personnelles",
    "legal.privacy.p1": "Ce site ne collecte pas de données personnelles sans le consentement de l’utilisateur. Si vous décidez de me contacter via l’adresse e-mail indiquée, vos informations ne seront utilisées qu’aux fins de vous répondre.",
    "legal.privacy.p2": "Pour toute question ou demande relative à vos données personnelles, vous pouvez me contacter à l’adresse suivante : <a class=\"legal-link\" href=\"mailto:pro.mespledeanais@gmail.com\">pro.mespledeanais@gmail.com</a>",
    "legal.terms.title": "Conditions d'Utilisation",
    "legal.terms.p1": "L’accès et l’utilisation de ce site impliquent l’acceptation pleine et entière des présentes mentions légales. Les utilisateurs s’engagent à ne pas utiliser ce site à des fins illégales ou nuisibles.",
    "legal.liability.title": "Limitation de Responsabilité",
    "legal.liability.p1": "Je m’efforce de fournir des informations exactes et à jour sur ce site, mais ne saurais être tenu responsable des erreurs ou omissions. Les liens externes présents sur ce site ne sont pas sous ma responsabilité.",
    "legal.liability.p2": "Le propriétaire du site ne pourra être tenu responsable des dommages directs ou indirects résultant de l’utilisation de ce site ou de l’impossibilité d’y accéder.",
    "legal.liability.p3": "Ce site peut contenir des liens vers des sites externes. Le propriétaire décline toute responsabilité quant au contenu de ces sites tiers.",
    "legal.cookies.title": "Cookies",
    "legal.cookies.p1": "Ce site peut utiliser des cookies pour améliorer votre expérience utilisateur. Vous avez la possibilité de désactiver les cookies via les paramètres de votre navigateur.",
    "legal.cookies.p2": "Aucun cookie ne sera utilisé pour collecter des informations personnelles sans votre consentement explicite.",
    "legal.contact.title": "Contact",
    "legal.contact.p1": "Pour toute demande relative à ce site ou signalement de contenu inapproprié",
    "legal.contact.p2": "Veuillez me contacter à l'adresse suivante :",
    "legal.changes.title": "Modifications",
    "legal.changes.p1": "Ces mentions légales peuvent être modifiées à tout moment et sans préavis. Il est conseillé de les consulter régulièrement."
  },
  en: {
    // Menu & Footer communs
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.lab": "Lab",
    "nav.contact": "Contact",
    "footer.legal": "Legal notice",

    // Libellés communs pages projets
    "project.role": "ROLE",
    "project.skills": "SKILLS",
    "project.tools": "TOOLS",
    "project.tool": "TOOL",
    "project.date": "DATE",
    "project.dates": "DATES",
    "project.context": "CONTEXT &amp; GOAL",
    "project.back": "← Back to projects",

    // Page Accueil (index.html)
    "home.status": "Currently looking for an internship",
    "home.copy.p1": "From <span class=\"text-pink\">filmmaking</span> to <span class=\"text-pink\">graphic arts</span>, my goal is always the same: <span class=\"text-underline\">to tell you stories through my visuals.</span>",
    "home.copy.p2": "What I am most passionate about is <em>crafting aesthetics, imagining, and immersing people in unique worlds.</em> Whether through a poster, a printed leaflet, an interface, or a short film, <strong class=\"text-pink\">I love giving meaning to images.</strong>",
    "home.cta.projects": "View my projects",
    "home.tools.title": "SOFTWARE",
    "home.skills.title": "SKILLS",
    "home.skills.1": "Directing &amp; AV Writing",
    "home.skills.2": "Illustration",
    "home.skills.3": "Visual Identity",
    "home.skills.4": "Posters &amp; Publishing",
    "home.skills.5": "Graphic Design",
    "home.education.title": "EDUCATION",
    "home.education.1.title": "BUT MMI (Multimedia and Internet Professions)",
    "home.education.1.school": "IUT de Tarbes",
    "home.education.2.title": "French Baccalaureate STMG (With Honors) - HR Option",
    "home.education.2.school": "Lycée Charles Despiau, Mont-de-Marsan",

    // Page Projets (projets.html)
    "projects.title": "Projects",
    "projects.shortfilm": "SHORT FILM",
    "projects.poster": "Interactive Poster",
    "projects.fanzine": "FANZINE",
    "projects.cycleup": "CYCLE' UP",
    "projects.coloring": "COLORING<br>CARDS",

    // Page Contact (contact.html)
    "contact.title": "Want to get in touch?",
    "contact.name": "FULL NAME",
    "contact.email": "EMAIL",
    "contact.message": "YOUR MESSAGE",
    "contact.sending": "Sending...",
    "contact.success": "Thank you! Your message has been sent.",
    "contact.error": "Oops, something went wrong. You can also email pro.mespledeanais@gmail.com.",
    "contact.network": "Network error. Please try again or email pro.mespledeanais@gmail.com.",

    // Page Laboratoire (laboratoire.html)
    "lab.title": "Lab",
    "lab.caption.biches": "Deer - Procreate",
    "lab.caption.portrait": "Portrait - Traditional",
    "lab.caption.mixed": "Resident Evil mixed media - Procreate & DaVinci",
    "lab.caption.tomates": "Tomatoes - Acrylic markers",
    "lab.caption.myrtilles": "Blueberries - Acrylic markers",
    "lab.caption.crybaby": "Cry BABY - Watercolor + acrylic markers",
    "lab.caption.animations": "Animations - Procreate",
    "lab.caption.photos": "Photos - Sony Coolpix",
    "lab.caption.posters": "Posters - Affinity",

    // Page Coloriages (coloriages.html)
    "coloring.title": "COLORING CARDS",
    "coloring.role.p1": "I drew all the elements and patterns featured on my visuals, then vectorized some of the linework in Illustrator before working on the layout in Photoshop and running print tests.",
    "coloring.skills.1": "Creativity and illustration skills",
    "coloring.skills.2": "Autonomy &amp; initiative",
    "coloring.skills.3": "Experimentation &amp; print layout",
    "coloring.date": "January 2026",
    "coloring.hint": "Click to color",
    "coloring.context.p1": "A personal project carried out to practice print design and develop my own graphic style, with the idea of creating coloring cards (for example, to slip into a mail club or print at home).",
    "coloring.context.p2": "The goal was to explore illustrated visual worlds and test how the linework and layout rendered in print.",
    "coloring.tool.size": "Size",
    "coloring.tool.opacity": "Opacity",
    "coloring.tool.pencil": "Pencil",
    "coloring.tool.brush": "Brush",
    "coloring.tool.eraser": "Eraser",
    "coloring.tool.undo": "Undo",
    "coloring.tool.clear": "Clear",

    // Page Affiche Interactive (affiche-interactive.html)
    "poster.title": "INTERACTIVE POSTER",
    "poster.role.p1": "With domestic violence against women at the heart of our topic, we conducted research and monitoring to frame the message accurately and find an impactful editorial angle. Based on this, I designed the non-standard DIN printed poster (within A3 limits), focusing on information hierarchy, readability from a distance, and a seamless QR code integration. I also handled the prepress workflow (CMYK, bleeds, crop marks, suitable resolution, laser printing, and trimming).",
    "poster.skills.1": "Creativity",
    "poster.skills.2": "Technical rigor (print-ready file delivery…)",
    "poster.skills.3": "Argumentation skills (logbook &amp; presentation)",
    "poster.skills.4": "Synthesis and visual storytelling",
    "poster.date": "November 30 to December 4, 2026",
    "poster.context.p1": "Created as part of SAE 303, this week-long pair project aimed to design an <strong>interactive physical poster</strong> on an open-ended topic.",
    "poster.context.p2": "The project builds a transmedia bridge between print and digital: the poster catches attention in physical space, while an integrated <strong>QR code</strong> extends the experience on mobile to explore, filter, or question the data tied to the message.",
    "poster.context.p3": "With my partner, we decided to create a poster addressing domestic violence, particularly against women.",
    "poster.animation.heading": "Visuals used to create the animation",

    // Page Court-Métrage (court-metrage.html)
    "shortfilm.title": "SHORT FILM",
    "shortfilm.role.p1": "I handled the complete directing of the film by writing the synopsis, director's statement, screenplay, and shot list.",
    "shortfilm.role.p2": "On the day of the shoot, a camera equipment failure forced us to rethink our plans urgently: I made the decision to switch to shooting on an iPhone and immediately adapted the script so it could be completed within the allotted time.",
    "shortfilm.role.p3": "Once the footage was wrapped, I took care of editing and color grading in DaVinci Resolve.",
    "shortfilm.skills.1": "Autonomy &amp; initiative",
    "shortfilm.skills.2": "Adaptability under pressure",
    "shortfilm.skills.3": "Project management",
    "shortfilm.date": "Late May 2026",
    "shortfilm.context.p1": "As part of my audiovisual course, I had to design and direct a short film of at least three minutes around the given theme: 'Between the lines'.",
    "shortfilm.context.p2": "The goal was to carry out the entire filmmaking pipeline, from initial writing to post-production, while meeting a very tight deadline.",

    // Page Cycle'up (cycle-up.html)
    "cycleup.title": "CYCLE'UP",
    "cycleup.role.p1": "Within the Art Direction team, I contributed to creating the Cycle'Up brand identity. I first conducted visual research and created moodboards to define the graphic universe, color palette, and logo. From day one, I drew sketches that we then digitized and vectorized in Illustrator. Following feedback from our instructors, we created several variations until final approval.",
    "cycleup.role.p2": "During the second week, we designed the wrapping for the Rosalie quadricycle along with its contextual mockups. In parallel, I applied our brand guidelines to the interactive prototype in Figma.",
    "cycleup.skills.1": "Creativity",
    "cycleup.skills.2": "Following a creative brief",
    "cycleup.skills.3": "Adapting to client criteria",
    "cycleup.skills.4": "Multidisciplinary teamwork",
    "cycleup.date": "November 2 to 13, 2026",
    "cycleup.press.caption": "Press article about Cycle'up featured in the newspaper (Midi-Pyrénées and Spain) — click to read",
    "cycleup.context.p1": "Completed as part of a 5-person SAE (Learning and Assessment Situation), organized into three teams: art direction, communication, and web development. The project focused on Cycle'Up, an initiative centered on soft and responsible mobility.",
    "cycleup.context.p2": "Our goal was to design the full visual identity and the UX/UI of a website dedicated to citizen consultation, while also creating the graphic wrap for a Rosalie.",
    "cycleup.logos.title": "Cycle'up Logo Variations",

    // Page Fanzine (fanzine.html)
    "fanzine.title": "FANZINE",
    "fanzine.role.p1": "I conducted documentary and editorial research to write the texts, then selected and cut out the visuals to build the graphic universe and layout of the fanzine.",
    "fanzine.skills.1": "Research and synthesis",
    "fanzine.skills.2": "Editorial design and layout sense",
    "fanzine.skills.3": "Creativity",
    "fanzine.date": "February 2026",
    "fanzine.context.p1": "For a graphic design course, we had to design a fanzine promoting an event on its back cover, with a free theme and a required layout in InDesign.",
    "fanzine.context.p2": "I chose to focus my fanzine on <strong>Bad Bunny</strong>, tying into his album <em>Debí Tirar Más Fotos</em>, his Super Bowl halftime performance, and the cultural and geopolitical issues surrounding Puerto Rico and the Americas.",
    "fanzine.hint": "Click on the image to see more",
    "fanzine.close": "Close ✕",
    "fanzine.prev": "Previous",
    "fanzine.next": "Next",

    // Page Mentions légales (mentions-legales.html)
    "legal.title": "Legal notice",
    "legal.subtitle": "Regulatory information for the portfolio",
    "legal.general.title": "General Information",
    "legal.general.p1": "This website is a personal portfolio showcasing projects and coursework created by <strong>Anaïs Mesplède</strong> as part of her personal work and her BUT MMI (Multimedia and Internet Professions) degree.",
    "legal.general.owner": "<strong>Publication Manager:</strong> Anaïs Mesplède",
    "legal.general.location": "Nouvelle-Aquitaine / Occitanie, France",
    "legal.general.host": "<strong>Hosting provider:</strong> [To be completed — name, address, and phone number]",
    "legal.ip.title": "Intellectual Property",
    "legal.ip.p1": "All content on this site (texts, images, videos, graphics, logos, etc.) is the exclusive property of Anaïs Mesplède, unless explicitly stated otherwise. Any reproduction, distribution, or use without prior permission is strictly prohibited.",
    "legal.ip.p2": "Some images or resources presented in the Projects or Lab sections may be inspired by films or series. These visuals are created for artistic and non-commercial purposes.",
    "legal.credits.title": "Visual Credits",
    "legal.credits.p1": "Some images used on this site come from Pinterest and are used solely for illustrative and non-commercial purposes. All rights belong to their respective authors.",
    "legal.privacy.title": "Personal Data Protection",
    "legal.privacy.p1": "This site does not collect personal data without the user's consent. If you choose to contact me via the email address provided, your information will only be used to reply to you.",
    "legal.privacy.p2": "For any question or request regarding your personal data, you can contact me at: <a class=\"legal-link\" href=\"mailto:pro.mespledeanais@gmail.com\">pro.mespledeanais@gmail.com</a>",
    "legal.terms.title": "Terms of Use",
    "legal.terms.p1": "Accessing and using this site implies full acceptance of these legal notices. Users agree not to use this site for illegal or harmful purposes.",
    "legal.liability.title": "Limitation of Liability",
    "legal.liability.p1": "I strive to provide accurate and up-to-date information on this site, but cannot be held responsible for errors or omissions. External links on this site are not under my responsibility.",
    "legal.liability.p2": "The site owner cannot be held liable for any direct or indirect damages resulting from the use of this site or the inability to access it.",
    "legal.liability.p3": "This site may contain links to external websites. The owner disclaims all responsibility for the content of these third-party sites.",
    "legal.cookies.title": "Cookies",
    "legal.cookies.p1": "This site may use cookies to improve your user experience. You can disable cookies through your browser settings.",
    "legal.cookies.p2": "No cookie will be used to collect personal information without your explicit consent.",
    "legal.contact.title": "Contact",
    "legal.contact.p1": "For any inquiry regarding this site or to report inappropriate content",
    "legal.contact.p2": "Please contact me at the following address:",
    "legal.changes.title": "Changes",
    "legal.changes.p1": "These legal notices may be modified at any time without notice. It is advisable to consult them regularly."
  }
};

function getCurrentLang() {
  return localStorage.getItem("portfolioLang") || "fr";
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations.fr;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // 1. Changement automatique du drapeau
  const langBtn = document.querySelector(".lang-btn");
  if (langBtn) {
    const label = lang === "fr" ? "Switch to English" : "Passer en français";
    langBtn.setAttribute("aria-label", label);
    langBtn.setAttribute("title", label);
    langBtn.classList.toggle("is-en", lang === "en");

    const flagImg = langBtn.querySelector("img");
    if (flagImg) {
      if (lang === "en") {
        flagImg.src = "element svg/drapeaufr.svg"; // <-- vérifie le nom exact
        flagImg.alt = "Passer en français";
      } else {
        flagImg.src = "element svg/drapeau en menue.svg";
        flagImg.alt = "Switch to English";
      }
    }
  }

  // 2. Changement automatique du bouton Envoyer (page Contact)
  const submitBtn = document.getElementById("contactSubmit");
  if (submitBtn) {
    submitBtn.setAttribute(
      "aria-label",
      lang === "en" ? "Send message" : "Envoyer le message"
    );

    const imgDefault = submitBtn.querySelector(".contact-submit__img--default");
    const imgHover = submitBtn.querySelector(".contact-submit__img--hover");

    if (imgDefault && imgHover) {
      if (lang === "en") {
        imgDefault.src = "element svg/SUBMIT2.svg"; // <-- mets le vrai nom
        imgHover.src = "element svg/submit1.svg";   // <-- mets le vrai nom
      } else {
        imgDefault.src = "element svg/bouton envoyer 1 contact.svg";
        imgHover.src = "element svg/bouton envoyer 2 contact.svg";
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(getCurrentLang());

  const langBtn = document.querySelector(".lang-btn");
  langBtn?.addEventListener("click", () => {
    const nextLang = getCurrentLang() === "fr" ? "en" : "fr";
    localStorage.setItem("portfolioLang", nextLang);
    applyLanguage(nextLang);
  });
});