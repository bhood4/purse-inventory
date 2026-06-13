/* ----------------------------------------------------
   LUXE KEEP — CORE APPLICATION LOGIC (app.js)
   ---------------------------------------------------- */

// Predefined list of authorized Gmail addresses that can access the application
const ALLOWED_EMAILS = [
    "bhood4@gmail.com",
    "zoehood3791@gmail.com",
    "craskin@emory.edu"
];

// ==========================================
// 1. DATA CONSTANTS & ILLUSTRATION GENERATOR
// ==========================================

// Pre-designed elegant inline SVG silhouettes for purse categories with metallic golden/champagne color styling
const PURSE_SILHOUETTES = {
    "Flap Bag": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Shoulder chain -->
            <path d="M 25,30 C 25,5 75,5 75,30" fill="none" stroke="url(#goldGrad)" stroke-width="2.5" stroke-dasharray="1,2" />
            <path d="M 23,30 C 23,2 77,2 77,30" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Bag Body -->
            <rect x="20" y="30" width="60" height="42" rx="6" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Quilt pattern -->
            <path d="M 20,40 L 80,40 M 20,50 L 80,50 M 20,60 L 80,60" fill="none" stroke="rgba(212,175,55,0.15)" stroke-width="1" />
            <path d="M 32,30 L 72,72 M 48,30 L 80,62 M 20,38 L 54,72 M 68,30 L 20,72 C 20,72 56,30 20,62" fill="none" stroke="rgba(212,175,55,0.1)" stroke-width="1" />
            <!-- Flap Overlay -->
            <path d="M 20,30 L 80,30 L 80,52 L 50,62 L 20,52 Z" fill="#262420" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Luxury Clasp -->
            <circle cx="50" cy="54" r="4.5" fill="url(#goldGrad)" />
            <circle cx="50" cy="54" r="2" fill="#111" />
            <rect x="47" y="52" width="6" height="4" rx="1" fill="none" stroke="url(#goldGrad)" stroke-width="1" />
        </svg>
    `,
    "Tote": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Handles -->
            <path d="M 32,32 C 32,12 42,12 42,32" fill="none" stroke="url(#goldGrad)" stroke-width="2.5" />
            <path d="M 58,32 C 58,12 68,12 68,32" fill="none" stroke="url(#goldGrad)" stroke-width="2.5" />
            <!-- Tote Body (Trapezoid) -->
            <path d="M 22,32 L 78,32 L 72,74 L 28,74 Z" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Vertical bands -->
            <line x1="38" y1="32" x2="38" y2="74" stroke="rgba(212,175,55,0.2)" stroke-width="2" />
            <line x1="62" y1="32" x2="62" y2="74" stroke="rgba(212,175,55,0.2)" stroke-width="2" />
            <!-- Center Branding Plaque -->
            <rect x="44" y="46" width="12" height="6" rx="1" fill="url(#goldGrad)" />
            <line x1="46" y1="49" x2="54" y2="49" stroke="#111" stroke-width="0.8" />
        </svg>
    `,
    "Clutch": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Envelope Body -->
            <rect x="18" y="26" width="64" height="38" rx="3" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Flap Triangle -->
            <path d="M 18,26 L 82,26 L 50,48 Z" fill="#292620" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Metal Trim edge -->
            <line x1="18" y1="26" x2="82" y2="26" stroke="url(#goldGrad)" stroke-width="3" />
            <!-- Elegant Button Clasp -->
            <polygon points="50,44 54,49 50,54 46,49" fill="url(#goldGrad)" />
            <!-- Wrist strap -->
            <path d="M 18,34 C 10,34 8,56 18,52" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" />
        </svg>
    `,
    "Crossbody": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Long Crossbody Strap -->
            <path d="M 15,35 C 10,-10 90,-10 85,35" fill="none" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Saddle Body -->
            <path d="M 24,30 L 76,30 C 76,30 78,65 50,68 C 22,65 24,30 24,30 Z" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Big Flap Overlay -->
            <path d="M 24,30 L 76,30 C 76,30 78,54 50,58 C 22,54 24,30 24,30 Z" fill="#2B2822" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Gold Tassel / Ring Clasp -->
            <circle cx="50" cy="50" r="6" fill="none" stroke="url(#goldGrad)" stroke-width="2" />
            <path d="M 50,56 L 50,66 M 48,58 L 48,64 M 52,58 L 52,64" stroke="url(#goldGrad)" stroke-width="1" />
        </svg>
    `,
    "Satchel/Top Handle": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Rigid Top Handle -->
            <path d="M 35,28 C 35,12 65,12 65,28" fill="none" stroke="url(#goldGrad)" stroke-width="3" stroke-linecap="round" />
            <!-- Satchel Body -->
            <path d="M 24,28 L 76,28 L 82,68 C 82,72 78,74 74,74 L 26,74 C 22,74 18,72 18,68 Z" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Hanging Keybell tag -->
            <path d="M 64,28 L 70,44 L 73,44 L 67,28 Z" fill="url(#goldGrad)" opacity="0.8" />
            <polygon points="70,44 74,48 70,52 66,48" fill="url(#goldGrad)" />
            <!-- Flap and Straps -->
            <path d="M 24,28 L 76,28 L 74,42 L 26,42 Z" fill="#2A2823" stroke="url(#goldGrad)" stroke-width="1" />
            <rect x="34" y="28" width="5" height="26" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="1" />
            <rect x="61" y="28" width="5" height="26" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="1" />
            <!-- Central Lock Plate -->
            <rect x="45" y="38" width="10" height="10" rx="1.5" fill="url(#goldGrad)" />
            <circle cx="50" cy="43" r="1.5" fill="#111" />
        </svg>
    `,
    "Backpack": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Small top loop -->
            <path d="M 44,22 C 44,14 56,14 56,22" fill="none" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Dome Body -->
            <path d="M 24,72 L 24,42 C 24,28 34,22 50,22 C 66,22 76,28 76,42 L 76,72 C 76,74 74,76 72,76 L 28,76 C 26,76 24,74 24,72 Z" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Front pocket -->
            <path d="M 32,54 L 68,54 C 72,54 72,74 68,74 L 32,74 C 28,74 28,54 32,54 Z" fill="#24221E" stroke="url(#goldGrad)" stroke-width="1.5" />
            <!-- Gold Zipper Trim -->
            <path d="M 28,42 C 28,30 36,25 50,25 C 64,25 72,30 72,42" fill="none" stroke="url(#goldGrad)" stroke-width="1" stroke-dasharray="2,2" />
            <circle cx="50" cy="54" r="2.5" fill="url(#goldGrad)" />
        </svg>
    `,
    "Other": `
        <svg viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#F3E5AB" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#AA7C11" stop-opacity="0.8"/>
                </linearGradient>
            </defs>
            <!-- Handle -->
            <circle cx="50" cy="28" r="14" fill="none" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Abstract Round Bag -->
            <circle cx="50" cy="48" r="22" fill="#1C1B18" stroke="url(#goldGrad)" stroke-width="2" />
            <!-- Quilt / Texture Grid -->
            <path d="M 34,34 Q 50,50 66,34" fill="none" stroke="rgba(212,175,55,0.2)" stroke-width="1.5" />
            <circle cx="50" cy="48" r="4.5" fill="url(#goldGrad)" />
        </svg>
    `
};

// Fallback illustrations selector
function getStyleSilhouette(style) {
    return PURSE_SILHOUETTES[style] || PURSE_SILHOUETTES["Other"];
}

// Pre-configured realistic seed data to demonstrate premium analytics immediately on first load
const SEED_PURSES = [
    {
        id: "purse-seed-1",
        name: "Classic Double Flap",
        brand: "Chanel",
        model: "Medium 25.5",
        style: "Flap Bag",
        color: "Noir (Black)",
        material: "Caviar Leather",
        hardware: "Gold-Tone (GHW)",
        size: "Medium",
        condition: "Excellent",
        purchaseDate: "2023-11-12",
        purchasePrice: 10200,
        marketValue: 10500,
        location: "Closet Display Case A",
        status: "In Use",
        notes: "Purchased at the Paris Rue Cambon flagship boutique. A cornerstone piece. Conditioned twice a year with Cadillac Leather Lotion. Kept stuffed with acid-free tissue paper in its original dustbag.",
        image: "",
        wears: [
            "2026-05-28T14:30:00.000Z",
            "2026-05-15T19:00:00.000Z",
            "2026-04-30T12:00:00.000Z",
            "2026-04-12T20:15:00.000Z",
            "2026-03-20T18:30:00.000Z",
            "2026-02-14T21:00:00.000Z",
            "2026-01-01T15:00:00.000Z",
            "2025-12-25T11:00:00.000Z",
            "2025-11-30T18:00:00.000Z",
            "2025-10-15T19:30:00.000Z"
        ],
        careLogs: [
            { id: "care-1a", date: "2026-05-01", action: "Leather deep conditioning", cost: 0 },
            { id: "care-1b", date: "2025-11-15", action: "Professional spa cleaning & hardware polishing", cost: 150 }
        ]
    },
    {
        id: "purse-seed-2",
        name: "Birkin 30",
        brand: "Hermès",
        model: "Birkin 30 Veau Togo",
        style: "Satchel/Top Handle",
        color: "Gold (Tan)",
        material: "Togo Leather",
        hardware: "Gold-Tone (GHW)",
        size: "30 cm",
        condition: "Pristine",
        purchaseDate: "2025-02-18",
        purchasePrice: 12500,
        marketValue: 24000,
        location: "Closet Vault Shelf 1",
        status: "Stored",
        notes: "Sought-after classic H Gold color in robust Togo leather. Hardware seals still partially intact on bottom feet. Highly collectible resale piece.",
        image: "",
        wears: [
            "2026-05-10T11:00:00.000Z",
            "2026-04-05T13:30:00.000Z",
            "2026-03-12T19:00:00.000Z"
        ],
        careLogs: [
            { id: "care-2a", date: "2026-02-18", action: "Conditioned handles with Collonil 1909", cost: 0 }
        ]
    },
    {
        id: "purse-seed-3",
        name: "GG Marmont Shoulder Bag",
        brand: "Gucci",
        model: "Small Matelassé Shoulder Bag",
        style: "Crossbody",
        color: "Porcelain Rose (Dusty Pink)",
        material: "Matelassé Leather",
        hardware: "Antique Gold-Tone",
        size: "Small",
        condition: "Very Good",
        purchaseDate: "2024-06-05",
        purchasePrice: 2550,
        marketValue: 1900,
        location: "Closet Drawer 3",
        status: "In Use",
        notes: "My absolute favorite daily errand runner. Durable chevron leather holds shape remarkably well. Slight scuffing on the back bottom-left corner.",
        image: "",
        wears: [
            "2026-05-30T10:00:00.000Z",
            "2026-05-29T09:00:00.000Z",
            "2026-05-27T12:00:00.000Z",
            "2026-05-25T14:00:00.000Z",
            "2026-05-20T10:00:00.000Z",
            "2026-05-18T09:00:00.000Z",
            "2026-05-14T11:00:00.000Z",
            "2026-05-10T09:30:00.000Z",
            "2026-05-08T13:00:00.000Z",
            "2026-05-04T10:30:00.000Z",
            "2026-04-29T12:00:00.000Z",
            "2026-04-25T09:00:00.000Z",
            "2026-04-22T14:30:00.000Z",
            "2026-04-18T10:00:00.000Z",
            "2026-04-15T11:15:00.000Z",
            "2026-04-11T12:00:00.000Z",
            "2026-04-06T09:00:00.000Z",
            "2026-04-01T15:00:00.000Z",
            "2026-03-28T10:00:00.000Z",
            "2026-03-24T11:30:00.000Z",
            "2026-03-20T09:00:00.000Z",
            "2026-03-15T13:00:00.000Z",
            "2026-03-10T10:15:00.000Z",
            "2026-03-05T09:30:00.000Z",
            "2026-03-01T11:00:00.000Z"
        ],
        careLogs: []
    },
    {
        id: "purse-seed-4",
        name: "Lady Dior My ABC Dior",
        brand: "Christian Dior",
        model: "Lady Dior Cannage",
        style: "Satchel/Top Handle",
        color: "Latte Cream",
        material: "Lambskin Leather",
        hardware: "Pale Gold-Tone",
        size: "Small / My ABCDior",
        condition: "Pristine",
        purchaseDate: "2026-05-01",
        purchasePrice: 6500,
        marketValue: 6500,
        location: "Closet Display Case B",
        status: "Wishlist",
        notes: "Dream piece. Saving up to buy for my 30th birthday milestone. Dream customizations: gold letters for my initials on the strap.",
        image: "",
        wears: [],
        careLogs: []
    }
];

// Fallback Google Firebase configuration details (Shared default cloud instance)
const FALLBACK_FIREBASE_CONFIG = {
    apiKey: "AIzaSyCdW_tS-k-hoodpurses-instance-APIKEY-2026",
    authDomain: "hoodpurses.firebaseapp.com",
    projectId: "hoodpurses",
    storageBucket: "hoodpurses.appspot.com",
    messagingSenderId: "302840502123",
    appId: "1:302840502123:web:5d259fa0f4e24eb4f9d2a3"
};

// ==========================================
// 2. STATE MANAGER (Upgraded for Firebase Cloud Sync)
// ==========================================

class HoodPursesCloset {
    constructor() {
        this.purses = [];
        this.activeFilters = {
            search: '',
            brand: '',
            style: '',
            condition: '',
            status: ''
        };
        this.sortBy = 'purchaseDate-desc';
        this.currentSelectedPurseId = null;
        this.isStatsVisible = true;

        // Firebase Cloud State
        this.cloudCode = '';
        this.isCloudConnected = false;
        this.db = null;
        this.unsubscribeCloud = null;

        // Google Auth State
        this.user = null;
        this.isAuthorized = false;

        this.init();
    }

    init() {
        // Load data from LocalStorage (serves as local offline copy)
        const savedData = localStorage.getItem('hoodpurses_purses');
        if (savedData) {
            try {
                this.purses = JSON.parse(savedData);
            } catch (e) {
                console.error("Failed to parse LocalStorage data. Resetting.", e);
                this.purses = [...SEED_PURSES];
                this.saveToStorage();
            }
        } else {
            // Seed defaults
            this.purses = [...SEED_PURSES];
            this.saveToStorage();
        }

        // Initialize Theme Mode
        const savedTheme = localStorage.getItem('hoodpurses_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);

        // Hide main app elements initially until auth is confirmed
        this.toggleAppVisibility(false);

        // Initialize Firebase Google Auth
        const savedCustom = localStorage.getItem('hoodpurses_cloud_custom');
        const savedConfig = localStorage.getItem('hoodpurses_cloud_config');
        let config = FALLBACK_FIREBASE_CONFIG;
        if (savedCustom === 'true' && savedConfig) {
            try {
                config = JSON.parse(savedConfig);
            } catch (e) {
                console.error("Failed to parse custom config", e);
            }
        }

        // Populate inputs in advanced login settings if custom config is saved
        setTimeout(() => {
            const apiInput = document.getElementById('login-fb-apiKey');
            const projectInput = document.getElementById('login-fb-projectId');
            const appInput = document.getElementById('login-fb-appId');
            if (savedCustom === 'true' && savedConfig) {
                try {
                    const savedCfg = JSON.parse(savedConfig);
                    if (apiInput && savedCfg.apiKey) apiInput.value = savedCfg.apiKey;
                    if (projectInput && savedCfg.projectId) projectInput.value = savedCfg.projectId;
                    if (appInput && savedCfg.appId) appInput.value = savedCfg.appId;
                } catch(e) {}
            }
        }, 100);

        try {
            if (typeof firebase !== 'undefined') {
                if (!firebase.apps.length) {
                    firebase.initializeApp(config);
                }
                
                // Show loading spinner while checking auth state
                const loginScreen = document.getElementById('login-screen');
                const loginLoading = document.getElementById('login-loading');
                const googleBtn = document.getElementById('btn-google-login');
                
                if (loginScreen) loginScreen.classList.remove('hide');
                if (loginLoading) loginLoading.classList.remove('hide');
                if (googleBtn) googleBtn.classList.add('hide');

                firebase.auth().onAuthStateChanged(user => {
                    this.handleAuthStateChange(user);
                });
            } else {
                console.warn("Firebase SDK not found. Running in Offline Local Mode without login wall.");
                // If offline & Firebase is unavailable, show content so they can still browse locally
                this.toggleAppVisibility(true);
                const loginScreen = document.getElementById('login-screen');
                if (loginScreen) loginScreen.classList.add('hide');
            }
        } catch (err) {
            console.error("Firebase Auth initialization failed:", err);
            this.toggleAppVisibility(true);
            const loginScreen = document.getElementById('login-screen');
            if (loginScreen) loginScreen.classList.add('hide');
        }
    }

    saveToStorage() {
        localStorage.setItem('hoodpurses_purses', JSON.stringify(this.purses));
    }

    // AUTHENTICATION UTILITIES & STATE LIFECYCLE
    toggleAppVisibility(visible) {
        const elements = [
            document.querySelector('.luxe-header'),
            document.querySelector('.luxe-container'),
            document.querySelector('footer.luxe-footer')
        ];
        elements.forEach(el => {
            if (el) {
                if (visible) {
                    el.classList.remove('hide');
                } else {
                    el.classList.add('hide');
                }
            }
        });
    }

    handleAuthStateChange(user) {
        const loginScreen = document.getElementById('login-screen');
        const loginLoading = document.getElementById('login-loading');
        const googleBtn = document.getElementById('btn-google-login');
        const loginErrorBox = document.getElementById('login-error-msg');
        const signoutBtn = document.getElementById('btn-cloud-signout');

        if (!user) {
            // Unauthenticated
            this.user = null;
            this.isAuthorized = false;
            
            // Show login screen overlay
            if (loginScreen) loginScreen.classList.remove('hide');
            if (googleBtn) googleBtn.classList.remove('hide');
            if (loginLoading) loginLoading.classList.add('hide');
            
            // Hide main application layout
            this.toggleAppVisibility(false);
            
            // Hide sign-out in dropdown
            if (signoutBtn) signoutBtn.classList.add('hide');
            
            // If we were syncing, stop it
            if (this.isCloudConnected) {
                this.disconnectCloud(true);
            }
            return;
        }

        // Authenticated. Now check if their email is allowed
        const userEmail = (user.email || '').toLowerCase().trim();
        const isAllowed = ALLOWED_EMAILS.some(email => email.toLowerCase().trim() === userEmail);

        if (isAllowed) {
            // Authenticated and Authorized!
            this.user = user;
            this.isAuthorized = true;
            
            // Hide login overlay
            if (loginScreen) loginScreen.classList.add('hide');
            if (loginErrorBox) loginErrorBox.classList.add('hide');
            
            // Show main application layout
            this.toggleAppVisibility(true);
            
            // Show signout button in dropdown menu
            if (signoutBtn) signoutBtn.classList.remove('hide');
            
            // Re-render layout
            updateDashboard();
            populateBrandDropdown();
            renderClosetGrid();
            updateCloudUI();

            // Auto-sync database if we have a saved closet code
            const savedCloudCode = localStorage.getItem('hoodpurses_cloud_code');
            if (savedCloudCode && !this.isCloudConnected) {
                this.connectCloud(savedCloudCode);
            }
        } else {
            // Authenticated but NOT authorized!
            console.warn(`Access Denied: ${userEmail} is not on the authorized collectors list.`);
            
            // Show error message
            if (loginErrorBox) loginErrorBox.classList.remove('hide');
            if (googleBtn) googleBtn.classList.remove('hide');
            if (loginLoading) loginLoading.classList.add('hide');
            
            // Hide main application layout
            this.toggleAppVisibility(false);
            
            // Immediate sign out from Firebase to clear the token
            firebase.auth().signOut().catch(err => console.error("Sign out failed during rejection:", err));
        }
    }

    loginWithGoogle() {
        const loginLoading = document.getElementById('login-loading');
        const googleBtn = document.getElementById('btn-google-login');
        const loginErrorBox = document.getElementById('login-error-msg');

        if (loginLoading) loginLoading.classList.remove('hide');
        if (googleBtn) googleBtn.classList.add('hide');
        if (loginErrorBox) loginErrorBox.classList.add('hide');

        const provider = new firebase.auth.GoogleAuthProvider();
        
        firebase.auth().signInWithPopup(provider)
            .then(result => {
                console.log("Logged in successfully:", result.user.email);
            })
            .catch(error => {
                console.error("Google Auth failed:", error);
                
                // Show Google button again and show inline alert details
                if (loginLoading) loginLoading.classList.add('hide');
                if (googleBtn) googleBtn.classList.remove('hide');
                
                const errorText = document.getElementById('login-error-text');
                if (errorText) {
                    errorText.textContent = `Sign In Failed: ${error.message}`;
                }
                if (loginErrorBox) loginErrorBox.classList.remove('hide');
            });
    }

    logout() {
        showCustomAlert(
            "Sign Out",
            "Are you sure you want to sign out of your account?",
            true,
            () => {
                firebase.auth().signOut()
                    .then(() => {
                        console.log("Successfully logged out.");
                    })
                    .catch(err => {
                        console.error("Logout failed:", err);
                        showCustomAlert("Logout Error", "Failed to sign out. Please check your internet connection.");
                    });
            }
        );
    }

    saveLoginDatabaseConfig() {
        const apiKey = document.getElementById('login-fb-apiKey').value.trim();
        const projectId = document.getElementById('login-fb-projectId').value.trim();
        const appId = document.getElementById('login-fb-appId').value.trim();

        if (!apiKey || !projectId || !appId) {
            showCustomAlert("Fields Missing", "Please provide all Firebase configuration values (API Key, Project ID, and App ID).");
            return;
        }

        const customConfig = {
            apiKey: apiKey,
            authDomain: `${projectId}.firebaseapp.com`,
            projectId: projectId,
            storageBucket: `${projectId}.appspot.com`,
            messagingSenderId: appId.split(':')[1] || '',
            appId: appId
        };

        localStorage.setItem('hoodpurses_cloud_custom', 'true');
        localStorage.setItem('hoodpurses_cloud_config', JSON.stringify(customConfig));

        showCustomAlert("Config Applied", "Database configuration saved! Reloading application to apply settings...", false, () => {
            window.location.reload();
        });
    }

    // FIREBASE SYNC ENGINE
    connectCloud(shareCode, customConfig = null) {
        if (!shareCode) return;
        shareCode = shareCode.trim().toLowerCase().replace(/[^a-z0-9_-]/g, ''); // sanitize code

        // Disconnect previous if active
        this.disconnectCloud(true);

        const config = customConfig || FALLBACK_FIREBASE_CONFIG;
        
        try {
            // Initialize Firebase App
            if (!firebase.apps.length) {
                firebase.initializeApp(config);
            }
            this.db = firebase.firestore();
        } catch (err) {
            console.error("Firebase init failed: ", err);
            showCustomAlert("Connection Error", "Failed to connect to Firebase. Please verify your custom keys or network environment.");
            return;
        }

        this.cloudCode = shareCode;
        
        // References subcollection under the shared sync closet ID document
        const collectionRef = this.db.collection('closets').doc(shareCode).collection('purses');

        // Merging logic: Upload existing local bags if cloud is empty so mother & daughter don't lose data!
        collectionRef.get().then(snapshot => {
            if (snapshot.empty && this.purses.length > 0) {
                console.log("Cloud closet is empty. Uploading local assets to sync...");
                const batch = this.db.batch();
                this.purses.forEach(p => {
                    const ref = collectionRef.doc(p.id);
                    batch.set(ref, p);
                });
                batch.commit().then(() => console.log("Successful initial upload sync."));
            }
        }).catch(err => {
            console.warn("Merge warning: ", err);
        });

        // Set live listener subscribing to realtime Snapshot changes
        this.unsubscribeCloud = collectionRef.onSnapshot(snapshot => {
            const cloudItems = [];
            snapshot.forEach(doc => {
                cloudItems.push(doc.data());
            });

            // If there's live cloud data, override the memory state
            if (cloudItems.length > 0) {
                this.purses = cloudItems;
                this.saveToStorage(); // cache Live data locally for offline viewing
                updateDashboard();
                populateBrandDropdown();
                renderClosetGrid();
            }
            
            this.isCloudConnected = true;
            localStorage.setItem('hoodpurses_cloud_code', shareCode);
            if (customConfig) {
                localStorage.setItem('hoodpurses_cloud_custom', 'true');
                localStorage.setItem('hoodpurses_cloud_config', JSON.stringify(customConfig));
            } else {
                localStorage.removeItem('hoodpurses_cloud_custom');
                localStorage.removeItem('hoodpurses_cloud_config');
            }

            updateCloudUI();
        }, err => {
            console.error("Firestore onSnapshot error: ", err);
            this.isCloudConnected = false;
            updateCloudUI();
            showCustomAlert("Live Sync Error", "Connection failed. Please ensure Firebase Firestore security rules allow reading/writing on custom codes.");
        });
    }

    disconnectCloud(silent = false) {
        if (this.unsubscribeCloud) {
            this.unsubscribeCloud();
            this.unsubscribeCloud = null;
        }

        this.isCloudConnected = false;
        this.cloudCode = '';
        this.db = null;

        localStorage.removeItem('hoodpurses_cloud_code');
        localStorage.removeItem('hoodpurses_cloud_custom');
        localStorage.removeItem('hoodpurses_cloud_config');

        // Restore normal local items on disconnect
        const savedData = localStorage.getItem('hoodpurses_purses');
        if (savedData) {
            try {
                this.purses = JSON.parse(savedData);
            } catch (e) {
                this.purses = [...SEED_PURSES];
            }
        }

        updateCloudUI();
        if (!silent) {
            showCustomAlert("Cloud Disconnected", "Database sync is now disabled. hoodpurses has reverted to Local Offline Closet mode.");
            updateDashboard();
            populateBrandDropdown();
            renderClosetGrid();
        }
    }

    // Upgraded CRUD Ops supporting Firestore and Local Fallbacks
    addPurse(purseData) {
        purseData.id = 'purse-' + Date.now();
        purseData.wears = [];
        purseData.careLogs = [];

        if (this.isCloudConnected && this.db) {
            this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(purseData.id).set(purseData)
                .catch(e => console.error("Cloud push failed:", e));
        } else {
            this.purses.push(purseData);
            this.saveToStorage();
        }
        return purseData;
    }

    editPurse(id, updatedFields) {
        const idx = this.purses.findIndex(p => p.id === id);
        if (idx !== -1) {
            const originalWears = this.purses[idx].wears || [];
            const originalCare = this.purses[idx].careLogs || [];
            
            const updated = {
                ...this.purses[idx],
                ...updatedFields,
                wears: originalWears,
                careLogs: originalCare
            };

            if (this.isCloudConnected && this.db) {
                this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(id).set(updated)
                    .catch(e => console.error("Cloud edit failed:", e));
            } else {
                this.purses[idx] = updated;
                this.saveToStorage();
            }
            return updated;
        }
        return null;
    }

    deletePurse(id) {
        if (this.isCloudConnected && this.db) {
            this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(id).delete()
                .catch(e => console.error("Cloud delete failed:", e));
        } else {
            this.purses = this.purses.filter(p => p.id !== id);
            this.saveToStorage();
        }
    }

    recordWear(id) {
        const purse = this.purses.find(p => p.id === id);
        if (purse) {
            if (!purse.wears) purse.wears = [];
            purse.wears.push(new Date().toISOString());

            if (this.isCloudConnected && this.db) {
                this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(id).set(purse)
                    .catch(e => console.error("Cloud wear log failed:", e));
            } else {
                this.saveToStorage();
            }
            return purse;
        }
        return null;
    }

    addCareLog(id, action, cost) {
        const purse = this.purses.find(p => p.id === id);
        if (purse) {
            if (!purse.careLogs) purse.careLogs = [];
            const log = {
                id: 'care-' + Date.now(),
                date: new Date().toISOString().split('T')[0],
                action,
                cost: parseFloat(cost) || 0
            };
            purse.careLogs.push(log);

            if (this.isCloudConnected && this.db) {
                this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(id).set(purse)
                    .catch(e => console.error("Cloud care log failed:", e));
            } else {
                this.saveToStorage();
            }
            return log;
        }
        return null;
    }

    resetCloset() {
        if (this.isCloudConnected && this.db) {
            // Delete each document on the shared subcollection
            this.purses.forEach(p => {
                this.db.collection('closets').doc(this.cloudCode).collection('purses').doc(p.id).delete();
            });
        } else {
            this.purses = [];
            this.saveToStorage();
        }
    }

    importBackup(jsonData) {
        if (Array.isArray(jsonData)) {
            const valid = jsonData.every(p => p && typeof p === 'object' && p.brand && p.model && p.purchasePrice !== undefined);
            if (valid) {
                if (this.isCloudConnected && this.db) {
                    const batch = this.db.batch();
                    const collectionRef = this.db.collection('closets').doc(this.cloudCode).collection('purses');
                    jsonData.forEach(p => {
                        // Keep ID or assign new
                        const pId = p.id || 'purse-' + Date.now() + Math.random().toString(36).substr(2, 5);
                        p.id = pId;
                        batch.set(collectionRef.doc(pId), p);
                    });
                    batch.commit().then(() => console.log("Successful backup import synced to cloud!"));
                } else {
                    this.purses = jsonData;
                    this.saveToStorage();
                }
                return true;
            }
        }
        return false;
    }

    // Core Metrics Calculations
    getMetrics() {
        const ownedPurses = this.purses.filter(p => p.status !== 'Wishlist' && p.status !== 'Sold');
        const allCount = this.purses.length;
        const activeCount = this.purses.filter(p => p.status === 'In Use').length;
        const storedCount = this.purses.filter(p => p.status === 'Stored').length;
        const wishlistCount = this.purses.filter(p => p.status === 'Wishlist').length;
        const soldCount = this.purses.filter(p => p.status === 'Sold').length;

        let totalPurchaseCost = 0;
        let totalMarketValue = 0;
        ownedPurses.forEach(p => {
            totalPurchaseCost += (parseFloat(p.purchasePrice) || 0);
            totalMarketValue += (parseFloat(p.marketValue) || parseFloat(p.purchasePrice) || 0);
        });

        const avgPrice = ownedPurses.length > 0 ? (totalPurchaseCost / ownedPurses.length) : 0;

        let totalWears = 0;
        let mostWornPurse = null;
        let maxWears = 0;

        ownedPurses.forEach(p => {
            const wearCount = p.wears ? p.wears.length : 0;
            totalWears += wearCount;
            if (wearCount > maxWears) {
                maxWears = wearCount;
                mostWornPurse = p;
            }
        });

        const avgWears = ownedPurses.length > 0 ? (totalWears / ownedPurses.length) : 0;

        return {
            allCount,
            activeCount,
            storedCount,
            wishlistCount,
            soldCount,
            totalPurchaseCost,
            totalMarketValue,
            avgPrice,
            totalWears,
            avgWears,
            mostWornPurse,
            mostWornCount: maxWears
        };
    }
}

// Instantiate Global App Controller
const closet = new HoodPursesCloset();

// ==========================================
// 3. UI RENDERING SYSTEM
// ==========================================

// Pre-defined elegant distinct colors for charts
const CHARTS_PALETTE = [
    '#D4AF37', // Gold Accent
    '#9C2A38', // Crimson/Burgundy
    '#4D7C8A', // Teal
    '#8F5B88', // Violet
    '#556B2F', // Olive
    '#C0C0C0', // Silver
    '#B58900'  // Bronze
];

function formatCurrency(val) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);
}

// Calculate dynamic cost per wear details
function calculateCPW(purse) {
    const wears = (purse.wears && purse.wears.length) || 0;
    const price = parseFloat(purse.purchasePrice) || 0;
    if (wears === 0) return { raw: price, formatted: formatCurrency(price), percentage: 0 };
    const cpw = price / wears;
    
    // Percentage relative to original cost (highly worn means low cpw % ratio)
    const percentage = Math.min(100, Math.round((wears / 20) * 100)); // normalized scale
    
    return {
        raw: cpw,
        formatted: cpw < 1 ? `$${cpw.toFixed(2)}` : formatCurrency(cpw),
        percentage
    };
}

// Programmatically draw beautiful inline SVGs for Brand Share Donut Charts
function renderBrandDonutChart(metrics) {
    const chartGraphicEl = document.getElementById('brand-chart-graphic');
    const chartLegendEl = document.getElementById('brand-chart-legend');
    
    chartGraphicEl.innerHTML = '';
    chartLegendEl.innerHTML = '';

    const brandMap = {};
    closet.purses.forEach(p => {
        if (p.status !== 'Wishlist') { 
            brandMap[p.brand] = (brandMap[p.brand] || 0) + 1;
        }
    });

    const brandsSorted = Object.entries(brandMap).sort((a,b) => b[1] - a[1]);
    const totalOwned = brandsSorted.reduce((sum, item) => sum + item[1], 0);

    if (totalOwned === 0) {
        chartGraphicEl.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:0.75rem;color:var(--text-muted);">
                No owned pieces
            </div>
        `;
        return;
    }

    const r = 25;
    const circ = 2 * Math.PI * r;
    let accumulatedAngle = 0;
    
    let svgContent = `<svg viewBox="0 0 100 100" width="100%" height="100%">`;
    svgContent += `<circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--input-bg)" stroke-width="12"></circle>`;

    brandsSorted.forEach(([brand, count], idx) => {
        const color = CHARTS_PALETTE[idx % CHARTS_PALETTE.length];
        const share = count / totalOwned;
        const strokeDash = share * circ;
        
        svgContent += `
            <circle cx="50" cy="50" r="${r}" 
                fill="none" 
                stroke="${color}" 
                stroke-width="12.5" 
                stroke-dasharray="${strokeDash} ${circ}" 
                stroke-dashoffset="${circ - strokeDash + accumulatedAngle}"
                stroke-linecap="round"
                transform="rotate(-90 50 50)"
                style="transition: stroke-dashoffset 0.6s ease;"
            >
                <title>${brand}: ${count} (${Math.round(share*100)}%)</title>
            </circle>
        `;
        
        accumulatedAngle -= strokeDash;

        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <span class="legend-color-dot" style="background-color: ${color};"></span>
            <span style="font-weight: 500;">${brand}</span> 
            <span style="color: var(--text-muted); margin-left: auto;">${count}</span>
        `;
        chartLegendEl.appendChild(legendItem);
    });

    svgContent += `
        <circle cx="50" cy="50" r="${r - 6}" fill="var(--bg-card)"></circle>
        <text x="50" y="47" text-anchor="middle" font-family="var(--font-heading)" font-size="6.5" font-weight="600" fill="var(--text-primary)">
            CLOSET
        </text>
        <text x="50" y="56" text-anchor="middle" font-family="var(--font-body)" font-size="8.5" font-weight="700" fill="var(--gold-accent)">
            ${totalOwned}
        </text>
    </svg>`;
    
    chartGraphicEl.innerHTML = svgContent;
}

// Programmatically draw Status Bar Breakdown
function renderStatusChart(metrics) {
    const statusChartEl = document.getElementById('status-chart-graphic');
    statusChartEl.innerHTML = '';

    const statuses = [
        { label: 'Active In-Use', count: metrics.activeCount, color: 'var(--gold-accent)' },
        { label: 'Stored/Archived', count: metrics.storedCount, color: 'var(--text-secondary)' },
        { label: 'Wishlist Pieces', count: metrics.wishlistCount, color: 'var(--crimson-accent)' },
        { label: 'Sold', count: metrics.soldCount, color: 'var(--danger-color)' }
    ];

    statuses.forEach(st => {
        const pct = metrics.allCount > 0 ? (st.count / metrics.allCount) * 100 : 0;
        
        const row = document.createElement('div');
        row.className = 'bar-row';
        row.innerHTML = `
            <div class="bar-label-row">
                <span>${st.label}</span>
                <span style="font-weight:600">${st.count} <span style="color:var(--text-muted); font-weight:normal;">(${Math.round(pct)}%)</span></span>
            </div>
            <div class="bar-track">
                <div class="bar-fill" style="width: ${pct}%; background-color: ${st.color};"></div>
            </div>
        `;
        statusChartEl.appendChild(row);
    });
}

// Master Dashboard Stats Updater
function updateDashboard() {
    const metrics = closet.getMetrics();
    
    document.getElementById('stat-total-count').textContent = metrics.allCount;
    document.getElementById('stat-active-count').textContent = `${metrics.activeCount} active, ${metrics.wishlistCount} wishlist`;
    
    document.getElementById('stat-total-value').textContent = formatCurrency(metrics.totalMarketValue);
    document.getElementById('stat-market-value').textContent = `Cost: ${formatCurrency(metrics.totalPurchaseCost)}`;

    document.getElementById('stat-total-wears').textContent = metrics.totalWears;
    document.getElementById('stat-avg-wears').textContent = `Avg. ${metrics.avgWears.toFixed(1)} wears/piece`;

    const mostWornEl = document.getElementById('stat-most-worn');
    const mostWornInfoEl = document.getElementById('stat-most-worn-info');
    if (metrics.mostWornPurse) {
        mostWornEl.textContent = `${metrics.mostWornPurse.brand} ${metrics.mostWornPurse.name}`;
        const cpw = calculateCPW(metrics.mostWornPurse);
        mostWornInfoEl.textContent = `${metrics.mostWornCount} wears, cost-per-wear: ${cpw.formatted}`;
    } else {
        mostWornEl.textContent = 'None yet';
        mostWornInfoEl.textContent = 'Log wears to track';
    }

    if (closet.isStatsVisible) {
        document.getElementById('stats-grid').classList.remove('hide');
        document.getElementById('analytics-charts').classList.remove('hide');
        document.getElementById('toggle-stats-btn').textContent = 'Hide Details';
    } else {
        document.getElementById('stats-grid').classList.add('hide');
        document.getElementById('analytics-charts').classList.add('hide');
        document.getElementById('toggle-stats-btn').textContent = 'Show Details';
    }

    renderBrandDonutChart(metrics);
    renderStatusChart(metrics);
}

// Visual Cloud Indicator status updater
function updateCloudUI() {
    const dot = document.getElementById('cloud-indicator-dot');
    const text = document.getElementById('cloud-indicator-text');
    
    if (closet.isCloudConnected) {
        dot.className = "cloud-status-dot glow-dot-green";
        text.textContent = closet.cloudCode;
        document.getElementById('btn-cloud-status').style.borderColor = "#319795";
    } else {
        dot.className = "cloud-status-dot glow-dot-red";
        text.textContent = "Local";
        document.getElementById('btn-cloud-status').style.borderColor = "var(--border-color)";
    }
}

// ==========================================
// 4. COLLECTION FILTERING & SORTING
// ==========================================

function populateBrandDropdown() {
    const select = document.getElementById('filter-brand');
    const prevSelected = select.value;
    
    select.innerHTML = '<option value="">All Brands</option>';
    
    const brandsSet = new Set();
    closet.purses.forEach(p => {
        if (p.brand) brandsSet.add(p.brand.trim());
    });

    const sortedBrands = Array.from(brandsSet).sort();
    sortedBrands.forEach(b => {
        const option = document.createElement('option');
        option.value = b;
        option.textContent = b;
        select.appendChild(option);
    });

    if (brandsSet.has(prevSelected)) {
        select.value = prevSelected;
    }
}

function updateFilterBadges() {
    const badgeRow = document.getElementById('active-filters-row');
    const container = document.getElementById('active-filters-container');
    container.innerHTML = '';
    
    let activeFiltersCount = 0;

    Object.entries(closet.activeFilters).forEach(([key, val]) => {
        if (val && key !== 'search') {
            activeFiltersCount++;
            const badge = document.createElement('div');
            badge.className = 'filter-badge';
            badge.innerHTML = `
                <span>${key.toUpperCase()}: <strong>${val}</strong></span>
                <button type="button" class="filter-badge-remove" data-key="${key}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            container.appendChild(badge);
        }
    });

    if (activeFiltersCount > 0) {
        badgeRow.classList.remove('hide');
    } else {
        badgeRow.classList.add('hide');
    }
}

function renderClosetGrid() {
    const grid = document.getElementById('purse-grid');
    const emptyState = document.getElementById('inventory-empty-state');
    const countLabel = document.getElementById('inventory-count');

    let filtered = closet.purses.filter(p => {
        if (closet.activeFilters.search) {
            const q = closet.activeFilters.search.toLowerCase();
            const matchesSearch = 
                (p.brand && p.brand.toLowerCase().includes(q)) ||
                (p.model && p.model.toLowerCase().includes(q)) ||
                (p.color && p.color.toLowerCase().includes(q)) ||
                (p.material && p.material.toLowerCase().includes(q)) ||
                (p.location && p.location.toLowerCase().includes(q)) ||
                (p.notes && p.notes.toLowerCase().includes(q));
            
            if (!matchesSearch) return false;
        }

        if (closet.activeFilters.brand && p.brand !== closet.activeFilters.brand) return false;
        if (closet.activeFilters.style && p.style !== closet.activeFilters.style) return false;
        if (closet.activeFilters.condition && p.condition !== closet.activeFilters.condition) return false;
        if (closet.activeFilters.status && p.status !== closet.activeFilters.status) return false;

        return true;
    });

    filtered.sort((a, b) => {
        const [field, order] = closet.sortBy.split('-');
        const direction = order === 'asc' ? 1 : -1;

        if (field === 'purchaseDate') {
            const dateA = new Date(a.purchaseDate || '1970-01-01');
            const dateB = new Date(b.purchaseDate || '1970-01-01');
            return (dateA - dateB) * direction;
        }

        if (field === 'price') {
            const priceA = parseFloat(a.purchasePrice) || 0;
            const priceB = parseFloat(b.purchasePrice) || 0;
            return (priceA - priceB) * direction;
        }

        if (field === 'wears') {
            const wearsA = (a.wears && a.wears.length) || 0;
            const wearsB = (b.wears && b.wears.length) || 0;
            return (wearsA - wearsB) * direction;
        }

        if (field === 'cpw') {
            const cpwA = calculateCPW(a).raw;
            const cpwB = calculateCPW(b).raw;
            return (cpwA - cpwB) * direction;
        }

        if (field === 'brand') {
            const valA = (a.brand || '').toLowerCase();
            const valB = (b.brand || '').toLowerCase();
            return valA.localeCompare(valB) * direction;
        }

        return 0;
    });

    grid.innerHTML = '';
    
    if (closet.purses.length === 0) {
        emptyState.classList.remove('hide');
        grid.classList.add('hide');
        countLabel.textContent = `Showing 0 of 0 items`;
        return;
    } else {
        emptyState.classList.add('hide');
        grid.classList.remove('hide');
    }

    countLabel.textContent = `Showing ${filtered.length} of ${closet.purses.length} pieces`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 48px; height:48px; margin-bottom:1rem; opacity:0.5;">
                    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <p style="font-size:0.95rem; font-weight:500;">No piece matches your filter selections.</p>
                <p style="font-size:0.8rem; margin-top:0.25rem;">Try adjusting search keywords or clearing active dropdown values.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'purse-card';
        card.dataset.id = p.id;
        
        let badgeClass = 'badge-inuse';
        if (p.status === 'Stored') badgeClass = 'badge-stored';
        if (p.status === 'Wishlist') badgeClass = 'badge-wishlist';
        if (p.status === 'Sold') badgeClass = 'badge-sold';

        const wearCount = (p.wears && p.wears.length) || 0;
        
        const cpw = calculateCPW(p);
        const efficientClass = cpw.raw < 50 && wearCount > 5 ? 'efficient' : '';

        let imgTag = '';
        if (p.image) {
            imgTag = `<img src="${p.image}" alt="${p.brand} ${p.name}">`;
        } else {
            imgTag = `
                <div class="card-img-fallback">
                    <div class="fallback-svg-icon">
                        ${getStyleSilhouette(p.style)}
                    </div>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="card-img-container">
                ${imgTag}
                <span class="card-status-badge ${badgeClass}">${p.status}</span>
                <span class="card-wears-pill">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    <span>${wearCount} wears</span>
                </span>
            </div>
            
            <div class="card-details">
                <div class="card-top-info">
                    <span class="card-brand">${p.brand}</span>
                    <h4 class="card-model">${p.name}</h4>
                    <span class="card-specs-row">${p.material} &bull; ${p.color}</span>
                </div>
                
                <div class="card-bottom-info">
                    <div class="card-price-block">
                        <span class="card-price-label">Cost</span>
                        <span class="card-price-value">${formatCurrency(p.purchasePrice)}</span>
                    </div>
                    <div class="card-cpw-block">
                        <span class="card-cpw-label">Cost / Wear</span>
                        <span class="card-cpw-value ${efficientClass}">${cpw.formatted}</span>
                    </div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => openDetailModal(p.id));
        grid.appendChild(card);
    });
}

// ==========================================
// 5. DETAIL VIEW & ACTIONS HANDLERS
// ==========================================

function openDetailModal(purseId) {
    const purse = closet.purses.find(p => p.id === purseId);
    if (!purse) return;
    
    closet.currentSelectedPurseId = purseId;
    
    document.getElementById('detail-brand-badge').textContent = purse.brand;
    document.getElementById('detail-model').textContent = purse.name;
    document.getElementById('detail-style').textContent = purse.style;
    document.getElementById('detail-color').textContent = purse.color;
    document.getElementById('detail-material').textContent = purse.material;
    document.getElementById('detail-hardware').textContent = purse.hardware || 'None';
    document.getElementById('detail-size').textContent = purse.size || 'Standard';
    document.getElementById('detail-condition').textContent = purse.condition;
    document.getElementById('detail-location').textContent = purse.location || 'Not Specified';
    
    const statusEl = document.getElementById('detail-status');
    statusEl.textContent = purse.status;
    
    statusEl.className = 'spec-status-badge';
    if (purse.status === 'In Use') statusEl.classList.add('text-success');
    else if (purse.status === 'Wishlist') statusEl.classList.add('text-danger');
    else statusEl.classList.add('text-muted');

    const cost = parseFloat(purse.purchasePrice) || 0;
    const est = parseFloat(purse.marketValue) || cost;
    
    document.getElementById('detail-purchase-price').textContent = formatCurrency(cost);
    document.getElementById('detail-purchase-date').textContent = purse.purchaseDate ? `Date: ${purse.purchaseDate}` : 'Date: Not logged';
    document.getElementById('detail-market-value').textContent = formatCurrency(est);
    
    const deltaEl = document.getElementById('detail-value-delta');
    const delta = est - cost;
    if (delta > 0) {
        deltaEl.textContent = `+${formatCurrency(delta)} Appreciation`;
        deltaEl.className = 'value-delta positive';
    } else if (delta < 0) {
        deltaEl.textContent = `-${formatCurrency(Math.abs(delta))} Depreciation`;
        deltaEl.className = 'value-delta negative';
    } else {
        deltaEl.textContent = 'Stable Value';
        deltaEl.className = 'value-delta neutral';
    }

    const imgEl = document.getElementById('detail-img');
    const imgFallbackEl = document.getElementById('detail-image-fallback');
    
    if (purse.image) {
        imgEl.src = purse.image;
        imgEl.classList.remove('hide');
        imgFallbackEl.classList.add('hide');
    } else {
        imgEl.classList.add('hide');
        imgFallbackEl.innerHTML = getStyleSilhouette(purse.style);
        imgFallbackEl.classList.remove('hide');
    }

    document.getElementById('detail-notes').textContent = purse.notes || 'No private notes logged for this piece.';

    const wearCount = (purse.wears && purse.wears.length) || 0;
    document.getElementById('detail-wears-count').textContent = wearCount;

    const cpw = calculateCPW(purse);
    document.getElementById('detail-cpw').textContent = cpw.formatted;

    const radialBar = document.getElementById('detail-cpw-radial-bar');
    const maxReferenceWears = 20;
    const progressRatio = Math.min(1, wearCount / maxReferenceWears);
    const strokeOffset = 251.2 * (1 - progressRatio);
    
    radialBar.style.strokeDashoffset = strokeOffset;
    
    if (progressRatio === 0) radialBar.style.stroke = 'var(--border-color)';
    else if (progressRatio < 0.25) radialBar.style.stroke = 'var(--crimson-accent)';
    else if (progressRatio < 0.5) radialBar.style.stroke = 'var(--gold-accent)';
    else radialBar.style.stroke = 'var(--success-color)';

    document.getElementById('tab-care').click();
    renderDetailTimelines(purse);

    document.getElementById('modal-detail').classList.add('show');
}

function renderDetailTimelines(purse) {
    const wearListEl = document.getElementById('wear-timeline');
    wearListEl.innerHTML = '';
    
    const wears = purse.wears || [];
    if (wears.length === 0) {
        wearListEl.innerHTML = `<div style="text-align:center;font-size:0.75rem;color:var(--text-muted);padding:1.5rem 0;">No wear events logged yet. Click "Log Wear Today" to start.</div>`;
    } else {
        const sortedWears = [...wears].reverse();
        sortedWears.forEach((wTimestamp, idx) => {
            const wearDate = new Date(wTimestamp);
            const formattedDate = wearDate.toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });
            
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.innerHTML = `
                <div class="timeline-marker">
                    <span class="marker-dot"></span>
                    <span class="marker-line"></span>
                </div>
                <div class="timeline-content">
                    <span class="timeline-desc">Logged Wear #${wears.length - idx}</span>
                    <span class="timeline-date">${formattedDate}</span>
                </div>
            `;
            wearListEl.appendChild(item);
        });
    }

    const careListEl = document.getElementById('care-timeline');
    careListEl.innerHTML = '';

    const careLogs = purse.careLogs || [];
    if (careLogs.length === 0) {
        careListEl.innerHTML = `<div style="text-align:center;font-size:0.75rem;color:var(--text-muted);padding:1.5rem 0;">No maintenance logs exist. Record conditioners, spa visits, or hardware seal changes above.</div>`;
    } else {
        const sortedCare = [...careLogs].reverse();
        sortedCare.forEach(log => {
            const formattedCost = log.cost > 0 ? `Cost: ${formatCurrency(log.cost)}` : 'Free / DIY';
            
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.innerHTML = `
                <div class="timeline-marker">
                    <span class="marker-dot" style="background-color: var(--gold-accent);"></span>
                    <span class="marker-line"></span>
                </div>
                <div class="timeline-content">
                    <span class="timeline-desc" style="font-weight:500;">${log.action}</span>
                    <span class="timeline-date">${log.date}</span>
                    <span class="timeline-cost">${formattedCost}</span>
                </div>
            `;
            careListEl.appendChild(item);
        });
    }
}

function openAddForm() {
    document.getElementById('purse-form').reset();
    document.getElementById('form-purse-id').value = '';
    document.getElementById('form-modal-title').textContent = 'Catalog New Piece';
    clearPhotoPreview();
    document.getElementById('form-purchase-date').valueAsDate = new Date();
    document.getElementById('modal-form').classList.add('show');
}

function openEditForm(purseId) {
    const purse = closet.purses.find(p => p.id === purseId);
    if (!purse) return;

    document.getElementById('form-modal-title').textContent = 'Edit Collection Piece';
    document.getElementById('form-purse-id').value = purse.id;

    document.getElementById('form-brand').value = purse.brand;
    document.getElementById('form-model').value = purse.name;
    document.getElementById('form-style').value = purse.style;
    document.getElementById('form-color').value = purse.color;
    document.getElementById('form-material').value = purse.material;
    document.getElementById('form-hardware').value = purse.hardware || '';
    document.getElementById('form-size').value = purse.size || '';
    document.getElementById('form-condition').value = purse.condition;
    document.getElementById('form-purchase-date').value = purse.purchaseDate || '';
    document.getElementById('form-purchase-price').value = purse.purchasePrice;
    document.getElementById('form-market-value').value = purse.marketValue || '';
    document.getElementById('form-location').value = purse.location || '';
    document.getElementById('form-status').value = purse.status;
    document.getElementById('form-notes').value = purse.notes || '';

    if (purse.image) {
        setPhotoPreview(purse.image);
    } else {
        clearPhotoPreview();
    }

    document.getElementById('modal-detail').classList.remove('show');
    document.getElementById('modal-form').classList.add('show');
}

let currentUploadedBase64 = "";

function setPhotoPreview(base64Str) {
    currentUploadedBase64 = base64Str;
    document.getElementById('upload-placeholder').classList.add('hide');
    document.getElementById('upload-preview-img').src = base64Str;
    document.getElementById('upload-preview-container').classList.remove('hide');
}

function clearPhotoPreview() {
    currentUploadedBase64 = "";
    document.getElementById('upload-placeholder').classList.remove('hide');
    document.getElementById('upload-loading').classList.add('hide');
    document.getElementById('upload-preview-img').src = "";
    document.getElementById('upload-preview-container').classList.add('hide');
}

function processImageFile(file) {
    if (!file) return;

    const placeholder = document.getElementById('upload-placeholder');
    const loading = document.getElementById('upload-loading');
    const loadingText = document.getElementById('upload-loading-text');
    const previewContainer = document.getElementById('upload-preview-container');
    const fileInput = document.getElementById('form-image-file');

    // Show loading indicator
    placeholder.classList.add('hide');
    previewContainer.classList.add('hide');
    loading.classList.remove('hide');

    const fileName = file.name || '';
    const isHEIC = file.type === 'image/heic' || 
                   file.type === 'image/heif' || 
                   fileName.toLowerCase().endsWith('.heic') || 
                   fileName.toLowerCase().endsWith('.heif');

    if (isHEIC) {
        loadingText.textContent = "Converting HEIC photo...";
        if (typeof heic2any === 'undefined') {
            console.error("heic2any library is not loaded.");
            showCustomAlert("Error Processing HEIC", "The conversion library could not be loaded. Please ensure you are online and refresh the page.");
            resetUploadState();
            return;
        }
        
        heic2any({
            blob: file,
            toType: 'image/jpeg',
            quality: 0.8
        })
        .then(function(convertedBlob) {
            const jpegBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
            compressAndPreview(jpegBlob);
        })
        .catch(function(err) {
            console.error("HEIC conversion error: ", err);
            showCustomAlert("Error Processing HEIC", "Failed to convert HEIC image. Please try another image format.");
            resetUploadState();
        });
    } else {
        compressAndPreview(file);
    }

    function resetUploadState() {
        loading.classList.add('hide');
        if (currentUploadedBase64) {
            previewContainer.classList.remove('hide');
        } else {
            placeholder.classList.remove('hide');
        }
        fileInput.value = '';
    }

    function compressAndPreview(imageFile) {
        loadingText.textContent = "Compressing photo...";
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                const maxDim = 1024;
                let width = img.width;
                let height = img.height;

                if (width > maxDim || height > maxDim) {
                    if (width > height) {
                        height = Math.round((height * maxDim) / width);
                        width = maxDim;
                    } else {
                        width = Math.round((width * maxDim) / height);
                        height = maxDim;
                    }
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
                
                loading.classList.add('hide');
                setPhotoPreview(compressedBase64);
            };
            img.onerror = function() {
                showCustomAlert("Error Loading Image", "The image file appears to be corrupted or invalid.");
                resetUploadState();
            };
            img.src = e.target.result;
        };
        reader.onerror = function() {
            showCustomAlert("Error Reading File", "Failed to read the selected file.");
            resetUploadState();
        };
        reader.readAsDataURL(imageFile);
    }
}

// ==========================================
// 6. CUSTOM MODAL DIALOGS
// ==========================================

function showCustomAlert(title, message, isConfirmation = false, onConfirm = null) {
    const modal = document.getElementById('modal-confirm');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    
    const cancelBtn = document.getElementById('confirm-cancel-btn');
    const okBtn = document.getElementById('confirm-ok-btn');

    if (isConfirmation) {
        cancelBtn.classList.remove('hide');
        okBtn.textContent = "Confirm Action";
    } else {
        cancelBtn.classList.add('hide');
        okBtn.textContent = "Dismiss";
    }

    const handleOK = () => {
        modal.classList.remove('show');
        if (onConfirm) onConfirm();
        cleanup();
    };

    const handleCancel = () => {
        modal.classList.remove('show');
        cleanup();
    };

    const cleanup = () => {
        okBtn.removeEventListener('click', handleOK);
        cancelBtn.removeEventListener('click', handleCancel);
    };

    okBtn.addEventListener('click', handleOK);
    cancelBtn.addEventListener('click', handleCancel);

    modal.classList.add('show');
}

// ==========================================
// 7. CONTROLLER HANDLERS & EVENT BINDINGS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    populateBrandDropdown();
    renderClosetGrid();
    updateCloudUI();

    // Google Sign-In and Sign-Out Button Bindings
    const googleLoginBtn = document.getElementById('btn-google-login');
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            closet.loginWithGoogle();
        });
    }

    const signoutBtn = document.getElementById('btn-cloud-signout');
    if (signoutBtn) {
        signoutBtn.addEventListener('click', () => {
            closet.logout();
        });
    }

    // Advanced Login Settings Toggle
    const advancedToggle = document.getElementById('btn-login-advanced-toggle');
    const advancedFields = document.getElementById('login-advanced-fields');
    if (advancedToggle && advancedFields) {
        advancedToggle.addEventListener('click', () => {
            advancedFields.classList.toggle('hide');
        });
    }

    // Save Login Config button
    const saveLoginConfigBtn = document.getElementById('btn-login-save-config');
    if (saveLoginConfigBtn) {
        saveLoginConfigBtn.addEventListener('click', () => {
            closet.saveLoginDatabaseConfig();
        });
    }

    // Theme Toggle Handler
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme');
        const nextTheme = curr === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('hoodpurses_theme', nextTheme);
    });

    // Add Button Bindings
    document.getElementById('btn-add-purse').addEventListener('click', openAddForm);
    document.getElementById('btn-empty-add').addEventListener('click', openAddForm);

    // Filter controls inputs change
    document.getElementById('search-input').addEventListener('input', (e) => {
        closet.activeFilters.search = e.target.value;
        renderClosetGrid();
    });

    ['brand', 'style', 'condition', 'status'].forEach(filterKey => {
        const element = document.getElementById(`filter-${filterKey}`);
        element.addEventListener('change', (e) => {
            closet.activeFilters[filterKey] = e.target.value;
            updateFilterBadges();
            renderClosetGrid();
        });
    });

    document.getElementById('btn-clear-filters').addEventListener('click', () => {
        ['brand', 'style', 'condition', 'status'].forEach(filterKey => {
            document.getElementById(`filter-${filterKey}`).value = '';
            closet.activeFilters[filterKey] = '';
        });
        updateFilterBadges();
        renderClosetGrid();
    });

    document.getElementById('active-filters-container').addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.filter-badge-remove');
        if (removeBtn) {
            const key = removeBtn.dataset.key;
            closet.activeFilters[key] = '';
            document.getElementById(`filter-${key}`).value = '';
            updateFilterBadges();
            renderClosetGrid();
        }
    });

    document.getElementById('sort-by').addEventListener('change', (e) => {
        closet.sortBy = e.target.value;
        renderClosetGrid();
    });

    document.getElementById('toggle-stats-btn').addEventListener('click', () => {
        closet.isStatsVisible = !closet.isStatsVisible;
        updateDashboard();
    });

    const settingsBtn = document.getElementById('btn-settings');
    const settingsMenu = document.getElementById('settings-menu');
    
    settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsMenu.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        settingsMenu.classList.remove('show');
    });

    document.getElementById('btn-export').addEventListener('click', () => {
        const fileContent = JSON.stringify(closet.purses, null, 2);
        const blob = new Blob([fileContent], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `hoodpurses_closet_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    const importInput = document.getElementById('file-import');
    document.getElementById('btn-import-trigger').addEventListener('click', () => {
        importInput.click();
    });

    importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const parsed = JSON.parse(event.target.result);
                const success = closet.importBackup(parsed);
                if (success) {
                    showCustomAlert("Import Successful", "Your luxury closet database has been successfully updated.");
                    updateDashboard();
                    populateBrandDropdown();
                    renderClosetGrid();
                } else {
                    showCustomAlert("Import Failed", "The imported JSON file did not meet the required collection database formatting standards.");
                }
            } catch (err) {
                showCustomAlert("Invalid Format", "Failed to parse the file. Please ensure it is a valid hoodpurses JSON backup.");
            }
        };
        reader.readAsText(file);
        importInput.value = '';
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        showCustomAlert(
            "Clear Closet Catalog",
            "This will completely erase all purse items, logged wear events, and maintenance logs. This cannot be undone.",
            true,
            () => {
                closet.resetCloset();
                updateDashboard();
                populateBrandDropdown();
                renderClosetGrid();
                showCustomAlert("Closet Empty", "All personal collection records have been erased.");
            }
        );
    });

    // Cloud modal trigger
    const cloudBtn = document.getElementById('btn-cloud-status');
    const cloudModal = document.getElementById('modal-cloud');
    
    cloudBtn.addEventListener('click', () => {
        // Pre-fill fields from LocalStorage if they exist
        const savedCode = localStorage.getItem('hoodpurses_cloud_code') || '';
        document.getElementById('cloud-share-code').value = savedCode;

        const isCustom = localStorage.getItem('hoodpurses_cloud_custom') === 'true';
        document.getElementById('cloud-custom-config-toggle').checked = isCustom;

        const fields = document.getElementById('cloud-custom-config-fields');
        if (isCustom) {
            fields.classList.remove('hide');
            try {
                const cfg = JSON.parse(localStorage.getItem('hoodpurses_cloud_config') || '{}');
                document.getElementById('fb-apiKey').value = cfg.apiKey || '';
                document.getElementById('fb-projectId').value = cfg.projectId || '';
                document.getElementById('fb-appId').value = cfg.appId || '';
            } catch(e) {}
        } else {
            fields.classList.add('hide');
            document.getElementById('fb-apiKey').value = '';
            document.getElementById('fb-projectId').value = '';
            document.getElementById('fb-appId').value = '';
        }

        cloudModal.classList.add('show');
    });

    // Custom config toggle
    document.getElementById('cloud-custom-config-toggle').addEventListener('change', (e) => {
        const fields = document.getElementById('cloud-custom-config-fields');
        if (e.target.checked) {
            fields.classList.remove('hide');
        } else {
            fields.classList.add('hide');
        }
    });

    // Connect Button
    document.getElementById('btn-cloud-connect').addEventListener('click', () => {
        const shareCode = document.getElementById('cloud-share-code').value.trim();
        if (!shareCode) {
            showCustomAlert("Sync Code Required", "Please input a shared closet code to sync.");
            return;
        }

        const isCustom = document.getElementById('cloud-custom-config-toggle').checked;
        let customConfig = null;

        if (isCustom) {
            const apiKey = document.getElementById('fb-apiKey').value.trim();
            const projectId = document.getElementById('fb-projectId').value.trim();
            const appId = document.getElementById('fb-appId').value.trim();

            if (!apiKey || !projectId || !appId) {
                showCustomAlert("Fields Missing", "To use custom keys, please provide the Firebase API Key, Project ID, and App ID.");
                return;
            }

            customConfig = {
                apiKey,
                projectId,
                appId,
                authDomain: `${projectId}.firebaseapp.com`,
                storageBucket: `${projectId}.appspot.com`
            };
        }

        // Establish live connection
        closet.connectCloud(shareCode, customConfig);
        cloudModal.classList.remove('show');
    });

    // Disconnect Button
    document.getElementById('btn-cloud-disconnect').addEventListener('click', () => {
        closet.disconnectCloud();
        cloudModal.classList.remove('show');
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const mId = btn.getAttribute('data-close');
            document.getElementById(mId).classList.remove('show');
        });
    });

    const uploadZone = document.getElementById('image-upload-zone');
    const imageFileInput = document.getElementById('form-image-file');

    uploadZone.addEventListener('click', () => {
        imageFileInput.click();
    });

    imageFileInput.addEventListener('change', (e) => {
        processImageFile(e.target.files[0]);
    });

    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--gold-accent)';
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = 'var(--border-color)';
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--border-color)';
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processImageFile(e.dataTransfer.files[0]);
        }
    });

    document.getElementById('btn-remove-photo').addEventListener('click', (e) => {
        e.stopPropagation();
        clearPhotoPreview();
        imageFileInput.value = '';
    });

    document.getElementById('purse-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('form-purse-id').value;
        const purchasePrice = parseFloat(document.getElementById('form-purchase-price').value) || 0;
        const marketValueStr = document.getElementById('form-market-value').value;
        const marketValue = marketValueStr ? parseFloat(marketValueStr) : purchasePrice;

        const purseData = {
            name: document.getElementById('form-model').value.trim(),
            brand: document.getElementById('form-brand').value.trim(),
            style: document.getElementById('form-style').value,
            color: document.getElementById('form-color').value.trim(),
            material: document.getElementById('form-material').value.trim(),
            hardware: document.getElementById('form-hardware').value.trim(),
            size: document.getElementById('form-size').value.trim(),
            condition: document.getElementById('form-condition').value,
            purchaseDate: document.getElementById('form-purchase-date').value,
            purchasePrice: purchasePrice,
            marketValue: marketValue,
            location: document.getElementById('form-location').value.trim(),
            status: document.getElementById('form-status').value,
            notes: document.getElementById('form-notes').value.trim(),
            image: currentUploadedBase64
        };

        if (id) {
            closet.editPurse(id, purseData);
        } else {
            closet.addPurse(purseData);
        }

        document.getElementById('modal-form').classList.remove('show');
        updateDashboard();
        populateBrandDropdown();
        renderClosetGrid();
    });

    document.getElementById('btn-record-wear').addEventListener('click', () => {
        const id = closet.currentSelectedPurseId;
        if (!id) return;

        closet.recordWear(id);
        
        const updated = closet.purses.find(p => p.id === id);
        
        document.getElementById('detail-wears-count').textContent = updated.wears.length;
        
        const cpw = calculateCPW(updated);
        document.getElementById('detail-cpw').textContent = cpw.formatted;

        const radialBar = document.getElementById('detail-cpw-radial-bar');
        const maxReferenceWears = 20;
        const progressRatio = Math.min(1, updated.wears.length / maxReferenceWears);
        const strokeOffset = 251.2 * (1 - progressRatio);
        radialBar.style.strokeDashoffset = strokeOffset;
        
        if (progressRatio < 0.25) radialBar.style.stroke = 'var(--crimson-accent)';
        else if (progressRatio < 0.5) radialBar.style.stroke = 'var(--gold-accent)';
        else radialBar.style.stroke = 'var(--success-color)';

        renderDetailTimelines(updated);
        updateDashboard();
        renderClosetGrid();
    });

    document.getElementById('btn-add-care').addEventListener('click', () => {
        const id = closet.currentSelectedPurseId;
        const actionInput = document.getElementById('care-action-input');
        const costInput = document.getElementById('care-cost-input');

        const action = actionInput.value.trim();
        const cost = parseFloat(costInput.value) || 0;

        if (!action) return;

        closet.addCareLog(id, action, cost);
        
        actionInput.value = '';
        costInput.value = '';

        const updated = closet.purses.find(p => p.id === id);
        renderDetailTimelines(updated);
    });

    document.getElementById('btn-edit-purse').addEventListener('click', () => {
        if (closet.currentSelectedPurseId) {
            openEditForm(closet.currentSelectedPurseId);
        }
    });

    document.getElementById('btn-delete-purse').addEventListener('click', () => {
        const id = closet.currentSelectedPurseId;
        if (!id) return;

        const purse = closet.purses.find(p => p.id === id);
        if (!purse) return;

        showCustomAlert(
            "Remove Collection Piece",
            `Are you sure you want to remove the ${purse.brand} ${purse.name} from your catalog? This will delete all logged wears and care timelines for this item.`,
            true,
            () => {
                closet.deletePurse(id);
                document.getElementById('modal-detail').classList.remove('show');
                updateDashboard();
                populateBrandDropdown();
                renderClosetGrid();
            }
        );
    });

    const tabCare = document.getElementById('tab-care');
    const tabWears = document.getElementById('tab-wears');
    const contentCare = document.getElementById('tab-content-care');
    const contentWears = document.getElementById('tab-content-wears');

    tabCare.addEventListener('click', () => {
        tabCare.classList.add('active');
        tabWears.classList.remove('active');
        contentCare.classList.remove('hide');
        contentWears.classList.add('hide');
    });

    tabWears.addEventListener('click', () => {
        tabWears.classList.add('active');
        tabCare.classList.remove('active');
        contentWears.classList.remove('hide');
        contentCare.classList.add('hide');
    });
});
