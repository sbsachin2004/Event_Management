// UI Functions

// Function to show loading screen
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
        
        // Animate progress bar
        const progressFill = loadingScreen.querySelector('.progress-fill');
        if (progressFill) {
            let width = 0;
            const interval = setInterval(() => {
                if (width >= 100) {
                    clearInterval(interval);
                    hideLoadingScreen();
                } else {
                    width += 5;
                    progressFill.style.width = width + '%';
                }
            }, 150); // 3 seconds total (100/5 * 150ms = 3000ms)
        }
    }
}

// Function to hide loading screen
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
}

// Function to show modal
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

// Function to hide modal
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
}

// Function to render event cards
function renderEventCards(events, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (events.length === 0) {
        container.innerHTML = '<p class="text-center">No events found matching your criteria.</p>';
        return;
    }
    
    container.innerHTML = events.map(event => `
        <div class="event-card" data-event-id="${event.id}">
            <div class="event-image">
                <img src="${event.image}" alt="${event.title}">
            </div>
            <div class="event-content">
                <h3>${event.title}</h3>
                <div class="event-meta">
                    <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>${formatDate(event.date)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${event.time}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${event.location}</span>
                    </div>
                </div>
                <div class="event-category">${event.category}</div>
                <p class="event-description">${event.description.substring(0, 100)}...</p>
                <div class="event-actions">
                    <button class="btn btn-outline view-details" data-event-id="${event.id}">View Details</button>
                    <button class="btn primary register-btn" data-event-id="${event.id}">Register</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Function to render event details in modal
function renderEventDetails(event, modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const titleElement = document.getElementById('modal-event-title');
    const dateElement = document.getElementById('modal-event-date');
    const timeElement = document.getElementById('modal-event-time');
    const locationElement = document.getElementById('modal-event-location');
    const categoryElement = document.getElementById('modal-event-category');
    const descriptionElement = document.getElementById('modal-event-description');
    const organizerElement = document.getElementById('modal-event-organizer');
    const imageElement = document.getElementById('modal-event-image');
    
    if (titleElement) titleElement.textContent = event.title;
    if (dateElement) dateElement.textContent = formatDate(event.date);
    if (timeElement) timeElement.textContent = event.time;
    if (locationElement) locationElement.textContent = event.location;
    if (categoryElement) categoryElement.textContent = event.category;
    if (descriptionElement) descriptionElement.textContent = event.description;
    if (organizerElement) organizerElement.textContent = event.organizer;
    if (imageElement) imageElement.src = event.image;
    
    // Store current event ID for navigation
    modal.setAttribute('data-current-event-id', event.id);
}

// Function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Function to render pagination
function renderPagination(currentPage, totalPages, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button id="prev-page" ${currentPage === 1 ? 'disabled' : ''}>
        <i class="fas fa-chevron-left"></i>
    </button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += `<button class="page-btn" disabled>...</button>`;
        }
    }
    
    // Next button
    paginationHTML += `<button id="next-page" ${currentPage === totalPages ? 'disabled' : ''}>
        <i class="fas fa-chevron-right"></i>
    </button>`;
    
    container.innerHTML = paginationHTML;
}

// Function to update user menu based on authentication status
function updateAuthUI() {
    const userMenu = document.querySelector('.user-menu');
    const userName = document.getElementById('user-name');
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const profileLink = document.getElementById('profile-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (!userMenu || !userName || !loginLink || !registerLink || !profileLink || !logoutLink) return;
    
    if (window.auth.isAuthenticated()) {
        const user = window.auth.getCurrentUser();
        userName.textContent = user ? `${user.firstName}` : 'User';
        loginLink.style.display = 'none';
        registerLink.style.display = 'none';
        profileLink.style.display = 'block';
        logoutLink.style.display = 'block';
    } else {
        userName.textContent = 'Guest';
        loginLink.style.display = 'block';
        registerLink.style.display = 'block';
        profileLink.style.display = 'none';
        logoutLink.style.display = 'none';
    }
}

// Function to toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle button icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = newTheme === 'dark' ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
    }
}

// Function to initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update theme toggle button icon
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.innerHTML = savedTheme === 'dark' ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
    }
}

// Function to show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.getElementById('notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.id = 'notification';
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Add close functionality
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Function to initialize user menu toggle
function initUserMenu() {
    const userMenuToggle = document.getElementById('user-menu-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (userMenuToggle && dropdownMenu) {
        userMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!userMenuToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.style.display = 'none';
            }
        });
    }
}

// Export functions
window.ui = {
    showLoadingScreen,
    hideLoadingScreen,
    showModal,
    hideModal,
    renderEventCards,
    renderEventDetails,
    formatDate,
    renderPagination,
    updateAuthUI,
    toggleTheme,
    initTheme,
    showNotification,
    initUserMenu
};