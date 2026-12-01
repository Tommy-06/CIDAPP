(() => {
  const STORAGE_KEY = 'cidac_route_real_v9';

  // =====================================================================
  // TRADUZIONI MULTILINGUA (IT / FR / EN)
  // =====================================================================
  const I18N = {
    it: {
      listHeader: 'Lista della spesa CIDAC',
      emptyTitle: 'Nessun articolo in lista',
      emptyDesc: "Scrivi qui sotto cosa devi comprare: l'app riconosce le corsie della CIDAC e calcola il giro più rapido.",
      inputPlaceholder: 'Es. Fontina, Pasta, Sushi, Latte...',
      addBtn: '+',
      startRoute: 'AVVIA PERCORSO OTTIMIZZATO',
      nextStop: 'Prossima Tappa',
      restart: 'Riparti',
      fullscreen: 'Schermo Intero',
      optimalOrder: 'Ordine ottimale corsie',
      takenCount: '{c} / {t} presi',
      completeTitle: 'Spesa completata!',
      completeDesc: 'Hai preso tutti gli articoli. Segui la linea arancione verso la Barriera Casse o Casse Fast a sinistra.',
      archiveBtn: 'Archivia e Nuova Spesa',
      habitsTitle: 'Prodotti Abituali',
      habitsDesc: 'Tocca un articolo per aggiungerlo subito in lista',
      addAllPinned: '+ Tutti i Fissi',
      habitsSearch: 'Cerca tra i tuoi prodotti abituali...',
      navSpesa: 'SPESA',
      navPercorso: 'PERCORSO',
      navAbituali: 'ABITUALI',
      moveBtn: 'Sposta',
      takeBtn: 'Preso ✓',
      closeBtn: 'Chiudi',
      settingsTitle: 'Impostazioni',
      settingsLang: 'Lingua / Langue / Language',
      settingsDark: 'Modalità Scura',
      settingsDarkDesc: 'Tema scuro ad alto contrasto per risparmiare batteria',
      settingsDict: 'Salva articolo nel dizionario',
      settingsDictDesc: 'Memorizza dove si trova un prodotto senza aggiungerlo alla lista attuale',
      dictPlaceholder: 'Nome articolo (es. Cereali, Tonno, Birra)...',
      dictCount: 'Articoli memorizzati ({n})',
      dictFilter: 'Filtra...',
      stepsUnit: 'passi',
      artUnit: 'art.',
      goCheckout: 'Vai alle Casse a sinistra!',
      addFirst: 'Aggiungi prodotti in Spesa',
      toastDictSaved: '"{name}" memorizzato in {zone}',
      toastDictDeleted: '"{name}" rimosso dal dizionario',
      toastAdded: 'Articolo aggiunto alla lista',
      toastRemoved: 'Articolo rimosso dalla lista',
      toastEmptyRoute: 'Aggiungi almeno un prodotto prima di avviare!',
      confirmClearTitle: 'Svuotare la lista?',
      confirmClearDesc: 'Sei sicuro di voler eliminare tutta la tua spesa attuale?',
      cancelBtn: 'Annulla',
      confirmClearYes: 'Sì, elimina'
    },
    fr: {
      listHeader: 'Liste de courses CIDAC',
      emptyTitle: 'Aucun article dans la liste',
      emptyDesc: 'Écrivez ci-dessous vos achats : l’application reconnaît les rayons CIDAC et calcule le trajet le plus rapide.',
      inputPlaceholder: 'Ex. Fontina, Pâtes, Sushi, Lait...',
      addBtn: '+',
      startRoute: 'DÉMARRER LE TRAJET OPTIMISÉ',
      nextStop: 'Prochaine Étape',
      restart: 'Recommencer',
      fullscreen: 'Plein Écran',
      optimalOrder: 'Ordre optimal des rayons',
      takenCount: '{c} / {t} pris',
      completeTitle: 'Courses terminées !',
      completeDesc: 'Vous avez pris tous les articles. Suivez la ligne orange vers les Caisses ou Caisses Fast à gauche.',
      archiveBtn: 'Archiver et Nouvelle Liste',
      habitsTitle: 'Produits Habituels',
      habitsDesc: 'Touchez un article pour l’ajouter immédiatement à la liste',
      addAllPinned: '+ Tous les Favoris',
      habitsSearch: 'Rechercher dans vos produits habituels...',
      navSpesa: 'COURSES',
      navPercorso: 'TRAJET',
      navAbituali: 'HABITUELS',
      moveBtn: 'Déplacer',
      takeBtn: 'Pris ✓',
      closeBtn: 'Fermer',
      settingsTitle: 'Paramètres',
      settingsLang: 'Langue / Lingua / Language',
      settingsDark: 'Mode Sombre',
      settingsDarkDesc: 'Thème sombre à contraste élevé pour économiser la batterie',
      settingsDict: 'Enregistrer un article dans le dictionnaire',
      settingsDictDesc: 'Mémorisez le rayon d’un produit sans l’ajouter à la liste actuelle',
      dictPlaceholder: 'Nom de l’article (ex. Céréales, Thon, Bière)...',
      dictCount: 'Articles mémorisés ({n})',
      dictFilter: 'Filtrer...',
      stepsUnit: 'pas',
      artUnit: 'art.',
      goCheckout: 'Allez aux Caisses à gauche !',
      addFirst: 'Ajoutez des produits dans Courses',
      toastDictSaved: '"{name}" mémorisé dans {zone}',
      toastDictDeleted: '"{name}" supprimé du dictionnaire',
      toastAdded: 'Article ajouté à la liste',
      toastRemoved: 'Article retiré de la liste',
      toastEmptyRoute: 'Ajoutez au moins un produit avant de démarrer !',
      confirmClearTitle: 'Vider la liste ?',
      confirmClearDesc: 'Êtes-vous sûr de vouloir supprimer toute votre liste actuelle ?',
      cancelBtn: 'Annuler',
      confirmClearYes: 'Oui, supprimer'
    },
    en: {
      listHeader: 'CIDAC Shopping List',
      emptyTitle: 'No items in your list',
      emptyDesc: 'Type what you need below: the app detects CIDAC store aisles and calculates the fastest route.',
      inputPlaceholder: 'E.g. Fontina, Pasta, Sushi, Milk...',
      addBtn: '+',
      startRoute: 'START OPTIMIZED ROUTE',
      nextStop: 'Next Stop',
      restart: 'Restart',
      fullscreen: 'Full Screen',
      optimalOrder: 'Optimal aisle order',
      takenCount: '{c} / {t} picked',
      completeTitle: 'Shopping completed!',
      completeDesc: 'You picked all items. Follow the orange path toward the Checkouts or Fast Lanes on the left.',
      archiveBtn: 'Archive & New List',
      habitsTitle: 'Frequent Items',
      habitsDesc: 'Tap any item to add it straight to your shopping list',
      addAllPinned: '+ All Staples',
      habitsSearch: 'Search your frequent items...',
      navSpesa: 'LIST',
      navPercorso: 'ROUTE',
      navAbituali: 'STAPLES',
      moveBtn: 'Move',
      takeBtn: 'Picked ✓',
      closeBtn: 'Close',
      settingsTitle: 'Settings',
      settingsLang: 'Language / Lingua / Langue',
      settingsDark: 'Dark Mode',
      settingsDarkDesc: 'High-contrast dark theme to save battery',
      settingsDict: 'Save item to dictionary',
      settingsDictDesc: 'Store an item’s department without adding it to your current list',
      dictPlaceholder: 'Item name (e.g. Cereal, Tuna, Beer)...',
      dictCount: 'Saved items ({n})',
      dictFilter: 'Filter...',
      stepsUnit: 'steps',
      artUnit: 'items',
      goCheckout: 'Head to Checkouts on the left!',
      addFirst: 'Add items in List tab',
      toastDictSaved: '"{name}" saved under {zone}',
      toastDictDeleted: '"{name}" removed from dictionary',
      toastAdded: 'Item added to list',
      toastRemoved: 'Item removed from list',
      toastEmptyRoute: 'Add at least one item before starting!',
      confirmClearTitle: 'Clear shopping list?',
      confirmClearDesc: 'Are you sure you want to delete your entire current list?',
      cancelBtn: 'Cancel',
      confirmClearYes: 'Yes, delete'
    }
  };

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.it;
    let str = dict[key] || I18N.it[key] || key;
    Object.keys(vars).forEach(k => {
      str = str.replace(`{${k}}`, vars[k]);
    });
    return str;
  }

  // =====================================================================
  // 1. DEFINIZIONE PIANTINA DETTAGLIATA CIDAC (26x30) CON CORSIE INTERNE
  // =====================================================================
  const DEFAULT_STORE_BLOCKS = [
    // Lato sinistro: Barriera Casse, Fast, Info, Bar
    { id: 'casse', label: 'CASSE', x: 0, y: 4, w: 2, h: 17, bg: '#FFFFFF', border: '#64748B', text: '#0F172A', vertical: true },
    { id: 'fast', label: 'FAST', x: 0, y: 22, w: 2, h: 2.2, bg: '#F0FDF4', border: '#16A34A', text: '#14532D' },
    { id: 'info', label: 'INFO', x: 0, y: 25, w: 2, h: 1.4, bg: '#ECFEFF', border: '#0891B2', text: '#164E63' },
    { id: 'bar', label: 'BAR', x: 0, y: 27.2, w: 3, h: 2.5, bg: '#FEFCE8', border: '#EAB308', text: '#713F12' },

    // Area Nord: Libri, Giocattoli, Cancelleria, Unieuro, Abbigliamento, Intimo
    { id: 'libri', label: 'LIBRI / MEDIA', x: 3, y: 4, w: 6.5, h: 2, bg: '#FFFFFF', border: '#06B6D4', text: '#0F172A' },
    { id: 'giocattoli', label: 'GIOCATTOLI', x: 3, y: 6, w: 6.5, h: 2, bg: '#FFFFFF', border: '#EC4899', text: '#0F172A' },
    { id: 'cancelleria', label: 'CANCELLERIA', x: 9.5, y: 4, w: 1.3, h: 4, bg: '#FFFFFF', border: '#16A34A', text: '#0F172A', vertical: true },
    { id: 'unieuro', label: 'UNIEURO', x: 11, y: 1, w: 4, h: 7, bg: '#FFF7ED', border: '#EA580C', text: '#0F172A', vertical: true },
    { id: 'abbigliamento', label: 'ABBIGLIAMENTO', x: 15, y: 1, w: 4.5, h: 7, bg: '#EFF6FF', border: '#1D4ED8', text: '#0F172A', vertical: true },
    { id: 'intimo', label: 'INTIMO', x: 19.5, y: 1, w: 1.3, h: 7, bg: '#FFFFFF', border: '#64748B', text: '#0F172A', vertical: true },

    // Area Nord-Ovest / Centro: No-Food, Tessile, Parafarmacia, Profumeria
    { id: 'nofood', label: 'NO-FOOD / CASA', x: 3, y: 8.5, w: 8, h: 2.5, bg: '#FDF2F8', border: '#EC4899', text: '#0F172A' },
    { id: 'tessile', label: 'TESSILE CASA', x: 11.5, y: 8.5, w: 5.5, h: 2, bg: '#FEFCE8', border: '#EAB308', text: '#0F172A' },
    { id: 'parafarmacia', label: 'PARAFARMACIA', x: 3, y: 11.2, w: 7, h: 1.4, bg: '#FDF2F8', border: '#DB2777', text: '#0F172A' },
    { id: 'profumeria', label: 'PROFUMERIA', x: 3, y: 12.6, w: 7, h: 1.4, bg: '#FAF5FF', border: '#7E22CE', text: '#0F172A' },

    // Fascia Frigo Centrale & Casalinghi
    { id: 'casalinghi', label: 'CASALINGHI', x: 18, y: 8.5, w: 2.2, h: 5, bg: '#FEFCE8', border: '#EAB308', text: '#0F172A', vertical: true },
    { id: 'surgelati', label: 'FRIGO / SURGELATI', x: 17, y: 14, w: 1.8, h: 8, bg: '#E0F2FE', border: '#0284C7', text: '#0C4A6E', vertical: true },

    // Lato Est: Frescheria, Ortofrutta, Pescheria e Sushi, Latticini, Formaggi
    { id: 'frescheria', label: 'FRESCHERIA', x: 20.8, y: 7.5, w: 1.3, h: 6.5, bg: '#F0FDF4', border: '#22C55E', text: '#14532D', vertical: true },
    { id: 'ortofrutta', label: 'ORTOFRUTTA', x: 22.1, y: 7.5, w: 3.9, h: 6.5, bg: '#DCFCE7', border: '#16A34A', text: '#14532D', vertical: true },
    { id: 'pescheria', label: 'PESCHERIA / SUSHI', x: 22.1, y: 14, w: 3.9, h: 4.2, bg: '#ECFEFF', border: '#0891B2', text: '#164E63', vertical: true },
    { id: 'latticini', label: 'FRIGO LATTICINI', x: 19.2, y: 18.2, w: 6.8, h: 3.2, bg: '#FEF9C3', border: '#EAB308', text: '#713F12' },
    { id: 'formaggi', label: 'FORMAGGI', x: 17.5, y: 21.6, w: 8.5, h: 3, bg: '#FEFCE8', border: '#CA8A04', text: '#713F12' },

    // Banchi Fondo Sud: Pasticceria, Panetteria, Salumeria, Gastronomia, Macelleria
    { id: 'pasticceria', label: 'PASTICCERIA', x: 9.5, y: 24.8, w: 1.8, h: 5.2, bg: '#FEFCE8', border: '#EAB308', text: '#0F172A', vertical: true },
    { id: 'panetteria', label: 'PANETTERIA', x: 11.3, y: 24.8, w: 2.7, h: 5.2, bg: '#FEF9C3', border: '#EAB308', text: '#0F172A', vertical: true },
    { id: 'salumeria', label: 'SALUMERIA', x: 14, y: 24.8, w: 2.2, h: 5.2, bg: '#FFF7ED', border: '#EA580C', text: '#0F172A', vertical: true },
    { id: 'gastronomia', label: 'GASTRONOMIA', x: 16.2, y: 24.8, w: 3.2, h: 5.2, bg: '#FEF2F2', border: '#DC2626', text: '#0F172A', vertical: true },
    { id: 'macelleria', label: 'MACELLERIA', x: 19.4, y: 24.8, w: 6.6, h: 5.2, bg: '#FEF2F2', border: '#B91C1C', text: '#0F172A', vertical: true }
  ];

  // Corsie interne dettagliate (scaffali paralleli con tipologie merceologiche)
  const INTERNAL_AISLE_SHELVES = [
    { row: 15, labelLeft: 'COLAZIONE / BISCOTTI', labelRight: 'CAFFÈ / TÈ / ZUCCHERO', border: '#EA580C' },
    { row: 17, labelLeft: 'PASTA / RISO / FARINE', labelRight: 'SUGHI / CONDIMENTI', border: '#EA580C' },
    { row: 19, labelLeft: 'VINI DOC / SPUMANTI', labelRight: 'BIRRE / LIQUORI', border: '#7E22CE' },
    { row: 21, labelLeft: 'OLIO / ACETO / SPEZIE', labelRight: 'SCATOLAME / TONNO', border: '#EA580C' },
    { row: 23, labelLeft: 'ACQUA / BIBITE', labelRight: 'SUCCHI / SNACK', border: '#0284C7' }
  ];

  function buildDefaultGrid() {
    const W = 26;
    const H = 30;
    // 1 = corridoio/area calpestabile, 0 = scaffale/banco non attraversabile
    const grid = Array.from({ length: H }, () => Array(W).fill(1));

    // Applica i blocchi perimetrali e banchi frigo come ostacoli (0)
    DEFAULT_STORE_BLOCKS.forEach(b => {
      const xStart = Math.floor(b.x);
      const yStart = Math.floor(b.y);
      const xEnd = Math.ceil(b.x + b.w);
      const yEnd = Math.ceil(b.y + b.h);
      for (let gy = yStart; gy < yEnd; gy++) {
        for (let gx = xStart; gx < xEnd; gx++) {
          if (gx >= 0 && gx < W && gy >= 0 && gy < H) {
            grid[gy][gx] = 0;
          }
        }
      }
    });

    // Scaffali paralleli delle corsie Food / Vini / Bevande (righe dispari 15, 17, 19, 21, 23)
    // Corridoi camminabili sulle righe pari (14, 16, 18, 20, 22, 24) e sulle corsie verticali x=2, x=9, x=16
    INTERNAL_AISLE_SHELVES.forEach(s => {
      for (let x = 3; x <= 8; x++) grid[s.row][x] = 0;
      for (let x = 10; x <= 15; x++) grid[s.row][x] = 0;
    });

    // Corridoi principali garantiti aperti (1)
    for (let y = 3; y <= 26; y++) grid[y][2] = 1; // Viale principale davanti alle Casse
    for (let y = 7; y <= 24; y++) grid[y][16] = 1; // Viale centrale lungo Surgelati/Casalinghi
    for (let y = 7; y <= 18; y++) grid[y][20] = 1; // Corridoio area Ortofrutta / Frescheria / Pescheria
    for (let x = 2; x <= 20; x++) grid[8][x] = 1; // Viale trasversale Nord
    for (let x = 2; x <= 17; x++) grid[14][x] = 1; // Viale trasversale Centro
    for (let x = 2; x <= 19; x++) grid[24][x] = 1; // Viale Sud davanti ai Banchi Freschi e Ingresso IN

    grid[25][3] = 1;
    grid[11][2] = 1;

    return {
      width: W,
      height: H,
      entrance: { x: 3, y: 25 }, // Punto IN a destra di INFO
      checkout: { x: 2, y: 11 }, // Arrivo davanti alla Barriera Casse
      grid
    };
  }

  const DEFAULT_ZONES = [
    { id: 'ortofrutta', name: 'Ortofrutta', aisle: 'Ingresso Est', x: 21, y: 10 },
    { id: 'frescheria', name: 'Frescheria', aisle: 'Corridoio Est', x: 20, y: 9 },
    { id: 'pescheria', name: 'Pescheria e Sushi', aisle: 'Lato Est', x: 21, y: 16 },
    { id: 'latticini', name: 'Frigo Latticini e Uova', aisle: 'Area Frigo Est', x: 19, y: 18 },
    { id: 'formaggi', name: 'Formaggi', aisle: 'Angolo Sud-Est', x: 17, y: 22 },
    { id: 'macelleria', name: 'Macelleria', aisle: 'Banco Sud-Est', x: 20, y: 24 },
    { id: 'gastronomia', name: 'Gastronomia', aisle: 'Banco Sud', x: 17, y: 24 },
    { id: 'salumeria', name: 'Salumeria', aisle: 'Banco Sud', x: 15, y: 24 },
    { id: 'panetteria', name: 'Panetteria', aisle: 'Banco Sud', x: 12, y: 24 },
    { id: 'pasticceria', name: 'Pasticceria', aisle: 'Banco Sud', x: 10, y: 24 },
    { id: 'surgelati', name: 'Frigo & Surgelati', aisle: 'Corridoio Frigo', x: 16, y: 17 },
    { id: 'casalinghi', name: 'Casalinghi', aisle: 'Centro Est', x: 17, y: 11 },
    { id: 'food1', name: 'Colazione / Biscotti', aisle: 'Food Nord', x: 6, y: 14 },
    { id: 'food2', name: 'Pasta / Riso / Sughi', aisle: 'Food Centro-Nord', x: 6, y: 16 },
    { id: 'vini', name: 'Vini / Birre / Liquori', aisle: 'Corsia Centrale', x: 6, y: 18 },
    { id: 'food3', name: 'Olio / Conserve / Tonno', aisle: 'Food Centro-Sud', x: 6, y: 20 },
    { id: 'food4', name: 'Acqua / Bibite / Succhi', aisle: 'Food Sud', x: 6, y: 22 },
    { id: 'profumeria', name: 'Profumeria e Igiene', aisle: 'Lato Casse', x: 2, y: 13 },
    { id: 'parafarmacia', name: 'Parafarmacia', aisle: 'Lato Casse', x: 2, y: 11 },
    { id: 'nofood', name: 'No-Food e Detersivi', aisle: 'Area Nord-Ovest', x: 2, y: 9 },
    { id: 'tessile', name: 'Tessile Casa', aisle: 'Centro Nord', x: 14, y: 8 },
    { id: 'unieuro', name: 'Unieuro', aisle: 'Area Nord', x: 12, y: 8 },
    { id: 'abbigliamento', name: 'Abbigliamento', aisle: 'Area Nord-Est', x: 16, y: 8 },
    { id: 'intimo', name: 'Intimo', aisle: 'Lato Nord-Est', x: 20, y: 5 },
    { id: 'cancelleria', name: 'Cancelleria', aisle: 'Nord-Ovest', x: 10, y: 8 },
    { id: 'giocattoli', name: 'Giocattoli', aisle: 'Nord-Ovest', x: 2, y: 7 },
    { id: 'libri', name: 'Libri e Media', aisle: 'Nord-Ovest', x: 2, y: 5 }
  ];

  const DEFAULT_DICTIONARY = {
    'banane': 'ortofrutta',
    'mele': 'ortofrutta',
    'insalata': 'ortofrutta',
    'pomodori': 'ortofrutta',
    'zucchine': 'ortofrutta',
    'patate': 'ortofrutta',
    'sushi': 'pescheria',
    'salmone': 'pescheria',
    'latte': 'latticini',
    'yogurt': 'latticini',
    'uova': 'latticini',
    'burro': 'latticini',
    'fontina': 'formaggi',
    'parmigiano': 'formaggi',
    'mozzarella': 'formaggi',
    'petto di pollo': 'macelleria',
    'macinato': 'macelleria',
    'bistecche': 'macelleria',
    'prosciutto cotto': 'salumeria',
    'prosciutto crudo': 'salumeria',
    'pane': 'panetteria',
    'focaccia': 'panetteria',
    'piselli surgelati': 'surgelati',
    'gelato': 'surgelati',
    'pizza surgelata': 'surgelati',
    'biscotti': 'food1',
    'fette biscottate': 'food1',
    'caffe': 'food1',
    'caffè': 'food1',
    'pasta': 'food2',
    'spaghetti': 'food2',
    'riso': 'food2',
    'passata di pomodoro': 'food2',
    'vino rosso': 'vini',
    'birra': 'vini',
    'olio extravergine': 'food3',
    'tonno': 'food3',
    'acqua': 'food4',
    'acqua naturale': 'food4',
    'shampoo': 'profumeria',
    'dentifricio': 'profumeria',
    'carta igienica': 'nofood',
    'detersivo': 'nofood'
  };

  // Prodotti abituali predefiniti (modificabili/aggiungibili dall'utente con stella)
  const DEFAULT_PINNED_ITEMS = [
    'Acqua naturale',
    'Latte',
    'Pane',
    'Banane',
    'Uova',
    'Fontina',
    'Pasta',
    'Caffè',
    'Prosciutto cotto',
    'Carta igienica'
  ];

  // =====================================================================
  // 2. STATO APPLICAZIONE & PERSISTENZA LOCALSTORAGE
  // =====================================================================
  let state = {
    activeTab: 'spesa',
    lang: 'it',
    darkMode: false,
    map: buildDefaultGrid(),
    zones: JSON.parse(JSON.stringify(DEFAULT_ZONES)),
    dictionary: { ...DEFAULT_DICTIONARY },
    pinnedItems: [...DEFAULT_PINNED_ITEMS],
    // Traccia statistiche acquisti per adattare automaticamente gli Abituali:
    // { [itemKey]: { name, streak, lastQty, usualQty, totalTrips, highQtyHits } }
    purchaseStats: {},
    shoppingList: [],
    pendingUnknownItem: null,
    pendingUnknownQueue: [],
    movingItemId: null,
    selectedStopIndex: null,
    routeCache: null
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        darkMode: state.darkMode,
        map: state.map,
        zones: state.zones,
        dictionary: state.dictionary,
        pinnedItems: state.pinnedItems,
        purchaseStats: state.purchaseStats,
        shoppingList: state.shoppingList
      }));
    } catch (err) {
      console.warn('Errore salvataggio localStorage:', err);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.lang && I18N[parsed.lang]) state.lang = parsed.lang;
      if (typeof parsed.darkMode === 'boolean') state.darkMode = parsed.darkMode;
      if (parsed.map && Array.isArray(parsed.map.grid)) state.map = parsed.map;
      if (Array.isArray(parsed.zones)) {
        state.zones = parsed.zones.map(z => ({
          ...z,
          name: z.name.replace(/^Corsia\s+\d+\s*[•·-]\s*/i, '').trim()
        }));
      }
      if (parsed.dictionary && typeof parsed.dictionary === 'object') {
        state.dictionary = parsed.dictionary;
        // Rimuove eventuali voci sporche con prefisso "x " (es. "x latte")
        Object.keys(state.dictionary).forEach(k => {
          if (/^[xX*]\s+/.test(k)) {
            const cleanKey = k.replace(/^[xX*]\s+/, '').trim();
            if (cleanKey && !state.dictionary[cleanKey]) {
              state.dictionary[cleanKey] = state.dictionary[k];
            }
            delete state.dictionary[k];
          }
        });
      }
      if (Array.isArray(parsed.pinnedItems)) {
        state.pinnedItems = parsed.pinnedItems.map(p => p.replace(/^[xX*]\s+/, '').trim()).filter(Boolean);
      }
      if (parsed.purchaseStats && typeof parsed.purchaseStats === 'object') {
        const cleanStats = {};
        Object.keys(parsed.purchaseStats).forEach(k => {
          const cleanKey = k.replace(/^[xX*]\s+/, '').trim();
          if (cleanKey) {
            const entry = parsed.purchaseStats[k];
            entry.name = entry.name.replace(/^[xX*]\s+/, '').trim();
            cleanStats[cleanKey] = entry;
          }
        });
        state.purchaseStats = cleanStats;
      }
      if (Array.isArray(parsed.shoppingList)) {
        state.shoppingList = parsed.shoppingList.map(item => ({
          ...item,
          name: item.name.replace(/^[xX*]\s+/, '').trim()
        }));
      }
    } catch (err) {
      console.warn('Errore lettura localStorage:', err);
    }
  }

  function recordCompletedShoppingTrip(items) {
    if (!Array.isArray(items) || items.length === 0) return;

    const boughtMap = new Map();
    items.forEach(item => {
      const key = item.name.toLowerCase().trim();
      const prev = boughtMap.get(key) || { name: item.name, qty: 0 };
      prev.qty += Math.max(1, Number(item.qty) || 1);
      boughtMap.set(key, prev);
    });

    // Azzera lo streak dei prodotti NON presenti in questa spesa
    Object.keys(state.purchaseStats).forEach(k => {
      if (!boughtMap.has(k)) {
        state.purchaseStats[k].streak = 0;
      }
    });

    // Aggiorna streak e quantità dei prodotti acquistati in questa spesa
    boughtMap.forEach((info, key) => {
      const existing = state.purchaseStats[key] || {
        name: info.name,
        streak: 0,
        lastQty: 1,
        usualQty: 1,
        totalTrips: 0,
        highQtyHits: 0
      };

      existing.name = info.name;
      existing.streak += 1;
      existing.totalTrips += 1;
      existing.lastQty = info.qty;

      if (info.qty >= 4) {
        existing.highQtyHits += 1;
        existing.usualQty = info.qty;
      }

      state.purchaseStats[key] = existing;
    });
  }

  function getSmartHabitItems() {
    const smartList = [];
    Object.keys(state.purchaseStats).forEach(key => {
      const st = state.purchaseStats[key];
      if (!st) return;
      const isHighQty = st.lastQty >= 4 || st.highQtyHits >= 1;
      const isStreak4 = st.streak >= 4;

      if (isHighQty || isStreak4) {
        smartList.push({
          key,
          name: st.name,
          reason: isHighQty && isStreak4
            ? `Scorta • ${st.streak} di fila`
            : isHighQty
              ? 'Acquisto frequente'
              : `${st.streak}× di fila`,
          isHighQty,
          isStreak4
        });
      }
    });
    return smartList.sort((a, b) => a.name.localeCompare(b.name));
  }

  function applyThemeAndLanguage() {
    document.body.classList.toggle('dark-mode', !!state.darkMode);

    const darkBtn = document.getElementById('btn-toggle-dark-mode');
    const darkKnob = document.getElementById('dark-mode-knob');
    if (darkBtn && darkKnob) {
      darkBtn.setAttribute('aria-checked', String(!!state.darkMode));
      darkBtn.classList.toggle('bg-retailOrange', !!state.darkMode);
      darkBtn.classList.toggle('bg-slate-300', !state.darkMode);
      darkKnob.classList.toggle('translate-x-5', !!state.darkMode);
      darkKnob.classList.toggle('translate-x-0', !state.darkMode);
    }

    document.querySelectorAll('.lang-select-btn').forEach(btn => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('bg-retailOrange', active);
      btn.classList.toggle('border-cobalt', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('bg-ice', !active);
      btn.classList.toggle('border-cobalt/30', !active);
      btn.classList.toggle('text-cobalt', !active);
    });

    const mapText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    mapText('lbl-list-header', t('listHeader'));
    mapText('lbl-empty-title', t('emptyTitle'));
    mapText('lbl-empty-desc', t('emptyDesc'));
    mapText('btn-add-submit', t('addBtn'));
    mapText('lbl-start-route', t('startRoute'));
    mapText('lbl-next-stop', t('nextStop'));
    mapText('btn-reset-walk', t('restart'));
    mapText('lbl-fullscreen-btn', t('fullscreen'));
    mapText('lbl-optimal-order', t('optimalOrder'));
    mapText('lbl-complete-title', t('completeTitle'));
    mapText('lbl-complete-desc', t('completeDesc'));
    mapText('btn-finish-shopping', t('archiveBtn'));
    mapText('lbl-habits-title', t('habitsTitle'));
    mapText('lbl-habits-desc', t('habitsDesc'));
    mapText('btn-add-all-pinned', t('addAllPinned'));
    mapText('nav-lbl-spesa', t('navSpesa'));
    mapText('nav-lbl-percorso', t('navPercorso'));
    mapText('nav-lbl-abituali', t('navAbituali'));
    mapText('lbl-settings-title', t('settingsTitle'));
    mapText('lbl-settings-lang', t('settingsLang'));
    mapText('lbl-settings-dark', t('settingsDark'));
    mapText('lbl-settings-dark-desc', t('settingsDarkDesc'));
    mapText('lbl-settings-dict', t('settingsDict'));
    mapText('lbl-settings-dict-desc', t('settingsDictDesc'));
    mapText('btn-close-settings', t('closeBtn'));
    mapText('lbl-confirm-clear-title', t('confirmClearTitle'));
    mapText('lbl-confirm-clear-desc', t('confirmClearDesc'));
    mapText('btn-cancel-clear-list', t('cancelBtn'));
    mapText('btn-confirm-clear-list', t('confirmClearYes'));

    const itemInput = document.getElementById('item-input');
    if (itemInput) itemInput.placeholder = t('inputPlaceholder');

    const habitsSearch = document.getElementById('habits-search-input');
    if (habitsSearch) habitsSearch.placeholder = t('habitsSearch');

    const dictInput = document.getElementById('dict-item-name');
    if (dictInput) dictInput.placeholder = t('dictPlaceholder');

    const dictFilter = document.getElementById('dict-filter-input');
    if (dictFilter) dictFilter.placeholder = t('dictFilter');
  }

  function showToast(msg) {
    const banner = document.getElementById('toast-banner');
    const content = document.getElementById('toast-content');
    if (!banner || !content) return;
    content.textContent = msg;
    banner.classList.remove('opacity-0', '-translate-y-2');
    banner.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      banner.classList.add('opacity-0', '-translate-y-2');
      banner.classList.remove('opacity-100', 'translate-y-0');
    }, 2300);
  }

  // =====================================================================
  // 3. MOTORE DI PATHFINDING A* + TSP ESATTO (HELD-KARP / PERMUTAZIONI + 2-OPT)
  // =====================================================================
  function snapToNearestWalkable(pt) {
    const { width, height, grid } = state.map;
    const clampX = Math.max(0, Math.min(width - 1, pt.x));
    const clampY = Math.max(0, Math.min(height - 1, pt.y));
    if (grid[clampY][clampX] === 1) return { x: clampX, y: clampY };

    const visited = Array.from({ length: height }, () => Array(width).fill(false));
    const queue = [{ x: clampX, y: clampY }];
    visited[clampY][clampX] = true;
    const dirs = [
      { dx: 1, dy: 0 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: 0, dy: -1 }
    ];

    while (queue.length > 0) {
      const curr = queue.shift();
      for (const d of dirs) {
        const nx = curr.x + d.dx;
        const ny = curr.y + d.dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited[ny][nx]) {
          if (grid[ny][nx] === 1) return { x: nx, y: ny };
          visited[ny][nx] = true;
          queue.push({ x: nx, y: ny });
        }
      }
    }
    return { x: clampX, y: clampY };
  }

  function findShortestPathAStar(rawStart, rawGoal) {
    const start = snapToNearestWalkable(rawStart);
    const goal = snapToNearestWalkable(rawGoal);
    const { width, height, grid } = state.map;

    if (start.x === goal.x && start.y === goal.y) {
      return [start];
    }

    const key = (x, y) => `${x},${y}`;
    const openSet = [{ x: start.x, y: start.y, g: 0, f: Math.abs(goal.x - start.x) + Math.abs(goal.y - start.y), dir: null }];
    const cameFrom = new Map();
    const gScore = new Map();
    gScore.set(key(start.x, start.y), 0);

    const dirs = [
      { dx: 1, dy: 0, name: 'R' },
      { dx: -1, dy: 0, name: 'L' },
      { dx: 0, dy: 1, name: 'D' },
      { dx: 0, dy: -1, name: 'U' }
    ];

    while (openSet.length > 0) {
      openSet.sort((a, b) => a.f - b.f);
      const current = openSet.shift();

      if (current.x === goal.x && current.y === goal.y) {
        const path = [];
        let currKey = key(goal.x, goal.y);
        let currPt = { x: goal.x, y: goal.y };
        while (currPt) {
          path.unshift(currPt);
          currPt = cameFrom.get(currKey);
          if (currPt) currKey = key(currPt.x, currPt.y);
        }
        return path;
      }

      const currG = gScore.get(key(current.x, current.y));

      for (const d of dirs) {
        const nx = current.x + d.dx;
        const ny = current.y + d.dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        if (grid[ny][nx] !== 1) continue;

        const turnPenalty = (current.dir && current.dir !== d.name) ? 0.12 : 0;
        const tentativeG = currG + 1 + turnPenalty;
        const nKey = key(nx, ny);

        if (!gScore.has(nKey) || tentativeG < gScore.get(nKey)) {
          cameFrom.set(nKey, { x: current.x, y: current.y });
          gScore.set(nKey, tentativeG);
          const h = Math.abs(goal.x - nx) + Math.abs(goal.y - ny);
          openSet.push({ x: nx, y: ny, g: tentativeG, f: tentativeG + h, dir: d.name });
        }
      }
    }

    return [start, goal];
  }

  // Risolutore TSP esatto (Programmazione Dinamica Held-Karp fino a 13 tappe, altrimenti Multi-Start 2-opt)
  // Garantisce il percorso matematicamente più corto tra IN -> Tappe -> CASSE senza giri a vuoto
  function solveOptimalTourIndices(distMatrix, numStops) {
    const endIdx = numStops + 1;
    if (numStops === 0) return [0, endIdx];
    if (numStops === 1) return [0, 1, endIdx];

    if (numStops <= 13) {
      const totalMasks = 1 << numStops;
      const dp = Array.from({ length: totalMasks }, () => Array(numStops).fill(Infinity));
      const parent = Array.from({ length: totalMasks }, () => Array(numStops).fill(-1));

      for (let i = 0; i < numStops; i++) {
        dp[1 << i][i] = distMatrix[0][i + 1];
      }

      for (let mask = 1; mask < totalMasks; mask++) {
        for (let last = 0; last < numStops; last++) {
          if (!(mask & (1 << last))) continue;
          const currDist = dp[mask][last];
          if (currDist === Infinity) continue;

          for (let next = 0; next < numStops; next++) {
            if (mask & (1 << next)) continue;
            const nextMask = mask | (1 << next);
            const candDist = currDist + distMatrix[last + 1][next + 1];
            if (candDist < dp[nextMask][next]) {
              dp[nextMask][next] = candDist;
              parent[nextMask][next] = last;
            }
          }
        }
      }

      const fullMask = totalMasks - 1;
      let bestLast = 0;
      let bestTotal = Infinity;
      for (let last = 0; last < numStops; last++) {
        const total = dp[fullMask][last] + distMatrix[last + 1][endIdx];
        if (total < bestTotal) {
          bestTotal = total;
          bestLast = last;
        }
      }

      const ordered = [];
      let currMask = fullMask;
      let currLast = bestLast;
      while (currLast !== -1) {
        ordered.unshift(currLast + 1);
        const prevLast = parent[currMask][currLast];
        currMask ^= (1 << currLast);
        currLast = prevLast;
      }

      return [0, ...ordered, endIdx];
    }

    // Fallback per >13 tappe distinte: Nearest Neighbor + 2-opt completo
    const unvisited = new Set();
    for (let i = 1; i <= numStops; i++) unvisited.add(i);
    const tour = [0];
    let currIdx = 0;
    while (unvisited.size > 0) {
      let bestNext = -1;
      let bestCost = Infinity;
      unvisited.forEach(cand => {
        if (distMatrix[currIdx][cand] < bestCost) {
          bestCost = distMatrix[currIdx][cand];
          bestNext = cand;
        }
      });
      tour.push(bestNext);
      unvisited.delete(bestNext);
      currIdx = bestNext;
    }
    tour.push(endIdx);

    let improved = true;
    while (improved) {
      improved = false;
      for (let i = 1; i < tour.length - 2; i++) {
        for (let k = i + 1; k < tour.length - 1; k++) {
          const dBefore = distMatrix[tour[i - 1]][tour[i]] + distMatrix[tour[k]][tour[k + 1]];
          const dAfter = distMatrix[tour[i - 1]][tour[k]] + distMatrix[tour[i]][tour[k + 1]];
          if (dAfter + 0.01 < dBefore) {
            const reversed = tour.slice(i, k + 1).reverse();
            tour.splice(i, k - i + 1, ...reversed);
            improved = true;
          }
        }
      }
    }
    return tour;
  }

  function computeOptimizedRoute() {
    const allItems = state.shoppingList;
    const fixedEntrance = state.map.entrance;
    const checkout = state.map.checkout;

    const stopMap = new Map();
    allItems.forEach(item => {
      const zone = state.zones.find(z => z.id === item.zoneId) || state.zones[0];
      if (!stopMap.has(zone.id)) {
        stopMap.set(zone.id, {
          zone,
          items: [],
          allChecked: false
        });
      }
      stopMap.get(zone.id).items.push(item);
    });

    stopMap.forEach(stop => {
      stop.allChecked = stop.items.length > 0 && stop.items.every(i => i.checked);
    });

    const stops = Array.from(stopMap.values());

    if (stops.length === 0) {
      const finalLeg = findShortestPathAStar(fixedEntrance, checkout);
      state.routeCache = {
        orderedStops: [],
        activeStops: [],
        fullPath: finalLeg,
        totalSteps: 0,
        totalMeters: 0,
        startPoint: snapToNearestWalkable(fixedEntrance),
        endPoint: snapToNearestWalkable(checkout)
      };
      return state.routeCache;
    }

    const nodes = [
      { id: 'START', pt: fixedEntrance },
      ...stops.map((s, idx) => ({ id: `S_${idx}`, pt: { x: s.zone.x, y: s.zone.y }, stop: s })),
      { id: 'END', pt: checkout }
    ];

    const distMatrix = Array.from({ length: nodes.length }, () => Array(nodes.length).fill(0));
    const pathMatrix = Array.from({ length: nodes.length }, () => Array(nodes.length).fill(null));

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const p = findShortestPathAStar(nodes[i].pt, nodes[j].pt);
        const cost = Math.max(0.5, p.length - 1);
        distMatrix[i][j] = cost;
        distMatrix[j][i] = cost;
        pathMatrix[i][j] = p;
        pathMatrix[j][i] = [...p].reverse();
      }
    }

    const tour = solveOptimalTourIndices(distMatrix, stops.length);

    const fullPath = [];
    const orderedStops = [];
    let totalCells = 0;

    for (let tIdx = 0; tIdx < tour.length - 1; tIdx++) {
      const fromIdx = tour[tIdx];
      const toIdx = tour[tIdx + 1];
      const seg = pathMatrix[fromIdx][toIdx] || [];
      totalCells += Math.max(0, seg.length - 1);

      seg.forEach((pt, pIdx) => {
        if (tIdx > 0 && pIdx === 0) return;
        fullPath.push(pt);
      });

      if (toIdx >= 1 && toIdx <= stops.length) {
        orderedStops.push(nodes[toIdx].stop);
      }
    }

    // Calibrazione su 9.600 m² reali CIDAC (1 cella ≈ 3.5 m ≈ 4.65 passi)
    const METERS_PER_CELL = 3.5;
    const STEPS_PER_CELL = 4.65;
    const totalMeters = Math.round(totalCells * METERS_PER_CELL);
    const totalSteps = Math.round(totalCells * STEPS_PER_CELL);

    const activeStops = orderedStops.filter(s => !s.allChecked);

    state.routeCache = {
      orderedStops,
      activeStops,
      fullPath,
      totalCells,
      totalMeters,
      totalSteps,
      startPoint: snapToNearestWalkable(fixedEntrance),
      endPoint: snapToNearestWalkable(checkout)
    };
    return state.routeCache;
  }

  // =====================================================================
  // 4. RENDERING CANVAS HD CON CORSIE INTERNE + ZOOM/PAN VINCOLATI
  // =====================================================================
  const canvasConfigs = {
    route: { canvasId: 'route-map-canvas', zoom: 1, panX: 0, panY: 0 },
    fs: { canvasId: 'fs-map-canvas', zoom: 1, panX: 0, panY: 0 }
  };

  let animOffset = 0;
  let animFrameId = null;

  function clampCanvasTransform(cfg, viewW, viewH, mapPixelW, mapPixelH) {
    // Impedisce di rimpicciolire sotto 1.0x (dimensione schermata)
    cfg.zoom = Math.max(1, Math.min(3.8, cfg.zoom));

    // Limita il pan esattamente ai bordi della mappa così non si trascina mai nel vuoto
    const scaledW = mapPixelW * cfg.zoom;
    const scaledH = mapPixelH * cfg.zoom;
    const maxPanX = Math.max(0, (scaledW - viewW) / 2);
    const maxPanY = Math.max(0, (scaledH - viewH) / 2);

    cfg.panX = Math.max(-maxPanX, Math.min(maxPanX, cfg.panX));
    cfg.panY = Math.max(-maxPanY, Math.min(maxPanY, cfg.panY));
  }

  function startRouteAnimationLoop() {
    if (animFrameId) return;
    const step = () => {
      animOffset = (animOffset - 0.5) % 24;
      if (state.activeTab === 'percorso') {
        drawCidacMapOnCanvas('route');
      }
      const fsModal = document.getElementById('fullscreen-map-modal');
      if (fsModal && !fsModal.classList.contains('hidden')) {
        drawCidacMapOnCanvas('fs');
      }
      animFrameId = requestAnimationFrame(step);
    };
    animFrameId = requestAnimationFrame(step);
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawCidacMapOnCanvas(mode) {
    const cfg = canvasConfigs[mode];
    if (!cfg) return;
    const canvas = document.getElementById(cfg.canvasId);
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);

    const viewW = rect.width;
    const viewH = rect.height;

    ctx.fillStyle = state.darkMode ? '#2B2D42' : '#EDF2F4';
    ctx.fillRect(0, 0, viewW, viewH);

    const cols = state.map.width;
    const rows = state.map.height;
    const padding = 6;
    const baseCell = Math.min((viewW - padding * 2) / cols, (viewH - padding * 2) / rows);
    const mapPixelW = baseCell * cols;
    const mapPixelH = baseCell * rows;

    clampCanvasTransform(cfg, viewW, viewH, mapPixelW, mapPixelH);

    const originX = (viewW - mapPixelW) / 2 + cfg.panX;
    const originY = (viewH - mapPixelH) / 2 + cfg.panY;

    ctx.translate(originX + mapPixelW / 2, originY + mapPixelH / 2);
    ctx.scale(cfg.zoom, cfg.zoom);
    ctx.translate(-mapPixelW / 2, -mapPixelH / 2);

    const cell = baseCell;

    // 1. Griglia corsie e aree calpestabili
    ctx.strokeStyle = state.darkMode ? 'rgba(141, 153, 174, 0.35)' : 'rgba(141, 153, 174, 0.3)';
    ctx.lineWidth = 0.5;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (state.map.grid[y][x] === 1) {
          ctx.fillStyle = state.darkMode ? '#353852' : '#FFFFFF';
          ctx.fillRect(x * cell, y * cell, cell, cell);
          ctx.strokeRect(x * cell, y * cell, cell, cell);
        }
      }
    }

    // 2. Corsie interne dettagliate (Scaffali Food, Vini, Bevande)
    INTERNAL_AISLE_SHELVES.forEach(s => {
      const ry = s.row;
      // Scaffale sinistro (colonne 3..8)
      ctx.save();
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = s.border;
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 3 * cell + 1, ry * cell + 1, 6 * cell - 2, cell - 2, 2.5);
      ctx.fill();
      ctx.stroke();

      // Scaffale destro (colonne 10..15)
      drawRoundedRect(ctx, 10 * cell + 1, ry * cell + 1, 6 * cell - 2, cell - 2, 2.5);
      ctx.fill();
      ctx.stroke();

      const fSize = Math.max(5.2, Math.min(8.5, cell * 0.48));
      ctx.font = `800 ${fSize}px Rubik, sans-serif`;
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.labelLeft, 6 * cell, (ry + 0.5) * cell);
      ctx.fillText(s.labelRight, 13 * cell, (ry + 0.5) * cell);
      ctx.restore();
    });

    // 3. Blocchi Reparto Perimetrali, Frighi e Freschi
    DEFAULT_STORE_BLOCKS.forEach(b => {
      const bx = b.x * cell + 0.8;
      const by = b.y * cell + 0.8;
      const bw = b.w * cell - 1.6;
      const bh = b.h * cell - 1.6;

      ctx.save();
      ctx.fillStyle = b.bg;
      ctx.strokeStyle = b.border;
      ctx.lineWidth = 1.7;
      drawRoundedRect(ctx, bx, by, bw, bh, 4);
      ctx.fill();
      ctx.stroke();

      const cx = bx + bw / 2;
      const cy = by + bh / 2;
      ctx.fillStyle = b.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const minDim = Math.min(bw, bh);
      const maxDim = Math.max(bw, bh);
      const fontSize = Math.max(5.5, Math.min(10, minDim * 0.42, (maxDim / Math.max(4, b.label.length)) * 1.45));
      ctx.font = `800 ${fontSize}px Rubik, sans-serif`;

      if (b.vertical) {
        ctx.translate(cx, cy);
        ctx.rotate(b.id === 'casse' ? -Math.PI / 2 : Math.PI / 2);
        ctx.fillText(b.label, 0, 0);
      } else {
        ctx.fillText(b.label, cx, cy);
      }
      ctx.restore();
    });

    // 4. Tracciato Percorso Ottimizzato
    const route = state.routeCache || computeOptimizedRoute();
    if (route && route.fullPath && route.fullPath.length > 1) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      route.fullPath.forEach((pt, idx) => {
        const px = (pt.x + 0.5) * cell;
        const py = (pt.y + 0.5) * cell;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(4.5, cell * 0.48);
      // Linea continua Antracite (#2B2D42) di base
      ctx.strokeStyle = '#2B2D42';
      ctx.lineWidth = Math.max(2.8, cell * 0.3);
      ctx.stroke();

      // Tratteggio animato Rosso Dominante (#D90429)
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = animOffset;
      ctx.strokeStyle = '#D90429';
      ctx.lineWidth = Math.max(2.4, cell * 0.26);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Marker Tappe Numerate (#D90429 = da prendere, Verde = completata, Bordo Giallo = selezionata)
    if (route && route.orderedStops) {
      route.orderedStops.forEach((stop, index) => {
        const pt = snapToNearestWalkable({ x: stop.zone.x, y: stop.zone.y });
        const cx = (pt.x + 0.5) * cell;
        const cy = (pt.y + 0.5) * cell;
        const isSelected = state.selectedStopIndex === index;
        const r = Math.max(7, cell * (isSelected ? 0.56 : 0.46));

        ctx.save();
        if (isSelected) {
          ctx.beginPath();
          ctx.arc(cx, cy, r + 4.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(141, 153, 174, 0.55)';
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = stop.allChecked ? '#16A34A' : '#D90429';
        ctx.fill();
        ctx.lineWidth = isSelected ? 2.8 : 2;
        ctx.strokeStyle = isSelected ? (state.darkMode ? '#EDF2F4' : '#2B2D42') : '#FFFFFF';
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.max(7.5, r * 1.05)}px Rubik, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(stop.allChecked ? '✓' : String(index + 1), cx, cy + 0.5);
        ctx.restore();
      });
    }

    // 6. Punto di Partenza IN (cerchio bianco/rosso a destra di INFO)
    if (state.map.entrance) {
      const sx = (state.map.entrance.x + 0.5) * cell;
      const sy = (state.map.entrance.y + 0.5) * cell;
      const sr = Math.max(8, cell * 0.52);

      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#D90429';
      ctx.stroke();

      ctx.fillStyle = '#D90429';
      ctx.font = `900 ${Math.max(7.5, sr * 0.95)}px Rubik, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('IN', sx, sy + 0.5);
      ctx.restore();
    }

    // 7. Punto Arrivo Casse
    if (state.map.checkout) {
      const ex = (state.map.checkout.x + 0.5) * cell;
      const ey = (state.map.checkout.y + 0.5) * cell;
      const er = Math.max(7, cell * 0.45);

      ctx.save();
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fillStyle = '#2B2D42';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 ${Math.max(7, er * 0.9)}px Rubik, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('€', ex, ey + 0.5);
      ctx.restore();
    }

    ctx.restore();
  }

  function handleMapTap(mode, clientX, clientY) {
    const cfg = canvasConfigs[mode];
    const canvas = document.getElementById(cfg.canvasId);
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    const viewW = rect.width;
    const viewH = rect.height;
    const cols = state.map.width;
    const rows = state.map.height;
    const padding = 6;
    const baseCell = Math.min((viewW - padding * 2) / cols, (viewH - padding * 2) / rows);
    const mapPixelW = baseCell * cols;
    const mapPixelH = baseCell * rows;

    const originX = (viewW - mapPixelW) / 2 + cfg.panX;
    const originY = (viewH - mapPixelH) / 2 + cfg.panY;

    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;

    // Inversione trasformazione zoom/pan per ottenere le coordinate mappa
    const mapX = (clickX - (originX + mapPixelW / 2)) / cfg.zoom + mapPixelW / 2;
    const mapY = (clickY - (originY + mapPixelH / 2)) / cfg.zoom + mapPixelH / 2;

    const route = state.routeCache || computeOptimizedRoute();
    if (!route || !route.orderedStops || route.orderedStops.length === 0) return;

    let closestIdx = -1;
    let closestDist = Infinity;
    const hitRadius = Math.max(20, baseCell * 1.15);

    route.orderedStops.forEach((stop, idx) => {
      const pt = snapToNearestWalkable({ x: stop.zone.x, y: stop.zone.y });
      const sx = (pt.x + 0.5) * baseCell;
      const sy = (pt.y + 0.5) * baseCell;
      const d = Math.hypot(mapX - sx, mapY - sy);
      if (d <= hitRadius && d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
    });

    if (closestIdx !== -1) {
      state.selectedStopIndex = closestIdx;
      const tappedStop = route.orderedStops[closestIdx];
      const itemsSummary = tappedStop.items.map(i => `${i.qty > 1 ? i.qty + 'x ' : ''}${i.name}`).join(', ');
      showToast(`Tappa ${closestIdx + 1} (${tappedStop.zone.name}): ${itemsSummary}`);

      updateFullscreenOverlay();
      drawCidacMapOnCanvas(mode);

      if (mode === 'route') {
        const stopHeaderEl = document.getElementById(`route-stop-header-${closestIdx}`);
        if (stopHeaderEl) {
          stopHeaderEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }

  function setupCanvasInteractions(mode) {
    const cfg = canvasConfigs[mode];
    const canvas = document.getElementById(cfg.canvasId);
    if (!canvas) return;

    let isDragging = false;
    let hasMoved = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let initialPinchDist = null;
    let initialZoom = 1;

    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isDragging = true;
      hasMoved = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging || initialPinchDist !== null) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
        hasMoved = true;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      cfg.panX += dx;
      cfg.panY += dy;
      drawCidacMapOnCanvas(mode);
    });

    const stopDrag = (e) => {
      if (isDragging && !hasMoved && initialPinchDist === null && e.type === 'pointerup') {
        handleMapTap(mode, e.clientX, e.clientY);
      }
      isDragging = false;
      if (e.pointerId !== undefined && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        initialPinchDist = Math.hypot(dx, dy);
        initialZoom = cfg.zoom;
      }
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && initialPinchDist) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const scaleFactor = dist / initialPinchDist;
        // Limite minimo 1.0x: non si rimpicciolisce mai sotto la dimensione mappa
        cfg.zoom = Math.max(1.0, Math.min(3.8, initialZoom * scaleFactor));
        drawCidacMapOnCanvas(mode);
      }
    }, { passive: true });

    canvas.addEventListener('touchend', () => {
      initialPinchDist = null;
    }, { passive: true });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      cfg.zoom = Math.max(1.0, Math.min(3.8, cfg.zoom + delta));
      drawCidacMapOnCanvas(mode);
    }, { passive: false });
  }

  // =====================================================================
  // 5. GESTIONE LISTA SPESA, QUANTITÀ, NOTE, INCOLLA E SPOSTAMENTO
  // =====================================================================
  function parseRawItemInput(rawStr) {
    let cleaned = rawStr.replace(/^[-*•\d.)\s]+/, '').trim();
    if (!cleaned) return null;

    let qty = 1;
    let note = '';

    const parenMatch = cleaned.match(/\(([^)]+)\)/);
    if (parenMatch) {
      note = parenMatch[1].trim();
      cleaned = cleaned.replace(parenMatch[0], '').trim();
    }

    // Gestisce sia "2x Latte" / "2 Latte" sia "x2 Latte"
    const prefixQty = cleaned.match(/^(?:(\d+)\s*[xX*]?|[xX*]\s*(\d+))\s+(.+)$/);
    if (prefixQty) {
      qty = Math.max(1, parseInt(prefixQty[1] || prefixQty[2], 10));
      cleaned = prefixQty[3].trim();
    } else {
      const suffixQty = cleaned.match(/^(.+?)\s+[xX*](\d+)$/);
      if (suffixQty) {
        cleaned = suffixQty[1].trim();
        qty = Math.max(1, parseInt(suffixQty[2], 10));
      }
    }

    // Rimuove eventuale "x " isolato rimasto all'inizio
    cleaned = cleaned.replace(/^[xX*]\s+/, '').trim();
    if (!cleaned) return null;
    const formattedName = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    return { name: formattedName, qty, note };
  }

  function lookupZoneIdForItemName(name) {
    const key = name.toLowerCase().trim();
    if (state.dictionary[key]) return state.dictionary[key];

    const dictKeys = Object.keys(state.dictionary);
    for (const dk of dictKeys) {
      if (key === dk || key.includes(dk) || dk.includes(key)) {
        if (key.length >= 3 && dk.length >= 3) {
          return state.dictionary[dk];
        }
      }
    }
    return null;
  }

  function addShoppingItem(rawText, forcedZoneId = null) {
    const parsed = typeof rawText === 'object' ? rawText : parseRawItemInput(rawText);
    if (!parsed) return false;

    const zoneId = forcedZoneId || lookupZoneIdForItemName(parsed.name);
    if (!zoneId) {
      state.pendingUnknownItem = parsed;
      showUnknownZonePicker(parsed.name);
      return false;
    }

    state.dictionary[parsed.name.toLowerCase()] = zoneId;

    // Se l'articolo è già presente in lista, aggiorna la sua quantità invece di duplicarlo
    const existingItem = state.shoppingList.find(
      i => i.name.toLowerCase().trim() === parsed.name.toLowerCase().trim()
    );
    if (existingItem) {
      existingItem.qty = (existingItem.qty || 1) + (parsed.qty || 1);
      if (parsed.note) {
        existingItem.note = existingItem.note
          ? `${existingItem.note}, ${parsed.note}`
          : parsed.note;
      }
      existingItem.checked = false;
      computeOptimizedRoute();
      saveState();
      renderAll();
      return true;
    }

    state.shoppingList.push({
      id: 'item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: parsed.name,
      qty: parsed.qty || 1,
      note: parsed.note || '',
      zoneId,
      checked: false
    });

    computeOptimizedRoute();
    saveState();
    renderAll();
    return true;
  }

  function showUnknownZonePicker(itemName) {
    const picker = document.getElementById('unknown-zone-picker');
    const scroll = document.getElementById('zone-pills-scroll');
    if (!picker || !scroll) return;

    const titleSpan = picker.querySelector('span');
    if (titleSpan) {
      titleSpan.textContent = `Dove si trova "${itemName}"?`;
    }

    scroll.innerHTML = '';
    state.zones.forEach(z => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shrink-0 px-3 py-2 rounded-xl bg-white hover:bg-retailYellow active:scale-95 border-2 border-cobalt font-display text-xs font-extrabold text-cobalt shadow-xs';
      btn.textContent = z.name;
      btn.addEventListener('click', () => {
        const pending = state.pendingUnknownItem;
        if (pending) {
          addShoppingItem(pending, z.id);
          state.pendingUnknownItem = null;
        }
        processNextUnknownInQueue();
      });
      scroll.appendChild(btn);
    });

    picker.classList.remove('hidden');
  }

  function hideUnknownZonePicker() {
    const picker = document.getElementById('unknown-zone-picker');
    if (picker) picker.classList.add('hidden');
    state.pendingUnknownItem = null;
    state.pendingUnknownQueue = [];
  }

  function processNextUnknownInQueue() {
    if (state.pendingUnknownQueue.length > 0) {
      const next = state.pendingUnknownQueue.shift();
      state.pendingUnknownItem = next;
      showUnknownZonePicker(next.name);
    } else {
      hideUnknownZonePicker();
    }
  }

  function toggleItemChecked(itemId) {
    const item = state.shoppingList.find(i => i.id === itemId);
    if (!item) return;
    item.checked = !item.checked;
    if (navigator.vibrate && item.checked) {
      navigator.vibrate(25);
    }
    computeOptimizedRoute();
    if (state.selectedStopIndex !== null && state.routeCache) {
      const selStop = state.routeCache.orderedStops[state.selectedStopIndex];
      if (!selStop || selStop.allChecked) {
        state.selectedStopIndex = null;
      }
    }
    saveState();
    renderAll();
  }

  function openMoveItemModal(itemId) {
    const item = state.shoppingList.find(i => i.id === itemId);
    if (!item) return;
    state.movingItemId = itemId;

    const backdrop = document.getElementById('move-item-modal-backdrop');
    const subtitle = document.getElementById('move-item-subtitle');
    const grid = document.getElementById('move-item-zones-grid');
    if (!backdrop || !grid) return;

    if (subtitle) subtitle.textContent = `Sposta "${item.name}" in un'altra corsia`;
    grid.innerHTML = '';

    state.zones.forEach(z => {
      const isCurrent = z.id === item.zoneId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `p-2.5 rounded-xl border-2 text-left transition active:scale-95 ${
        isCurrent
          ? 'bg-retailYellow border-cobalt text-cobalt font-black'
          : 'bg-ice hover:bg-white border-cobalt/30 text-cobalt font-bold'
      }`;
      btn.innerHTML = `
        <div class="font-display text-xs truncate">${z.name}</div>
        <div class="text-[10px] text-slate-600 truncate">${z.aisle}</div>
      `;
      btn.addEventListener('click', () => {
        item.zoneId = z.id;
        state.dictionary[item.name.toLowerCase()] = z.id;
        backdrop.classList.add('hidden');
        state.movingItemId = null;
        computeOptimizedRoute();
        saveState();
        renderAll();
        showToast(`"${item.name}" spostato in ${z.name}`);
      });
      grid.appendChild(btn);
    });

    backdrop.classList.remove('hidden');
  }

  // =====================================================================
  // 6. RENDERING UI (TAB SPESA, TAB PERCORSO, TAB ABITUALI, FULLSCREEN)
  // =====================================================================
  function updateHeaderBadges() {
    const total = state.shoppingList.length;
    const route = state.routeCache || computeOptimizedRoute();
    const badgeItems = document.getElementById('header-badge-items');
    const badgeSteps = document.getElementById('header-badge-steps');
    if (badgeItems) badgeItems.textContent = `${total} ${t('artUnit')}`;
    if (badgeSteps) {
      const steps = route ? route.totalSteps : 0;
      const meters = route ? route.totalMeters : 0;
      badgeSteps.textContent = total > 0 ? `~${steps} ${t('stepsUnit')} (${meters}m)` : `0 ${t('stepsUnit')}`;
    }
  }

  function renderShoppingList() {
    const listEl = document.getElementById('spesa-items-list');
    const emptyEl = document.getElementById('spesa-empty-state');
    if (!listEl || !emptyEl) return;

    listEl.innerHTML = '';
    if (state.shoppingList.length === 0) {
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');

    state.shoppingList.forEach(item => {
      const zone = state.zones.find(z => z.id === item.zoneId) || state.zones[0];
      const card = document.createElement('div');
      card.className = 'p-3 rounded-2xl bg-white border-2 border-cobalt shadow-xs space-y-2';

      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0 flex-1">
            <div class="font-display font-extrabold text-sm text-cobalt truncate">${item.name}</div>
            <button type="button" data-action="move-zone" class="mt-0.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-ice hover:bg-retailOrange hover:text-white border border-cobalt text-[11px] font-display font-bold text-cobalt max-w-full transition">
              <span class="truncate">${zone.name}</span>
              <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
              </svg>
            </button>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-action="dec-qty" aria-label="Diminuisci" class="w-8 h-8 rounded-lg bg-ice border border-cobalt flex items-center justify-center text-cobalt active:scale-90">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M5 12h14"/></svg>
            </button>
            <span class="w-7 text-center font-display font-black text-xs text-cobalt">${item.qty}x</span>
            <button type="button" data-action="inc-qty" aria-label="Aumenta" class="w-8 h-8 rounded-lg bg-ice border border-cobalt flex items-center justify-center text-cobalt active:scale-90">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.8" viewBox="0 0 24 24"><path stroke-linecap="round" d="M12 5v14m-7-7h14"/></svg>
            </button>
            <button type="button" data-action="delete" aria-label="Elimina" class="ml-1 w-8 h-8 rounded-lg bg-slate-200 hover:bg-cobalt hover:text-white border border-cobalt text-cobalt flex items-center justify-center active:scale-90 transition">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <input type="text" data-action="note" value="${item.note ? item.note.replace(/"/g, '&quot;') : ''}" placeholder="Nota rapida (es. 300g, stagionata, senza lattosio)..." class="w-full h-8 px-2.5 rounded-lg bg-ice border border-cobalt/30 focus:border-retailOrange focus:bg-white text-[11px] font-medium text-cobalt placeholder-slate-400 focus:outline-none" />
        </div>
      `;

      card.querySelector('[data-action="dec-qty"]').addEventListener('click', () => {
        if (item.qty > 1) {
          item.qty -= 1;
          saveState();
          renderShoppingList();
        }
      });
      card.querySelector('[data-action="inc-qty"]').addEventListener('click', () => {
        item.qty += 1;
        saveState();
        renderShoppingList();
      });
      card.querySelector('[data-action="delete"]').addEventListener('click', () => {
        state.shoppingList = state.shoppingList.filter(i => i.id !== item.id);
        computeOptimizedRoute();
        saveState();
        renderAll();
      });
      card.querySelector('[data-action="move-zone"]').addEventListener('click', () => {
        openMoveItemModal(item.id);
      });
      card.querySelector('[data-action="note"]').addEventListener('change', (e) => {
        item.note = e.target.value.trim();
        saveState();
      });

      listEl.appendChild(card);
    });
  }

  function renderHabitsView() {
    const container = document.getElementById('habits-container');
    const searchInput = document.getElementById('habits-search-input');
    if (!container) return;

    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const inListNames = new Set(state.shoppingList.map(i => i.name.toLowerCase()));
    const pinnedSet = new Set(state.pinnedItems.map(p => p.toLowerCase()));

    container.innerHTML = '';

    // Sezione 0: Abituali Adattivi (Quantità >= 4x oppure 4 spese consecutive)
    const smartHabits = getSmartHabitItems().filter(h => !query || h.name.toLowerCase().includes(query));
    if (smartHabits.length > 0) {
      const smartCard = document.createElement('div');
      smartCard.className = 'p-3 rounded-2xl bg-white border-2 border-retailOrange space-y-2 shadow-2xs';
      smartCard.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="font-display text-xs font-black uppercase tracking-wider text-retailOrange">Suggeriti dalle tue spese</span>
          <span class="text-[10px] font-bold text-slateMute">Auto-adattivi</span>
        </div>
        <div class="flex flex-wrap gap-1.5" id="smart-habits-grid"></div>
      `;

      const smartGrid = smartCard.querySelector('#smart-habits-grid');
      smartHabits.forEach(habit => {
        const alreadyInList = inListNames.has(habit.key);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `px-3 py-2 rounded-xl border-2 font-display text-xs font-extrabold transition flex items-center gap-1.5 active:scale-95 ${
          alreadyInList
            ? 'bg-green-100 border-green-600 text-green-900'
            : 'bg-ice hover:bg-retailOrange hover:text-white border-cobalt text-cobalt'
        }`;

        btn.innerHTML = `
          <span>${alreadyInList ? '✓' : '+'}</span>
          <span>${habit.name}</span>
          <span class="text-[9px] opacity-75 font-bold">(${habit.reason})</span>
        `;

        btn.addEventListener('click', () => {
          const existingIdx = state.shoppingList.findIndex(i => i.name.toLowerCase() === habit.key);
          if (existingIdx >= 0) {
            state.shoppingList.splice(existingIdx, 1);
            computeOptimizedRoute();
            saveState();
            renderAll();
            showToast(`"${habit.name}" rimosso dalla lista`);
          } else {
            if (addShoppingItem(habit.name)) {
              showToast(`"${habit.name}" aggiunto in lista`);
              renderHabitsView();
            }
          }
        });

        smartGrid.appendChild(btn);
      });

      container.appendChild(smartCard);
    }

    // Sezione 1: Prodotti Preferiti / Fissi Settimanali
    const filteredPinned = state.pinnedItems.filter(p => !query || p.toLowerCase().includes(query));
    if (filteredPinned.length > 0) {
      const pinnedCard = document.createElement('div');
      pinnedCard.className = 'p-3 rounded-2xl bg-white border-2 border-cobalt space-y-2 shadow-2xs';
      pinnedCard.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-display text-xs font-black uppercase tracking-wider text-cobalt">I tuoi fissi settimanali</span>
          <span class="text-[10px] font-bold text-slateMute">${filteredPinned.length} prodotti</span>
        </div>
        <div class="flex flex-wrap gap-1.5" id="pinned-habits-grid"></div>
      `;

      const pinnedGrid = pinnedCard.querySelector('#pinned-habits-grid');
      filteredPinned.forEach(name => {
        const alreadyInList = inListNames.has(name.toLowerCase());
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `px-3 py-2 rounded-xl border-2 font-display text-xs font-extrabold transition flex items-center gap-1.5 active:scale-95 ${
          alreadyInList
            ? 'bg-green-100 border-green-600 text-green-900'
            : 'bg-ice hover:bg-retailOrange hover:text-white border-cobalt text-cobalt'
        }`;
        btn.innerHTML = `<span>${alreadyInList ? '✓' : '+'}</span><span>${name}</span>`;
        btn.addEventListener('click', () => {
          const existingIdx = state.shoppingList.findIndex(i => i.name.toLowerCase() === name.toLowerCase());
          if (existingIdx >= 0) {
            state.shoppingList.splice(existingIdx, 1);
            computeOptimizedRoute();
            saveState();
            renderAll();
            showToast(`"${name}" rimosso dalla lista`);
          } else if (addShoppingItem(name)) {
            showToast(`"${name}" aggiunto in lista`);
            renderHabitsView();
          }
        });
        pinnedGrid.appendChild(btn);
      });

      container.appendChild(pinnedCard);
    }

    // Sezione 2: Tutti i prodotti memorizzati raggruppati per Corsia / Reparto
    state.zones.forEach(zone => {
      const zoneItems = Object.keys(state.dictionary)
        .filter(k => state.dictionary[k] === zone.id)
        .map(k => k.charAt(0).toUpperCase() + k.slice(1))
        .filter(label => !query || label.toLowerCase().includes(query) || zone.name.toLowerCase().includes(query))
        .sort();

      if (zoneItems.length === 0) return;

      const group = document.createElement('div');
      group.className = 'p-3 rounded-2xl bg-white border-2 border-cobalt/30 space-y-2';
      group.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-display text-xs font-black text-cobalt">${zone.name}</span>
          <span class="text-[10px] font-bold text-slateMute">${zone.aisle}</span>
        </div>
        <div class="flex flex-wrap gap-1.5" data-chips></div>
      `;

      const chipsBox = group.querySelector('[data-chips]');
      zoneItems.forEach(label => {
        const alreadyInList = inListNames.has(label.toLowerCase());
        const isPinned = pinnedSet.has(label.toLowerCase());

        const wrap = document.createElement('div');
        wrap.className = `inline-flex items-center rounded-xl border-2 overflow-hidden ${
          alreadyInList ? 'bg-green-100 border-green-600' : 'bg-ice border-cobalt/40'
        }`;

        wrap.innerHTML = `
          <button type="button" data-action="add" class="px-2.5 py-1.5 font-display text-xs font-extrabold ${
            alreadyInList ? 'text-green-900' : 'text-cobalt hover:bg-retailOrange hover:text-white'
          } transition flex items-center gap-1">
            <span>${alreadyInList ? '✓' : '+'}</span>
            <span>${label}</span>
          </button>
          <button type="button" data-action="pin" title="Fissa nei preferiti" class="px-2 py-1.5 border-l border-cobalt/20 text-xs ${
            isPinned ? 'text-retailOrange' : 'text-slateMute hover:text-cobalt'
          }">
            ★
          </button>
        `;

        wrap.querySelector('[data-action="add"]').addEventListener('click', () => {
          const existingIdx = state.shoppingList.findIndex(i => i.name.toLowerCase() === label.toLowerCase());
          if (existingIdx >= 0) {
            state.shoppingList.splice(existingIdx, 1);
            computeOptimizedRoute();
            saveState();
            renderAll();
            showToast(`"${label}" rimosso dalla lista`);
          } else if (addShoppingItem(label, zone.id)) {
            showToast(`"${label}" aggiunto in lista`);
            renderHabitsView();
          }
        });

        wrap.querySelector('[data-action="pin"]').addEventListener('click', () => {
          const idx = state.pinnedItems.findIndex(p => p.toLowerCase() === label.toLowerCase());
          if (idx >= 0) {
            state.pinnedItems.splice(idx, 1);
          } else {
            state.pinnedItems.push(label);
          }
          saveState();
          renderHabitsView();
        });

        chipsBox.appendChild(wrap);
      });

      container.appendChild(group);
    });
  }

  function renderPercorsoView() {
    const route = state.routeCache || computeOptimizedRoute();
    const checklistEl = document.getElementById('sorted-checklist');
    const progressText = document.getElementById('route-progress-text');
    const completeCard = document.getElementById('shopping-complete-card');
    const nextBadge = document.getElementById('next-stop-badge');
    const nextTitle = document.getElementById('next-stop-title');

    const total = state.shoppingList.length;
    const checkedCount = state.shoppingList.filter(i => i.checked).length;

    if (progressText) {
      progressText.textContent = t('takenCount', { c: checkedCount, t: total });
    }

    const nextStopIndex = route.orderedStops.findIndex(s => !s.allChecked);
    if (nextStopIndex !== -1) {
      const nextStop = route.orderedStops[nextStopIndex];
      if (nextBadge) nextBadge.textContent = String(nextStopIndex + 1);
      if (nextTitle) nextTitle.textContent = `${nextStop.zone.name} • ${nextStop.zone.aisle}`;
    } else {
      if (nextBadge) nextBadge.textContent = '✓';
      if (nextTitle) nextTitle.textContent = total > 0 ? t('goCheckout') : t('addFirst');
    }

    if (completeCard) {
      if (total > 0 && checkedCount === total) {
        completeCard.classList.remove('hidden');
      } else {
        completeCard.classList.add('hidden');
      }
    }

    if (checklistEl) {
      checklistEl.innerHTML = '';
      route.orderedStops.forEach((stop, sIdx) => {
        const isSelected = state.selectedStopIndex === sIdx;
        const stopHeader = document.createElement('div');
        stopHeader.id = `route-stop-header-${sIdx}`;
        stopHeader.className = `pt-1 flex items-center gap-2 rounded-lg px-1.5 py-1 transition ${isSelected ? 'bg-retailOrange/15 ring-2 ring-retailOrange' : ''}`;
        stopHeader.innerHTML = `
          <span class="w-5 h-5 rounded-md ${stop.allChecked ? 'bg-green-600' : 'bg-retailRed'} text-white font-display font-black text-[11px] flex items-center justify-center border border-cobalt shrink-0">${stop.allChecked ? '✓' : sIdx + 1}</span>
          <span class="font-display text-xs font-black text-cobalt truncate">${stop.zone.name}</span>
          <span class="text-[10px] font-bold text-slate-500 shrink-0">(${stop.zone.aisle})</span>
        `;
        checklistEl.appendChild(stopHeader);

        stop.items.forEach(item => {
          const row = document.createElement('div');
          row.className = `p-3 rounded-xl border-2 transition flex items-center justify-between gap-2 ${
            item.checked
              ? 'bg-slate-100 border-slate-300 opacity-65'
              : 'bg-white border-cobalt shadow-xs'
          }`;

          row.innerHTML = `
            <button type="button" data-action="toggle" class="flex items-center gap-3 min-w-0 flex-1 text-left">
              <span class="w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 font-display font-black text-xs ${
                item.checked ? 'bg-green-600 border-green-700 text-white' : 'bg-ice border-cobalt text-transparent'
              }">✓</span>
              <div class="min-w-0 flex-1">
                <div class="font-display font-extrabold text-sm ${item.checked ? 'line-through text-slate-500' : 'text-cobalt'} truncate">
                  ${item.qty > 1 ? `<span class="text-retailOrange">${item.qty}x</span> ` : ''}${item.name}
                </div>
                ${item.note ? `<div class="text-[11px] font-semibold text-slate-600 truncate">${item.note}</div>` : ''}
              </div>
            </button>

            <button type="button" data-action="move" class="px-2.5 py-1.5 rounded-lg bg-retailYellow/60 hover:bg-retailYellow border border-cobalt font-display text-[11px] font-extrabold text-cobalt shrink-0 active:scale-95">
              ${t('moveBtn')}
            </button>
          `;

          row.querySelector('[data-action="toggle"]').addEventListener('click', () => {
            toggleItemChecked(item.id);
          });
          row.querySelector('[data-action="move"]').addEventListener('click', (e) => {
            e.stopPropagation();
            openMoveItemModal(item.id);
          });

          checklistEl.appendChild(row);
        });
      });
    }

    updateFullscreenOverlay();
    drawCidacMapOnCanvas('route');
  }

  function updateFullscreenOverlay() {
    const route = state.routeCache || computeOptimizedRoute();
    const total = state.shoppingList.length;
    const fsBadge = document.getElementById('fs-stop-badge');
    const fsZone = document.getElementById('fs-stop-zone');
    const fsItem = document.getElementById('fs-stop-item');
    const fsSteps = document.getElementById('fs-steps-badge');
    const fsCheckBtn = document.getElementById('btn-fs-check-item');

    if (fsSteps) {
      fsSteps.textContent = total > 0 ? `~${route.totalSteps} ${t('stepsUnit')} • ${route.totalMeters}m` : `0 ${t('stepsUnit')}`;
    }
    if (fsCheckBtn) {
      const span = fsCheckBtn.querySelector('span');
      if (span) span.textContent = t('takeBtn');
    }

    const hasManualSelection =
      state.selectedStopIndex !== null &&
      route.orderedStops[state.selectedStopIndex] &&
      !route.orderedStops[state.selectedStopIndex].allChecked;

    const targetStopIndex = hasManualSelection
      ? state.selectedStopIndex
      : route.orderedStops.findIndex(s => !s.allChecked);

    if (targetStopIndex !== -1) {
      const targetStop = route.orderedStops[targetStopIndex];
      const nextUncheckedItem = targetStop.items.find(i => !i.checked);
      if (fsBadge) fsBadge.textContent = String(targetStopIndex + 1);
      if (fsZone) fsZone.textContent = `${targetStopIndex + 1}. ${targetStop.zone.name}`;
      if (fsItem && nextUncheckedItem) {
        const qtyPrefix = nextUncheckedItem.qty > 1 ? `${nextUncheckedItem.qty}x ` : '';
        const noteSuffix = nextUncheckedItem.note ? ` (${nextUncheckedItem.note})` : '';
        fsItem.textContent = `${qtyPrefix}${nextUncheckedItem.name}${noteSuffix}`;
      }
      if (fsCheckBtn) {
        fsCheckBtn.classList.remove('hidden');
        fsCheckBtn.dataset.targetItemId = nextUncheckedItem ? nextUncheckedItem.id : '';
      }
    } else {
      if (fsBadge) fsBadge.textContent = '✓';
      if (fsZone) fsZone.textContent = t('completeTitle');
      if (fsItem) fsItem.textContent = t('goCheckout');
      if (fsCheckBtn) fsCheckBtn.classList.add('hidden');
    }
  }

  function renderSettingsDictionary() {
    const selectEl = document.getElementById('dict-zone-select');
    const listEl = document.getElementById('settings-dict-list');
    const countEl = document.getElementById('lbl-settings-dict-count');
    const filterEl = document.getElementById('dict-filter-input');

    if (selectEl) {
      const prevVal = selectEl.value;
      selectEl.innerHTML = '';
      state.zones.forEach(z => {
        const opt = document.createElement('option');
        opt.value = z.id;
        opt.textContent = z.name;
        selectEl.appendChild(opt);
      });
      if (prevVal && state.zones.some(z => z.id === prevVal)) {
        selectEl.value = prevVal;
      }
    }

    const keys = Object.keys(state.dictionary).sort();
    if (countEl) {
      countEl.textContent = t('dictCount', { n: keys.length });
    }

    if (!listEl) return;
    const query = filterEl ? filterEl.value.trim().toLowerCase() : '';
    const filtered = query ? keys.filter(k => k.includes(query)) : keys;

    listEl.innerHTML = '';
    filtered.forEach(k => {
      const z = state.zones.find(zone => zone.id === state.dictionary[k]);
      const row = document.createElement('div');
      row.className = 'flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white border border-cobalt/25 text-xs';
      const label = k.charAt(0).toUpperCase() + k.slice(1);
      row.innerHTML = `
        <div class="truncate pr-2">
          <span class="font-display font-bold text-cobalt">${label}</span>
          <span class="ml-1.5 text-[10px] font-semibold text-slate-500">• ${z ? z.name : ''}</span>
        </div>
        <button type="button" class="text-retailRed font-display font-black text-[11px] px-1.5 py-0.5 rounded hover:bg-retailRed/10 shrink-0">✕</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        delete state.dictionary[k];
        saveState();
        renderSettingsDictionary();
        showToast(t('toastDictDeleted', { name: label }));
      });
      listEl.appendChild(row);
    });
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    ['spesa', 'percorso', 'abituali'].forEach(tab => {
      const view = document.getElementById(`view-${tab}`);
      if (view) view.classList.toggle('hidden', tab !== tabName);
    });

    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('text-white/60', !isActive);
    });

    if (tabName === 'percorso') {
      computeOptimizedRoute();
      renderPercorsoView();
      setTimeout(() => drawCidacMapOnCanvas('route'), 40);
    } else if (tabName === 'abituali') {
      renderHabitsView();
    }
  }

  function openFullscreenMap() {
    const modal = document.getElementById('fullscreen-map-modal');
    if (!modal) return;
    canvasConfigs.fs.zoom = 1;
    canvasConfigs.fs.panX = 0;
    canvasConfigs.fs.panY = 0;
    computeOptimizedRoute();
    updateFullscreenOverlay();
    modal.classList.remove('hidden');
    setTimeout(() => drawCidacMapOnCanvas('fs'), 40);
  }

  function closeFullscreenMap() {
    const modal = document.getElementById('fullscreen-map-modal');
    if (modal) modal.classList.add('hidden');
  }

  function renderAll() {
    updateHeaderBadges();
    renderShoppingList();
    if (state.activeTab === 'percorso') {
      renderPercorsoView();
    } else if (state.activeTab === 'abituali') {
      renderHabitsView();
    }
    const fsModal = document.getElementById('fullscreen-map-modal');
    if (fsModal && !fsModal.classList.contains('hidden')) {
      updateFullscreenOverlay();
      drawCidacMapOnCanvas('fs');
    }
  }

  // =====================================================================
  // 7. BINDING EVENTI & INIZIALIZZAZIONE
  // =====================================================================
  function bindEvents() {
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    const itemInput = document.getElementById('item-input');
    const autoBox = document.getElementById('autocomplete-box');
    const addForm = document.getElementById('add-item-form');

    if (itemInput && autoBox) {
      itemInput.addEventListener('input', () => {
        const q = itemInput.value.trim().toLowerCase();
        if (q.length < 2) {
          autoBox.classList.add('hidden');
          return;
        }
        const matches = Object.keys(state.dictionary)
          .filter(k => k.includes(q))
          .slice(0, 6);

        if (matches.length === 0) {
          autoBox.classList.add('hidden');
          return;
        }

        autoBox.innerHTML = '';
        matches.forEach(m => {
          const z = state.zones.find(zone => zone.id === state.dictionary[m]);
          const row = document.createElement('button');
          row.type = 'button';
          row.className = 'w-full px-3.5 py-2.5 text-left flex items-center justify-between hover:bg-retailYellow/30';
          const label = m.charAt(0).toUpperCase() + m.slice(1);
          row.innerHTML = `
            <span class="font-display font-extrabold text-xs text-cobalt">${label}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-ice border border-cobalt/30 text-cobalt">${z ? z.name : ''}</span>
          `;
          row.addEventListener('click', () => {
            addShoppingItem(label, state.dictionary[m]);
            itemInput.value = '';
            autoBox.classList.add('hidden');
          });
          autoBox.appendChild(row);
        });
        autoBox.classList.remove('hidden');
      });
    }

    if (addForm && itemInput) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = itemInput.value.trim();
        if (!val) return;
        const added = addShoppingItem(val);
        itemInput.value = '';
        if (autoBox) autoBox.classList.add('hidden');
        if (added) showToast(t('toastAdded'));
      });
    }

    const btnCancelPicker = document.getElementById('btn-cancel-zone-picker');
    if (btnCancelPicker) {
      btnCancelPicker.addEventListener('click', hideUnknownZonePicker);
    }

    const btnStartRoute = document.getElementById('btn-start-route');
    if (btnStartRoute) {
      btnStartRoute.addEventListener('click', () => {
        if (state.shoppingList.length === 0) {
          showToast(t('toastEmptyRoute'));
          return;
        }
        switchTab('percorso');
      });
    }

    // Tab Abituali
    const btnAddAllPinned = document.getElementById('btn-add-all-pinned');
    const habitsSearchInput = document.getElementById('habits-search-input');
    if (btnAddAllPinned) {
      btnAddAllPinned.addEventListener('click', () => {
        const existing = new Set(state.shoppingList.map(i => i.name.toLowerCase()));
        let added = 0;
        state.pinnedItems.forEach(name => {
          if (!existing.has(name.toLowerCase())) {
            if (addShoppingItem(name)) added++;
          }
        });
        renderHabitsView();
        showToast(added > 0 ? `${added} prodotti abituali aggiunti!` : 'Tutti i fissi sono già in lista');
      });
    }
    if (habitsSearchInput) {
      habitsSearchInput.addEventListener('input', renderHabitsView);
    }

    // Modal Impostazioni
    const settingsBackdrop = document.getElementById('settings-modal-backdrop');
    const btnOpenSettings = document.getElementById('btn-open-settings');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const btnToggleDark = document.getElementById('btn-toggle-dark-mode');
    const dictAddForm = document.getElementById('dict-add-form');
    const dictItemInput = document.getElementById('dict-item-name');
    const dictZoneSelect = document.getElementById('dict-zone-select');
    const dictFilterInput = document.getElementById('dict-filter-input');

    if (btnOpenSettings && settingsBackdrop) {
      btnOpenSettings.addEventListener('click', () => {
        renderSettingsDictionary();
        settingsBackdrop.classList.remove('hidden');
      });
    }
    if (btnCloseSettings && settingsBackdrop) {
      btnCloseSettings.addEventListener('click', () => settingsBackdrop.classList.add('hidden'));
    }
    if (btnToggleDark) {
      btnToggleDark.addEventListener('click', () => {
        state.darkMode = !state.darkMode;
        applyThemeAndLanguage();
        saveState();
        if (state.activeTab === 'percorso') drawCidacMapOnCanvas('route');
      });
    }
    document.querySelectorAll('.lang-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (I18N[lang]) {
          state.lang = lang;
          applyThemeAndLanguage();
          saveState();
          renderAll();
          renderSettingsDictionary();
        }
      });
    });
    if (dictAddForm && dictItemInput && dictZoneSelect) {
      dictAddForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawName = dictItemInput.value.trim();
        const zoneId = dictZoneSelect.value;
        if (!rawName || !zoneId) return;
        const formatted = rawName.charAt(0).toUpperCase() + rawName.slice(1);
        state.dictionary[rawName.toLowerCase()] = zoneId;
        dictItemInput.value = '';
        saveState();
        renderSettingsDictionary();
        const z = state.zones.find(zone => zone.id === zoneId);
        showToast(t('toastDictSaved', { name: formatted, zone: z ? z.name : '' }));
      });
    }
    if (dictFilterInput) {
      dictFilterInput.addEventListener('input', renderSettingsDictionary);
    }

    const btnLoadDemo = document.getElementById('btn-load-demo');
    if (btnLoadDemo) {
      btnLoadDemo.addEventListener('click', () => {
        const demoItems = [
          'Banane',
          '2x Latte',
          'Fontina (stagionata)',
          'Pasta',
          'Prosciutto cotto (150g)',
          'Piselli surgelati',
          'Acqua naturale'
        ];
        demoItems.forEach(txt => addShoppingItem(txt));
        showToast('Spesa tipo CIDAC caricata');
      });
    }

    const btnClearList = document.getElementById('btn-clear-list');
    const clearModalBackdrop = document.getElementById('confirm-clear-modal-backdrop');
    const btnCancelClear = document.getElementById('btn-cancel-clear-list');
    const btnConfirmClear = document.getElementById('btn-confirm-clear-list');

    if (btnClearList) {
      btnClearList.addEventListener('click', () => {
        if (state.shoppingList.length === 0) {
          showToast('La lista è già vuota');
          return;
        }
        if (clearModalBackdrop) {
          clearModalBackdrop.classList.remove('hidden');
        }
      });
    }
    if (btnCancelClear && clearModalBackdrop) {
      btnCancelClear.addEventListener('click', () => {
        clearModalBackdrop.classList.add('hidden');
      });
    }
    if (btnConfirmClear && clearModalBackdrop) {
      btnConfirmClear.addEventListener('click', () => {
        state.shoppingList = [];
        computeOptimizedRoute();
        saveState();
        renderAll();
        clearModalBackdrop.classList.add('hidden');
        showToast('Lista svuotata');
      });
    }

    const pasteBackdrop = document.getElementById('paste-modal-backdrop');
    const btnOpenPaste = document.getElementById('btn-open-paste-modal');
    const btnClosePaste = document.getElementById('btn-close-paste-modal');
    const btnConfirmPaste = document.getElementById('btn-confirm-paste-list');
    const pasteTextarea = document.getElementById('paste-list-textarea');

    if (btnOpenPaste && pasteBackdrop) {
      btnOpenPaste.addEventListener('click', () => {
        pasteBackdrop.classList.remove('hidden');
        if (pasteTextarea) pasteTextarea.focus();
      });
    }
    if (btnClosePaste && pasteBackdrop) {
      btnClosePaste.addEventListener('click', () => pasteBackdrop.classList.add('hidden'));
    }
    if (btnConfirmPaste && pasteTextarea && pasteBackdrop) {
      btnConfirmPaste.addEventListener('click', () => {
        const raw = pasteTextarea.value.trim();
        if (!raw) return;
        const tokens = raw.split(/[\n,;]+/).map(s => s.trim()).filter(Boolean);
        let importedCount = 0;
        const unknowns = [];

        tokens.forEach(tok => {
          const parsed = parseRawItemInput(tok);
          if (!parsed) return;
          const zId = lookupZoneIdForItemName(parsed.name);
          if (zId) {
            state.dictionary[parsed.name.toLowerCase()] = zId;
            const existingItem = state.shoppingList.find(
              i => i.name.toLowerCase().trim() === parsed.name.toLowerCase().trim()
            );
            if (existingItem) {
              existingItem.qty = (existingItem.qty || 1) + (parsed.qty || 1);
              if (parsed.note) {
                existingItem.note = existingItem.note
                  ? `${existingItem.note}, ${parsed.note}`
                  : parsed.note;
              }
              existingItem.checked = false;
            } else {
              state.shoppingList.push({
                id: 'item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                name: parsed.name,
                qty: parsed.qty,
                note: parsed.note,
                zoneId: zId,
                checked: false
              });
            }
            importedCount++;
          } else {
            unknowns.push(parsed);
          }
        });

        pasteTextarea.value = '';
        pasteBackdrop.classList.add('hidden');
        computeOptimizedRoute();
        saveState();
        renderAll();

        if (unknowns.length > 0) {
          state.pendingUnknownQueue = unknowns;
          processNextUnknownInQueue();
          showToast(`${importedCount} importati, assegna ${unknowns.length} nuovi`);
        } else {
          showToast(`${importedCount} articoli importati!`);
        }
      });
    }

    const moveBackdrop = document.getElementById('move-item-modal-backdrop');
    const btnCloseMove = document.getElementById('btn-close-move-modal');
    if (btnCloseMove && moveBackdrop) {
      btnCloseMove.addEventListener('click', () => moveBackdrop.classList.add('hidden'));
    }

    const btnResetWalk = document.getElementById('btn-reset-walk');
    if (btnResetWalk) {
      btnResetWalk.addEventListener('click', () => {
        state.selectedStopIndex = null;
        state.shoppingList.forEach(i => { i.checked = false; });
        computeOptimizedRoute();
        saveState();
        renderAll();
        showToast('Spunte azzerate, riparti da IN');
      });
    }

    const btnFinishShopping = document.getElementById('btn-finish-shopping');
    if (btnFinishShopping) {
      btnFinishShopping.addEventListener('click', () => {
        recordCompletedShoppingTrip(state.shoppingList);
        state.shoppingList = [];
        computeOptimizedRoute();
        saveState();
        switchTab('spesa');
        renderAll();
        showToast('Spesa archiviata e Abituali aggiornati!');
      });
    }

    const btnOpenFsRoute = document.getElementById('btn-open-fullscreen-route');
    const btnCloseFs = document.getElementById('btn-close-fullscreen');
    const btnFsZoomIn = document.getElementById('btn-fs-zoom-in');
    const btnFsZoomOut = document.getElementById('btn-fs-zoom-out');
    const btnFsRecenter = document.getElementById('btn-fs-recenter');
    const btnFsCheck = document.getElementById('btn-fs-check-item');

    if (btnOpenFsRoute) btnOpenFsRoute.addEventListener('click', openFullscreenMap);
    if (btnCloseFs) btnCloseFs.addEventListener('click', closeFullscreenMap);

    if (btnFsZoomIn) {
      btnFsZoomIn.addEventListener('click', () => {
        canvasConfigs.fs.zoom = Math.min(3.8, canvasConfigs.fs.zoom + 0.4);
        drawCidacMapOnCanvas('fs');
      });
    }
    if (btnFsZoomOut) {
      btnFsZoomOut.addEventListener('click', () => {
        canvasConfigs.fs.zoom = Math.max(1.0, canvasConfigs.fs.zoom - 0.4);
        drawCidacMapOnCanvas('fs');
      });
    }
    if (btnFsRecenter) {
      btnFsRecenter.addEventListener('click', () => {
        state.selectedStopIndex = null;
        canvasConfigs.fs.zoom = 1;
        canvasConfigs.fs.panX = 0;
        canvasConfigs.fs.panY = 0;
        updateFullscreenOverlay();
        drawCidacMapOnCanvas('fs');
      });
    }
    if (btnFsCheck) {
      btnFsCheck.addEventListener('click', () => {
        const targetId = btnFsCheck.dataset.targetItemId;
        if (targetId) toggleItemChecked(targetId);
      });
    }

    window.addEventListener('resize', () => {
      if (state.activeTab === 'percorso') drawCidacMapOnCanvas('route');
      const fsModal = document.getElementById('fullscreen-map-modal');
      if (fsModal && !fsModal.classList.contains('hidden')) drawCidacMapOnCanvas('fs');
    });
  }

  function initApp() {
    loadState();
    applyThemeAndLanguage();
    computeOptimizedRoute();
    setupCanvasInteractions('route');
    setupCanvasInteractions('fs');
    bindEvents();
    renderAll();
    startRouteAnimationLoop();
    generatePaddedAppIcons();
  }

  // Genera automaticamente un'icona 512x512 con margine bianco del 22% attorno a image2.png
  // così Android e iOS non tagliano mai i bordi del carrello quando installi l'app
  function generatePaddedAppIcons() {
    const img = new Image();
    img.src = 'image2.png';
    img.onload = () => {
      try {
        const size = 512;
        const padding = Math.round(size * 0.22); // 22% di margine di sicurezza su tutti i lati
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        // Sfondo bianco pulito
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);

        // Disegna image2.png centrato nell'area interna sicura
        const avail = size - padding * 2;
        const scale = Math.min(avail / img.width, avail / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (size - drawW) / 2;
        const offsetY = (size - drawH) / 2;
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

        const paddedDataUrl = canvas.toDataURL('image/png');

        // Aggiorna favicon e apple-touch-icon
        document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(link => {
          link.href = paddedDataUrl;
        });

        // Aggiorna anche il manifest PWA in memoria con l'icona centrata
        const dynamicManifest = {
          name: 'CIDAC // ROUTE - Navigatore Spesa',
          short_name: 'CIDAC Route',
          description: 'Calcola il percorso più rapido tra le corsie del supermercato CIDAC',
          start_url: new URL('./index.html', window.location.href).href,
          scope: new URL('./', window.location.href).href,
          display: 'standalone',
          orientation: 'portrait',
          background_color: '#FFFFFF',
          theme_color: '#D90429',
          icons: [
            { src: paddedDataUrl, sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: paddedDataUrl, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
          ]
        };

        const manifestBlob = new Blob([JSON.stringify(dynamicManifest)], { type: 'application/json' });
        const manifestUrl = URL.createObjectURL(manifestBlob);
        const manifestLink = document.querySelector('link[rel="manifest"]');
        if (manifestLink) {
          manifestLink.href = manifestUrl;
        }
      } catch (err) {
        console.warn('Impossibile generare icona centrata:', err);
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service Worker non registrato:', err);
      });
    });
  }
})();
