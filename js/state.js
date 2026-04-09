// ==========================================
// STATE MANAGEMENT SYSTEM
// ==========================================

const State = {
    user: {
        email: '',
        password: '',
        name: '',
        age: 0,
        academicLevel: '',
        subjects: [],
        preferredMode: '',
        xp: 0,
        level: 1,
        currentSubject: '',
        currentCategory: '',
        onboardingComplete: false,
        isLoggedIn: false
    },
    
    session: {
        currentScreen: 'entry',
        onboardingStep: 0,
        currentMode: null,
        currentQuestion: 0,
        questions: [],
        score: 0,
        totalQuestions: 5,
        battleOpponent: null,
        battleTimer: null,
        dungeonChallenge: 0
    },
    
    // Save user data to localStorage
    save() {
        try {
            localStorage.setItem('neuralUser', JSON.stringify(this.user));
        } catch (error) {
            console.error('Failed to save state:', error);
        }
    },
    
    // Save auth credentials
    saveAuth(email, password, name = '') {
        const users = this.getAllUsers();
        users[email] = { email, password, name };
        localStorage.setItem('neuralUsers', JSON.stringify(users));
    },
    
    // Get all registered users
    getAllUsers() {
        const users = localStorage.getItem('neuralUsers');
        return users ? JSON.parse(users) : {};
    },
    
    // Verify login credentials
    verifyAuth(email, password) {
        const users = this.getAllUsers();
        return users[email] && users[email].password === password;
    },
    
    // Load user by email
    loadUserByEmail(email) {
        const users = this.getAllUsers();
        if (users[email]) {
            this.user = { ...this.user, ...users[email] };
            this.user.isLoggedIn = true;
            this.save();
        }
    },
    
    // Load user data from localStorage
    load() {
        try {
            const saved = localStorage.getItem('neuralUser');
            if (saved) {
                this.user = JSON.parse(saved);
                return true;
            }
        } catch (error) {
            console.error('Failed to load state:', error);
        }
        return false;
    },
    
    // Add XP and handle level up
    addXP(amount) {
        this.user.xp += amount;
        const xpNeeded = this.user.level * 100;
        
        if (this.user.xp >= xpNeeded) {
            this.user.level++;
            this.user.xp = this.user.xp - xpNeeded;
            this.showLevelUp();
        }
        
        this.updateXPBar();
        this.save();
        return amount;
    },
    
    // Update XP bar UI
    updateXPBar() {
        const xpFill = document.getElementById('xp-fill');
        const xpText = document.getElementById('xp-text');
        const userLevel = document.getElementById('user-level');
        
        if (xpFill && xpText) {
            const xpNeeded = this.user.level * 100;
            const percentage = (this.user.xp / xpNeeded) * 100;
            xpFill.style.width = `${percentage}%`;
            xpText.textContent = `${this.user.xp} / ${xpNeeded} XP`;
        }
        
        if (userLevel) {
            userLevel.textContent = this.user.level;
        }
    },
    
    // Show level up notification
    showLevelUp() {
        this.showModal(
            'LEVEL UP!',
            `Congratulations! You've reached Level ${this.user.level}`,
            'Continue'
        );
    },
    
    // Show custom modal
    showModal(title, message, btnText = 'Continue', callback = null) {
        const modal = document.getElementById('custom-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalMessage = document.getElementById('modal-message');
        const modalBtn = document.getElementById('modal-btn');
        
        if (modal && modalTitle && modalMessage && modalBtn) {
            modalTitle.textContent = title;
            modalMessage.textContent = message;
            modalBtn.textContent = btnText;
            
            // Add animation classes
            modal.style.display = 'flex';
            modal.classList.add('modal-entering');
            
            // Trigger animation
            setTimeout(() => {
                modal.classList.remove('modal-entering');
                modal.classList.add('modal-visible');
            }, 10);
            
            // Add typing effect to title for account created
            if (title === 'Account Created') {
                modalTitle.classList.add('glitch-text');
                modalTitle.setAttribute('data-text', title);
            }
            
            modalBtn.onclick = () => {
                modal.classList.remove('modal-visible');
                modal.classList.add('modal-exiting');
                
                setTimeout(() => {
                    modal.style.display = 'none';
                    modal.classList.remove('modal-exiting', 'modal-entering', 'modal-visible');
                    if (callback) callback();
                }, 300);
            };
        }
    },
    
    // Reset session data
    resetSession() {
        console.log('=== RESETTING SESSION ===');
        console.log('Before reset:', JSON.parse(JSON.stringify(this.session)));
        
        this.session.currentMode = null;
        this.session.currentQuestion = 0;
        this.session.questions = [];
        this.session.score = 0;
        this.session.dungeonChallenge = 0;
        this.session.playerScore = 0;
        this.session.battleOpponent = null;
        
        if (this.session.battleTimer) {
            clearInterval(this.session.battleTimer);
            this.session.battleTimer = null;
        }
        
        console.log('After reset:', JSON.parse(JSON.stringify(this.session)));
        console.log('===========================');
    },
    
    // Navigate to screen
    navigateTo(screenId) {
        // Remove active from all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Add active to target screen
        const targetScreen = document.getElementById(`${screenId}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.session.currentScreen = screenId;
        }
    },
    
    // Initialize dashboard with user data
    initDashboard() {
        const userName = document.getElementById('user-name');
        const currentSubject = document.getElementById('current-subject');
        
        if (userName) {
            userName.textContent = this.user.name;
        }
        
        if (currentSubject) {
            currentSubject.textContent = this.user.currentSubject || 'Not selected';
        }
        
        this.updateXPBar();
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = State;
}
