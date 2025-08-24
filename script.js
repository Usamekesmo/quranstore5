// ==================================================================
// =================== ملف script.js (بعد الترحيل إلى Supabase) ===================
// ==================================================================

// --- 1. تهيئة Supabase ---
// !!! هام: استبدل هذه القيم بالقيم الحقيقية من إعدادات مشروعك في Supabase
const SUPABASE_URL = 'https://vbmcyxemoykdeswxqaoi.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZibWN5eGVtb3lrZGVzd3hxYW9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMjY0NzksImV4cCI6MjA3MTYwMjQ3OX0.vl39FLZdzIsCbv1a9L36V5YkrAWUL0kyaAYD0KCf9VY';

// التأكد من أن مكتبة Supabase قد تم تحميلها قبل إنشاء العميل
if (!window.supabase) {
    console.error("Supabase client is not loaded. Make sure the script tag is in your HTML file.");
    alert("خطأ في تهيئة التطبيق. الرجاء المحاولة مرة أخرى.");
}
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


// --- 2. تعريف عناصر الواجهة (DOM Elements) ---
const splashScreen = document.getElementById('splash-screen');
const loginScreen = document.getElementById('login-screen');
const mainScreen = document.getElementById('main-screen');
const customTestSetupScreen = document.getElementById('custom-test-setup-screen');
const testScreen = document.getElementById('test-screen');
const resultsScreen = document.getElementById('results-screen');
const storeScreen = document.getElementById('store-screen');
const profileScreen = document.getElementById('profile-screen');
const hifzTreeScreen = document.getElementById('hifz-tree-screen');
const leaderboardScreen = document.getElementById('leaderboard-screen');
const planScreen = document.getElementById('plan-screen');
const ringsScreen = document.getElementById('rings-screen');
const ringDetailsScreen = document.getElementById('ring-details-screen');
const adminPanelScreen = document.getElementById('admin-panel-screen');
const adminUserDetailsScreen = document.getElementById('admin-user-details-screen');
const adminRingDetailsScreen = document.getElementById('admin-ring-details-screen');

// عناصر المصادقة
const usernameInput = document.getElementById('username-input');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const authFormTitle = document.getElementById('auth-form-title');
const authActionButton = document.getElementById('auth-action-button');
const authToggleMessage = document.getElementById('auth-toggle-message');
const authError = document.getElementById('auth-error');

// عناصر الشاشة الرئيسية
const welcomeMessage = document.getElementById('welcome-message');
const userStats = document.getElementById('user-stats');
const startTestButton = document.getElementById('start-test-button');
const startReviewButton = document.getElementById('start-review-button');
const profileButton = document.getElementById('profile-button');
const storeButton = document.getElementById('store-button');
const hifzTreeButton = document.getElementById('hifz-tree-button');
const leaderboardButton = document.getElementById('leaderboard-button');
const planButton = document.getElementById('plan-button');
const ringsButton = document.getElementById('rings-button');
const logoutButton = document.getElementById('logout-button');

// عناصر شاشة الاختبار
const progressBar = document.getElementById('progress-bar');
const questionTitle = document.getElementById('question-title');
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const submitAnswerButton = document.getElementById('submit-answer-button');
const nextQuestionButton = document.getElementById('next-question-button');

// عناصر شاشة النتائج
const resultsSummary = document.getElementById('results-summary');
const resultsXp = document.getElementById('results-xp');
const resultsDiamonds = document.getElementById('results-diamonds');
const backToMainButton = document.getElementById('back-to-main-button');

// عناصر المتجر
const storeDiamondsBalance = document.getElementById('store-diamonds-balance');
const storeItemsContainer = document.getElementById('store-items-container');

// عناصر الملف الشخصي
const profileUsername = document.getElementById('profile-username');
const profileLevelTitle = document.getElementById('profile-level-title');
const profileTotalXp = document.getElementById('profile-total-xp');
const profileDiamonds = document.getElementById('profile-diamonds');
const profileOwnedItemsContainer = document.getElementById('profile-owned-items-container');
const statsCorrectAnswers = document.getElementById('stats-correct-answers');
const statsWrongAnswers = document.getElementById('stats-wrong-answers');

// عناصر أخرى
const hifzTreeContainerMain = document.getElementById('hifz-tree-container-main');
const leaderboardContainer = document.getElementById('leaderboard-container');
const savePlanButton = document.getElementById('save-plan-button');

// عناصر النوافذ المنبثقة (Modals)
const customModal = document.getElementById('custom-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalCloseButton = document.getElementById('modal-close-button');
const editQuestionModal = document.getElementById('edit-question-modal');
const launchChallengeModal = document.getElementById('launch-challenge-modal');


// --- 3. متغيرات حالة التطبيق ---
let currentUser = null;
let allStoreItems = [];
let availableAyahs = [];
let testQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let isSignupMode = false;
let userOrderSelection = [];
let selectedButtons = [];
let answersPieChart = null;
let userGrowthChart = null;
let userEngagementChart = null;
let currentRingListener = null; 
let currentChatListener = null;
let allUsersCache = []; 
let allRingsCache = []; 
let allPerformanceDataCache = []; 


// --- 4. ثوابت وإعدادات التطبيق ---
const achievements = {
    'first_test': { title: "الخطوة الأولى", description: "أكملت أول اختبار لك بنجاح!" },
    'ten_tests': { title: "مثابر", description: "أكملت 10 اختبارات." },
    'perfect_score': { title: "إتقان", description: "حصلت على درجة كاملة في اختبار." },
    'first_purchase': { title: "داعم المعرفة", description: "قمت بأول عملية شراء من المتجر." }
};
const reviewIntervals = {
    0: 1, 1: 2, 2: 4, 3: 7, 4: 14, 5: 30, 6: 90, 7: 180, 8: 365
};
const questionTypeNames = {
    'complete_ayah': 'إكمال آية',
    'order_words': 'ترتيب كلمات',
    'order_ayahs': 'ترتيب آيات',
    'audio_next_ayah': 'تحديد الآية التالية (صوتي)',
    'multiple_choice': 'اختيار من متعدد (مخصص)'
};


// ==================================================================
// --- 5. دوال مساعدة عامة ---
// ==================================================================

/**
 * يعرض شاشة محددة ويخفي الأخرى.
 * @param {HTMLElement} screenToShow - العنصر الخاص بالشاشة المراد عرضها.
 */
function showScreen(screenToShow) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenToShow.classList.add('active');
    const backButton = screenToShow.querySelector('.back-button');
    if (backButton && !backButton.id.includes('admin')) {
        backButton.onclick = () => {
            updateMainScreen();
            showScreen(mainScreen);
        };
    }
}

/**
 * يعرض نافذة منبثقة (modal) بعنوان ورسالة محددة.
 * @param {string} title - عنوان النافذة.
 * @param {string} message - محتوى الرسالة (يمكن أن يحتوي على HTML).
 */
function showModal(title, message) {
    modalTitle.innerHTML = title;
    modalMessage.innerHTML = message;
    customModal.style.display = 'flex';
}

/**
 * يحسب رقم الأسبوع في السنة لتاريخ معين.
 * @param {Date} d - التاريخ.
 * @returns {number} رقم الأسبوع.
 */
function getWeekNumber(d) {
    d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

/**
 * يطبق الثيم (الألوان) المحدد على التطبيق.
 * @param {string} themeId - معرف الثيم.
 */
function applyTheme(themeId) {
    let themeColors = {
        '--primary-color': '#005B41',
        '--secondary-color': '#008170',
        '--accent-color': '#232D3F',
    };
    if (themeId && themeId !== 'default') {
        const themeItem = allStoreItems.find(item => item.id === themeId && item.type === 'theme');
        if (themeItem && themeItem.metadata && themeItem.metadata.colors) {
            themeColors = { ...themeColors, ...themeItem.metadata.colors };
        }
    }
    for (const [key, value] of Object.entries(themeColors)) {
        document.documentElement.style.setProperty(key, value);
    }
}

/**
 * يسجل إجراءً مهماً في سجل نشاط المستخدم.
 * @param {string} userId - معرف المستخدم.
 * @param {string} action - وصف الإجراء.
 */
async function logUserActivity(userId, action) {
    if (!userId) return;
    try {
        await supabase.from('activity_log').insert([{ user_id: userId, action: action }]);
    } catch (error) {
        console.error("فشل تسجيل النشاط:", error);
    }
}

// ==================================================================
// --- 6. دوال تهيئة التطبيق والمصادقة (مُعدّلة لـ Supabase) ---
// ==================================================================

/**
 * الدالة الرئيسية التي تبدأ التطبيق وتراقب حالة المصادقة.
 */
async function initializeApp() {
    showScreen(splashScreen);

    // الاستماع لتغيرات حالة المصادقة في Supabase
    supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session) {
            await fetchStoreItems();
            await loadUserData(session.user.id);
        } else if (event === 'SIGNED_OUT') {
            currentUser = null;
            // إزالة أي مستمعين عند تسجيل الخروج
            if (currentRingListener) supabase.removeChannel(currentRingListener);
            if (currentChatListener) supabase.removeChannel(currentChatListener);
            setupAuthScreen();
            showScreen(loginScreen);
        }
    });

    // التحقق من الجلسة الحالية عند تحميل الصفحة لأول مرة
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
        await fetchStoreItems();
        await loadUserData(session.user.id);
    } else {
        setupAuthScreen();
        showScreen(loginScreen);
    }
}

/**
 * إعداد واجهة تسجيل الدخول/الإنشاء لأول مرة.
 */
function setupAuthScreen() {
    if (!authActionButton.dataset.listener) {
        authActionButton.addEventListener('click', handleAuthAction);
        document.getElementById('toggle-to-signup').addEventListener('click', toggleAuthMode);
        authActionButton.dataset.listener = 'true';
    }
    isSignupMode = false;
    updateAuthFormUI();
}

/**
 * التبديل بين وضع تسجيل الدخول ووضع إنشاء حساب جديد.
 * @param {Event} e - كائن الحدث.
 */
function toggleAuthMode(e) {
    if (e) e.preventDefault();
    isSignupMode = !isSignupMode;
    updateAuthFormUI();
}

/**
 * تحديث واجهة نموذج المصادقة بناءً على الوضع الحالي (دخول/إنشاء).
 */
// الكود الجديد والمُصحّح
function updateAuthFormUI() {
    authError.style.display = 'none';
    emailInput.value = '';
    passwordInput.value = '';
    usernameInput.value = '';

    if (isSignupMode) {
        authFormTitle.textContent = 'أنشئ حساباً جديداً للبدء';
        usernameInput.style.display = 'block';
        authActionButton.textContent = 'إنشاء حساب';
        authToggleMessage.innerHTML = 'لديك حساب بالفعل؟ <a href="#" id="toggle-to-login">سجل الدخول</a>';
        
        // الطريقة الصحيحة لربط الحدث
        const toggleLink = document.getElementById('toggle-to-login');
        if (toggleLink) {
            // نستخدم onclick لضمان استبدال أي حدث قديم
            toggleLink.onclick = toggleAuthMode; 
        }

    } else {
        authFormTitle.textContent = 'الرجاء تسجيل الدخول للمتابعة';
        usernameInput.style.display = 'none';
        authActionButton.textContent = 'تسجيل الدخول';
        authToggleMessage.innerHTML = 'ليس لديك حساب؟ <a href="#" id="toggle-to-signup">أنشئ حساباً جديداً</a>';
        
        // الطريقة الصحيحة لربط الحدث
        const toggleLink = document.getElementById('toggle-to-signup');
        if (toggleLink) {
            // نستخدم onclick لضمان استبدال أي حدث قديم
            toggleLink.onclick = toggleAuthMode;
        }
    }
}

/**
 * التعامل مع إجراء المصادقة (تسجيل الدخول أو إنشاء حساب).
 */
async function handleAuthAction() {
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const username = usernameInput.value.trim();
    authActionButton.disabled = true;
    authActionButton.textContent = 'جارٍ التنفيذ...';
    authError.style.display = 'none';

    try {
        if (isSignupMode) {
            if (username === "" || email === "" || password === "") throw new Error("الرجاء ملء جميع الحقول.");
            
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: { data: { username: username } } // إرسال اسم المستخدم كبيانات وصفية
            });

            if (signUpError) throw signUpError;

            // في Supabase، يتم إنشاء المستخدم ولكن قد يتطلب تفعيل البريد الإلكتروني
            // سيتم إنشاء الملف الشخصي في جدول profiles عبر Trigger في قاعدة البيانات
            if (data.user) {
                // إذا كان التفعيل مطلوبًا
                if (data.user.identities && data.user.identities.length === 0) {
                     showModal("تحقق من بريدك الإلكتروني", "تم إرسال رابط تفعيل إلى بريدك الإلكتروني. الرجاء الضغط عليه لتفعيل حسابك قبل تسجيل الدخول.");
                } else {
                    // إذا لم يكن التفعيل مطلوبًا، سيتم تسجيل الدخول تلقائيًا
                    await logUserActivity(data.user.id, "أنشأ حسابًا جديدًا.");
                }
            }

        } else { // وضع تسجيل الدخول
            if (email === "" || password === "") throw new Error("الرجاء إدخال البريد الإلكتروني وكلمة المرور.");
            
            const { error: signInError } = await supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (signInError) throw signInError;
            // onAuthStateChange سيتولى الباقي
        }
    } catch (error) {
        authError.textContent = error.message;
        authError.style.display = 'block';
    } finally {
        authActionButton.disabled = false;
        updateAuthFormUI();
    }
}

/**
 * التعامل مع تسجيل الخروج.
 */
async function handleLogout() {
    if (currentUser) {
        await logUserActivity(currentUser.id, "سجل الخروج من التطبيق.");
    }
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Error logging out:', error);
}


// ==================================================================
// --- 7. دوال التعامل مع بيانات المستخدم (مُعدّلة لـ Supabase) ---
// ==================================================================

/**
 * تحميل بيانات المستخدم من Supabase وعرض الشاشة الرئيسية.
 */
async function loadUserData(uid) {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', uid)
            .single();

        if (error) {
            // هذا الخطأ يحدث إذا لم يتم العثور على الملف الشخصي، وهو أمر طبيعي إذا كان هناك تأخير بين إنشاء الحساب وإنشاء الملف الشخصي
            if (error.code === 'PGRST116') { 
                 console.error("Profile not found for user:", uid, "Logging out.");
                 handleLogout();
                 return;
            }
            throw error;
        }

        if (data) {
            if (data.is_blocked) {
                showModal("الحساب محظور", "تم حظر هذا الحساب من قبل الإدارة. لا يمكنك تسجيل الدخول.");
                handleLogout();
                return;
            }

            // تحويل البيانات من snake_case (قاعدة البيانات) إلى camelCase (جافاسكريبت)
            currentUser = {
                id: data.id,
                uid: data.id, // للتوافق مع الكود القديم
                username: data.username,
                email: data.email,
                totalXP: data.total_xp,
                diamonds: data.diamonds,
                level: data.level,
                title: data.title,
                ownedItems: data.owned_items || [],
                lastLoginDate: data.last_login_date,
                testsCompleted: data.tests_completed,
                totalCorrectAnswers: data.total_correct_answers,
                totalQuestionsAnswered: data.total_questions_answered,
                consecutivePerfectTests: data.consecutive_perfect_tests,
                diamondsAwardedPages: data.diamonds_awarded_pages || [],
                unlockedAchievements: data.unlocked_achievements || [],
                activeTheme: data.active_theme,
                activeTitleId: data.active_title_id,
                activeFrameId: data.active_frame_id,
                plan: data.plan || { isActive: false },
                isAdmin: data.is_admin,
                isBlocked: data.is_blocked,
                lastActivity: data.last_activity,
                weeklyXP: data.weekly_xp,
                monthlyXP: data.monthly_xp
            };
            
            await logUserActivity(uid, "سجل الدخول إلى التطبيق.");
            applyTheme(currentUser.activeTheme || 'default');
            await processDailyLogin();
            updateMainScreen();
            showScreen(mainScreen);
        } else {
            handleLogout();
        }
    } catch (error) {
        console.error("خطأ في تحميل بيانات المستخدم:", error);
        showModal("خطأ فادح", "فشل الاتصال بقاعدة البيانات.");
    }
}

/**
 * حفظ بيانات المستخدم الحالية في Supabase.
 */
async function saveUserData() {
    if (!currentUser || !currentUser.id) return;

    const dataToUpdate = {
        total_xp: currentUser.totalXP,
        diamonds: currentUser.diamonds,
        level: currentUser.level,
        title: currentUser.title,
        owned_items: currentUser.ownedItems,
        last_login_date: currentUser.lastLoginDate,
        tests_completed: currentUser.testsCompleted,
        total_correct_answers: currentUser.totalCorrectAnswers,
        total_questions_answered: currentUser.totalQuestionsAnswered,
        consecutive_perfect_tests: currentUser.consecutivePerfectTests,
        diamonds_awarded_pages: currentUser.diamondsAwardedPages,
        unlocked_achievements: currentUser.unlockedAchievements,
        active_theme: currentUser.activeTheme,
        active_title_id: currentUser.activeTitleId,
        active_frame_id: currentUser.activeFrameId,
        plan: currentUser.plan,
        last_activity: new Date().toISOString(),
        weekly_xp: currentUser.weeklyXP,
        monthly_xp: currentUser.monthlyXP
    };

    const { error } = await supabase
        .from('profiles')
        .update(dataToUpdate)
        .eq('id', currentUser.id);

    if (error) {
        console.error('فشل تحديث بيانات المستخدم:', error);
    }
}

// ==================================================================
// --- 8. دوال الشاشات الرئيسية والمساعدة ---
// ==================================================================

function updateMainScreen() {
    if (!currentUser) return;
    welcomeMessage.textContent = `أهلاً بك، ${currentUser.username}!`;
    userStats.textContent = `المستوى ${currentUser.level} | ${currentUser.totalXP} XP | ${currentUser.diamonds} 💎`;

    const oldAdminBtn = document.getElementById('admin-panel-button');
    if (oldAdminBtn) oldAdminBtn.remove();
    if (currentUser.isAdmin) {
        const adminButton = document.createElement('button');
        adminButton.id = 'admin-panel-button';
        adminButton.className = 'button-secondary';
        adminButton.innerHTML = '<i class="fas fa-user-shield"></i> لوحة التحكم';
        adminButton.onclick = displayAdminPanel;
        logoutButton.parentElement.insertBefore(adminButton, logoutButton);
    }
    displayActiveAnnouncement();
}

function showCustomTestSetupScreen() {
    const container = document.getElementById('test-question-types-container');
    container.innerHTML = ''; 

    Object.keys(questionTypeNames).forEach(typeId => {
        const isBasic = ['complete_ayah', 'order_words', 'order_ayahs'].includes(typeId);
        const isOwned = currentUser.ownedItems.some(itemId => {
            const item = allStoreItems.find(i => i.id === itemId && i.type === 'question_type');
            return item && item.metadata.typeId === typeId;
        });

        if (isBasic || isOwned) {
            const label = document.createElement('label');
            label.className = 'checkbox-label';
            label.innerHTML = `
                <input type="checkbox" name="question_type" value="${typeId}" checked>
                <span>${questionTypeNames[typeId]}</span>
            `;
            container.appendChild(label);
        }
    });

    showScreen(document.getElementById('custom-test-setup-screen'));
}


// ==================================================================
// --- 9. دوال نظام المكافآت والمتجر والمستويات (مُعدّلة لـ Supabase) ---
// ==================================================================

async function processDailyLogin() {
    const today = new Date().toISOString().split('T')[0];
    if (currentUser.lastLoginDate !== today) {
        currentUser.diamonds += 2;
        currentUser.lastLoginDate = today;
        showModal("🎁 مكافأة الدخول اليومي", "لقد حصلت على 2 ألماسة لتسجيل دخولك اليوم!");
        await logUserActivity(currentUser.id, "حصل على مكافأة الدخول اليومي (+2 ألماسة).");
        await saveUserData();
    }
}

function calculateLevel(xp) {
    const level = Math.floor(xp / 500) + 1;
    const titles = ["مبتدئ", "مجتهد", "مثابر", "متقن", "حافظ", "مُجاز", "شيخ", "مقرئ"];
    const title = titles[Math.min(level - 1, titles.length - 1)];
    return { level, title };
}

async function fetchStoreItems() {
    try {
        const { data, error } = await supabase.from('store_items').select('*');
        if (error) throw error;
        allStoreItems = data || [];
    } catch (error) {
        console.error("فشل في تحميل بضائع المتجر:", error);
        allStoreItems = [];
    }
}

function displayStore() {
    storeDiamondsBalance.textContent = currentUser.diamonds;
    storeItemsContainer.innerHTML = '';
    if (allStoreItems.length === 0) {
        storeItemsContainer.innerHTML = '<p>المتجر فارغ حالياً.</p>';
        return;
    }
    allStoreItems.forEach(item => {
        const isOwned = currentUser.ownedItems.includes(item.id);
        const itemDiv = document.createElement('div');
        itemDiv.className = 'store-item';
        itemDiv.innerHTML = `
            <div><h4>${item.name}</h4><p>${item.description}</p></div>
            <button class="buy-button" onclick="buyItem('${item.id}')" ${isOwned ? 'disabled' : ''}>
                ${isOwned ? 'تم الشراء' : `${item.price} 💎`}
            </button>
        `;
        storeItemsContainer.appendChild(itemDiv);
    });
    showScreen(storeScreen);
}

async function buyItem(itemId) {
    const item = allStoreItems.find(i => i.id === itemId);
    if (!item || (currentUser.ownedItems && currentUser.ownedItems.includes(itemId))) return;

    const buyButton = event.target;
    buyButton.disabled = true;
    buyButton.textContent = 'جارٍ الشراء...';

    try {
        const { data, error } = await supabase.rpc('purchase_item', {
            p_item_id: itemId,
            p_user_id: currentUser.id
        });

        if (error) throw error;

        if (data.startsWith('Success')) {
            showModal("✅ نجحت العملية", `تهانينا! لقد اشتريت "${item.name}" بنجاح.`);
            // تحديث البيانات محليًا فورًا لتجربة مستخدم أفضل
            currentUser.diamonds -= item.price;
            currentUser.ownedItems.push(itemId);
            await logUserActivity(currentUser.id, `اشترى '${item.name}' من المتجر مقابل ${item.price} ألماسة.`);
            checkAchievements('first_purchase');
            displayStore();
            updateMainScreen();
        } else {
            const friendlyMessage = data.includes('Insufficient diamonds') ? "عفواً، لا تملك رصيداً كافياً من الألماس." : "حدث خطأ ما أثناء عملية الشراء.";
            showModal("فشلت العملية", friendlyMessage);
        }
    } catch (error) {
        console.error('Error calling purchase_item function:', error);
        showModal("خطأ فادح", "حدث خطأ في الاتصال.");
    } finally {
        buyButton.disabled = false;
        // لا حاجة لإعادة تمكين الزر إذا نجحت العملية لأنه سيتم إعادة رسم الواجهة
    }
}

async function checkAchievements(trigger) {
    let achievementUnlocked = null;
    if (trigger === 'test_completed' && !currentUser.unlockedAchievements.includes('first_test')) {
        achievementUnlocked = 'first_test';
    }
    if (trigger === 'test_completed' && currentUser.testsCompleted >= 10 && !currentUser.unlockedAchievements.includes('ten_tests')) {
        achievementUnlocked = 'ten_tests';
    }
    if (trigger === 'perfect_score' && !currentUser.unlockedAchievements.includes('perfect_score')) {
        achievementUnlocked = 'perfect_score';
    }
    if (trigger === 'first_purchase' && !currentUser.unlockedAchievements.includes('first_purchase')) {
        achievementUnlocked = 'first_purchase';
    }

    if (achievementUnlocked) {
        currentUser.unlockedAchievements.push(achievementUnlocked);
        const achievement = achievements[achievementUnlocked];
        showModal(`🏆 إنجاز جديد: ${achievement.title}`, achievement.description);
        await logUserActivity(currentUser.id, `فتح إنجاز: '${achievement.title}'.`);
        await saveUserData(); // حفظ الإنجاز الجديد في قاعدة البيانات
    }
}


// ==================================================================
// --- 10. دوال الاختبار وتوليد الأسئلة ---
// ==================================================================

async function startNewTest(customSettings = {}) {
    showScreen(testScreen);
    questionContainer.innerHTML = "<div class='loading-spinner'></div><p>جارٍ تحضير الاختبار المخصص...</p>";
    
    const { startPage, endPage, questionTypes, questionCount = 5 } = customSettings;

    await generateAvailableAyahs(startPage, endPage);
    
    await generateTestQuestions(availableAyahs, questionTypes, questionCount);
    
    if (testQuestions.length < questionCount) {
        showModal("عفواً", `لم نتمكن من تحضير اختبار كامل بالخيارات المحددة. تم إنشاء ${testQuestions.length} سؤال فقط.`);
        if (testQuestions.length === 0) {
            showScreen(mainScreen);
            return;
        }
    }
    
    score = 0;
    currentQuestionIndex = 0;
    progressBar.style.width = '0%';
    
    displayQuestion();
}

async function generateAvailableAyahs(startPage = null, endPage = null) {
    let availablePageNumbers = new Set();

    if (startPage && endPage) {
        for (let page = parseInt(startPage); page <= parseInt(endPage); page++) {
            availablePageNumbers.add(page);
        }
    } else {
        // جزء عم متاح للجميع بشكل افتراضي
        for (let page = 582; page <= 604; page++) {
            availablePageNumbers.add(page);
        }
        
        // إضافة الصفحات المشتراة من بيانات المستخدم الحالية
        const ownedItemIds = currentUser.ownedItems || [];
        ownedItemIds.forEach(itemId => {
            const item = allStoreItems.find(storeItem => storeItem.id === itemId);
            if (!item || !item.metadata) return;

            if (item.type === 'page_range' && item.metadata.startPage && item.metadata.endPage) {
                for (let page = item.metadata.startPage; page <= item.metadata.endPage; page++) {
                    availablePageNumbers.add(page);
                }
            } else if (item.type === 'single_page' && item.metadata.pageNumber) {
                availablePageNumbers.add(item.metadata.pageNumber);
            }
        });
    }

    const promises = Array.from(availablePageNumbers).map(page => getAyahsByPage(page));
    const results = await Promise.all(promises);
    availableAyahs = results.flat().filter(Boolean);
}

async function getAyahsByPage(pageNumber) {
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/page/${pageNumber}/quran-uthmani` );
        const data = await response.json();
        if (data.code === 200 && data.data && data.data.ayahs) {
            return data.data.ayahs.map(a => ({ 
                text: a.text, 
                page: pageNumber, 
                numberInSurah: a.numberInSurah,
                number: a.number, // الرقم العالمي للآية
                surah: a.surah 
            }));
        }
        return [];
    } catch (error) {
        console.error(`فشل في جلب آيات الصفحة ${pageNumber}:`, error);
        return [];
    }
}

async function generateTestQuestions(sourceAyahs, selectedTypes = null, questionCount = 5) {
    testQuestions = [];
    if (!sourceAyahs || sourceAyahs.length < 3) return;

    let questionTypes = selectedTypes;
    if (!questionTypes || questionTypes.length === 0) {
        const ownedQuestionTypes = new Set(['complete_ayah', 'order_words', 'order_ayahs']);
        currentUser.ownedItems.forEach(itemId => {
            const item = allStoreItems.find(i => i.id === itemId && i.type === 'question_type');
            if (item && item.metadata && item.metadata.typeId) {
                ownedQuestionTypes.add(item.metadata.typeId);
            }
        });
        questionTypes = Array.from(ownedQuestionTypes);
    }

    // إضافة الأسئلة المخصصة من بنك الأسئلة
    try {
        const { data: customQuestions, error } = await supabase.from('custom_questions').select('*');
        if (!error && customQuestions) {
            customQuestions.forEach(q => {
                testQuestions.push({ ...q, isCustom: true });
            });
        }
    } catch (error) {
        console.error("فشل في جلب الأسئلة المخصصة:", error);
    }
    
    let attempts = 0;
    while (testQuestions.length < questionCount && attempts < 100) {
        const randomType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
        let question = null;
        try {
            if (randomType === 'complete_ayah') question = createCompleteAyahQuestion(sourceAyahs);
            else if (randomType === 'order_words') question = createOrderWordsQuestion(sourceAyahs);
            else if (randomType === 'order_ayahs') question = createOrderAyahsQuestion(sourceAyahs);
            else if (randomType === 'audio_next_ayah') question = createAudioNextAyahQuestion(sourceAyahs);
        } catch (error) {
            console.warn(`فشل إنشاء سؤال ${randomType}:`, error.message);
        }
        if (question && !testQuestions.some(q => q.questionText === question.questionText)) {
            testQuestions.push(question);
        }
        attempts++;
    }
    testQuestions.sort(() => Math.random() - 0.5);
    testQuestions = testQuestions.slice(0, questionCount);
}

function createCompleteAyahQuestion(sourceAyahs) {
    let randomAyah, words;
    let attempts = 0;
    do {
        randomAyah = sourceAyahs[Math.floor(Math.random() * sourceAyahs.length)];
        words = randomAyah.text.split(/\s+/);
        if(attempts++ > 50) throw new Error("آيات غير كافية لسؤال إكمال.");
    } while (words.length < 7);
    const firstPart = words.slice(0, 5).join(" ");
    const correctAnswer = words.slice(5).join(" ");
    const options = [correctAnswer];
    let wrongAyah;
    do {
        wrongAyah = sourceAyahs[Math.floor(Math.random() * sourceAyahs.length)];
    } while (wrongAyah.text === randomAyah.text);
    const wrongAnswer = wrongAyah.text.split(/\s+/).slice(5).join(" ");
    if (wrongAnswer.length > 3) options.push(wrongAnswer);
    else options.push(wrongAyah.text);
    options.sort(() => Math.random() - 0.5);
    return { type: 'complete_ayah', questionText: `اختر التكملة الصحيحة للآية: "${firstPart}..."`, options, answer: correctAnswer, page: randomAyah.page, answerAyahObject: randomAyah };
}

function createOrderWordsQuestion(sourceAyahs) {
    let randomAyah, words;
    let attempts = 0;
    do {
        randomAyah = sourceAyahs[Math.floor(Math.random() * sourceAyahs.length)];
        words = randomAyah.text.split(/\s+/).filter(w => w.length > 0);
        if(attempts++ > 50) throw new Error("آيات غير كافية لسؤال ترتيب كلمات.");
    } while (words.length < 5 || words.length > 10);
    const correctAnswer = randomAyah.text;
    const shuffledWords = [...words].sort(() => Math.random() - 0.5);
    if (shuffledWords.join(" ") === correctAnswer) [shuffledWords[0], shuffledWords[1]] = [shuffledWords[1], shuffledWords[0]];
    return { type: 'order_words', questionText: `رتب الكلمات التالية لتكوين آية صحيحة:`, shuffledWords, answer: correctAnswer, page: randomAyah.page, answerAyahObject: randomAyah };
}

function createOrderAyahsQuestion(sourceAyahs) {
    let firstAyah, secondAyah, thirdAyah;
    let attempts = 0;
    do {
        const randomIndex = Math.floor(Math.random() * (sourceAyahs.length - 3));
        firstAyah = sourceAyahs[randomIndex];
        secondAyah = sourceAyahs[randomIndex + 1];
        thirdAyah = sourceAyahs[randomIndex + 2];
        if (attempts++ > 100) throw new Error("لا يمكن العثور على 3 آيات متتالية مناسبة.");
    } while (!firstAyah || !secondAyah || !thirdAyah || !(firstAyah.surah.number === secondAyah.surah.number && secondAyah.surah.number === thirdAyah.surah.number));
    const correctOrder = [firstAyah.text, secondAyah.text, thirdAyah.text];
    const shuffledAyahs = [...correctOrder].sort(() => Math.random() - 0.5);
    return { type: 'order_ayahs', questionText: `اضغط على الآيات بالترتيب الصحيح لتلاوتها:`, shuffledAyahs, answer: correctOrder, page: firstAyah.page, answerAyahObject: secondAyah };
}

function createAudioNextAyahQuestion(sourceAyahs) {
    let currentAyah, nextAyah;
    let attempts = 0;
    do {
        const randomIndex = Math.floor(Math.random() * (sourceAyahs.length - 2));
        currentAyah = sourceAyahs[randomIndex];
        nextAyah = sourceAyahs[randomIndex + 1];
        if (attempts++ > 100) throw new Error("لا يمكن العثور على آيتين متتاليتين مناسبتين.");
    } while (!nextAyah || currentAyah.surah.number !== nextAyah.surah.number);
    const correctAnswer = nextAyah.text;
    const options = [correctAnswer];
    while (options.length < 3) {
        const wrongAyah = sourceAyahs[Math.floor(Math.random() * sourceAyahs.length)];
        if (wrongAyah.text !== correctAnswer && wrongAyah.text !== currentAyah.text && !options.includes(wrongAyah.text)) {
            options.push(wrongAyah.text);
        }
    }
    options.sort(() => Math.random() - 0.5);
    return { type: 'audio_next_ayah', questionText: `استمع للآية التالية، ثم اختر الآية التي تليها:`, audioURL: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${currentAyah.number}.mp3`, options, answer: correctAnswer, page: currentAyah.page, answerAyahObject: nextAyah };
}

// ==================================================================
// --- 11. دوال عرض الأسئلة والتحقق من الإجابة ---
// ==================================================================

function displayQuestion( ) {
    if (currentQuestionIndex >= testQuestions.length) {
        showResults();
        return;
    }
    userOrderSelection = [];
    selectedButtons = [];
    const question = testQuestions[currentQuestionIndex];
    questionContainer.classList.remove('correct-answer-bg', 'wrong-answer-bg');
    questionTitle.textContent = `السؤال ${currentQuestionIndex + 1} من ${testQuestions.length}`;
    progressBar.style.width = `${(currentQuestionIndex / testQuestions.length) * 100}%`;
    optionsContainer.innerHTML = '';
    questionContainer.innerHTML = `<p>${question.questionText || question.text}</p>`;
    submitAnswerButton.style.display = 'none';

    const questionType = question.isCustom ? question.type : question.type;

    if (questionType === 'complete_ayah' || questionType === 'audio_next_ayah' || questionType === 'multiple_choice') {
        if (questionType === 'audio_next_ayah') {
            questionContainer.innerHTML += `<audio controls src="${question.audioURL}"></audio>`;
        }
        optionsContainer.style.display = 'grid';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option;
            button.onclick = () => checkAnswer(question.isCustom ? index + 1 : option);
            optionsContainer.appendChild(button);
        });
    } else if (questionType === 'order_words' || questionType === 'order_ayahs') {
        optionsContainer.style.display = 'flex';
        optionsContainer.style.flexWrap = 'wrap';
        optionsContainer.style.justifyContent = 'center';
        const itemsToOrder = question.shuffledWords || question.shuffledAyahs;
        itemsToOrder.forEach(itemText => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = itemText;
            button.dataset.text = itemText;
            button.onclick = () => handleOrderSelection(button);
            optionsContainer.appendChild(button);
        });
        submitAnswerButton.style.display = 'block';
        submitAnswerButton.onclick = () => checkAnswer();
    }
    nextQuestionButton.style.display = 'none';
}

function handleOrderSelection(button) {
    if (button.classList.contains('selected')) {
        const index = selectedButtons.indexOf(button);
        if (index > -1) {
            selectedButtons.splice(index, 1);
            userOrderSelection.splice(index, 1);
            button.classList.remove('selected');
            selectedButtons.forEach((btn, i) => {
                btn.textContent = `${i + 1}. ${btn.dataset.text}`;
            });
        }
    } else {
        button.classList.add('selected');
        userOrderSelection.push(button.dataset.text);
        selectedButtons.push(button);
        button.textContent = `${userOrderSelection.length}. ${button.dataset.text}`;
    }
}

async function checkAnswer(selectedOption = null) {
    const question = testQuestions[currentQuestionIndex];
    let userAnswer, correctAnswer, isCorrect;
    const normalize = (str) => str.replace(/[\s\u064B-\u0652]/g, "");

    if (question.isCustom) {
        userAnswer = selectedOption;
        correctAnswer = question.correct_answer_index;
        isCorrect = userAnswer === correctAnswer;
    } else if (question.type.startsWith('order')) {
        userAnswer = userOrderSelection.join(" ");
        correctAnswer = Array.isArray(question.answer) ? question.answer.join(" ") : question.answer;
        isCorrect = normalize(userAnswer) === normalize(correctAnswer);
    } else {
        userAnswer = selectedOption;
        correctAnswer = question.answer;
        isCorrect = normalize(userAnswer) === normalize(correctAnswer);
    }

    if (isCorrect) {
        score++;
        questionContainer.classList.add('correct-answer-bg');
    } else {
        questionContainer.classList.add('wrong-answer-bg');
        let finalAnswerText = question.isCustom ? question.options[question.correct_answer_index - 1] : (Array.isArray(question.answer) ? question.answer.join('\n') : question.answer);
        questionContainer.innerHTML += `<p style="color: green; margin-top: 10px; white-space: pre-wrap;"><strong>الإجابة الصحيحة:</strong>\n${finalAnswerText}</p>`;
    }
    submitAnswerButton.style.display = 'none';
    optionsContainer.querySelectorAll('button').forEach(b => b.disabled = true);
    nextQuestionButton.style.display = 'block';

    if (!question.isCustom && question.page) {
        try {
            const { error } = await supabase.rpc('update_page_performance', {
                p_user_id: currentUser.id,
                p_page_number: question.page,
                p_is_correct: isCorrect
            });
            if (error) console.error("Failed to update page performance:", error);
        } catch (rpcError) {
            console.error("Error calling RPC function:", rpcError);
        }
    }
}

async function showResults() {
    let xpGained = score * 3;
    let diamondsGained = 0;
    let bonusMessages = [];
    const isPerfectTest = (score === testQuestions.length && testQuestions.length > 0);

    if (isPerfectTest) {
        xpGained += 15;
        bonusMessages.push("✨ +15 نقطة إضافية لاختبار كامل!");
        currentUser.consecutivePerfectTests = (currentUser.consecutivePerfectTests || 0) + 1;
        if (currentUser.consecutivePerfectTests > 0 && currentUser.consecutivePerfectTests % 5 === 0) {
            xpGained += 50;
            bonusMessages.push("🔥 +50 نقطة لإكمال 5 اختبارات متتالية بإتقان!");
        }
        checkAchievements('perfect_score');
    } else {
        currentUser.consecutivePerfectTests = 0;
    }

    const testPage = testQuestions.find(q => !q.isCustom)?.page;
    if (testPage) {
        const hasBeenAwardedForPage = currentUser.diamondsAwardedPages.includes(testPage);
        if (isPerfectTest && !hasBeenAwardedForPage) {
            diamondsGained += 1;
            bonusMessages.push("💎 +1 ألماسة لإتقان اختبار هذه الصفحة!");
            currentUser.diamondsAwardedPages.push(testPage);
        }
    }

    currentUser.totalXP += xpGained;
    currentUser.diamonds += diamondsGained;
    currentUser.testsCompleted += 1;
    currentUser.totalCorrectAnswers += score;
    currentUser.totalQuestionsAnswered += testQuestions.length;
    currentUser.weeklyXP = (currentUser.weeklyXP || 0) + xpGained;
    currentUser.monthlyXP = (currentUser.monthlyXP || 0) + xpGained;
    
    resultsSummary.textContent = `لقد أجبت بشكل صحيح على ${score} من ${testQuestions.length} أسئلة.`;
    resultsXp.textContent = `لقد حصلت على ${xpGained} نقطة خبرة (XP).`;
    resultsDiamonds.textContent = `لقد حصلت على ${diamondsGained} ألماسة 💎.`;
    document.getElementById('results-bonus-messages').innerHTML = bonusMessages.map(msg => `<p style="color: var(--correct-color); font-weight: bold;">${msg}</p>`).join('');
    
    const newLevelInfo = calculateLevel(currentUser.totalXP);
    if (newLevelInfo.level > currentUser.level) {
        currentUser.level = newLevelInfo.level;
        currentUser.title = newLevelInfo.title;
        showModal(`🎉 ترقية!`, `تهانينا! لقد ترقيت إلى المستوى ${newLevelInfo.level}: ${newLevelInfo.title}`);
        await logUserActivity(currentUser.id, `ترقى إلى المستوى ${newLevelInfo.level}.`);
    }
    
    checkAchievements('test_completed');
    await logUserActivity(currentUser.id, `أكمل اختبارًا بنتيجة ${score}/${testQuestions.length} وحصل على ${xpGained} XP.`);
    
    await saveUserData();
    showScreen(resultsScreen);
}


// ==================================================================
// --- 12. دوال شاشات العرض (الملف الشخصي، شجرة الحفظ، لوحة الصدارة) ---
// ==================================================================

async function displayProfile() {
    profileUsername.textContent = currentUser.username;
    profileLevelTitle.textContent = `المستوى ${currentUser.level}: ${currentUser.title}`;
    profileTotalXp.textContent = currentUser.totalXP;
    profileDiamonds.textContent = currentUser.diamonds;
    const wrongAnswers = currentUser.totalQuestionsAnswered - currentUser.totalCorrectAnswers;
    statsCorrectAnswers.textContent = currentUser.totalCorrectAnswers;
    statsWrongAnswers.textContent = wrongAnswers;
    createAnswersPieChart(currentUser.totalCorrectAnswers, wrongAnswers);
    
    const { data: allPagesData, error } = await supabase.from('page_performance').select('*').eq('user_id', currentUser.id);
    if (!error) displayPagesPerformance(allPagesData);
    
    // ... (منطق عرض الممتلكات يبقى كما هو)
    showScreen(profileScreen);
}

async function setActiveItem(type, itemId) {
    if (type === 'theme') currentUser.activeTheme = itemId;
    else if (type === 'title') currentUser.activeTitleId = itemId;
    else if (type === 'frame') currentUser.activeFrameId = itemId;
    
    await logUserActivity(currentUser.id, `فعّل عنصرًا جديدًا من نوع '${type}'.`);
    await saveUserData();
    displayProfile();
}

function createAnswersPieChart(correct, wrong) {
    const ctx = document.getElementById('answers-pie-chart').getContext('2d');
    if (answersPieChart) answersPieChart.destroy();
    answersPieChart = new Chart(ctx, { /* ... */ });
}

function displayPagesPerformance(pagesData) {
    // ... (لا تغييرات هنا)
}

async function displayHifzTree() {
    showScreen(hifzTreeScreen);
    hifzTreeContainerMain.innerHTML = "<div class='loading-spinner'></div>";
    
    const { data: hifzDataRaw, error } = await supabase.from('page_performance').select('page_number, total_answers').eq('user_id', currentUser.id);
    if (error) {
        hifzTreeContainerMain.innerHTML = '<p>خطأ في تحميل البيانات.</p>';
        return;
    }

    const hifzData = {};
    let maxTestCount = 0;
    hifzDataRaw.forEach(page => {
        hifzData[page.page_number] = { testCount: page.total_answers };
        if (page.total_answers > maxTestCount) maxTestCount = page.total_answers;
    });

    hifzTreeContainerMain.innerHTML = '';
    for (let i = 1; i <= 604; i++) {
        const pageInfo = hifzData[i];
        const pageCell = document.createElement('button');
        pageCell.className = 'page-cell';
        pageCell.innerHTML = `<span>${i}</span>`;
        if (pageInfo && pageInfo.testCount > 0) {
            const opacity = 0.1 + 0.9 * (pageInfo.testCount / (maxTestCount || 1));
            pageCell.style.backgroundColor = `rgba(0, 91, 65, ${opacity})`;
            pageCell.style.color = 'white';
        }
        pageCell.onclick = () => startPageSpecificTest(i);
        hifzTreeContainerMain.appendChild(pageCell);
    }
}

async function displayLeaderboard(filter = 'total_xp') {
    showScreen(leaderboardScreen);
    leaderboardContainer.innerHTML = "<div class='loading-spinner'></div>";

    document.querySelectorAll('#leaderboard-filters button').forEach(btn => btn.classList.remove('active'));
    if (filter === 'total_xp') document.getElementById('leaderboard-all-time-btn').classList.add('active');
    else if (filter === 'monthly_xp') document.getElementById('leaderboard-monthly-btn').classList.add('active');
    else if (filter === 'weekly_xp') document.getElementById('leaderboard-weekly-btn').classList.add('active');

    try {
        const { data: users, error } = await supabase
            .from('profiles')
            .select('username, total_xp, weekly_xp, monthly_xp, active_title_id, active_frame_id')
            .order(filter, { ascending: false })
            .limit(50);

        if (error) throw error;

        let rank = 1;
        const userEntries = users.map(user => {
            const score = user[filter] || 0;
            const titleItem = allStoreItems.find(i => i.id === user.active_title_id);
            const activeTitleText = titleItem ? titleItem.metadata.titleText : '';
            const frameItem = allStoreItems.find(i => i.id === user.active_frame_id);
            const activeFrameClass = frameItem ? frameItem.metadata.frameCssClass : '';

            return `
                <div class="leaderboard-entry">
                    <span class="leaderboard-rank">${rank++}</span>
                    <div class="leaderboard-user-info">
                        <div class="leaderboard-avatar-container ${activeFrameClass || ''}"><i class="fas fa-user"></i></div>
                        <div>
                            <span class="leaderboard-username">${user.username}</span>
                            <span class="leaderboard-title">${activeTitleText || ''}</span>
                        </div>
                    </div>
                    <span class="leaderboard-xp">${score} XP</span>
                </div>
            `;
        });

        leaderboardContainer.innerHTML = userEntries.join('') || '<p>لوحة الصدارة فارغة حالياً.</p>';

    } catch (error) {
        console.error("خطأ في تحميل لوحة الصدارة:", error);
        leaderboardContainer.innerHTML = '<p>حدث خطأ أثناء تحميل لوحة الصدارة.</p>';
    }
}

// ==================================================================
// --- 13. دوال المراجعة الذكية وخطط الحفظ ---
// ==================================================================

async function startSmartReview() {
    showScreen(testScreen);
    questionContainer.innerHTML = "<div class='loading-spinner'></div><p>جارٍ البحث عن صفحات للمراجعة...</p>";

    try {
        const today = new Date().toISOString();
        const { data: pagesToReviewData, error } = await supabase
            .from('page_performance')
            .select('page_number')
            .eq('user_id', currentUser.id)
            .lte('next_review_date', today);

        if (error) throw error;

        const pagesToReview = pagesToReviewData.map(item => item.page_number);

        if (pagesToReview.length === 0) {
            showModal("رائع!", "لا توجد لديك أي صفحات تحتاج إلى مراجعة في الوقت الحالي.");
            showScreen(mainScreen);
            return;
        }

        const promises = pagesToReview.map(page => getAyahsByPage(page));
        const results = await Promise.all(promises);
        const reviewAyahs = results.flat().filter(Boolean);
        
        score = 0;
        currentQuestionIndex = 0;
        generateTestQuestions(reviewAyahs, null, 10);
        
        if (testQuestions.length === 0) {
            showModal("خطأ", "لم نتمكن من إنشاء أسئلة للمراجعة.");
            showScreen(mainScreen);
            return;
        }
        displayQuestion();

    } catch (error) {
        console.error("Failed to start smart review:", error);
        showModal("خطأ", "حدث خطأ أثناء تحضير المراجعة الذكية.");
        showScreen(mainScreen);
    }
}

async function startPageSpecificTest(pageNumber) {
    const settings = {
        startPage: pageNumber,
        endPage: pageNumber,
        questionCount: 5
    };
    startNewTest(settings);
}

// ... (دوال خطط الحفظ تحتاج لتعديل مشابه)


// ==================================================================
// --- 14. دوال الحلقات (مُعدّلة لـ Supabase) ---
// ==================================================================

function showRingsScreen() {
    showScreen(ringsScreen);
    loadMyRings();
    loadPublicRings();
}

async function loadMyRings() {
    const myRingsList = document.getElementById('my-rings-list');
    myRingsList.innerHTML = '<div class="loading-spinner-small"></div>';

    try {
        const { data: memberOf, error: memberError } = await supabase
            .from('ring_members')
            .select('ring_id')
            .eq('user_id', currentUser.id);
        
        if (memberError) throw memberError;
        if (memberOf.length === 0) {
            myRingsList.innerHTML = '<p>أنت لست عضواً في أي حلقة بعد.</p>';
            return;
        }

        const ringIds = memberOf.map(r => r.ring_id);
        const { data: rings, error: ringsError } = await supabase
            .from('rings')
            .select(`id, name, ring_members ( count )`)
            .in('id', ringIds);

        if (ringsError) throw ringsError;

        myRingsList.innerHTML = '';
        rings.forEach(ring => {
            const memberCount = ring.ring_members[0] ? ring.ring_members[0].count : 0;
            const ringDiv = document.createElement('div');
            ringDiv.className = 'ring-entry';
            ringDiv.innerHTML = `
                <div class="ring-entry-details">
                    <h5>${ring.name}</h5>
                    <p>${memberCount} أعضاء</p>
                </div>
                <button class="button-secondary" style="width:auto; padding: 8px 15px;" onclick="showRingDetails('${ring.id}')">عرض</button>
            `;
            myRingsList.appendChild(ringDiv);
        });

    } catch (error) {
        console.error("Failed to load user's rings:", error);
        myRingsList.innerHTML = '<p style="color:red;">فشل تحميل الحلقات.</p>';
    }
}

async function loadPublicRings() {
    const publicRingsList = document.getElementById('public-rings-list');
    publicRingsList.innerHTML = '<div class="loading-spinner-small"></div>';
    // ... (منطق جلب الحلقات العامة التي لست عضوا فيها)
}

async function createNewRing() {
    const ringName = prompt("الرجاء إدخال اسم للحلقة الجديدة:");
    if (!ringName || ringName.trim() === "") return;
    const isPublic = confirm("هل تريد أن تكون هذه الحلقة عامة ويمكن للآخرين الانضمام إليها؟");

    try {
        const { data: newRingId, error } = await supabase.rpc('create_new_ring_and_join', {
            p_ring_name: ringName,
            p_creator_id: currentUser.id,
            p_is_public: isPublic
        });

        if (error) throw error;

        await logUserActivity(currentUser.id, `أنشأ حلقة جديدة باسم '${ringName}'.`);
        showModal("نجاح", "تم إنشاء الحلقة بنجاح!");
        showRingDetails(newRingId);

    } catch (error) {
        console.error("فشل إنشاء الحلقة:", error);
        showModal("خطأ", "حدث خطأ أثناء إنشاء الحلقة.");
    }
}

async function joinRing(ringId) {
    try {
        const { error } = await supabase
            .from('ring_members')
            .insert([{ ring_id: ringId, user_id: currentUser.id }]);

        if (error) {
            if (error.code === '23505') { // خطأ تكرار المفتاح الأساسي
                showModal("معلومة", "أنت عضو بالفعل في هذه الحلقة.");
                return;
            }
            throw error;
        }
        
        await logUserActivity(currentUser.id, `انضم إلى حلقة.`);
        showModal("أهلاً بك!", "لقد انضممت إلى الحلقة بنجاح.");
        showRingDetails(ringId);

    } catch (error) {
        console.error("فشل الانضمام للحلقة:", error);
        showModal("خطأ", "حدث خطأ أثناء الانضمام للحلقة.");
    }
}

async function showRingDetails(ringId) {
    showScreen(ringDetailsScreen);
    document.getElementById('back-to-rings-list-btn').onclick = () => {
        if (currentRingListener) supabase.removeChannel(currentRingListener);
        if (currentChatListener) supabase.removeChannel(currentChatListener);
        currentRingListener = null;
        currentChatListener = null;
        showRingsScreen();
    };

    try {
        const { data: ring, error } = await supabase.from('rings').select('id, name, creator_id').eq('id', ringId).single();
        if (error) throw error;

        document.getElementById('ring-details-name').textContent = ring.name;
        const settingsBtn = document.getElementById('ring-settings-btn');
        if (ring.creator_id === currentUser.id) {
            settingsBtn.style.display = 'block';
            // settingsBtn.onclick = () => showRingSettings(ring);
        } else {
            settingsBtn.style.display = 'none';
        }

        await displayRingLeaderboard(ringId);
        await displayRingChallenges(ringId);
        setupRingChat(ringId);

        if (currentRingListener) supabase.removeChannel(currentRingListener);
        currentRingListener = supabase.channel(`ring-members-updates:${ringId}`)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'ring_members', filter: `ring_id=eq.${ringId}` },
                () => displayRingLeaderboard(ringId)
            ).subscribe();

        document.querySelectorAll('.ring-tab-button').forEach(button => {
            button.addEventListener('click', () => {
                document.querySelectorAll('.ring-tab-button, .ring-tab-content').forEach(el => el.classList.remove('active'));
                button.classList.add('active');
                document.getElementById(button.dataset.ringTab).classList.add('active');
            });
        });
        document.querySelector('.ring-tab-button[data-ring-tab="ring-challenges"]').click();

    } catch (error) {
        console.error("Failed to load ring details:", error);
        showModal("خطأ", "فشل في تحميل بيانات الحلقة.");
        showRingsScreen();
    }
}

async function displayRingLeaderboard(ringId) {
    const container = document.getElementById('ring-leaderboard');
    container.innerHTML = '<div class="loading-spinner-small"></div>';
    try {
        const { data, error } = await supabase.from('ring_members').select('points_in_ring, profiles(username)').eq('ring_id', ringId).order('points_in_ring', { ascending: false });
        if (error) throw error;
        let rank = 1;
        container.innerHTML = data.map(member => `
            <div class="leaderboard-entry">
                <span class="leaderboard-rank">${rank++}</span>
                <span class="leaderboard-username">${member.profiles.username}</span>
                <span class="leaderboard-xp">${member.points_in_ring || 0} نقطة</span>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<p>خطأ في تحميل لوحة الصدارة.</p>';
    }
}

async function displayRingChallenges(ringId) {
    // ... (منطق عرض التحديات)
}

function setupRingChat(ringId) {
    const messagesContainer = document.getElementById('ring-chat-messages');
    const chatForm = document.getElementById('ring-chat-form');
    
    const fetchInitialMessages = async () => {
        const { data: messages, error } = await supabase.from('ring_messages').select('*').eq('ring_id', ringId).order('created_at', { ascending: true }).limit(50);
        if (error) return;
        messagesContainer.innerHTML = '';
        messages.forEach(msg => displayMessage(msg));
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    const displayMessage = (msg) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${msg.user_id === currentUser.id ? 'mine' : ''}`;
        msgDiv.innerHTML = `<div class="chat-message-bubble"><div class="chat-message-sender">${msg.username}</div>${msg.text}</div>`;
        messagesContainer.appendChild(msgDiv);
    };

    fetchInitialMessages();

    if (currentChatListener) supabase.removeChannel(currentChatListener);
    currentChatListener = supabase.channel(`ring-chat:${ringId}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ring_messages', filter: `ring_id=eq.${ringId}` },
            (payload) => {
                displayMessage(payload.new);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        ).subscribe();

    chatForm.onsubmit = async (e) => {
        e.preventDefault();
        const input = document.getElementById('ring-chat-input');
        const text = input.value.trim();
        if (text === "") return;
        input.disabled = true;
        const { error } = await supabase.from('ring_messages').insert([{ ring_id: ringId, user_id: currentUser.id, username: currentUser.username, text: text }]);
        input.disabled = false;
        if (!error) input.value = '';
    };
}

// ==================================================================
// --- 15. دوال لوحة تحكم المدير (مُعدّلة لـ Supabase) ---
// ==================================================================

function displayAdminPanel() {
    showScreen(adminPanelScreen);
    document.querySelectorAll('.admin-tab-button').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.admin-tab-button, .admin-tab-content').forEach(el => el.classList.remove('active'));
            button.classList.add('active');
            const tabId = button.dataset.tab;
            document.getElementById(tabId).classList.add('active');
            if (tabId === 'admin-user-management' && allUsersCache.length === 0) loadAllUsersForAdmin();
            // ... (تحميل بيانات التبويبات الأخرى عند الحاجة)
        });
    });
    document.querySelector('.admin-tab-button').click();
}

async function loadAllUsersForAdmin() {
    const container = document.getElementById('admin-user-list-container');
    container.innerHTML = '<div class="loading-spinner"></div>';
    try {
        const { data, error } = await supabase.from('profiles').select('id, username, email, total_xp, diamonds, is_admin');
        if (error) throw error;
        allUsersCache = data.map(user => ({ id: user.id, username: user.username, email: user.email, totalXP: user.total_xp, diamonds: user.diamonds, isAdmin: user.is_admin }));
        displayUsersInAdmin(allUsersCache);
    } catch (error) {
        container.innerHTML = '<p style="color: red;">فشل في تحميل قائمة المستخدمين.</p>';
    }
}

function displayUsersInAdmin(users) {
    const container = document.getElementById('admin-user-list-container');
    container.innerHTML = '';
    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.className = 'admin-user-entry';
        userDiv.innerHTML = `<input type="checkbox" class="user-checkbox" data-user-id="${user.id}"><div class="admin-user-info" onclick="showUserDetailsForAdmin('${user.id}')"><p><strong>${user.username}</strong> ${user.isAdmin ? '🛡️' : ''}</p><p>${user.email}</p></div><div class="admin-user-stats"><p>XP: ${user.totalXP || 0} | 💎: ${user.diamonds || 0}</p></div>`;
        container.appendChild(userDiv);
    });
}

// ... (بقية دوال المدير تحتاج لتعديل مشابه)


// ==================================================================
// --- 20. ربط الأحداث (Event Listeners) ---
// ==================================================================

document.addEventListener('DOMContentLoaded', initializeApp);

// أزرار الشاشة الرئيسية
startTestButton.addEventListener('click', showCustomTestSetupScreen);
startReviewButton.addEventListener('click', startSmartReview);
storeButton.addEventListener('click', displayStore);
profileButton.addEventListener('click', displayProfile);
leaderboardButton.addEventListener('click', () => displayLeaderboard('total_xp'));
hifzTreeButton.addEventListener('click', displayHifzTree);
planButton.addEventListener('click', () => { /* تحتاج لتعديل */ });
ringsButton.addEventListener('click', showRingsScreen);
logoutButton.addEventListener('click', handleLogout);

// أزرار شاشة الاختبار والنتائج
nextQuestionButton.addEventListener('click', () => {
    currentQuestionIndex++;
    displayQuestion();
});
backToMainButton.addEventListener('click', () => {
    updateMainScreen();
    showScreen(mainScreen);
});

// أزرار الحلقات
document.getElementById('create-ring-btn').addEventListener('click', createNewRing);

// أزرار لوحة الصدارة
document.getElementById('leaderboard-all-time-btn').addEventListener('click', () => displayLeaderboard('total_xp'));
document.getElementById('leaderboard-monthly-btn').addEventListener('click', () => displayLeaderboard('monthly_xp'));
document.getElementById('leaderboard-weekly-btn').addEventListener('click', () => displayLeaderboard('weekly_xp'));

// النوافذ المنبثقة (Modals)
modalCloseButton.addEventListener('click', () => { customModal.style.display = 'none'; });
//document.getElementById('edit-question-modal-close-button').addEventListener('click', () => { editQuestionModal.style.display = 'none'; });
//document.getElementById('challenge-modal-close-button').addEventListener('click', () => { launchChallengeModal.style.display = 'none'; });

// نماذج الإرسال
document.getElementById('custom-test-setup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const startPage = e.target.elements['test-start-page'].value;
    const endPage = e.target.elements['test-end-page'].value;
    const questionCount = e.target.elements['test-question-count'].value;
    const selectedTypes = Array.from(e.target.elements['question_type'])
                               .filter(checkbox => checkbox.checked)
                               .map(checkbox => checkbox.value);
    
    const settings = {
        startPage: startPage || null,
        endPage: endPage || null,
        questionTypes: selectedTypes,
        questionCount: parseInt(questionCount) || 5
    };
    startNewTest(settings);
});

// مستمعات الأحداث لنماذج لوحة التحكم (مثال واحد)
document.getElementById('admin-item-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const itemId = form.querySelector('#item-id').value;
    const itemData = {
        name: form.querySelector('#item-name').value,
        description: form.querySelector('#item-description').value,
        price: parseInt(form.querySelector('#item-price').value),
        type: form.querySelector('#item-type-select').value,
        metadata: {} // ... (يجب بناء كائن metadata هنا)
    };

    try {
        let error;
        if (itemId) { // تحديث
            ({ error } = await supabase.from('store_items').update(itemData).eq('id', itemId));
        } else { // إضافة
            ({ error } = await supabase.from('store_items').insert([itemData]));
        }
        if (error) throw error;
        showModal("نجاح", "تم حفظ المنتج بنجاح.");
        form.reset();
        fetchStoreItems().then(displayStoreItemsInAdmin);
    } catch (err) {
        showModal("خطأ", "فشل حفظ المنتج: " + err.message);
    }
});

// ... (يجب إضافة مستمعات الأحداث لبقية نماذج لوحة التحكم هنا)
