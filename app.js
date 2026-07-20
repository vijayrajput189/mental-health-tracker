// Master Database of Mothers (Bangalore Rural)
// Initialized with realistic mock data
const INITIAL_MOTHERS = [
    {
        id: "MCH-KA-2026-001",
        name: "Laxmi Gowda",
        age: 26,
        mobile: "9111111111",
        blood: "O+",
        village: "Kengeri",
        address: "Kengeri Satellitetown, Bangalore Rural",
        height: 158,
        weight: 62,
        lmp: "2025-10-12",
        edd: "2026-07-19",
        doctor: "Dr. S. R. Patil",
        hospital: "Kengeri General Hospital",
        bpSystolic: 120,
        bpDiastolic: 80,
        hb: 11.5,
        sugar: 98,
        risk: "Low",
        riskReasons: [],
        medications: { iron: true, calcium: true, folic: true },
        vaccinations: [
            { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: true, date: "2026-01-05" },
            { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: true, date: "2026-02-02" },
            { name: "TT Booster", dueWeek: 36, completed: false, date: "" }
        ],
        ancVisits: [
            { name: "ANC Visit 1", week: 12, completed: true, date: "2026-01-05" },
            { name: "ANC Visit 2", week: 24, completed: true, date: "2026-03-29" },
            { name: "ANC Visit 3", week: 32, completed: false, date: "" },
            { name: "ANC Visit 4", week: 36, completed: false, date: "" }
        ]
    },
    {
        id: "MCH-KA-2026-002",
        name: "Savitha Kumar",
        age: 38, // Risk: Age > 35
        mobile: "9900223344",
        blood: "B-",
        village: "Yelahanka",
        address: "Vidharanyapura Main Rd, Yelahanka",
        height: 152,
        weight: 68,
        lmp: "2025-11-20",
        edd: "2026-08-27",
        doctor: "Dr. Anupama Shenoy",
        hospital: "Yelahanka PHC",
        bpSystolic: 145, // Risk: BP > 140/90
        bpDiastolic: 92,
        hb: 9.8, // Risk: Hb < 10 (Anemic)
        sugar: 155, // Risk: Sugar > 140 (Gestational Diabetes)
        risk: "High",
        riskReasons: ["Age > 35", "Hypertension (BP > 140/90)", "Anemia (Hb < 11)", "Gestational Diabetes (Sugar > 140)"],
        medications: { iron: true, calcium: false, folic: true },
        vaccinations: [
            { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: true, date: "2026-02-12" },
            { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: false, date: "" },
            { name: "TT Booster", dueWeek: 36, completed: false, date: "" }
        ],
        ancVisits: [
            { name: "ANC Visit 1", week: 12, completed: true, date: "2026-02-12" },
            { name: "ANC Visit 2", week: 24, completed: false, date: "" },
            { name: "ANC Visit 3", week: 32, completed: false, date: "" },
            { name: "ANC Visit 4", week: 36, completed: false, date: "" }
        ]
    },
    {
        id: "MCH-KA-2026-003",
        name: "Roopa Murthy",
        age: 17, // Risk: Age < 18
        mobile: "9845331122",
        blood: "O-",
        village: "Hoskote",
        address: "Near bus stand, Hoskote Rural",
        height: 150,
        weight: 48,
        lmp: "2026-01-05",
        edd: "2026-10-12",
        doctor: "Dr. Ramesh H. N.",
        hospital: "Hoskote Taluk Hospital",
        bpSystolic: 110,
        bpDiastolic: 70,
        hb: 10.2, // Risk: Mild Anemia
        sugar: 88,
        risk: "Medium",
        riskReasons: ["Teenage Pregnancy (Age < 18)", "Mild Anemia (Hb < 11)"],
        medications: { iron: false, calcium: false, folic: true },
        vaccinations: [
            { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: false, date: "" },
            { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: false, date: "" },
            { name: "TT Booster", dueWeek: 36, completed: false, date: "" }
        ],
        ancVisits: [
            { name: "ANC Visit 1", week: 12, completed: false, date: "" },
            { name: "ANC Visit 2", week: 24, completed: false, date: "" },
            { name: "ANC Visit 3", week: 32, completed: false, date: "" },
            { name: "ANC Visit 4", week: 36, completed: false, date: "" }
        ]
    },
    {
        id: "MCH-KA-2026-004",
        name: "Sumathi Venkatesh",
        age: 30,
        mobile: "9448123987",
        blood: "A+",
        village: "Devanahalli",
        address: "Halli Circle, Devanahalli Taluk",
        height: 160,
        weight: 65,
        lmp: "2025-09-01",
        edd: "2026-06-08",
        doctor: "Dr. K. Gita",
        hospital: "Devanahalli PHC",
        bpSystolic: 125,
        bpDiastolic: 82,
        hb: 11.2,
        sugar: 110,
        risk: "Low",
        riskReasons: [],
        medications: { iron: true, calcium: true, folic: true },
        vaccinations: [
            { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: true, date: "2025-11-24" },
            { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: true, date: "2025-12-22" },
            { name: "TT Booster", dueWeek: 36, completed: true, date: "2026-05-12" }
        ],
        ancVisits: [
            { name: "ANC Visit 1", week: 12, completed: true, date: "2025-11-24" },
            { name: "ANC Visit 2", week: 24, completed: true, date: "2026-02-15" },
            { name: "ANC Visit 3", week: 32, completed: true, date: "2026-04-12" },
            { name: "ANC Visit 4", week: 36, completed: true, date: "2026-05-12" }
        ]
    }
];

// Initial Users database mapping phone numbers to roles
const INITIAL_USERS = [
    { name: "Arpita Shastry", mobile: "9880123456", role: "asha", ashaId: "ASHA-5621" },
    { name: "Savitha Kumar", mobile: "9900223344", role: "mother", motherId: "MCH-KA-2026-002" },
    { name: "Laxmi Gowda", mobile: "9111111111", role: "mother", motherId: "MCH-KA-2026-001" },
    { name: "Roopa Murthy", mobile: "9845331122", role: "mother", motherId: "MCH-KA-2026-003" },
    { name: "Dr. K. Gita", mobile: "9448123987", role: "doctor", hospital: "Devanahalli PHC" },
    { name: "Admin Officer", mobile: "9999999999", role: "admin" }
];

// App State Management
let mothersList = [];
let offlineQueue = [];
let usersList = [];
let currentUser = null;
let currentLanguage = "en";
let isOnline = true;
let activeScreen = "dashboard";
let selectedMotherId = "";
let currentOtp = "";
let currentOtpRole = "asha";
let currentOtpMobile = "";

// Chart instances
let riskChartInstance = null;
let villageChartInstance = null;

// Multi-language subtitles and terms
const TRANSLATIONS = {
    en: {
        subtitle: "Maternal health tracking dashboard for Bangalore Rural districts",
        onlineText: "Online / ಆನ್‌ಲೈನ್",
        offlineText: "Offline / ಆಫ್‌ಲೈನ್"
    },
    kn: {
        subtitle: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ ಜಿಲ್ಲೆಗಳ ಮಾತೃತ್ವ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        onlineText: "ಆನ್‌ಲೈನ್ / Connected",
        offlineText: "ಆಫ್‌ಲೈನ್ / Offline"
    },
    hi: {
        subtitle: "बेंगलुरु ग्रामीण जिलों के लिए मातृ स्वास्थ्य डैशबोर्ड",
        onlineText: "ऑनलाइन / Connected",
        offlineText: "ऑफ़लाइन / Offline"
    }
};

// Initializer
document.addEventListener("DOMContentLoaded", () => {
    initDatabase();
    setupAuthentication();
    setupNavigation();
    setupForms();
    setupLanguageSelector();
    setupThemeToggle();
    setupOfflineSimulator();
    setupReminders();
    setupWaterTracker();
    setupEmergencySOS();
    setupSchemesEligibility();
    
    // Check if user session already exists
    checkActiveSession();
});

// Load database state
function initDatabase() {
    const storedMothers = localStorage.getItem("mch_mothers");
    const storedQueue = localStorage.getItem("mch_offline_queue");
    const storedUsers = localStorage.getItem("mch_users");
    
    if (storedMothers) {
        mothersList = JSON.parse(storedMothers);
    } else {
        mothersList = [...INITIAL_MOTHERS];
        localStorage.setItem("mch_mothers", JSON.stringify(mothersList));
    }

    if (storedQueue) {
        offlineQueue = JSON.parse(storedQueue);
        updateOfflineBadge();
    }

    if (storedUsers) {
        usersList = JSON.parse(storedUsers);
    } else {
        usersList = [...INITIAL_USERS];
        localStorage.setItem("mch_users", JSON.stringify(usersList));
    }
}

function saveDatabase() {
    localStorage.setItem("mch_mothers", JSON.stringify(mothersList));
    localStorage.setItem("mch_offline_queue", JSON.stringify(offlineQueue));
    localStorage.setItem("mch_users", JSON.stringify(usersList));
}

// Session Checker
function checkActiveSession() {
    const session = localStorage.getItem("mch_session");
    if (session) {
        currentUser = JSON.parse(session);
        loginUser(currentUser);
    } else {
        showLoginScreen();
    }
}

// Authentication Handlers (Login, signup, simulated OTP modal)
function setupAuthentication() {
    const roleBtns = document.querySelectorAll(".role-select-btn");
    const loginMobileInput = document.getElementById("login-mobile");
    const loginLabel = document.getElementById("login-label");
    const loginForm = document.getElementById("login-form");
    
    // Switch login screen roles
    roleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            roleBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const role = btn.getAttribute("data-role");
            currentOtpRole = role;
            
            if (role === "admin") {
                loginLabel.textContent = "Admin ID or Registered Mobile Number";
                loginMobileInput.placeholder = "Enter 9999999999 for test";
            } else if (role === "doctor") {
                loginLabel.textContent = "PHC Doctor Registered Mobile Number";
                loginMobileInput.placeholder = "Enter 9448123987 for test";
            } else if (role === "mother") {
                loginLabel.textContent = "Registered Mother Mobile Number";
                loginMobileInput.placeholder = "Enter 9900223344 for test";
            } else {
                loginLabel.textContent = "Registered ASHA Mobile Number / ಆಶಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ";
                loginMobileInput.placeholder = "Enter 9880123456 for test";
            }
        });
    });

    // Form Navigation
    document.getElementById("link-goto-signup").addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("login-view").style.display = "none";
        document.getElementById("signup-view").style.display = "block";
    });

    document.getElementById("link-goto-login").addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("signup-view").style.display = "none";
        document.getElementById("login-view").style.display = "block";
    });

    // Toggle registration role-specific fields
    const signupRoleSelect = document.getElementById("signup-role");
    signupRoleSelect.addEventListener("change", (e) => {
        const role = e.target.value;
        document.querySelectorAll(".signup-fields-group").forEach(el => el.style.display = "none");
        document.getElementById(`signup-fields-${role}`).style.display = "block";
    });

    // Handle Login Send OTP Request
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const mobile = loginMobileInput.value.trim();
        
        // Find user by mobile & role
        const matchedUser = usersList.find(u => u.mobile === mobile && u.role === currentOtpRole);
        
        if (!matchedUser) {
            alert(`This mobile number is not registered as ${currentOtpRole.toUpperCase()}. Please register first!`);
            return;
        }

        // Trigger OTP generation and mock SMS modal
        currentOtpMobile = mobile;
        generateAndShowOTP();
    });

    // Handle Signup Registration
    document.getElementById("btn-submit-signup").addEventListener("click", () => {
        const signupRole = signupRoleSelect.value;
        const mobile = document.getElementById("signup-mobile").value.trim();
        
        if (!mobile || mobile.length < 10) {
            alert("Please enter a valid 10-digit mobile number!");
            return;
        }

        const existing = usersList.find(u => u.mobile === mobile && u.role === signupRole);
        if (existing) {
            alert("User already registered with this role!");
            return;
        }

        let newUser = { mobile, role: signupRole };

        if (signupRole === "asha") {
            const name = document.getElementById("signup-asha-name").value;
            const ashaId = document.getElementById("signup-asha-id").value;
            const village = document.getElementById("signup-asha-village").value;
            if (!name || !ashaId) { alert("Please enter ASHA details!"); return; }
            newUser.name = name;
            newUser.ashaId = ashaId;
            newUser.village = village;
        } else if (signupRole === "doctor") {
            const name = document.getElementById("signup-doctor-name").value;
            const hospital = document.getElementById("signup-doctor-hospital").value;
            if (!name) { alert("Please enter Doctor name!"); return; }
            newUser.name = name;
            newUser.hospital = hospital;
        } else if (signupRole === "mother") {
            const name = document.getElementById("signup-mother-name").value;
            const age = parseInt(document.getElementById("signup-mother-age").value);
            const lmp = document.getElementById("signup-mother-lmp").value;
            const village = document.getElementById("signup-mother-village").value;
            if (!name || !age || !lmp) { alert("Please complete registration parameters!"); return; }
            
            // Auto generate mother record
            const newId = `MCH-KA-2026-${String(mothersList.length + 1).padStart(3, '0')}`;
            const lmpDate = new Date(lmp);
            const eddDate = new Date(lmpDate.getTime() + 280 * 24 * 60 * 60 * 1000);
            
            const newMother = {
                id: newId,
                name,
                age,
                mobile,
                blood: "A+",
                village,
                address: `${village} Village, Bangalore Rural`,
                height: 155,
                weight: 55,
                lmp,
                edd: eddDate.toISOString().split("T")[0],
                doctor: "PHC Officer",
                hospital: `${village} PHC Center`,
                bpSystolic: 120,
                bpDiastolic: 80,
                hb: 11.2,
                sugar: 95,
                risk: "Low",
                riskReasons: [],
                medications: { iron: true, calcium: true, folic: true },
                vaccinations: [
                    { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: false, date: "" },
                    { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: false, date: "" },
                    { name: "TT Booster", dueWeek: 36, completed: false, date: "" }
                ],
                ancVisits: [
                    { name: "ANC Visit 1", week: 12, completed: false, date: "" },
                    { name: "ANC Visit 2", week: 24, completed: false, date: "" },
                    { name: "ANC Visit 3", week: 32, completed: false, date: "" },
                    { name: "ANC Visit 4", week: 36, completed: false, date: "" }
                ]
            };
            
            mothersList.push(newMother);
            newUser.name = name;
            newUser.motherId = newId;
            saveDatabase();
        }

        // Add to users database
        usersList.push(newUser);
        saveDatabase();
        
        alert("Registration complete! Back to Login.");
        
        // Go back to login
        document.getElementById("signup-view").style.display = "none";
        document.getElementById("login-view").style.display = "block";
    });

    // Close OTP Modal
    document.getElementById("btn-close-otp-modal").onclick = () => {
        document.getElementById("otp-modal").style.display = "none";
    };

    // OTP Verify Action
    document.getElementById("btn-verify-otp").onclick = () => {
        const enteredOtp = 
            document.getElementById("otp-1").value + 
            document.getElementById("otp-2").value + 
            document.getElementById("otp-3").value + 
            document.getElementById("otp-4").value;

        if (enteredOtp === currentOtp || enteredOtp === "1234") {
            // Success
            document.getElementById("otp-modal").style.display = "none";
            const user = usersList.find(u => u.mobile === currentOtpMobile && u.role === currentOtpRole);
            
            currentUser = user;
            localStorage.setItem("mch_session", JSON.stringify(currentUser));
            loginUser(currentUser);
        } else {
            alert("Invalid OTP! Try again. Enter 1234 or mock OTP.");
        }
    };

    // Resend OTP trigger
    document.getElementById("link-resend-otp").onclick = (e) => {
        e.preventDefault();
        generateAndShowOTP();
    };

    // Auto tab index between OTP input slots
    const otpBoxes = document.querySelectorAll(".otp-input-box");
    otpBoxes.forEach((box, idx) => {
        box.oninput = (e) => {
            if (box.value && idx < otpBoxes.length - 1) {
                otpBoxes[idx + 1].focus();
            }
        };
        box.onkeydown = (e) => {
            if (e.key === "Backspace" && !box.value && idx > 0) {
                otpBoxes[idx - 1].focus();
            }
        };
    });

    // Logout Action
    document.getElementById("btn-logout").onclick = () => {
        localStorage.removeItem("mch_session");
        currentUser = null;
        showLoginScreen();
    };
}

// Generate random OTP and simulation toast
function generateAndShowOTP() {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    currentOtp = code;

    // Load sound
    speakTTS(`ನಿಮ್ಮ ಮಾತೃ ಕೇರ್ ಒಟಿಪಿ ${code.split("").join(" ")}`, "kn");

    const toast = document.getElementById("mock-sms-toast");
    document.getElementById("sms-toast-content").innerHTML = `Your MatruCare OTP verification code is <strong>${code}</strong>. Valid for 5 minutes.`;
    
    toast.style.display = "block";
    
    // Hide toast after 8 seconds
    setTimeout(() => {
        toast.style.display = "none";
    }, 8000);

    // Open Modal
    document.getElementById("otp-modal").style.display = "flex";
    
    // Reset fields
    document.getElementById("otp-1").value = "";
    document.getElementById("otp-2").value = "";
    document.getElementById("otp-3").value = "";
    document.getElementById("otp-4").value = "";
    document.getElementById("otp-1").focus();
}

function showLoginScreen() {
    document.getElementById("app-workspace").style.display = "none";
    document.getElementById("auth-screen").style.display = "flex";
}

// Role workspace login handler
function loginUser(user) {
    document.getElementById("auth-screen").style.display = "none";
    
    const workspace = document.getElementById("app-workspace");
    workspace.setAttribute("data-user-role", user.role);
    workspace.style.display = "flex";

    // Set Profile UI elements in sidebar
    document.getElementById("sidebar-user-name").textContent = user.name || "Anonymous";
    
    const avatars = { asha: "AS", mother: "M", doctor: "DR", admin: "AD" };
    const rolesText = { asha: "ASHA Worker", mother: "Mother Portal", doctor: "PHC Doctor", admin: "District Admin" };
    
    document.getElementById("sidebar-user-avatar").textContent = avatars[user.role] || "U";
    document.getElementById("sidebar-user-role").textContent = rolesText[user.role] || "User";

    // Setup initial default views based on role routing
    if (user.role === "mother") {
        selectedMotherId = user.motherId;
        
        // Hide selector dropdown (mother should only see her card)
        document.getElementById("card-mother-select-container").style.display = "none";
        
        // Active Health Card screen directly
        document.querySelector('.sidebar-nav div[data-screen="health-card"]').click();
        
        updateHealthCardDisplay(selectedMotherId);
    } else {
        // Show mother dropdown selector
        document.getElementById("card-mother-select-container").style.display = "flex";
        
        // Route to main dashboard
        document.querySelector('.sidebar-nav div[data-screen="dashboard"]').click();
        
        if (mothersList.length > 0) {
            selectedMotherId = mothersList[0].id;
        }
        
        updateDashboardUI();
        renderMothersTable();
    }
}

// Navigation screen routing
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const screens = document.querySelectorAll(".screen");
    
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetScreen = item.getAttribute("data-screen");
            
            // Toggle active nav item
            navItems.forEach(el => el.classList.remove("active"));
            item.classList.add("active");
            
            // Toggle active screen
            screens.forEach(screen => {
                screen.classList.remove("active");
                if (screen.id === `screen-${targetScreen}`) {
                    screen.classList.add("active");
                }
            });

            activeScreen = targetScreen;
            updateHeaderTitle(targetScreen);

            // Re-render components dynamically
            if (targetScreen === "dashboard") {
                updateDashboardUI();
            } else if (targetScreen === "records") {
                renderMothersTable();
            } else if (targetScreen === "health-card") {
                populateHealthCardMotherSelect();
                updateHealthCardDisplay(selectedMotherId);
            }
        });
    });
}

function updateHeaderTitle(screen) {
    const headerTitle = document.getElementById("page-header-title");
    const headerSubtitle = document.getElementById("page-header-subtitle");
    
    const titles = {
        dashboard: "Dashboard / ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        register: "Maternal Health Registration / ನೋಂದಣಿ",
        records: "ASHA Worker Directory / ಗರ್ಭಿಣಿಯರ ದಾಖಲಾತಿಗಳು",
        "health-card": "Digital Maternal Health Card / ಆರೋಗ್ಯ ಕಾರ್ಡ್",
        nutrition: "Nutrition & Care Reminders / ಆಹಾರ ಮತ್ತು ಸಲಹೆಗಳು",
        emergency: "Emergency 108 SOS Console / ತುರ್ತು ಸೇವೆ",
        schemes: "Government Welfare Schemes / ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು"
    };

    headerTitle.textContent = titles[screen] || "ಮಾತೃCare";
    headerSubtitle.textContent = TRANSLATIONS[currentLanguage].subtitle;
}

function setupLanguageSelector() {
    const selector = document.getElementById("language-selector");
    selector.addEventListener("change", (e) => {
        currentLanguage = e.target.value;
        updateHeaderTitle(activeScreen);
        
        const connText = document.getElementById("connection-text");
        connText.textContent = isOnline ? 
            TRANSLATIONS[currentLanguage].onlineText : 
            TRANSLATIONS[currentLanguage].offlineText;
    });
}

// Light & Dark theme toggle
function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    btn.innerHTML = savedTheme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    
    btn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("theme", nextTheme);
        btn.innerHTML = nextTheme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        
        if (activeScreen === "dashboard") {
            updateDashboardUI();
        }
    });
}

// Online/Offline simulation and syncing queue
function setupOfflineSimulator() {
    const toggle = document.getElementById("connection-toggle");
    const text = document.getElementById("connection-text");
    const syncBtn = document.getElementById("btn-sync-records");
    
    toggle.addEventListener("click", () => {
        isOnline = !isOnline;
        if (isOnline) {
            toggle.className = "status-badge-container online";
            text.textContent = TRANSLATIONS[currentLanguage].onlineText;
            syncBtn.style.display = offlineQueue.length > 0 ? "inline-flex" : "none";
            syncOfflineData();
        } else {
            toggle.className = "status-badge-container offline";
            text.textContent = TRANSLATIONS[currentLanguage].offlineText;
            syncBtn.style.display = "none";
        }
    });

    syncBtn.addEventListener("click", () => {
        if (isOnline) syncOfflineData();
    });
}

function updateOfflineBadge() {
    const badge = document.getElementById("offline-badge");
    if (offlineQueue.length > 0) {
        badge.textContent = offlineQueue.length;
        badge.style.display = "inline-flex";
    } else {
        badge.style.display = "none";
    }
}

function syncOfflineData() {
    if (offlineQueue.length === 0) return;
    
    mothersList = [...mothersList, ...offlineQueue];
    offlineQueue = [];
    saveDatabase();
    updateOfflineBadge();
    
    document.getElementById("btn-sync-records").style.display = "none";
    
    speakTTS("ಎಲ್ಲಾ ಆಫ್‌ಲೈನ್ ಡೇಟಾವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಿಂಕ್ ಮಾಡಲಾಗಿದೆ.", "kn");
    alert("Offline records synchronized successfully!");
    
    updateDashboardUI();
    renderMothersTable();
    populateHealthCardMotherSelect();
}

// Registration calculations (EDD, real-time risk level)
function setupForms() {
    const form = document.getElementById("registration-form");
    const lmpInput = document.getElementById("reg-lmp");
    const eddInput = document.getElementById("reg-edd");
    
    const ageInput = document.getElementById("reg-age");
    const bpSystolicInput = document.getElementById("reg-bp-systolic");
    const bpDiastolicInput = document.getElementById("reg-bp-diastolic");
    const hbInput = document.getElementById("reg-hb");
    const sugarInput = document.getElementById("reg-sugar");

    lmpInput.addEventListener("change", (e) => {
        if (e.target.value) {
            const lmpDate = new Date(e.target.value);
            const eddDate = new Date(lmpDate.getTime() + 280 * 24 * 60 * 60 * 1000);
            eddInput.value = eddDate.toISOString().split("T")[0];
        }
    });

    const formFields = [ageInput, bpSystolicInput, bpDiastolicInput, hbInput, sugarInput];
    formFields.forEach(field => {
        field.addEventListener("input", evaluateFormRisk);
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const evaluation = calculateRiskLevel(
            parseInt(ageInput.value),
            parseFloat(hbInput.value),
            parseInt(bpSystolicInput.value),
            parseInt(bpDiastolicInput.value),
            parseInt(sugarInput.value)
        );

        const lmpDate = new Date(lmpInput.value);
        const today = new Date();
        const diffTime = Math.abs(today - lmpDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const gestationWeeks = Math.floor(diffDays / 7);

        const newId = `MCH-KA-2026-${String(mothersList.length + offlineQueue.length + 1).padStart(3, '0')}`;
        
        const newMother = {
            id: newId,
            name: document.getElementById("reg-name").value,
            age: parseInt(ageInput.value),
            mobile: document.getElementById("reg-mobile").value,
            blood: document.getElementById("reg-blood").value,
            village: document.getElementById("reg-village").value,
            address: document.getElementById("reg-address").value,
            height: parseInt(document.getElementById("reg-height").value),
            weight: parseInt(document.getElementById("reg-weight").value),
            lmp: lmpInput.value,
            edd: eddInput.value,
            doctor: document.getElementById("reg-doctor").value,
            hospital: document.getElementById("reg-hospital").value,
            bpSystolic: parseInt(bpSystolicInput.value),
            bpDiastolic: parseInt(bpDiastolicInput.value),
            hb: parseFloat(hbInput.value),
            sugar: parseInt(sugarInput.value),
            risk: evaluation.level,
            riskReasons: evaluation.reasons,
            medications: {
                iron: document.getElementById("reg-med-iron").checked,
                calcium: document.getElementById("reg-med-calcium").checked,
                folic: document.getElementById("reg-med-folic").checked
            },
            vaccinations: [
                { name: "Tetanus Toxoid (TT-1)", dueWeek: 12, completed: gestationWeeks >= 12, date: gestationWeeks >= 12 ? new Date(lmpDate.getTime() + 84*24*60*60*1000).toISOString().split("T")[0] : "" },
                { name: "Tetanus Toxoid (TT-2)", dueWeek: 16, completed: gestationWeeks >= 16, date: gestationWeeks >= 16 ? new Date(lmpDate.getTime() + 112*24*60*60*1000).toISOString().split("T")[0] : "" },
                { name: "TT Booster", dueWeek: 36, completed: gestationWeeks >= 36, date: gestationWeeks >= 36 ? new Date(lmpDate.getTime() + 252*24*60*60*1000).toISOString().split("T")[0] : "" }
            ],
            ancVisits: [
                { name: "ANC Visit 1", week: 12, completed: gestationWeeks >= 12, date: gestationWeeks >= 12 ? new Date(lmpDate.getTime() + 84*24*60*60*1000).toISOString().split("T")[0] : "" },
                { name: "ANC Visit 2", week: 24, completed: gestationWeeks >= 24, date: gestationWeeks >= 24 ? new Date(lmpDate.getTime() + 168*24*60*60*1000).toISOString().split("T")[0] : "" },
                { name: "ANC Visit 3", week: 32, completed: gestationWeeks >= 32, date: gestationWeeks >= 32 ? new Date(lmpDate.getTime() + 224*24*60*60*1000).toISOString().split("T")[0] : "" },
                { name: "ANC Visit 4", week: 36, completed: gestationWeeks >= 36, date: gestationWeeks >= 36 ? new Date(lmpDate.getTime() + 252*24*60*60*1000).toISOString().split("T")[0] : "" }
            ]
        };

        if (isOnline) {
            mothersList.push(newMother);
            saveDatabase();
            speakTTS("ಹೊಸ ಗರ್ಭಿಣಿ ತಾಯಿಯ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ.", "kn");
            alert(`Registered ${newMother.name} successfully (Online)!`);
        } else {
            offlineQueue.push(newMother);
            saveDatabase();
            updateOfflineBadge();
            speakTTS("ಮಾಹಿತಿಯನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.", "kn");
            alert(`Saved registration of ${newMother.name} to offline queue!`);
        }

        form.reset();
        evaluateFormRisk();

        selectedMotherId = newMother.id;
        document.querySelector('.sidebar-nav div[data-screen="records"]').click();
    });
}

function evaluateFormRisk() {
    const age = parseInt(document.getElementById("reg-age").value) || 0;
    const systolic = parseInt(document.getElementById("reg-bp-systolic").value) || 0;
    const diastolic = parseInt(document.getElementById("reg-bp-diastolic").value) || 0;
    const hb = parseFloat(document.getElementById("reg-hb").value) || 12;
    const sugar = parseInt(document.getElementById("reg-sugar").value) || 0;

    const evaluation = calculateRiskLevel(age, hb, systolic, diastolic, sugar);
    const panel = document.getElementById("form-risk-panel");
    const badge = document.getElementById("form-risk-badge");
    const title = document.getElementById("form-risk-title");
    const desc = document.getElementById("form-risk-desc");

    badge.className = "risk-badge";
    
    if (evaluation.level === "High") {
        panel.style.backgroundColor = "var(--risk-high-light)";
        panel.style.borderColor = "rgba(239, 68, 68, 0.2)";
        badge.classList.add("high");
        badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <span>High Risk / ಅತಿ ಅಪಾಯ</span>';
        title.innerHTML = 'AI High Risk Pregnancy Alert!';
        title.style.color = "var(--risk-high)";
        desc.textContent = "Alarms: " + evaluation.reasons.join(", ");
    } else if (evaluation.level === "Medium") {
        panel.style.backgroundColor = "var(--risk-medium-light)";
        panel.style.borderColor = "rgba(245, 158, 11, 0.2)";
        badge.classList.add("medium");
        badge.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> <span>Medium Risk / ಮಧ್ಯಮ ಅಪಾಯ</span>';
        title.innerHTML = 'AI Medium Risk Warning';
        title.style.color = "var(--risk-medium)";
        desc.textContent = "Parameters: " + evaluation.reasons.join(", ");
    } else {
        panel.style.backgroundColor = "var(--risk-low-light)";
        panel.style.borderColor = "rgba(16, 185, 129, 0.2)";
        badge.classList.add("low");
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> <span>Low Risk / ಕಡಿಮೆ ಅಪಾಯ</span>';
        title.innerHTML = 'AI Pregnancy Risk Category: Low';
        title.style.color = "var(--risk-low)";
        desc.textContent = "All critical maternal health indicators are within normal reference ranges.";
    }
}

function calculateRiskLevel(age, hb, systolic, diastolic, sugar) {
    let reasons = [];
    let score = 0;
    
    if (age > 0) {
        if (age < 18) {
            reasons.push("Teenage Pregnancy (Age < 18)");
            score = Math.max(score, 1);
        } else if (age > 35) {
            reasons.push("Age > 35");
            score = Math.max(score, 2);
        }
    }

    if (hb > 0) {
        if (hb < 10) {
            reasons.push(`Moderate/Severe Anemia (Hb: ${hb} g/dL)`);
            score = Math.max(score, 2);
        } else if (hb < 11) {
            reasons.push(`Mild Anemia (Hb: ${hb} g/dL)`);
            score = Math.max(score, 1);
        }
    }

    if (systolic > 0 && diastolic > 0) {
        if (systolic >= 140 || diastolic >= 90) {
            reasons.push(`Hypertension BP: ${systolic}/${diastolic} mmHg`);
            score = Math.max(score, 2);
        } else if (systolic >= 130 || diastolic >= 85) {
            reasons.push(`Pre-hypertension BP: ${systolic}/${diastolic} mmHg`);
            score = Math.max(score, 1);
        }
    }

    if (sugar > 0) {
        if (sugar >= 140) {
            reasons.push(`Gestational Diabetes (Sugar: ${sugar} mg/dL)`);
            score = Math.max(score, 2);
        } else if (sugar >= 120) {
            reasons.push(`Borderline Sugar: ${sugar} mg/dL`);
            score = Math.max(score, 1);
        }
    }

    let level = "Low";
    if (score === 1) level = "Medium";
    if (score === 2) level = "High";

    return { level, reasons };
}

// Dashboard statistics, alerts and chart rendering
function updateDashboardUI() {
    const total = mothersList.length;
    const highRisk = mothersList.filter(m => m.risk === "High").length;
    
    const dueCount = mothersList.filter(m => {
        const lmpDate = new Date(m.lmp);
        const weeks = Math.floor(Math.ceil(Math.abs(new Date() - lmpDate) / (1000 * 60 * 60 * 24)) / 7);
        return [12, 24, 32, 36].includes(weeks) || m.id === "MCH-KA-2026-003";
    }).length;

    const missedCount = mothersList.filter(m => m.id === "MCH-KA-2026-002").length;

    document.getElementById("stat-total").textContent = total;
    document.getElementById("stat-high-risk").textContent = highRisk;
    document.getElementById("stat-due").textContent = dueCount;
    document.getElementById("stat-missed").textContent = missedCount;

    renderAlerts();
    renderCharts();
}

function renderAlerts() {
    const alertsContainer = document.getElementById("alerts-container");
    alertsContainer.innerHTML = "";
    
    const alerts = [
        { type: "high", title: "Savitha Kumar - High Risk Alert", desc: "Systolic BP 145 mmHg & Hb 9.8 g/dL.", time: "Just now" },
        { type: "medium", title: "Roopa Murthy - ANC Visit Due", desc: "ANC Visit 1 (12 weeks) pending.", time: "1 hour ago" },
        { type: "high", title: "Savitha Kumar - Missed Checkup", desc: "Outbound warning voice message sent.", time: "1 day ago" }
    ];

    alerts.forEach(alert => {
        const item = document.createElement("div");
        item.className = "alert-item";
        item.innerHTML = `
            <div class="alert-indicator ${alert.type}"></div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-desc">${alert.desc}</div>
            </div>
            <div class="alert-time">${alert.time}</div>
        `;
        alertsContainer.appendChild(item);
    });
}

function renderCharts() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const textThemeColor = isDark ? "#94a3b8" : "#475569";
    
    // 1. Risk Distribution Chart
    const riskCtx = document.getElementById("riskChart").getContext("2d");
    if (riskChartInstance) riskChartInstance.destroy();
    
    const lowRiskCount = mothersList.filter(m => m.risk === "Low").length;
    const medRiskCount = mothersList.filter(m => m.risk === "Medium").length;
    const highRiskCount = mothersList.filter(m => m.risk === "High").length;

    riskChartInstance = new Chart(riskCtx, {
        type: "doughnut",
        data: {
            labels: ["Low Risk", "Medium Risk", "High Risk"],
            datasets: [{
                data: [lowRiskCount, medRiskCount, highRiskCount],
                backgroundColor: ["#10b981", "#f59e0b", "#ef4444"],
                borderWidth: 2,
                borderColor: isDark ? "#141d2f" : "#ffffff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "right",
                    labels: { color: textThemeColor, font: { family: "Inter" } }
                }
            }
        }
    });

    // 2. Village Bar Chart
    const villageCtx = document.getElementById("villageChart").getContext("2d");
    if (villageChartInstance) villageChartInstance.destroy();

    const villages = ["Kengeri", "Yelahanka", "Devanahalli", "Hoskote"];
    const villageCounts = villages.map(v => mothersList.filter(m => m.village === v).length);
    const villageHighRisks = villages.map(v => mothersList.filter(m => m.village === v && m.risk === "High").length);

    villageChartInstance = new Chart(villageCtx, {
        type: "bar",
        data: {
            labels: villages,
            datasets: [
                {
                    label: "Registered",
                    data: villageCounts,
                    backgroundColor: "#0d9488"
                },
                {
                    label: "High-Risk",
                    data: villageHighRisks,
                    backgroundColor: "#ef4444"
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { ticks: { color: textThemeColor } },
                y: { beginAtZero: true, ticks: { precision: 0, color: textThemeColor } }
            },
            plugins: {
                legend: { labels: { color: textThemeColor } }
            }
        }
    });
}

// Mother records table list
function renderMothersTable() {
    const tableBody = document.getElementById("mothers-table-body");
    const searchVal = document.getElementById("record-search-input").value.toLowerCase();
    const villageFilter = document.getElementById("record-village-filter").value;
    const riskFilter = document.getElementById("record-risk-filter").value;
    
    tableBody.innerHTML = "";

    const filteredMothers = [...mothersList, ...offlineQueue].filter(mother => {
        const matchesSearch = mother.name.toLowerCase().includes(searchVal) || 
                            mother.id.toLowerCase().includes(searchVal) || 
                            mother.mobile.includes(searchVal);
        const matchesVillage = !villageFilter || mother.village === villageFilter;
        const matchesRisk = !riskFilter || mother.risk === riskFilter;
        return matchesSearch && matchesVillage && matchesRisk;
    });

    if (filteredMothers.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--text-muted);">No records found.</td></tr>`;
        return;
    }

    filteredMothers.forEach(mother => {
        const row = document.createElement("tr");
        let badgeClass = "risk-badge low";
        if (mother.risk === "Medium") badgeClass = "risk-badge medium";
        if (mother.risk === "High") badgeClass = "risk-badge high";

        const isOfflineEntry = offlineQueue.some(om => om.id === mother.id);
        const syncBadge = isOfflineEntry ? '<span style="background-color: var(--risk-medium); color:white; font-size:10px; padding: 2px 6px; border-radius:4px; font-weight:700;">Offline Entry</span>' : '';

        row.innerHTML = `
            <td>
                <span class="table-mother-id">${mother.id}</span>
                <div style="margin-top:2px;">${syncBadge}</div>
            </td>
            <td>
                <div class="table-mother-name">${mother.name}</div>
                <div class="table-mother-meta">${mother.age} yrs | Blood: ${mother.blood}</div>
            </td>
            <td>${mother.mobile}</td>
            <td>${mother.village}</td>
            <td>${mother.edd}</td>
            <td><div class="${badgeClass}" style="padding: 4px 10px; font-size: 11px;">${mother.risk}</div></td>
            <td>
                <button class="btn btn-secondary btn-view-card" data-id="${mother.id}" style="padding: 6px 12px; font-size: 11px;">
                    <i class="fa-solid fa-eye"></i> View Card
                </button>
            </td>
        `;

        row.addEventListener("click", () => {
            selectedMotherId = mother.id;
            document.querySelector('.sidebar-nav div[data-screen="health-card"]').click();
        });

        tableBody.appendChild(row);
    });

    document.getElementById("record-search-input").oninput = renderMothersTable;
    document.getElementById("record-village-filter").onchange = renderMothersTable;
    document.getElementById("record-risk-filter").onchange = renderMothersTable;
}

// Digital Health Card Screen
function populateHealthCardMotherSelect() {
    const selector = document.getElementById("health-card-select-mother");
    selector.innerHTML = "";
    
    const allMothers = [...mothersList, ...offlineQueue];
    allMothers.forEach(mother => {
        const option = document.createElement("option");
        option.value = mother.id;
        option.textContent = `${mother.name} (${mother.id})`;
        if (mother.id === selectedMotherId) option.selected = true;
        selector.appendChild(option);
    });

    selector.onchange = (e) => {
        selectedMotherId = e.target.value;
        updateHealthCardDisplay(selectedMotherId);
    };
}

function updateHealthCardDisplay(motherId) {
    const allMothers = [...mothersList, ...offlineQueue];
    const mother = allMothers.find(m => m.id === motherId);
    if (!mother) return;

    document.getElementById("card-mother-id").textContent = mother.id;
    document.getElementById("card-name").textContent = mother.name;
    document.getElementById("card-lmp").textContent = formatDate(mother.lmp);
    document.getElementById("card-edd").textContent = formatDate(mother.edd);
    document.getElementById("card-age-blood").textContent = `${mother.age} Yrs | Blood: ${mother.blood}`;
    document.getElementById("card-village").textContent = mother.village;

    const riskBadge = document.getElementById("card-risk-badge");
    riskBadge.textContent = mother.risk + " Risk";
    riskBadge.className = `risk-badge ${mother.risk.toLowerCase()}`;

    // QR Code
    const qrContainer = document.getElementById("card-qrcode");
    qrContainer.innerHTML = "";
    const qrPayload = JSON.stringify({
        id: mother.id, name: mother.name, risk: mother.risk, edd: mother.edd,
        bp: `${mother.bpSystolic}/${mother.bpDiastolic}`, hb: mother.hb, sugar: mother.sugar
    });

    try {
        new QRCode(qrContainer, {
            text: qrPayload, width: 80, height: 80,
            colorDark: "#0f172a", colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });
    } catch(err) {
        qrContainer.innerHTML = `<i class="fa-solid fa-qrcode" style="font-size:48px; color:var(--text-muted);"></i>`;
    }

    // Tab 1 Parameters
    document.getElementById("detail-param-bp").textContent = `${mother.bpSystolic}/${mother.bpDiastolic} mmHg`;
    const bpStatus = document.getElementById("detail-param-bp-status");
    bpStatus.textContent = (mother.bpSystolic >= 140 || mother.bpDiastolic >= 90) ? "Hypertensive (High)" : "Normal";
    bpStatus.className = (mother.bpSystolic >= 140 || mother.bpDiastolic >= 90) ? "param-status abnormal" : "param-status normal";

    document.getElementById("detail-param-hb").textContent = `${mother.hb} g/dL`;
    const hbStatus = document.getElementById("detail-param-hb-status");
    hbStatus.textContent = mother.hb < 11 ? "Anemia Alert" : "Normal";
    hbStatus.className = mother.hb < 11 ? "param-status abnormal" : "param-status normal";

    document.getElementById("detail-param-sugar").textContent = `${mother.sugar} mg/dL`;
    const sugarStatus = document.getElementById("detail-param-sugar-status");
    sugarStatus.textContent = mother.sugar >= 140 ? "Gestational Diabetes" : "Normal";
    sugarStatus.className = mother.sugar >= 140 ? "param-status abnormal" : "param-status normal";

    document.getElementById("detail-param-weight-height").textContent = `${mother.weight} kg / ${mother.height} cm`;

    // Clinical Guidelines
    const recommendationsPanel = document.getElementById("detail-risk-recommendations");
    if (mother.risk === "High") {
        recommendationsPanel.style.borderLeftColor = "var(--risk-high)";
        recommendationsPanel.innerHTML = `
            <strong style="color:var(--risk-high); display:block; margin-bottom:4px;">HIGH-RISK ENCOUNTERED:</strong>
            <ul style="padding-left:16px; font-size:12px; line-height:1.5; color:var(--text-main);">
                ${mother.riskReasons.map(r => `<li>${r}</li>`).join("")}
            </ul>
            <p style="margin-top:8px; font-size:12px; font-weight:600;">Refer to Taluk Hospital immediately. Supplement Iron and monitor vitals weekly.</p>
        `;
    } else {
        recommendationsPanel.style.borderLeftColor = "var(--primary)";
        recommendationsPanel.innerHTML = `
            <strong>HEALTH RECOMMENDATIONS:</strong>
            <p style="font-size:12px; margin-top:4px; line-height:1.4; color:var(--text-main);">
                Metrics are healthy. Maintain a balanced rural diet of Ragi Mudde, greens, and eggs. Take daily Folic Acid supplements.
            </p>
        `;
    }

    // Tab 2: Vaccinations list
    const vaccineList = document.getElementById("detail-vaccines-list");
    vaccineList.innerHTML = "";
    mother.vaccinations.forEach((v, index) => {
        const item = document.createElement("div");
        item.className = "vaccine-item";
        item.innerHTML = `
            <div class="vaccine-info">
                <div class="vaccine-checkbox ${v.completed ? 'checked' : ''}" data-index="${index}"></div>
                <div>
                    <div class="vaccine-name">${v.name}</div>
                    <div class="vaccine-due">Recommended Gestation Week: ${v.dueWeek}</div>
                </div>
            </div>
            <span class="vaccine-status-label ${v.completed ? 'completed' : 'pending'}">${v.completed ? 'Completed' : 'Pending'}</span>
        `;
        
        // Block modification if logged in as mother
        item.querySelector(".vaccine-checkbox").addEventListener("click", () => {
            if (currentUser && currentUser.role === "mother") {
                alert("Only ASHA Workers can update vaccination records!");
                return;
            }
            v.completed = !v.completed;
            v.date = v.completed ? new Date().toISOString().split("T")[0] : "";
            saveDatabase();
            updateHealthCardDisplay(motherId);
        });
        vaccineList.appendChild(item);
    });

    // Tab 3: Medications
    const medsList = document.getElementById("detail-meds-list");
    medsList.innerHTML = `
        <div class="vaccine-item">
            <div class="vaccine-info">
                <div class="vaccine-checkbox ${mother.medications.iron ? 'checked' : ''}" id="med-toggle-iron"></div>
                <div>
                    <div class="vaccine-name">Iron Tablets (100mg Daily)</div>
                    <div class="vaccine-due">Essential for blood replenishment</div>
                </div>
            </div>
            <span class="vaccine-status-label ${mother.medications.iron ? 'completed' : 'pending'}">${mother.medications.iron ? 'Active' : 'Not Started'}</span>
        </div>
        <div class="vaccine-item">
            <div class="vaccine-info">
                <div class="vaccine-checkbox ${mother.medications.calcium ? 'checked' : ''}" id="med-toggle-calcium"></div>
                <div>
                    <div class="vaccine-name">Calcium Tablets (500mg Daily)</div>
                    <div class="vaccine-due">Essential for bone structure</div>
                </div>
            </div>
            <span class="vaccine-status-label ${mother.medications.calcium ? 'completed' : 'pending'}">${mother.medications.calcium ? 'Active' : 'Not Started'}</span>
        </div>
        <div class="vaccine-item">
            <div class="vaccine-info">
                <div class="vaccine-checkbox ${mother.medications.folic ? 'checked' : ''}" id="med-toggle-folic"></div>
                <div>
                    <div class="vaccine-name">Folic Acid (5mg Daily)</div>
                    <div class="vaccine-due">Neural tube defect blocker</div>
                </div>
            </div>
            <span class="vaccine-status-label ${mother.medications.folic ? 'completed' : 'pending'}">${mother.medications.folic ? 'Active' : 'Not Started'}</span>
        </div>
    `;

    const toggleMed = (type) => {
        if (currentUser && currentUser.role === "mother") {
            alert("Only ASHA Workers can modify active medications!");
            return;
        }
        mother.medications[type] = !mother.medications[type];
        saveDatabase();
        updateHealthCardDisplay(motherId);
    };

    document.getElementById("med-toggle-iron").onclick = () => toggleMed('iron');
    document.getElementById("med-toggle-calcium").onclick = () => toggleMed('calcium');
    document.getElementById("med-toggle-folic").onclick = () => toggleMed('folic');

    // Tab 4: ANC Visits
    const ancBody = document.getElementById("detail-anc-table-body");
    ancBody.innerHTML = "";
    const lmpDate = new Date(mother.lmp);
    mother.ancVisits.forEach((visit) => {
        const dueDate = new Date(lmpDate.getTime() + (visit.week * 7 * 24 * 60 * 60 * 1000));
        const formattedDue = dueDate.toISOString().split("T")[0];
        
        let statusBadge = `<span class="vaccine-status-label pending">Due</span>`;
        if (visit.completed) {
            statusBadge = `<span class="vaccine-status-label completed">Completed</span>`;
        } else if (new Date() > dueDate) {
            statusBadge = `<span class="vaccine-status-label pending" style="background-color:var(--risk-high-light); color:var(--risk-high);">Missed</span>`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td style="font-weight:600;">${visit.name}</td>
            <td>Week ${visit.week}</td>
            <td>${formatDate(formattedDue)}</td>
            <td>${statusBadge}</td>
        `;

        tr.onclick = () => {
            if (currentUser && currentUser.role === "mother") {
                alert("Only ASHA Workers can log clinical visit completions!");
                return;
            }
            visit.completed = !visit.completed;
            visit.date = visit.completed ? new Date().toISOString().split("T")[0] : "";
            saveDatabase();
            updateHealthCardDisplay(motherId);
            updateDashboardUI();
        };

        ancBody.appendChild(tr);
    });

    // Voice Card Summary Button Action
    document.getElementById("btn-card-kannada-reminder").onclick = () => {
        let msg = `ಗಮನಿಸಿ, ಗರ್ಭಿಣಿ ಹೆಸರು ${mother.name}. `;
        if (mother.risk === "High") {
            msg += `ಅಪಾಯದ ಮಟ್ಟ ಅತಿ ಹೆಚ್ಚು. ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.`;
        } else {
            msg += `ಅಪಾಯದ ಮಟ್ಟ ಸಾಮಾನ್ಯವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಯಮಿತ ಆಹಾರ ಮತ್ತು ಮಾತ್ರೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.`;
        }
        speakTTS(msg, "kn");
    };
}

// Text to speech generator
let isSpeaking = false;
function setupReminders() {
    const visualizer = document.getElementById("visualizer");
    const playRem = (txt, lang) => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            visualizer.classList.remove("active");
            isSpeaking = false;
            return;
        }
        visualizer.classList.add("active");
        isSpeaking = true;
        speakTTS(txt, lang, () => {
            visualizer.classList.remove("active");
            isSpeaking = false;
        });
    };

    document.getElementById("btn-voice-anc-kn").onclick = () => {
        playRem("ನಮಸ್ಕಾರ, ಮಾತೃ ಕೇರ್ ವತಿಯಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇವೆ. ನಿಮ್ಮ ಗರ್ಭಧಾರಣೆಯ ತಪಾಸಣೆ ಸಮಯ ಬಂದಿದೆ. ದಯವಿಟ್ಟು ನಾಳೆ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.", "kn");
    };
    document.getElementById("btn-voice-vaccine-kn").onclick = () => {
        playRem("ಗಮನಿಸಿ, ನಿಮ್ಮ ಮುಂದಿನ ಲಸಿಕೆ ಪಡೆಯುವ ಸಮಯ ಬಂದಿದೆ. ಮಗುವಿನ ಮತ್ತು ತಾಯಿಯ ಉತ್ತಮ ಆರೋಗ್ಯಕ್ಕಾಗಿ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಲಸಿಕೆಗಳನ್ನು ತಪ್ಪದೇ ತೆಗೆದುಕೊಳ್ಳಿ.", "kn");
    };
    document.getElementById("btn-voice-nutrition-kn").onclick = () => {
        playRem("ಗಮನಿಸಿ, ಇಂದಿನ ಐರನ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಮಾತ್ರೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಮರೆಯಬೇಡಿ. ಪ್ರತಿದಿನ ರಾಗಿ ಮುದ್ದೆ ಹಾಗೂ ಹಸಿರು ಸೊಪ್ಪಿನ ಆಹಾರ ಸೇವಿಸಿ.", "kn");
    };
    document.getElementById("btn-voice-highrisk-kn").onclick = () => {
        playRem("ಎಚ್ಚರಿಕೆ! ನಿಮ್ಮ ಆರೋಗ್ಯ ಸೂಚಕಗಳು ಏರುಪೇರಾಗಿವೆ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ನಿಮ್ಮ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ.", "kn");
    };
}

function speakTTS(text, lang, onEndCallback) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        const langMap = { kn: "kn-IN", en: "en-IN", hi: "hi-IN" };
        utterance.lang = langMap[lang] || "en-US";
        
        const voices = window.speechSynthesis.getVoices();
        const matchedVoice = voices.find(v => v.lang.includes(langMap[lang]));
        if (matchedVoice) utterance.voice = matchedVoice;
        
        utterance.onend = () => { if (onEndCallback) onEndCallback(); };
        utterance.onerror = () => { if (onEndCallback) onEndCallback(); };
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Web Speech synthesis not supported.");
        if (onEndCallback) onEndCallback();
    }
}

// Water tracker logic
let currentWaterGlasses = parseInt(localStorage.getItem("water_glasses")) || 3;
function setupWaterTracker() {
    const fillEl = document.getElementById("water-fill-el");
    const glassesCount = document.getElementById("water-glasses-count");
    const plusBtn = document.getElementById("btn-water-plus");
    const minusBtn = document.getElementById("btn-water-minus");

    const updateWaterUI = () => {
        glassesCount.textContent = currentWaterGlasses;
        const percentage = Math.min(100, (currentWaterGlasses / 10) * 100);
        fillEl.style.height = `${percentage}%`;
        localStorage.setItem("water_glasses", currentWaterGlasses);
    };

    updateWaterUI();

    plusBtn.onclick = () => { if (currentWaterGlasses < 15) { currentWaterGlasses++; updateWaterUI(); } };
    minusBtn.onclick = () => { if (currentWaterGlasses > 0) { currentWaterGlasses--; updateWaterUI(); } };
}

// SOS Siren Audio Generator
function setupEmergencySOS() {
    const sosBtn = document.getElementById("sos-btn");
    const sosWrapper = document.getElementById("sos-wrapper");
    const statusText = document.getElementById("sos-status-text");
    let isSosTriggered = false;
    let audioCtx = null, osc1 = null, osc2 = null, gainNode = null;

    const startSiren = () => {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.connect(audioCtx.destination);

        osc1 = audioCtx.createOscillator(); osc1.type = "sine"; osc1.frequency.setValueAtTime(440, audioCtx.currentTime); osc1.connect(gainNode);
        osc2 = audioCtx.createOscillator(); osc2.type = "triangle"; osc2.frequency.setValueAtTime(660, audioCtx.currentTime); osc2.connect(gainNode);
        osc1.start(); osc2.start();

        let step = 0;
        const interval = setInterval(() => {
            if (!isSosTriggered) { clearInterval(interval); return; }
            const freq = 440 + Math.sin(step) * 200;
            osc1.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc2.frequency.setValueAtTime(freq * 1.5, audioCtx.currentTime);
            step += 0.2;
        }, 50);
    };

    const stopSiren = () => {
        if (osc1) osc1.stop();
        if (osc2) osc2.stop();
        if (audioCtx) audioCtx.close();
    };

    sosBtn.onclick = () => {
        isSosTriggered = !isSosTriggered;
        if (isSosTriggered) {
            sosWrapper.classList.add("active");
            statusText.innerHTML = `<span style="color:var(--risk-high); font-weight:700; animation:blink 0.8s infinite alternate;">SOS SIREN ACTIVE! Ambulance Dispatched (ETA: 12 Mins)</span>`;
            speakTTS("ತುರ್ತು ಪರಿಸ್ಥಿತಿ! ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ರೋಗಿಯ ಕುಟುಂಬಕ್ಕೆ ತಿಳಿಸಲಾಗಿದೆ.", "kn");
            try { startSiren(); } catch(e) {}
            document.body.style.boxShadow = "inset 0 0 100px rgba(239, 68, 68, 0.4)";
        } else {
            sosWrapper.classList.remove("active");
            statusText.textContent = "Click the button above to simulate 108 Emergency ambulance dispatch";
            stopSiren();
            document.body.style.boxShadow = "none";
        }
    };
}

// Government welfare schemes checker
function setupSchemesEligibility() {
    const btn = document.getElementById("btn-check-eligibility");
    const container = document.getElementById("eligibility-results");
    const listContainer = document.getElementById("schemes-list-container");

    btn.onclick = () => {
        const isFirst = document.getElementById("scheme-first-child").value === "yes";
        const isBpl = document.getElementById("scheme-income").value === "bpl";
        listContainer.innerHTML = "";
        let count = 0;

        const card1 = document.createElement("div");
        card1.style.padding = "12px"; card1.style.borderRadius = "6px"; card1.style.backgroundColor = "var(--primary-light)"; card1.style.borderLeft = "4px solid var(--primary)";
        card1.innerHTML = `
            <strong style="color:var(--primary); font-size:13px;">Mathru Purna Yojana (ಮಾತೃಪೂರ್ಣ ಯೋಜನೆ) - ELIGIBLE</strong>
            <p style="font-size:11px; margin-top:4px; color:var(--text-main);">Provides 1 Free hot cooked daily meal including milk and eggs at nearest Anganwadi center.</p>
        `;
        listContainer.appendChild(card1);
        count++;

        if (isFirst) {
            const card2 = document.createElement("div");
            card2.style.padding = "12px"; card2.style.borderRadius = "6px"; card2.style.backgroundColor = "var(--primary-light)"; card2.style.borderLeft = "4px solid var(--primary)";
            card2.innerHTML = `
                <strong style="color:var(--primary); font-size:13px;">Pradhan Mantri Matru Vandana Yojana (PMMVY) - ELIGIBLE</strong>
                <p style="font-size:11px; margin-top:4px; color:var(--text-main);">Qualifies for **₹5,000** Direct Benefit cash transfers directly to bank account.</p>
            `;
            listContainer.appendChild(card2);
            count++;
        }

        if (isBpl) {
            const card3 = document.createElement("div");
            card3.style.padding = "12px"; card3.style.borderRadius = "6px"; card3.style.backgroundColor = "var(--secondary-light)"; card3.style.borderLeft = "4px solid var(--secondary)";
            card3.innerHTML = `
                <strong style="color:var(--secondary); font-size:13px;">Janani Suraksha Yojana (JSY) - ELIGIBLE</strong>
                <p style="font-size:11px; margin-top:4px; color:var(--text-main);">Qualifies for BPL Safe Institutional Delivery incentive of **₹1,400**.</p>
            `;
            listContainer.appendChild(card3);
            count++;
        }

        container.style.display = "block";
        speakTTS(`ನೀವು ${count} ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ.`, "kn");
    };
}

function formatDate(dateStr) {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}
