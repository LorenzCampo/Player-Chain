// =================== INIZIO CONFIGURAZIONE ===================
// Qui inserisci tutti i giocatori dei vari campionati
const players = {
  serieA: [
    // Atalanta.
    "Carnesecchi",
    "Rossi",
    "Sportiello",
    "Ahanor",
    "Bellanova",
    "Bernasconi",
    "Djimsiti",
    "Hien",
    "Kolasinac",
    "Kossounou",
    "Scalvini",
    "Zappacosta",
    "Brescianini",
    "De Roon",
    "Ederson",
    "Maldini",
    "Musah",
    "Pasalic",
    "Samardzic",
    "Zalewski",
    "De Ketelaere",
    "Krstovic",
    "Lookman",
    "Scamacca",
    "Sulemana",

    // Bologna.
    "Pessina",  
    "Ravaglia",
    "Skorupski",  
    "Casale",
    "De Silvestri",
    "Heggem",
    "Holm", 
    "Lucumi",
    "Lykogiannis", 
    "Miranda",
    "Vitik",  
    "Zortea",
    "Bernardeschi",
    "Fabbian",
    "Ferguson",  
    "Freuler",
    "Moro",
    "Odgaard",
    "Orsolini",   
    "Pobega",
    "Rowe",
    "Sulemana",
    "Cambiaghi",  
    "Castro",
    "Dallinga", 
    "Dominguez",
    "Immobile",

    // Cagliari.
    "Caprile",   
    "Ciocci",
    "Radunovic",   
    "Di Pardo",
    "Idrissi",
    "Luperto",
    "Mina",  
    "Obert",
    "Palestra",  
    "Rodriguez",
    "Zappa",   
    "Zè Pedro", "Ze Pedro",
    "Adopo",   
    "Deiola",
    "Felici",    
    "Folorunsho",
    "Gaetano",
    "Liteta",
    "Mazzitelli",  
    "Prati",
    "Rog",    
    "Belotti",
    "Borrelli", 
    "Esposito",
    "Kilicsoy",   
    "Luvumbo",
    "Pavoletti",   

    // Como.
    "Butez",  
    "Cavlina",
    "Vigorito",    
    "Diego Carlos", "Carlos",
    "Dossena",   
    "Goldaniga",
    "Kempf",   
    "Moreno",
    "Posch",    
    "Ramon",
    "Smolcic",
    "Valle",
    "Van Der Brempt",    
    "Vojvoda",
    "Baturina",    
    "Caqueret",
    "Da Cunha",
    "Paz",
    "Perrone",    
    "Sergi Roberto", "Roberto",
    "Addai",    
    "Diao",
    "Douvikas",   
    "Kuhn",
    "Morata",  
    "Rodriguez",

    // Cremonese.
    "Audero",    
    "Nava",
    "Silvestri",   
    "Barbieri",
    "Baschirotto",   
    "Bianchetti",
    "Ceccherini",    
    "Faye",
    "Floriani Mussolini", "Floriani", "Mussolini",    
    "Folino",
    "Pezzella",   
    "Sernicola",
    "Teracciano",
    "Bondo",
    "Collocolo",  
    "Grassi",
    "Payero",
    "Sarmiento",
    "Valoti",
    "Vandeputte",
    "Vazquez",    
    "Zerbin",
    "Bonazzoli",  
    "De Luca",
    "Johnsen",    
    "Moumbagna",
    "Okereke",    
    "Sanabria",
    "Vardy", 

    // Fiorentina.
    "De Gea",    
    "Lezzerini",
    "Martinelli",    
    "Comuzzo",
    "Dodo",  
    "Foritni",
    "Gosens",   
    "Kouadio",
    "Lamptey",  
    "Mari",
    "Parisi", 
    "Pongracic",
    "Ranieri",
    "Viti",
    "Fagioli",   
    "Fazzini",
    "Gudmundsson",
    "Mandragora",
    "Ndour",   
    "Nicolussi Caviglia", "Nicolussi", "Caviglia",
    "Richardson",
    "Sabiri",
    "Sohm",
    "Dzeko",
    "Kean",   
    "Piccoli",

    // Genoa.
    "Leali",   
    "Siegrist",
    "Sommariva",    
    "Marcandalli",
    "Martin",    
    "Norton-Cuffy", "Norton Cuffy",
    "Ostigard",
    "Otoa",
    "Sabelli",  
    "Vasquez",
    "Carboni",  
    "Cornet",
    "Cuenca", 
    "Ellertson",
    "Frendrup",    
    "Gronbaek", "Grønbæk",
    "Malinovski",
    "Masini",
    "Messias", 
    "Onana",
    "Stanciu",   
    "Thorsby",
    "Venturino",    
    "Colombo",
    "Ekhator",  
    "Ekuban",
    "Vitinha", 

    // Inter.
    "Calligaris",   
    "Di Gennaro",
    "Martinez", 
    "Sommer",
    "Acerbi",   
    "Akanji",
    "Bastoni",   
    "Bisseck",
    "Carlos Augusto", "Augusto",    
    "Darmian",
    "De Vrij",   
    "Dimarco",
    "Dumfries",
    "Palacios",  
    "Barella",
    "Calhanoglu", 
    "Diouf",
    "Frattesi",   
    "Luis Henrique", "Henrique",
    "Mkhitaryan", 
    "Sucic",
    "Zielinski",
    "Bonny",
    "Esposito",  
    "Martinez",
    "Thuram",    

    // Juventus.
    "Di Gregorio",
    "Perin",
    "Pinsoglio",
    "Bremer",
    "Cabal",
    "Cambiaso",
    "Gatti",
    "Joao Mario", "João Mario", "João Mário", "Mario",
    "Kalulu",
    "Kelly",
    "Rouhi",
    "Rugani",
    "Adzic",
    "Conceicao", "Conceição", "Conceiçao", "Conceicão",
    "Koopmeiners",
    "Kostic",
    "Locatelli",
    "Mckennie",
    "Thuram",
    "Zhegrova",
    "David",
    "Milik",
    "Openda",
    "Vlahovic",
    "Yildiz",

    // Lazio. 
    "Furlanetto",
    "Mandas",    
    "Provedel",
    "Gigot",    
    "Gila",
    "Hysaj",    
    "Lazzari",
    "Marusic",  
    "Patric",
    "Pellegrini",  
    "Provstgaard",
    "Romagnoli",
    "Tavares",
    "Basic",
    "Belahyane",
    "Cataldi", 
    "Dele-Bashiru", "Dele Bashiru",
    "Guendouzi", 
    "Isaksen",
    "Rovella",    
    "Vecino",
    "Zaccagni",  
    "Cancellieri",
    "Castellanos",   
    "Dia",
    "Noslin",    
    "Pedro",

    // Lecce.
    "Corvi",
    "Rinaldi",
    "Suzuki",
    "Britshgi",
    "Circati",
    "DelPrato",
    "Lovik",
    "Ndiaye",
    "Troilo",
    "Valenti",
    "Valeri",
    "Bernabe",
    "Cremaschi",
    "Estevez",
    "Hernani",
    "Keita",
    "Ondrejka",
    "Ordonez",
    "Oristanio",
    "Sorensen", "Sørensen",
    "Almqvist",
    "Benedyczak",
    "Cutrone",
    "Djuric",
    "Frigan",
    "Pellegrino",

    // Milan.
    "Maignan",  
    "Terracciano",
    "Torriani",  
    "Athekame",
    "Bartesaghi",    
    "De Winter",
    "Estupinan", "Estupiñán", "Estupiñan", "Estupinán", "Estupiñán",  
    "Gabbia",
    "Odogu",    
    "Pavlovic",
    "Tomori", 
    "Fofana",
    "Jashari",    
    "Loftus-Cheek", "Loftus Cheek", "Loftus", "Cheek",
    "Modric",   
    "Pulisic",
    "Rabiot",
    "Ricci",
    "Saelemaekers", 
    "Balentien",
    "Gimenez",    
    "Leao", "Leão",
    "Nkunku",
   
    // Napoli.
    "Contini",
    "Ferrante",
    "Meret",
    "Milinkovic-Savic", "Milinkovic Savic",
    "Beukema",
    "Buongiorno",
    "Di Lorenzo",
    "Gutierrez",
    "Juan Jesus", "Jesus",
    "Marianucci",
    "Mazzocchi",
    "Olivera",
    "Rrahmani",
    "Spinazzola",
    "De Bruyne",
    "Elmas", 
    "Gilmour",
    "Lobotka",
    "McTominay",
    "Neres",
    "Politano",
    "Vergara",
    "Zambo Anguissa", "Zambo", "Anguissa",
    "Ambrosino",
    "Hojlund",
    "Lang",
    "Lucca",
    "Lukaku",
    
    // Parma.
    "Benedyczak",
    "Circati",
    "Bonny",
    "Balogh",
    "Camara",
    "Valeri",
    "Charpentier",
    "Leoni",
    "Valenti",
    "Keita",
    "Kowalski",
    "Estevez",
    "Sohm",
    "Coulibaly",
    "Osorio",
    "Bernabe",
    "Mohamed",
    "Hainaut",
    "Man",
    "Corvi",
    "Delprato",
    "Di Chiara",
    "Hernani",
    "Chichizola",
    "Moretta",
    "Cancellieri",
    "Almqvist",
    "Mihaila",
    "Cyprien",
    "Suzuki",

    // Pisa.
    "Nicolas",
    "Scuffet",
    "Semper",
    "Albiol",
    "Angori",
    "Bonfanti",
    "Calabresi",
    "Canestrelli",
    "Caracciolo",
    "Coppola",
    "Cuadrado",
    "Denoon",
    "Esteves",
    "Mateus Lusuardi", "Mateus", "Lusuardi",
    "Mbambi",
    "Aebischer",
    "Akinsanmiro",
    "Hojholt",
    "Leris",
    "Lorran",
    "Marin",
    "Piccinini",
    "Stengs",
    "Toure", "Tourè",
    "Tramoni",
    "Vural",
    "Buffon",
    "Meister",
    "Moreo",
    "Nzola",

    // Roma.
    "Gollini",
    "Svilar",
    "Vasquez",
    "Zelezny",
    "Angelino", "Angeliño",
    "Celik",
    "Ghilardi",
    "Hermoso",
    "Mancini",
    "N’Dicka", "Ndicka", "N Dicka",
    "Rensch",
    "Tsimikas",
    "Wesley",
    "Ziolkowski",
    "Bailey",
    "Baldanzi",
    "Cristante",
    "El Aynaoui", "Elaynaoui",
    "El Shaarawy", "Elshaarawy",
    "Kone", "Konè",
    "Pellegrini",
    "Pisilli",
    "Arena",
    "Dovbyk",
    "Dybala",
    "Ferguson",
    "Soule", 

    // Sassuolo.
    "Muric",
    "Satalino",
    "Turati",
    "Cande", 
    "Coulibaly",
    "Doig",
    "Idzes",
    "Muharemovic",
    "Odenthal",
    "Paz",
    "Pieragnolo",
    "Romagna",
    "Walukiewicz",
    "Boloca",
    "Fadera",
    "Iannoni",
    "Kone", 
    "Lipani",
    "Matic",
    "Thorstvedt",
    "Volpato",
    "Vranckx",
    "Berardi",
    "Cheddira",
    "Lauriente",
    "Moro",
    "Pierini",
    "Pinamonti",
    "Skjellerup",

    // Torino.
    "Israel",
    "Paleari",
    "Popa",
    "Biraghi",
    "Coco",
    "Dembele",
    "Ismajli",
    "Lazaro",
    "Maripan",
    "Masina",
    "Nkounkou",
    "Pedersen",
    "Schuurs",
    "Anjorin",
    "Asllani",
    "Casadei",
    "Gineitis",
    "Ilic",
    "Ilkhan",
    "Tameze",
    "Vlasic",
    "Aboukhlal",
    "Adams",
    "Ngonge",
    "Njie",
    "Simeone",
    "Zapata",

    // Udinese.
    "Nunziate",
    "Okoye",
    "Padelli",
    "Sava",
    "Bertola",
    "Ehizibue",
    "Goglichidze",
    "Kabasele",
    "Kamara",
    "Kristensen",
    "Palma",
    "Rui Modesto", "Rui", "Modesto",
    "Solet",
    "Zanoli",
    "Zemura",
    "Atta",
    "Ekkelenkamp",
    "Karlstrom",
    "Lovric",
    "Miller",
    "Piotrowski",
    "Zaniolo",
    "Zarranga",
    "Bayo",
    "Bravo",
    "Buksa",
    "Davis",
    "Gueye",

    // Hellas Verona.
    "Montipo",
    "Perilli",
    "Toniolo",
    "Belghali",
    "Bella-Kotchap", "Bella Kotchap",
    "Bradaric",
    "Cham",
    "Ebosse",
    "Frese",
    "Nelsson",
    "Oyegoke",
    "Slotsager",
    "Unai Nunez", "Unai", "Nunez", "Núñez", "Nuñez", "Unai Núñez",
    "Valentini",
    "Akpa Akpro", "Akpa", "Akpro",
    "Al-Musrati", "Al Musrati", "AlMusrati",
    "Bernede",
    "Gagliardini",
    "Harroui",
    "Kastanos",
    "Niasse",
    "Santiago",
    "Serdar",
    "Suslov",
    "Giovane",
    "Mosquera",
    "Orban",
    "Sarr"
  ],
  premier: [
    // Arsenal.
    "Kepa", "Arrizabalaga",
    "Raya",
    "Rojas",
    "Saliba",
    "Gabriel", "Magalhães", "Magalhaes",
    "Hincapié", "Hincapie",
    "Calafiori",
    "Timber",
    "Lewis-Kelly", "Lewis Kelly",
    "White",
    "Mosquera",
    "Ødegaard", "Odegaard",
    "Rice",
    "Madueke",
    "Merino",
    "Zubimendi",
    "Nwaneri",
    "Dowman",
    "Nørgaard", "Norgaard",
    "Gyökeres", "Gyokeres",
    "Saka",
    "Gabriel Jesus", "Jesus",
    "Havertz",
    "Martinelli",
    "Eze",
    "Trossard",
    "Harriman-Annous", "Harriman Annous",

    // Aston Villa.
    "Martinez",
    "Bizot",
    "García", "Garcia",
    "Bogarde",
    "Mings",
    "Konsa",
    "Torres",
    "Digne",
    "Maatsen",
    "Cash",
    "Lindelöf", "Lindelof",
    "Hemmings",
    "Broggio",
    "Jimoh",
    "Barkley",
    "Kamara",
    "McGinn",
    "Buendía", "Buendia",
    "Onana",
    "Rogers",
    "Tielemans",
    "Sancho",
    "Guessand",
    "Malen",
    "Watkins",

    // Bournemouth.
    "Dennis",
    "Petrovic",
    "Akinmboni",
    "Hill",
    "Smith",
    "Milosavljevic",
    "Diakite", 
    "Jimenez", "Jiménez",
    "Soler",
    "Senesi",
    "Araujo",
    "Cook",
    "Brooks",
    "Christie",
    "Truffert",
    "Tavernier",
    "Scott",
    "Adams",
    "Kluivert",
    "Gannon-Doak", "Gannon Doak",
    "Semenyo",
    "Unal", "Ünal",
    "Kroupi",
    "Evanilson",
    "Adli",

    // Brentford.
    "Balcombe",
    "Cox",
    "Valdimarsson",
    "Kelleher",
    "Arthur",
    "Henry",
    "Hickey",
    "Lewis-Potter", "Lewis Potter",
    "Pinnock",
    "Ajer",
    "Collins",
    "van den Berg",
    "Kayode",
    "Peart-Harris", "Peart Harris",
    "Maghoma",
    "Dasilva",
    "Jensen",
    "Janelt",
    "Konak",
    "Milambo",
    "Nunes",
    "Onyeka",
    "Yarmolyuk",
    "Schade",
    "Damsgaard",
    "Nelson",
    "Henderson",
    "Donovan",
    "Carvalho",
    "Thiago",
    "Ouattara",

    // Brighton.
    "McGill",
    "Steele",
    "Verbruggen",
    "Simmonds",
    "Webster",
    "Boscagli",
    "Veltman",
    "Coppola",
    "Hinshelwood",
    "Dunk",
    "van Hecke",
    "De Cuyper",
    "Kadioglu", "Kadıoğlu", "Kadioğlu",
    "Howell",
    "Watson",
    "March",
    "Wieffer",
    "Ayari",
    "Gruda",
    "Milner",
    "Rutter",
    "Kostoulas",
    "Minteh",
    "Gomez", "Gómez",
    "Baleba",
    "Mitoma",
    "Maskell",
    "Welbeck",
    "Tzimas",

    // Burnley.
    "Hladky", 
    "Weiss",
    "Dubravka", "Dúbravka",
    "Beyer",
    "Worrall",
    "Roberts",
    "Pires",
    "Ekdal",
    "Hartmann",
    "Humphreys",
    "Esteve", "Estève",
    "Delcroix",
    "Tuanzebe",
    "Sonne",
    "Walker",
    "Leuluai",
    "Clark",
    "Laurent",
    "Barnes",
    "Larsen",
    "Cullen",
    "Tresor", "Trésor",
    "Anthony",
    "Edwards",
    "Luis", "Luís",
    "Ugochukwu",
    "Mejbri",
    "Agyei",
    "Banel",
    "Tchaouna",
    "Flemming",
    "Foster",
    "Amdouni",
    "Broja",
    
    // Chelsea.
    "Słonina", "Slonina",
    "Jørgensen", "Jorgensen",
    "Sanchez", "Sánchez",
    "Disasi",
    "Badiashile",
    "Adarabioyo",
    "Chalobah",
    "Acheampong",
    "Fofana",
    "Hato",
    "Colwill",
    "Gusto",
    "Cucurella",
    "James",
    "Walsh",
    "Essugo",
    "George",
    "Lavia",
    "Buonanotte",
    "Gittens",
    "Santos",
    "Neto",
    "Caicedo",
    "Fernandez", "Fernández",
    "Estevao", "Estêvão",
    "Palmer",
    "Kavuma-McQueen", "Kavuma McQueen",
    "Delap",
    "Guiu",
    "Sterling",
    "Pedro",
    "Garnacho",

    // Crystal Palace.
    "Matthews",
    "Benitez", "Benítez",
    "Henderson",
    "Cardines",
    "Kporha",
    "Canvot",
    "Clyne",
    "Richards",
    "Lacroix",
    "Guehi", "Guéhi",
    "Riad",
    "Rodney",
    "Ahamada",
    "Devenny",
    "Esse",
    "Hughes",
    "Mitchell",
    "Doucouré", "Doucoure",
    "Sosa",
    "Wharton",
    "Lerma",
    "Pino",
    "Kamada",
    "Munoz", "Muñoz",
    "Marsh",
    "Agbinone",
    "Uche",
    "Nketiah", 
    "Mateta",
    "Sarr",

    // Everton.
    "Tyrer",
    "King",
    "Travers",
    "Pickford",
    "Patterson",
    "Coleman",
    "Keane",
    "O'Brien", "O Brien", "OBrien",
    "Tarkowski",
    "Branthwaite",
    "Mykolenko",
    "Aznou",
    "Rohl", "Röhl",
    "Iroegbunam",
    "McNiel",
    "Garner",
    "Dibling",
    "Alcaraz",
    "Dewsbury-Hall", "Dewsbury Hall",
    "Gueye",
    "Ndiaye",
    "Grealish",
    "Beto",
    "Barry",

    // Fulham.
    "Lecomte",
    "Leno",
    "Amissah",
    "Cuenca",
    "Diop",
    "Tete",
    "Sessegnon",
    "Andersen",
    "Castagne",
    "Robinson",
    "Bassey",
    "Reed",
    "Cairney",
    "King",
    "Berge",
    "Lukic",
    "Wilson",
    "Kevin",
    "Iwobi",
    "Smith Rowe", "Smith", "Rowe",
    "Kusi-Asare", "Kusi Asare",
    "Muniz",
    "Traore",
    "Chukwueze", 
    "Jimenez", "Jiménez",

    // Leeds.
    "Cairns",
    "Darlow",
    "Meslier",
    "Perri",
    "Byram",
    "Bogle",
    "Bornauw",
    "Justin",
    "Gudmundsson",
    "Rodon",
    "Struijk",
    "Ampadu",
    "Bijol",
    "Chadwick",
    "Chambers",
    "Harrison",
    "Stach",
    "Longstaff",
    "Aaronson",
    "Gruev",
    "Gnonto",
    "Tanaka",
    "James",
    "Piroe",
    "Nmecha",
    "Calvert-Lewin", "Calvert Lewin",
    "Okafor",

    // Liverpool.
    "Pecsi", "Pécsi",
    "Woodman",
    "Mamardashvili",
    "Alisson",
    "Pinningtond",
    "Ramsay",
    "Williams",
    "Leoni",
    "Gomez",
    "Bradley",
    "Kerkez",
    "Robertson",
    "Konate",
    "van Dijk",
    "Nyoni",
    "Bajcetic",
    "Jones",
    "Endo",
    "Gravenberch",
    "Frimpong",
    "Gakpo",
    "Szoboszlai",
    "Mac Allister",
    "Salah",
    "Ngumoha",
    "Chiesa",
    "Ekitike",
    "Isak",
    "Wirtz",

    // Manchester City.
    "Bettinelli",
    "Ortega",
    "Trafford",
    "Donnarumma",
    "O'Reilly", "O Reilly", "OReilly",
    "Lewis",
    "Nunes",
    "Ake", "Aké",
    "Stones",
    "Dias",
    "Gvardiol",
    "Khusanov",
    "Phillips",
    "Bobb",
    "Gonzalez", "González",
    "Kovacic",
    "Reijnders",
    "Ait-Nouri", "Ait Nouri", "Aït-Nouri", "Aït Nouri",
    "Cherki",
    "Savinho",
    "Doku",
    "Silva",
    "Rodri",
    "Foden",
    "Marmoush",
    "Haaland",

    // Manchester United.
    "Heaton",
    "Bayindir", "Bayındır",
    "Lammens",
    "Emsden-James", "Emsden James",
    "Fredricson",
    "Heaven",
    "Malacia",
    "Leon", "León",
    "Shaw",
    "Yoro",
    "Maguire",
    "de Ligt",
    "Mazraoui",
    "Martinez",
    "Fletcher",
    "Dorgu",
    "Ugarte",
    "Dalot",
    "Mount",
    "Mainoo",
    "Mbeumo",
    "Casemiro",
    "Fernandes",
    "Obi-Martin", "Obi Martin",
    "Zirkzee",
    "Cunha",
    "Sesko", "Šeško",
    "Diallo",

    // Newcastle.
    "Thompson",
    "Ruddy",
    "Gillespie",
    "Pope",
    "Ramsdale",
    "Charlton",
    "Ashby",
    "Murphy",
    "Krafth",
    "Lascelles",
    "Schär", "Schar",
    "Botman",
    "Hall",
    "Burn",
    "Livramento",
    "Thiaw",
    "Trippier",
    "Willock",
    "Miley",
    "Ramsey",
    "Joelinton",
    "Elanga",
    "Tonali",
    "Guimaraes", "Guimarães",
    "Osula",
    "Murphy",
    "Barnes",
    "Gordon",
    "Wissa",
    "Woltemade",

    // Nottingham Forest.
    "Gunn",
    "Sels",
    "Victor",
    "Abbott",
    "Boly",
    "Morato",
    "Savona",
    "Jair",
    "Williams",
    "Aina",
    "Milenkovic",
    "Murillo",
    "Zinchenko",
    "Yates",
    "Bakwa",
    "Dominguez", "Domínguez",
    "Hutchinson",
    "Ndoye",
    "Anderson",
    "Gibbs-White", "Gibbs White",
    "Hudson-Odoi", "Hudson Odoi",
    "Sangare",
    "McAtee",
    "Luiz",
    "Blake",
    "Kalimuendo",
    "Awoniyi",
    "Wood",
    "Jesus",

    // Sunderland.
    "Moore",
    "Nna Noukeu", "Nna", "Noukeu",
    "Patterson",
    "Roefs",
    "Johnson",
    "Anderson",
    "Alese",
    "Hjelde",
    "O'Nien", "O Nien", "ONien",
    "Pembele",
    "Cirkin",
    "Hume",
    "Geertruida",
    "Alderete",
    "Ballard",
    "Mukiele",
    "Mandawa",
    "Masuaku",
    "Jones",
    "Jones",
    "Matete",
    "Ba",
    "Neil",
    "Poveda",
    "Rigg",
    "Le Fee", "Le Fée",
    "Diarra",
    "Talbi",
    "Sadiki",
    "Xhaka",
    "Adingra",
    "Mundle",
    "Abdullahi",
    "Mayenda",
    "Brobbey",
    "Isidor",
    "Traore",

    // Tottenham.
    "Austin",
    "Kinsky",
    "Vicario",
    "Hardy",
    "Davies",
    "Takai",
    "Danso",
    "Spence",
    "Gray",
    "Udogie",
    "Porro",
    "van de Ven",
    "Dragusin", "Drăgușin",
    "Romero",
    "Bentancur",
    "Bergvall",
    "Kulusevski", 
    "Bissouma",
    "Palhinha",
    "Maddison",
    "Sarr",
    "Simons",
    "Kudus",
    "Williams-Barnett", "Williams Barnett",
    "Scarlett",
    "Odobert",
    "Johnson",
    "Solanke",
    "Tel",
    "Kolo Muani",
    "Richarlison",

    // West Ham.
    "Hermansen",
    "Areola",
    "Fabianski", "Fabiański",
    "Golambeckis",
    "Robinson",
    "Kilman",
    "Julio", "Júlio",
    "Walker-Peters", "Walker Peters",
    "Todibo",
    "Mavropanos",
    "Wan-Bissaka", "Wan Bissaka",
    "Potts",
    "Earthy",
    "Irving",
    "Scarless",
    "Magassa",
    "Fernandes",
    "Soucek", "Souček",
    "Guilherme",
    "Rodriguez", "Rodríguez",
    "Summerville",
    "Ward-Prowse", "Ward Prowse",
    "Diouf",
    "Bowen",
    "Paqueta",
    "Marshall", "Wilson",
    "Fulkrug", "Fülkrug",

    // Wolverhampton.
    "Bentley",
    "Johnstone",
    "Sa",
    "Bueno",
    "Wolfe",
    "Hoever",
    "Gomes",
    "Bueno",
    "Doherty",
    "Agbadou",
    "Krejci",
    "Mosquera",
    "Lopez", "López",
    "Chirewa",
    "Gomes",
    "Munetsi",
    "Tchatchoua",
    "Andre",
    "Bellegarde",
    "Gomes",
    "Arias",
    "Fraser",
    "Gonzalez", "González",
    "Larsen",
    "Arokodare",
    "Hwang"
  ],
  liga: [
    // Alavés.
    "Fernandez", "Fernández",
    "Sivera",
    "Parada",
    "Maras",
    "Pacheco",
    "Otton",
    "Diarra",
    "Tenaglia",
    "Garces", "Garcés",
    "Guevara",
    "Ibanez", "Ibáñez", "Ibañez",
    "Guridi",
    "Benavidez",
    "Goncalves", "Gonçalves",
    "Rebbach",
    "Suarez", "Suárez",
    "Vicente",
    "Blanco",
    "Alena", "Aleña",
    "Lekhedim",
    "Boye",
    "Martinez",
    "Diaz", "Díaz",
    
    // Atletic Club.
    "Padilla",
    "Simón", "Simon",
    "Monreal",
    "de Luis",
    "Eguiluz", "Eguíluz",
    "Lekue",
    "Gorosabel",
    "Areso",
    "Alvarez", "Álvarez",
    "Paredes",
    "Boiro",
    "Berchiche",
    "Vivian",
    "Laporte",
    "Rego",
    "Serrano",
    "Vesga",
    "Predos",
    "Gomez", "Gómez",
    "Navarro",
    "de Galarreta",
    "Jauregizar",
    "Berenguer",
    "Sancet",
    "Williams",
    "Williams",
    "Izeta",
    "Guruzeta",
    "Sannadi",

    // Atletico Madrid.
    "Esquivel",
    "Musso",
    "Oblak",
    "Pubill",
    "Galan", "Galán",
    "Hancko",
    "Gimenez", "Giménez",
    "Le Normand",
    "Lenglet",
    "Llorente",
    "Molina",
    "Ruggeri",
    "Cardoso",
    "Koke",
    "Barrios",
    "Baena",
    "Simeone",
    "Gallagher",
    "Gonzalez", "González",
    "Almada",
    "Villafafila", "Villafáfila",
    "Martin", "Martín",
    "Raspadori",
    "Sorloth", "Sørloth",
    "Griezmann",
    "Alvarez",

    // Barcelona.
    "Garcia", "García",
    "Szczesny", "Szczęsny",
    "ter Stegen", 
    "Espart",
    "Martin", "Martín",
    "Garcia", "García",
    "Christensen",
    "Balde",
    "Araujo", "Araújo",
    "Kounde", "Koundé",
    "Cubarsi",
    "Fernandez", "Fernández",
    "Bernal",
    "Casado",
    "Lopez", "López",
    "de Jong",
    "Olmo",
    "Gavi",
    "Rashford",
    "Pedri",
    "Raphinha",
    "Yamal",
    "Bardghji",
    "Torres",
    "Lewandowski",

    //Celta Vigo.
    "Vidal",
    "Villar",
    "Radu",
    "Fernandez", "Fernández",
    "Lago",
    "Dominguez", "Domínguez",
    "Rueda",
    "Rodriguez", "Rodríguez",
    "Ristic",
    "Starfelt",
    "Aidoo",
    "Alonso",
    "Roman", "Román",
    "Rodriguez", "Rodríguez",
    "Carreira",
    "Beltran", "Beltrán",
    "Sotelo",
    "Alvarez", "Álvarez",
    "Cervi",
    "Swedberg",
    "El-Abdellaoui", "El Abdellaoui", "Elabdellaoui",
    "Mingueza",
    "Moriba",
    "Duran", "Durán",
    "Iglesias",
    "Jutglà",
    "Zaragoza",
    "Aspas",

    // Elche.
    "Iturbe",
    "Dituro",
    "Pena", "Peña",
    "Nwankwo",
    "Diaby",
    "Petrot", "Pétrot",
    "Bigas",
    "Nunez", "Núñez", 
    "Chust",
    "Pedrosa",
    "Affengruber",
    "Fort",
    "Bastida",
    "Josan",
    "Aguado",
    "Santiago",
    "Valera",
    "Febas",
    "Mendoza",
    "Neto",
    "Diangana",
    "Redondo",
    "Houary",
    "Boayar",
    "Mir",
    "Silva",
    "Rodriguez",

    // Espanyol.
    "Fortuno",
    "Dmitrovic",
    "Sanchez", "Sánchez",
    "Salinas",
    "Rubio",
    "Calero",
    "Riedel",
    "Cabrera",
    "Romero",
    "El Hilali",
    "Hernandez",
    "Roca",
    "Carreras",
    "Gonzalez", "González",
    "Terrats",
    "Lozano",
    "Dolan",
    "Milla",
    "Exposito", "Expósito",
    "Puado",
    "Koleosho",
    "Pickel",
    "Garcia", "García",
    "Fernandez", "Fernández",
    // Getafe.
    "Letacek", "Letáček",
    "Soria",
    "Davinchi",
    "Fermenia", "Fermenía",
    "Iglesias",
    "Rico",
    "Duarte",
    "Nyom",
    "Bekhoucha",
    "Djene",
    "Abqar",
    "Sancris",
    "Munoz", "Muñoz",
    "da Costa",
    "Kamara",
    "Neyou",
    "Arambarri",
    "Milla",
    "Martin", "Martín",
    "Juanmi",
    "Liso",
    "Mayoral",
    
    // Girona.
    "Carlos",
    "Krapyvtsov",
    "Gazzaniga",
    "Livakovic",
    "Quinones",
    "Jordana",
    "Rincon", "Rincón",
    "Frances", "Francés",
    "Lopez", "López",
    "Moreno",
    "Blind",
    "Witsel",
    "Reis",
    "Martin", "Martín",
    "Solis", "Solís",
    "Lemar",
    "Gil",
    "Tsygankov",
    "Asprilla",
    "van de Beek",
    "Ounahi",
    "Roca",
    "Portu",
    "Ruiz", "Ruíz",
    "Stuani",
    "Vanat",

    // Levante.
    "Molina",
    "Cunat", "Cuñat",
    "Ryan",
    "Gomez",
    "Cabello",
    "Pampín",
    "Elgezabal",
    "de la Fuente",
    "Toljan",
    "Sanchez", "Sánchez",
    "Moreno",
    "Matturro",
    "Agustina",
    "Garcia", "García",
    "Rey",
    "Brugue",
    "Martinez", "Martínez",
    "Olasagasti",
    "Vencedor",
    "Losada",
    "Alvarez", "Álvarez",
    "Arriaga",
    "Espi",
    "Koyalipou",
    "Romero",
    "Morales",
    "Eyong",

    // Mallorca.
    "Cuellar", "Cuéllar",
    "Roman", "Román",
    "Bergstrom", "Bergström",
    "Jimenez",
    "Lopez", "López",
    "Lato",
    "Morey",
    "Valjent",
    "Raillo", "Raíllo",
    "Kumbulla",
    "Maffeo",
    "Mojica",
    "Llabres", "Llabrés",
    "Domenech",
    "Sanchez", "Sánchez",
    "Mascarell",
    "Morlanes",
    "Rodriguez", "Rodríguez",
    "Darder",
    "Costa",
    "Asano",
    "Virgili",
    "Torre",
    "Prats",
    "Joseph",
    "Muriqi",

    // Osasuna.
    "Fernandez", "Fernández",
    "Herrera",
    "Arguibide",
    "Herrando",
    "Cruz",
    "Bretones",
    "Rosier",
    "Catena",
    "Boyomo",
    "Munoz", "Muñoz",
    "Gomez", "Gómez",
    "Moncayola",
    "Torro",
    "Garcia", "García",
    "Oroz",
    "Barja",
    "Benito",
    "de Haro",
    "Becker",
    "Budimir",
    "Munoz", "Muñoz",

    // Rayo Vallecano.
    "Molina",
    "Cardenas", "Cárdenas",
    "Batalla",
    "Vertrouwd",
    "Espino",
    "Chavarria",
    "Balliu",
    "Lejeune",
    "Felipe",
    "Mumin",
    "Mendy",
    "Ratiu", "Rațiu",
    "Gumbau",
    "Valentin", "Valentín",
    "Perez", "Pérez",
    "Lopez", "López",
    "Trejo",
    "Diaz", "Díaz",
    "Garcia", "García",
    "de Frutos",
    "Palazon", "Palazón",
    "Ciss",
    "Nteka",
    "Camello",
    "Alemao", "Alemão",

    // Real Betis.
    "Pallares",
    "Garcia", "García",
    "Lopez", "López",
    "Adrian", "Adrián",
    "Ortiz",
    "Ruibal",
    "Llorente",
    "Bartra",
    "Rodriguez", "Rodríguez",
    "Gomez", "Gómez",
    "Firpo",
    "Natan",
    "Bellerin", "Bellerín",
    "Altimira",
    "Roca",
    "Garcia", "García",
    "Fornals",
    "Deossa",
    "Riquelme",
    "Lo Celso",
    "Isco",
    "Amrabat",
    "Ezzalzouli",
    "Antony",
    "Avila", "Ávila",
    "Hernandez", "Hernández",
    "Bakumbu",

    // Real Madrid.
    "Lunin",
    "Courtois",
    "Garcia", "García",
    "Carreras",
    "Mendy",
    "Alaba",
    "Asencio",
    "Militao", "Militão",
    "Huijsen",
    "Carvajal",
    "Alexander-Arnold", "Alexander Arnold",
    "Rudiger", "Rüdiger",
    "Martin", "Martín",
    "Ceballos",
    "Tchouameni", "Tchouaméni",
    "Mastantuono",
    "Camavinga",
    "Diaz", "Díaz",
    "Valverde",
    "Guler", "Güler",
    "Bellingham",
    "Endrick",
    "Rodrygo",
    "Vinicius", "Junior", "Júnior",
    "Mbappe",

    // Real Oviedo.
    "Escandell",
    "Moldovan",
    "Lemos",
    "Ahijado",
    "Luengo",
    "Calvo",
    "Costas",
    "Vidaò",
    "Lopez", "López",
    "Carmo",
    "Rahim",
    "Bailly",
    "Cheli",
    "Domingues",
    "Reina",
    "Ejaria",
    "Colombatto",
    "Ilic",
    "Dendoncker",
    "Chaira",
    "Brekalo",
    "Sibo",
    "Hassan",
    "Cazorla",
    "Fores", "Forés",
    "Vinas", "Viñas",
    "Rondon", "Rondón",

    // Real Sociedad.
    "Marrero",
    "Remiro",
    "Dadie",
    "Munoz", "Muñoz",
    "Elustondo",
    "Martin",
    "Zubeldia",
    "Odriozola",
    "Caleta-Car", "Ćaleta-Car", "Caleta Car", "Ćaleta Car",
    "Aramburu",
    "Goti",
    "Marin", "Marín",
    "Gorrotxategi",
    "Turrientes",
    "Mendez", "Méndez",
    "Soler",
    "Zakharyan",
    "Herrera",
    "Gomez", "Gómez",
    "Sucic", "Syčic",
    "Kubo",
    "Karrikaburu",
    "Barrenetxea",
    "Sadiq",
    "Oskarsson", "Óskarsson",
    "Guedes",
    "Oyarzabal",

    // Sevilla.
    "Fernandez", "Fernández",
    "Nyland",
    "Vlachodimos",
    "Castrin",
    "Martinez", "Martínez",
    "Cardoso",
    "Salas",
    "Carmona",
    "Marcao", "Marcão",
    "Nianzou",
    "Azpilicueta",
    "Bueno",
    "Jordan", "Jordán",
    "Fernandez", "Fernández",
    "Mendy",
    "Sanchez", "Sánchez",
    "Januzaj",
    "Gudelj",
    "Sow",
    "Ejuke",
    "Agoume",
    "Vargas",
    "Suazo",
    "Gonzalez", "González",
    "Romero",
    "Adams",
    "Sanchez", "Sánchez", 

    // Valencia.
    "Rivero",
    "Dimitrievski",
    "Agirrezabala",
    "Copete",
    "Vásquez", "Vasquez",
    "Foulquier",
    "Comert", "Cömert",
    "Correia",
    "Tárrega",
    "Gayà",
    "Diakhaby",
    "Santamaria",
    "Ugrinic",
    "Rioja",
    "Almeida",
    "Lopez", "López",
    "Ramazani",
    "Pepelu",
    "Guerra",
    "Beltran", "Beltrán",
    "Raba",
    "Duro",
    "Danjuma",

    // Villarreal.
    "Conde",
    "Junior", "Júnior",
    "Tenas",
    "Navarro",
    "Altimira",
    "Pedraza",
    "Costa",
    "Cardona",
    "Kambwala",
    "Mourino", "Mouriño",
    "Marin", "Marín",
    "Foyth",
    "Veiga",
    "Comesana", "Comesaña",
    "Parejo",
    "Moleiro",
    "Solomon",
    "Buchanan",
    "Akhomach",
    "Gueye",
    "Partey",
    "Cabanes",
    "Oluwaseyi",
    "Moreno",
    "Perez", "Pérez",
    "Pépé",
    "Mikautadze"
  ],
  //bundesliga: [
  //  "Robert Lewandowski", "Thomas Müller", "Joshua Kimmich",
  //  "Marco Reus", "Christopher Nkunku"
  //]
};
// =================== FINE CONFIGURAZIONE ===================


/* SKINS & TROPHIES (minimal) */
const SKINS = [
  { id:"default", name:"Default", unlock:{type:"always"} },
  { id:"ice", name:"Ice Cold", unlock:{type:"level", value:5} },
  { id:"neon", name:"Neon Night", unlock:{type:"trophy", value:"king"} }
];

const TROPHIES = [
  { id:"rookie", name:"Rookie", desc:"10 punti in una partita" },
  { id:"pro", name:"Pro", desc:"20 punti in una partita" },
  { id:"elite", name:"Elite", desc:"30 punti in una partita" },
  { id:"king", name:"King of Chain", desc:"50 punti in una partita" }
];

/* STORAGE KEYS */
const STORAGE = {
  PLAYER: 'pc_playerName',
  LEAGUE: 'pc_league',
  MODE: 'pc_mode',
  BEST: 'pc_best',
  XP: 'pc_xp',
  LEVEL: 'pc_level',
  TROPHIES: 'pc_trophies',
  LEADER: 'pc_leader',
  THEME: 'pc_theme'
};

/* Small helpers */
function uid(){ return Math.random().toString(36).slice(2,9); }
function getBest(){ return parseInt(localStorage.getItem(STORAGE.BEST) || '0'); }
function setBest(v){ localStorage.setItem(STORAGE.BEST, String(v)); }
function getXP(){ return parseInt(localStorage.getItem(STORAGE.XP) || '0'); }
function setXP(v){ localStorage.setItem(STORAGE.XP, String(v)); }
function getLevel(){ return parseInt(localStorage.getItem(STORAGE.LEVEL) || '1'); }
function setLevel(v){ localStorage.setItem(STORAGE.LEVEL, String(v)); }
function getTrophies(){ return JSON.parse(localStorage.getItem(STORAGE.TROPHIES) || '[]'); }
function setTrophies(arr){ localStorage.setItem(STORAGE.TROPHIES, JSON.stringify(arr)); }
function getLeaderboard(){ return JSON.parse(localStorage.getItem(STORAGE.LEADER) || '[]'); }
function setLeaderboard(arr){ localStorage.setItem(STORAGE.LEADER, JSON.stringify(arr)); }

/* Apply theme */
function applyTheme(theme){
  document.body.classList.remove('theme-neon','theme-red','theme-gold','theme-lightning');
  if(theme === 'neon') document.body.classList.add('theme-neon');
  if(theme === 'red')  document.body.classList.add('theme-red');
  if(theme === 'gold') document.body.classList.add('theme-gold');
  if(theme === 'lightning') document.body.classList.add('theme-lightning');
  localStorage.setItem(STORAGE.THEME, theme);
}

/* HOME: update progress UI */
function updateHomeProgressUI(){
  const lvl = getLevel();
  const xp = getXP();
  const next = lvl * 100;
  const pct = Math.min(100, Math.round((xp / next) * 100));
  const lvlEl = document.getElementById('levelLabel');
  const xpFill = document.getElementById('xpBarFill');
  const trophyCount = document.getElementById('trophyCount');
  const trophiesPreview = document.getElementById('trophiesPreview');

  if(lvlEl) lvlEl.textContent = lvl;
  if(xpFill) xpFill.style.width = pct + '%';
  if(trophyCount) trophyCount.textContent = getTrophies().length;
  if(trophiesPreview) {
    const t = getTrophies();
    trophiesPreview.innerHTML = t.length ? t.map(x=>`<div class="trophy-card">🏆 ${x}</div>`).join('') : '<div class="small muted">Nessun trofeo ancora</div>';
  }
}

/* PAGES renderers */
function renderSkinsPage(){
  const dst = document.getElementById('skinsList'); if(!dst) return;
  dst.innerHTML = '';
  SKINS.forEach(s=>{
    const unlocked = (s.unlock.type === 'always') || (s.unlock.type === 'level' && getLevel() >= s.unlock.value) || (s.unlock.type === 'trophy' && getTrophies().includes(s.unlock.value));
    const el = document.createElement('div'); el.className='skin-card';
    el.innerHTML = `<div style="font-weight:800">${s.name}</div><div class="small">${unlocked? 'Sbloccata' : '🔒'}</div>`;
    dst.appendChild(el);
  });
}
function renderTrophiesPage(){
  const dst = document.getElementById('trophiesList'); if(!dst) return; dst.innerHTML='';
  const unlocked = getTrophies();
  TROPHIES.forEach(t=>{
    const el = document.createElement('div'); el.className='trophy-card';
    el.innerHTML = `<div style="font-weight:800">${t.name}</div><div class="small">${t.desc}</div><div class="small">${unlocked.includes(t.id)? 'Sbloccato' : '🔒'}</div>`;
    dst.appendChild(el);
  });
}
function renderLeaderboardPage(){
  const dst = document.getElementById('leaderboardList'); if(!dst) return; dst.innerHTML='';
  const list = getLeaderboard();
  list.forEach(item=>{
    const li = document.createElement('li'); li.textContent = `${item.name} — ${item.score}`; dst.appendChild(li);
  });
}

/* -------------------------
    GAME ENGINE
    ------------------------- */
let state = {
  player: 'Guest',
  league: 'serieA',
  mode: 'classic',
  usedPlayers: [],
  currentPlayer: '',
  score: 0,
  timeLeft: 60,
  timerId: null,
  passesLeft: 3,
  started:false, // indicates if first random already chosen

  // --- NUOVE PROPRIETÀ PER MULTIPLAYER ---
  player1Score: 0,
  player2Score: 0,
  initialMultiplayerTime: 30, // Tempo per ogni turno in Multiplayer
  currentTurn: 1, // 1 per Player 1, 2 per Player 2
  isGameOver: false // Impedisce chiamate multiple a endGame
};

/**
 * Funzione di utilità per aggiornare l'UI di gioco.
 * Aggiorna il punteggio e il tempo, e lo stato specifico del Multiplayer.
 */
function updateGameUI(){
    // Aggiorna punteggio e tempo per tutte le modalità
    document.getElementById('score').textContent = state.score;
    document.getElementById('timer').textContent = state.timeLeft === Infinity ? (state.mode==='training'?'∞':'—') : state.timeLeft;

    // Aggiorna UI specifica per Multiplayer
    if (state.mode === 'multiplayer') {
        // Assumo che tu abbia un elemento con ID 'multiplayerStatus' nel tuo HTML
        const statusEl = document.getElementById('multiplayerStatus');
        if (statusEl) {
            statusEl.innerHTML = `
                **Turno:** Giocatore ${state.currentTurn}<br>
                **P1 Score:** ${state.player1Score} | **P2 Score:** ${state.player2Score}
            `;
        }
    }
}


/**
 * initPlay({player, league, mode})
 */
function initPlay({ player, league, mode }) {
  state.player = player || localStorage.getItem(STORAGE.PLAYER) || 'Guest';
  state.league = league || localStorage.getItem(STORAGE.LEAGUE) || 'serieA';
  state.mode = mode || localStorage.getItem(STORAGE.MODE) || 'classic';
  state.usedPlayers = [];
  state.score = 0; // Punteggio del giocatore attuale
  state.passesLeft = 3;
  state.started = false;
  state.timerId = null;
  state.isGameOver = false; // Reset

  // Multiplayer-specific reset
  if (state.mode === 'multiplayer') {
      state.player1Score = 0;
      state.player2Score = 0;
      state.currentTurn = 1;
      state.timeLeft = state.initialMultiplayerTime; // 30 secondi per turno
  } else {
      // Classic / Sudden / Training
      state.timeLeft = (state.mode === 'classic') ? 60 : Infinity;
  }

  // UI
  document.getElementById('playerLabel').textContent = state.player;
  document.getElementById('modeLabel').textContent = state.mode;
  document.getElementById('leagueLabel').textContent = state.league;
  document.getElementById('best').textContent = getBest();
  document.getElementById('passLeft').textContent = state.passesLeft;
  
  // Aggiorna l'UI iniziale
  updateGameUI();

  // UI bindings
  const submitBtn = document.getElementById('submitBtn');
  const passBtn = document.getElementById('passBtn');
  const surrenderBtn = document.getElementById('surrenderBtn');
  const input = document.getElementById('playerInput');
  const openLeaderboard = document.getElementById('openLeaderboard');

  submitBtn.onclick = handleSubmit;
  passBtn.onclick = handlePass;
  openLeaderboard.onclick = ()=> location.href='leaderboard.html';

  // Abbandona binding safe
  if(surrenderBtn) surrenderBtn.onclick = handleSurrender;

  // Enter support
  input.value = '';
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  });

  // first player: show a random player only at start
  chooseFirstRandomPlayer();

  // start timer for timed modes
  if (state.mode === 'classic' || state.mode === 'multiplayer') startTick();
}

/* startTick */
function startTick(){
  clearInterval(state.timerId);
  if (state.timeLeft === Infinity) return;
  state.timerId = setInterval(()=>{
    state.timeLeft--;
    updateGameUI(); // Aggiorna UI per il tempo

    if(state.timeLeft <= 0) {
      if (state.mode === 'multiplayer') {
        startNextPlayerTurn();
      } else {
        endGame();
      }
    }
  }, 1000);
}

/**
 * startNextPlayerTurn: gestisce il cambio di turno in modalità multiplayer
 */
function startNextPlayerTurn(){
    clearInterval(state.timerId);

    // 1. Salva il punteggio del giocatore che ha appena finito
    if (state.currentTurn === 1) {
        state.player1Score = state.score;
        showMessage(`⏱️ Tempo scaduto G1. Punteggio: ${state.player1Score}. Inizia G2!`, 'info');
        
        // Prepara il turno 2
        state.currentTurn = 2;
        state.score = 0; // Punteggio attuale si azzera per il nuovo giocatore
        state.timeLeft = state.initialMultiplayerTime; // Reset tempo
        
        // Reinizia il gioco con un giocatore casuale
        state.usedPlayers = []; // I nomi usati vengono azzerati per il secondo giocatore
        chooseFirstRandomPlayer();

        // Inizia il timer per il Player 2
        startTick();
    } else if (state.currentTurn === 2) {
        // 2. Salva il punteggio del secondo giocatore
        state.player2Score = state.score;
        showMessage(`⏱️ Tempo scaduto G2. Punteggio: ${state.player2Score}. Partita terminata!`, 'info');

        // 3. Termina il gioco
        endGame();
    }
    updateGameUI();
}


/* chooseFirstRandomPlayer: used only at game init / turn start */
function chooseFirstRandomPlayer(){
  // Nel caso players sia un oggetto, usiamo la chiave della lega
  const list = players[state.league] || players || []; 
  if(!list.length){
    state.currentPlayer = '—';
    document.getElementById('currentPlayer').textContent = state.currentPlayer;
    state.started = true;
    return;
  }
  const rnd = list[Math.floor(Math.random()*list.length)];
  state.currentPlayer = rnd;
  state.usedPlayers.push(rnd.toLowerCase());
  document.getElementById('currentPlayer').textContent = rnd;
  state.started = true;
}

/* findNextByLastChar: returns a candidate or null */
function findNextByLastChar(name){
  const list = players[state.league] || players || [];
  if(!name) return null;
  const lastChar = name.slice(-1).toLowerCase();
  const candidates = list.filter(p => p[0].toLowerCase() === lastChar && !state.usedPlayers.includes(p.toLowerCase()));
  if(candidates.length === 0) return null;
  return candidates[Math.floor(Math.random()*candidates.length)];
}

/* handleSubmit */
function handleSubmit(){
  const inputEl = document.getElementById('playerInput');
  const raw = (inputEl.value || '').trim();
  if(!raw){ showMessage('Inserisci un nome prima di inviare','wrong'); return; }

  const lastChar = (state.currentPlayer || '').slice(-1).toLowerCase();
  const firstChar = raw[0].toLowerCase();
  const validList = (players[state.league] || players || []).map(x=>x.toLowerCase());

  // SUDDEN
  if(state.mode === 'sudden'){
    if(firstChar === lastChar && validList.includes(raw.toLowerCase()) && !state.usedPlayers.includes(raw.toLowerCase())){
      // correct -> becomes new current player (no auto-change)
      acceptCorrectAnswer(raw);
    } else {
      inputEl.value = '';
      showMessage('Errore! Sudden Death — partita terminata','wrong');
      endGame();
    }
    return;
  }

  // TRAINING
  if(state.mode === 'training'){
    if(firstChar === lastChar && validList.includes(raw.toLowerCase()) && !state.usedPlayers.includes(raw.toLowerCase())){
      acceptCorrectAnswer(raw);
    } else {
      inputEl.value = '';
      showMessage('Nome non valido (Allenamento)','wrong');
    }
    return;
  }

  // CLASSIC / MULTIPLAYER
  if(firstChar === lastChar && validList.includes(raw.toLowerCase()) && !state.usedPlayers.includes(raw.toLowerCase())){
    acceptCorrectAnswer(raw);
  } else {
    // wrong: clear input, penalize time (if timed), but DO NOT change current player
    inputEl.value = '';
    showMessage('Errore: lettera sbagliata o giocatore non valido / già usato','wrong');
    if(state.timeLeft !== Infinity){
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      // Non aggiorniamo direttamente il timer qui, lo fa updateGameUI nel tick successivo, 
      // ma forziamo l'aggiornamento se stiamo per finire.
      updateGameUI(); 
      if(state.timeLeft <= 0) { endGame(); return; }
    }
  }
}

/* acceptCorrectAnswer: updates state when player submits a valid name */
function acceptCorrectAnswer(name){
  state.score++;
  updateGameUI(); // Aggiorna punteggio corrente
  showMessage('Corretto! +1','correct');

  // add XP and trophies (questo vale sia per Classic che per il turno corrente in Multiplayer)
  addXP(5);
  if(state.score >= 10) awardTrophy('rookie');
  if(state.score >= 20) awardTrophy('pro');
  if(state.score >= 30) awardTrophy('elite');
  if(state.score >= 50) awardTrophy('king');

  // bonus time in classic (Non in multiplayer)
  if(state.mode === 'classic' && state.timeLeft !== Infinity){
    state.timeLeft += 3;
    document.getElementById('timer').textContent = state.timeLeft;
  }

  // mark used and set as current player (the main requested change)
  state.usedPlayers.push(name.toLowerCase());
  state.currentPlayer = name;
  document.getElementById('currentPlayer').textContent = name;

  // clear input
  document.getElementById('playerInput').value = '';
}

/* handlePass: consumes one pass and picks a random player */
function handlePass(){
  if(state.passesLeft <= 0){
    showMessage('Hai esaurito i pass!','wrong');
    return;
  }
  const list = players[state.league] || players || [];
  if(!list.length) return;
  state.passesLeft--;
  document.getElementById('passLeft').textContent = state.passesLeft;

  // pick random that wasn't used yet if possible
  let candidate = null;
  const unused = list.filter(p => !state.usedPlayers.includes(p.toLowerCase()));
  if(unused.length) candidate = unused[Math.floor(Math.random()*unused.length)];
  else candidate = list[Math.floor(Math.random()*list.length)];

  state.currentPlayer = candidate;
  state.usedPlayers.push(candidate.toLowerCase());
  document.getElementById('currentPlayer').textContent = candidate;
  showMessage(`Pass usato (${state.passesLeft} rimasti)`);
}

/* handleSurrender: abandon game and go home */
function handleSurrender(){
  if(confirm('Sei sicuro di voler abbandonare la partita?')){
    clearInterval(state.timerId);
    location.href = 'index.html';
  }
}

/* addXP & trophies */
function addXP(n){
  let xp = getXP();
  let lvl = getLevel();
  xp += n;
  const next = lvl * 100;
  if(xp >= next){
    xp -= next;
    lvl++;
    setLevel(lvl);
    alert(`🎉 Livello UP! Ora sei livello ${lvl}`);
  }
  setXP(xp);
  updateHomeProgressUI();
}

function awardTrophy(id){
  const current = getTrophies();
  if(!current.includes(id)){
    current.push(id);
    setTrophies(current);
    updateHomeProgressUI();
    showMessage(`🏆 Trofeo sbloccato: ${id}`, 'correct');
  }
}

/* showMessage */
function showMessage(txt, cls){
  const el = document.getElementById('message');
  if(!el) return;
  el.textContent = txt;
  el.className = 'message ' + (cls || '');
  setTimeout(()=> { if(el.textContent === txt) el.textContent = ''; }, 3000);
}

/* endGame */
function endGame(){
    if (state.isGameOver) return;
    state.isGameOver = true;

    clearInterval(state.timerId);

    let finalScore = state.score;
    let gameOverMessage = '';

    if (state.mode === 'multiplayer') {
        // Se si è finito il turno 1 (o per resa/errore) ma non il turno 2
        if (state.currentTurn === 1) {
            state.player1Score = state.score;
        } else if (state.currentTurn === 2) {
            state.player2Score = state.score;
        }

        if (state.player1Score > state.player2Score) {
            gameOverMessage = `🏆 Il Giocatore 1 ha vinto con ${state.player1Score} a ${state.player2Score}!`;
            finalScore = state.player1Score; // Registra il punteggio del vincitore
        } else if (state.player2Score > state.player1Score) {
            gameOverMessage = `🏆 Il Giocatore 2 ha vinto con ${state.player2Score} a ${state.player1Score}!`;
            finalScore = state.player2Score; // Registra il punteggio del vincitore
        } else {
            gameOverMessage = `Pareggio! Entrambi hanno fatto ${state.player1Score} punti.`;
            finalScore = state.player1Score; // Registra il punteggio di uno dei due
        }
    } else {
        gameOverMessage = `Hai fatto ${state.score} punti.`;
    }

    // Salvataggio Best Score e Leaderboard (usa il miglior punteggio della sessione)
    setBest(Math.max(finalScore, getBest()));
    const lb = getLeaderboard();
    const name = localStorage.getItem(STORAGE.PLAYER) || state.player;
    lb.push({ name, score: finalScore, id: uid() });
    lb.sort((a,b)=> b.score - a.score);
    setLeaderboard(lb.slice(0,50));

    // show modal
    document.getElementById('gameOverTitle').classList.add('gameOverTitle');
    document.getElementById('gameOverScore').textContent = gameOverMessage;
    document.getElementById('gameOverModal').classList.remove('hidden');
    document.getElementById('retryBtn').onclick = ()=> location.reload();
    document.getElementById('toHomeBtn').onclick = ()=> location.href = 'index.html';
}

/* clear leaderboard */
function clearLeaderboard(){
  if(!confirm('Pulisci la classifica locale?')) return;
  setLeaderboard([]);
  renderLeaderboardPage();
}

/* wrappers */
function renderSkinsPageImpl(){ renderSkinsPage(); }
function renderTrophiesPageImpl(){ renderTrophiesPage(); }
function renderLeaderboardPageImpl(){ renderLeaderboardPage(); }

/* expose debug helpers */
window._PC = { state, players, applyTheme, updateHomeProgressUI, renderSkinsPage, renderTrophiesPage, renderLeaderboardPage };

/* End of script.js */
