// Global Authentication System for AeroPredict
// This file should be included in all pages

// Authentication state
let isLoggedIn = false;
let currentUser = null;

// Make variables globally accessible
window.isLoggedIn = isLoggedIn;
window.currentUser = currentUser;
window.authSystem = {
    isLoggedIn: false,
    currentUser: null,
    updateUI: function() {
        // This function will be called to update UI across all pages
        updateAuthUI();
    }
};

// Check if user is logged in (from localStorage)
function checkAuthStatus() {
    const savedUser = localStorage.getItem('aeropredict_user');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            isLoggedIn = true;
        } catch (e) {
            console.error('Error parsing saved user:', e);
            localStorage.removeItem('aeropredict_user');
            currentUser = null;
            isLoggedIn = false;
        }
    } else {
        currentUser = null;
        isLoggedIn = false;
    }
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    updateAuthUI();
    
    // Call page-specific feature update if function exists
    if (typeof pageSpecificFeatureUpdate === 'function') {
        pageSpecificFeatureUpdate();
    }
    
    // Trigger storage event to notify other tabs/windows
    localStorage.setItem('auth_sync', Date.now().toString());
}

// Save user to localStorage
function saveUser(user) {
    localStorage.setItem('aeropredict_user', JSON.stringify(user));
    window.currentUser = user;
    window.authSystem.currentUser = user;
    // Trigger sync
    localStorage.setItem('auth_sync', Date.now().toString());
}

// Remove user from localStorage
function removeUser() {
    localStorage.removeItem('aeropredict_user');
    window.currentUser = null;
    window.authSystem.currentUser = null;
    // Trigger sync
    localStorage.setItem('auth_sync', Date.now().toString());
}

// Update authentication UI
function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    if (!authButtons) {
        console.log('Auth buttons container not found');
        return;
    }
    
    console.log('Updating auth UI - isLoggedIn:', isLoggedIn, 'currentUser:', currentUser);
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    if (isLoggedIn) {
        console.log('User is logged in, creating profile display for:', currentUser.name);
        
        // Create user profile display
        const profileHTML = `
            <div class="user-profile">
                <div class="user-avatar">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=667eea&color=fff&size=40" alt="${currentUser.name}">
                </div>
                <div class="user-info">
                    <div class="user-name">${currentUser.name}</div>
                    <div class="user-status">Online</div>
                </div>
                <button class="user-menu-btn" onclick="toggleUserMenu()">
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <div class="dropdown-header">
                        <div class="dropdown-avatar">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=667eea&color=fff&size=60" alt="${currentUser.name}">
                        </div>
                        <div class="dropdown-user-info">
                            <div class="dropdown-name">${currentUser.name}</div>
                            <div class="dropdown-email">${currentUser.email}</div>
                        </div>
                    </div>
                    <div class="dropdown-divider"></div>
                    <a href="#" onclick="showProfile()">
                        <i class="fas fa-user-circle"></i>
                        <span>My Profile</span>
                    </a>
                    <a href="#" onclick="showSettings()">
                        <i class="fas fa-cog"></i>
                        <span>Settings</span>
                    </a>
                    <a href="#" onclick="showFavorites()">
                        <i class="fas fa-heart"></i>
                        <span>Favorites</span>
                    </a>
                    <a href="#" onclick="showNotifications()">
                        <i class="fas fa-bell"></i>
                        <span>Notifications</span>
                        <span class="notification-badge">3</span>
                    </a>
                    <div class="dropdown-divider"></div>
                    <a href="#" onclick="logout()" class="logout-link">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Sign Out</span>
                    </a>
                </div>
            </div>
        `;
        
        authButtons.innerHTML = profileHTML;
        console.log('Profile HTML set:', profileHTML);
        console.log('Auth buttons after update:', authButtons.innerHTML);
        
    } else {
        console.log('User is not logged in, showing login buttons');
        authButtons.innerHTML = `
            <button class="login-btn" onclick="showLoginModal()">Login</button>
            <button class="signup-btn" onclick="showSignupModal()">Sign Up</button>
        `;
    }
    
    // Update feature access
    updateFeatureAccess();
}

// Toggle user menu
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userProfile = document.querySelector('.user-profile');
    if (userProfile && !userProfile.contains(event.target)) {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }
});

// User menu functions
function showProfile() {
    alert('Profile page would be implemented here for ' + currentUser.name);
}

function showSettings() {
    alert('Settings page would be implemented here for ' + currentUser.name);
}

function showFavorites() {
    alert('Favorites page would be implemented here for ' + currentUser.name);
}

function showNotifications() {
    alert('Notifications page would be implemented here for ' + currentUser.name);
}

function logout() {
    isLoggedIn = false;
    currentUser = null;
    removeUser();
    forceUpdateAllPages();
    alert('You have been logged out successfully.');
}

// Make logout function globally accessible
window.logout = logout;

// Make debug function globally accessible
window.debugAuth = function() {
    console.log('=== AUTH DEBUG ===');
    console.log('isLoggedIn:', isLoggedIn);
    console.log('currentUser:', currentUser);
    console.log('window.isLoggedIn:', window.isLoggedIn);
    console.log('window.currentUser:', window.currentUser);
    console.log('authButtons element:', document.querySelector('.auth-buttons'));
    console.log('localStorage aeropredict_user:', localStorage.getItem('aeropredict_user'));
    console.log('auth-system.js loaded:', typeof checkAuthStatus === 'function');
    console.log('updateAuthUI function exists:', typeof updateAuthUI === 'function');
    console.log('Current authButtons HTML:', document.querySelector('.auth-buttons')?.innerHTML);
    
    // Force update UI
    if (typeof updateAuthUI === 'function') {
        console.log('Calling updateAuthUI...');
        updateAuthUI();
        console.log('After updateAuthUI - authButtons HTML:', document.querySelector('.auth-buttons')?.innerHTML);
    } else {
        console.log('updateAuthUI function not found!');
    }
    
    console.log('=== END DEBUG ===');
};

// Make force update function globally accessible
window.forceAuthUpdate = function() {
    console.log('Force updating auth UI...');
    if (typeof checkAuthStatus === 'function') {
        checkAuthStatus();
    }
    if (typeof updateAuthUI === 'function') {
        updateAuthUI();
    }
    if (typeof pageSpecificFeatureUpdate === 'function') {
        pageSpecificFeatureUpdate();
    }
};

// Make test login function globally accessible
window.testLogin = function() {
    console.log('=== TEST LOGIN ===');
    
    // Simulate login
    isLoggedIn = true;
    currentUser = {
        name: 'TestUser',
        email: 'test@example.com',
        loginTime: new Date().toISOString()
    };
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    // Save to localStorage
    localStorage.setItem('aeropredict_user', JSON.stringify(currentUser));
    
    // Update UI
    if (typeof updateAuthUI === 'function') {
        updateAuthUI();
    }
    
    console.log('Test login completed. User:', currentUser);
    console.log('=== END TEST LOGIN ===');
};

// Make test logout function globally accessible
window.testLogout = function() {
    console.log('=== TEST LOGOUT ===');
    
    // Simulate logout
    isLoggedIn = false;
    currentUser = null;
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    // Remove from localStorage
    localStorage.removeItem('aeropredict_user');
    
    // Update UI
    if (typeof updateAuthUI === 'function') {
        updateAuthUI();
    }
    
    console.log('Test logout completed.');
    console.log('=== END TEST LOGOUT ===');
};

// Make check visibility function globally accessible
window.checkProfileVisibility = function() {
    console.log('=== CHECK PROFILE VISIBILITY ===');
    
    const userProfile = document.querySelector('.user-profile');
    const authButtons = document.querySelector('.auth-buttons');
    
    console.log('Auth buttons element:', authButtons);
    console.log('Auth buttons HTML:', authButtons?.innerHTML);
    console.log('User profile element:', userProfile);
    
    if (userProfile) {
        const styles = window.getComputedStyle(userProfile);
        console.log('User profile styles:');
        console.log('- display:', styles.display);
        console.log('- visibility:', styles.visibility);
        console.log('- opacity:', styles.opacity);
        console.log('- position:', styles.position);
        console.log('- z-index:', styles.zIndex);
        console.log('- width:', styles.width);
        console.log('- height:', styles.height);
        
        // Check if profile is visible
        const rect = userProfile.getBoundingClientRect();
        console.log('User profile bounding rect:', rect);
        console.log('Is profile visible?', rect.width > 0 && rect.height > 0);
    } else {
        console.log('User profile element not found!');
    }
    
    console.log('=== END CHECK PROFILE VISIBILITY ===');
};

// Make test updateAuthUI function globally accessible
window.testUpdateAuthUI = function() {
    console.log('=== TEST UPDATE AUTH UI ===');
    console.log('Current isLoggedIn:', isLoggedIn);
    console.log('Current currentUser:', currentUser);
    console.log('updateAuthUI function exists:', typeof updateAuthUI === 'function');
    
    if (typeof updateAuthUI === 'function') {
        console.log('Calling updateAuthUI...');
        updateAuthUI();
        console.log('updateAuthUI called successfully');
        
        // Check result
        const authButtons = document.querySelector('.auth-buttons');
        console.log('Auth buttons after update:', authButtons?.innerHTML);
    } else {
        console.log('updateAuthUI function not found!');
    }
    
    console.log('=== END TEST UPDATE AUTH UI ===');
};

// Force update all pages
function forceUpdateAllPages() {
    console.log('=== FORCE UPDATE ALL PAGES ===');
    
    // Update current page
    updateAuthUI();
    
    // Trigger storage event to update other tabs
    localStorage.setItem('auth_sync', Date.now().toString());
    
    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new CustomEvent('authUpdate', {
        detail: { isLoggedIn, currentUser }
    }));
    
    // Additional force update for all pages
    setTimeout(function() {
        updateAuthUI();
        localStorage.setItem('auth_sync', Date.now().toString());
    }, 100);
    
    setTimeout(function() {
        updateAuthUI();
        localStorage.setItem('auth_sync', Date.now().toString());
    }, 500);
    
    console.log('=== END FORCE UPDATE ALL PAGES ===');
}

// Listen for custom auth update events
window.addEventListener('authUpdate', function(e) {
    const { isLoggedIn: newIsLoggedIn, currentUser: newCurrentUser } = e.detail;
    isLoggedIn = newIsLoggedIn;
    currentUser = newCurrentUser;
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    updateAuthUI();
    
    // Call page-specific feature update if function exists
    if (typeof pageSpecificFeatureUpdate === 'function') {
        pageSpecificFeatureUpdate();
    }
});

// Update feature access based on login status
function updateFeatureAccess() {
    // Update premium features visibility
    const premiumFeatures = document.querySelectorAll('.premium-feature');
    premiumFeatures.forEach(feature => {
        if (isLoggedIn) {
            feature.classList.remove('locked');
            feature.classList.add('unlocked');
        } else {
            feature.classList.add('locked');
            feature.classList.remove('unlocked');
        }
    });

    // Update premium badges
    if (!isLoggedIn) {
        addPremiumBadges();
    } else {
        removePremiumBadges();
    }

    // Page-specific feature updates
    if (typeof pageSpecificFeatureUpdate === 'function') {
        pageSpecificFeatureUpdate();
    }
}

// Add premium badges to locked features
function addPremiumBadges() {
    const sections = document.querySelectorAll('.premium-section');
    sections.forEach(section => {
        const title = section.querySelector('h2, h3');
        if (title && !title.querySelector('.premium-badge')) {
            const badge = document.createElement('span');
            badge.className = 'premium-badge';
            badge.innerHTML = '<i class="fas fa-crown"></i> Premium';
            title.appendChild(badge);
        }
    });
}

// Remove premium badges
function removePremiumBadges() {
    const badges = document.querySelectorAll('.premium-badge');
    badges.forEach(badge => badge.remove());
}

// Login function
function loginUser(email, password, rememberMe = false) {
    // Simulate successful login
    isLoggedIn = true;
    currentUser = {
        name: email.split('@')[0],
        email: email,
        rememberMe: rememberMe,
        loginTime: new Date().toISOString()
    };
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    if (rememberMe) {
        saveUser(currentUser);
    }
    
    forceUpdateAllPages();
    return true;
}

// Signup function
function signupUser(name, email, password) {
    // Simulate successful signup and auto-login
    isLoggedIn = true;
    currentUser = {
        name: name,
        email: email,
        isNewUser: true,
        signupTime: new Date().toISOString()
    };
    
    // Update global variables
    window.isLoggedIn = isLoggedIn;
    window.currentUser = currentUser;
    window.authSystem.isLoggedIn = isLoggedIn;
    window.authSystem.currentUser = currentUser;
    
    saveUser(currentUser);
    forceUpdateAllPages();
    return true;
}

// Check if user has access to premium features
function hasPremiumAccess() {
    return isLoggedIn;
}

// Show login required message
function showLoginRequired() {
    alert('Please login to access this premium feature!');
    showLoginModal();
}

// Initialize authentication system
function initAuth() {
    checkAuthStatus();
    updateAuthUI();
    
    // Set up periodic sync check (every 5 seconds)
    setInterval(function() {
        const savedUser = localStorage.getItem('aeropredict_user');
        const currentSavedUser = savedUser ? JSON.parse(savedUser) : null;
        
        // Check if saved user differs from current user
        if (JSON.stringify(currentSavedUser) !== JSON.stringify(currentUser)) {
            checkAuthStatus();
        }
    }, 5000);
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Multiple initialization attempts to ensure it works
    initAuth();
    
    // Additional check after a short delay
    setTimeout(function() {
        if (typeof checkAuthStatus === 'function') {
            checkAuthStatus();
        }
        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }
    }, 200);
    
    // Another check after longer delay
    setTimeout(function() {
        if (typeof checkAuthStatus === 'function') {
            checkAuthStatus();
        }
        if (typeof updateAuthUI === 'function') {
            updateAuthUI();
        }
    }, 1000);
    
    // Listen for storage changes (cross-tab synchronization)
    window.addEventListener('storage', function(e) {
        if (e.key === 'aeropredict_user') {
            // User data changed in another tab
            checkAuthStatus();
        } else if (e.key === 'auth_sync') {
            // Auth state changed in another tab
            checkAuthStatus();
        }
    });
    
    // Listen for focus events (when user returns to tab)
    window.addEventListener('focus', function() {
        checkAuthStatus();
    });
    
    // Add event listeners for form submissions
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe')?.checked || false;
            
            if (loginUser(email, password, rememberMe)) {
                alert('Login successful! Welcome back, ' + currentUser.name + '!');
                closeLoginModal();
                loginForm.reset();
            }
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms')?.checked || false;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (!agreeTerms) {
                alert('You must agree to the Terms of Service and Privacy Policy.');
                return;
            }
            
            if (signupUser(name, email, password)) {
                alert('Account created successfully! Welcome to AeroPredict, ' + name + '!');
                closeSignupModal();
                signupForm.reset();
            }
        });
    }
});
