// Main application file

// Initialize the application when the DOM is loaded
$(document).ready(function() {
    // Initialize theme
    window.ui.initTheme();
    
    // Initialize user menu
    window.ui.initUserMenu();
    
    // Update auth UI
    window.ui.updateAuthUI();
    
    // Show loading screen
    window.ui.showLoadingScreen();
    
    // Initialize event handling
    initEventHandling();
    
    // Initialize form handling
    initFormHandling();
    
    // Initialize theme toggle
    initThemeToggle();
    
    // Initialize user menu events
    initUserMenuEvents();
    
    // Load events
    loadEvents();
    
    // Initialize page-specific functionality
    initPageSpecificFeatures();
});

// Function to initialize event handling
function initEventHandling() {
    // Theme toggle
    $('#theme-toggle').on('click', function() {
        window.ui.toggleTheme();
    });
    
    // Modal close buttons
    $('.close, .close-reg').on('click', function() {
        window.ui.hideModal($(this).closest('.modal').attr('id'));
    });
    
    // Close modal when clicking outside
    $('.modal').on('click', function(e) {
        if (e.target === this) {
            window.ui.hideModal($(this).attr('id'));
        }
    });
    
    // Event details modal navigation
    $('#prev-event').on('click', function() {
        navigateEvent(-1);
    });
    
    $('#next-event').on('click', function() {
        navigateEvent(1);
    });
    
    // Reset filters
    $('#reset-filters').on('click', function() {
        resetFilters();
    });
    
    // Search input
    $('#search-input').on('keyup', function() {
        filterEvents();
    });
    
    // Category filter
    $('#category-filter').on('change', function() {
        filterEvents();
    });
    
    // Location filter
    $('#location-filter').on('change', function() {
        filterEvents();
    });
    
    // Date filter
    $('#date-filter').on('change', function() {
        filterEvents();
    });
    
    // Pagination
    $(document).on('click', '.page-btn', function() {
        const page = parseInt($(this).data('page'));
        if (!isNaN(page)) {
            currentPage = page;
            displayEvents();
        }
    });
    
    $(document).on('click', '#prev-page', function() {
        if (currentPage > 1) {
            currentPage--;
            displayEvents();
        }
    });
    
    $(document).on('click', '#next-page', function() {
        if (currentPage < totalPages) {
            currentPage++;
            displayEvents();
        }
    });
}

// Function to initialize form handling
function initFormHandling() {
    // Registration form submission
    $('#registration-form').on('submit', function(e) {
        e.preventDefault();
        handleEventRegistration();
    });
    
    // Real-time validation for registration form
    $('#registration-form input, #registration-form textarea').on('input blur', function() {
        validateRegistrationField($(this));
    });
    
    // Login form submission
    $('#login-form').on('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });
    
    // Registration form submission
    $('#register-form').on('submit', function(e) {
        e.preventDefault();
        handleRegistration();
    });
    
    // Profile form submission
    $('#profile-form').on('submit', function(e) {
        e.preventDefault();
        handleProfileUpdate();
    });
}

// Function to initialize theme toggle
function initThemeToggle() {
    $('#theme-toggle').on('click', function() {
        window.ui.toggleTheme();
    });
}

// Function to initialize user menu events
function initUserMenuEvents() {
    $('#logout-link').on('click', function(e) {
        e.preventDefault();
        handleLogout();
    });
}

// Function to load events
function loadEvents() {
    // In a real app, this would be an AJAX call
    // For now, we'll use the mock data
    setTimeout(() => {
        allEvents = window.eventsData.getAllEvents();
        filteredEvents = [...allEvents];
        currentPage = 1;
        updateEventCount();
        displayEvents();
        window.ui.hideLoadingScreen();
    }, 3000); // Simulate loading time
}

// Function to filter events
function filterEvents() {
    const searchTerm = $('#search-input').val().toLowerCase();
    const category = $('#category-filter').val();
    const location = $('#location-filter').val();
    const date = $('#date-filter').val();
    
    filteredEvents = allEvents.filter(event => {
        // Search filter
        const matchesSearch = !searchTerm || 
            event.title.toLowerCase().includes(searchTerm) || 
            event.description.toLowerCase().includes(searchTerm) ||
            event.organizer.toLowerCase().includes(searchTerm);
        
        // Category filter
        const matchesCategory = !category || event.category === category;
        
        // Location filter
        const matchesLocation = !location || event.location === location;
        
        // Date filter
        const matchesDate = !date || event.date === date;
        
        return matchesSearch && matchesCategory && matchesLocation && matchesDate;
    });
    
    currentPage = 1;
    updateEventCount();
    displayEvents();
}

// Function to reset filters
function resetFilters() {
    $('#search-input').val('');
    $('#category-filter').val('');
    $('#location-filter').val('');
    $('#date-filter').val('');
    filteredEvents = [...allEvents];
    currentPage = 1;
    updateEventCount();
    displayEvents();
}

// Function to display events with pagination
function displayEvents() {
    totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
    
    // Get events for current page
    const startIndex = (currentPage - 1) * eventsPerPage;
    const endIndex = startIndex + eventsPerPage;
    const eventsToShow = filteredEvents.slice(startIndex, endIndex);
    
    // Render event cards
    window.ui.renderEventCards(eventsToShow, 'events-container');
    
    // Render pagination
    window.ui.renderPagination(currentPage, totalPages, 'pagination-container');
    
    // Add event listeners to new elements
    $('.view-details').on('click', function() {
        const eventId = parseInt($(this).data('event-id'));
        showEventDetails(eventId);
    });
    
    $('.register-btn').on('click', function() {
        const eventId = parseInt($(this).data('event-id'));
        showRegistrationModal(eventId);
    });
}

// Function to update event count
function updateEventCount() {
    $('#event-count').text(filteredEvents.length);
}

// Function to show event details
function showEventDetails(eventId) {
    const event = window.eventsData.getEventById(eventId);
    if (event) {
        // Store current event ID in modal
        $('#event-modal').attr('data-current-event-id', eventId);
        window.ui.renderEventDetails(event, 'event-modal');
        window.ui.showModal('event-modal');
    }
}

// Function to navigate between events in modal
function navigateEvent(direction) {
    const currentEventId = parseInt($('#event-modal').attr('data-current-event-id'));
    const currentIndex = filteredEvents.findIndex(event => event.id === currentEventId);
    
    if (currentIndex !== -1) {
        const newIndex = currentIndex + direction;
        if (newIndex >= 0 && newIndex < filteredEvents.length) {
            const newEvent = filteredEvents[newIndex];
            window.ui.renderEventDetails(newEvent, 'event-modal');
        }
    }
}

// Function to show registration modal
function showRegistrationModal(eventId) {
    const event = window.eventsData.getEventById(eventId);
    if (event) {
        // Pre-fill user info if logged in
        if (window.auth.isAuthenticated()) {
            const user = window.auth.getCurrentUser();
            $('#reg-name').val(`${user.firstName} ${user.lastName}`);
            $('#reg-email').val(user.email);
        }
        
        window.ui.showModal('registration-modal');
    }
}

// Function to validate registration field
function validateRegistrationField(field) {
    const fieldName = field.attr('id').replace('reg-', '');
    const value = field.val();
    const errorElement = field.siblings('.error-message');
    
    // Clear previous error
    field.closest('.form-group').removeClass('error');
    errorElement.text('');
    
    // Validate based on field name
    switch (fieldName) {
        case 'name':
            if (!value.trim()) {
                showError(field, 'Name is required');
            } else if (!/^[a-zA-Z\s\-']+$/.test(value)) {
                showError(field, 'Name can only contain letters, spaces, hyphens, and apostrophes');
            }
            break;
        case 'email':
            if (!value.trim()) {
                showError(field, 'Email is required');
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                showError(field, 'Please enter a valid email address');
            }
            break;
        case 'terms':
            if (!field.is(':checked')) {
                showError(field, 'You must agree to the terms and conditions');
            }
            break;
    }
}

// Function to show error for a field
function showError(field, message) {
    field.closest('.form-group').addClass('error');
    field.siblings('.error-message').text(message);
}

// Function to handle event registration
function handleEventRegistration() {
    // Get form data
    const formData = {
        name: $('#reg-name').val(),
        email: $('#reg-email').val(),
        attendees: $('#reg-attendees').val(),
        requirements: $('#reg-requirements').val(),
        terms: $('#reg-terms').is(':checked')
    };
    
    // Validate form
    const validation = window.validation.validateEventRegistrationForm(formData);
    
    if (validation.isValid) {
        // Get current event ID from the modal
        const eventId = parseInt($('#event-modal').attr('data-current-event-id'));
        
        if (!eventId) {
            window.ui.showNotification('Error: No event selected', 'error');
            return;
        }
        
        try {
            // Register for event
            window.auth.registerForEvent(
                eventId,
                formData.name,
                formData.email,
                formData.attendees,
                formData.requirements
            );
            
            window.ui.hideModal('registration-modal');
            window.ui.showNotification('Registration successful! Check your email for confirmation.', 'success');
            
            // Reset form
            $('#registration-form')[0].reset();
            window.validation.clearFormErrors('#registration-form');
        } catch (error) {
            window.ui.showNotification(error.message, 'error');
        }
    } else {
        window.validation.displayFormErrors('#registration-form', validation.errors);
    }
}

// Function to handle login
function handleLogin() {
    // Get form data
    const formData = {
        identifier: $('#login-identifier').val(),
        password: $('#login-password').val()
    };
    
    // Validate form
    const validation = window.validation.validateLoginForm(formData);
    
    if (validation.isValid) {
        try {
            window.auth.loginUser(formData.identifier, formData.password);
            window.ui.updateAuthUI();
            window.ui.showNotification('Login successful!', 'success');
            
            // Redirect to homepage
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } catch (error) {
            window.ui.showNotification(error.message, 'error');
        }
    } else {
        // Display errors
        $('.login-error').remove();
        for (const field in validation.errors) {
            $(`#login-${field}`).after(`<div class="login-error error-message">${validation.errors[field]}</div>`);
        }
    }
}

// Function to handle registration
function handleRegistration() {
    // Get form data
    const formData = {
        firstName: $('#register-first-name').val(),
        lastName: $('#register-last-name').val(),
        username: $('#register-username').val(),
        email: $('#register-email').val(),
        password: $('#register-password').val(),
        confirmPassword: $('#register-confirm-password').val()
    };
    
    // Validate form
    const validation = window.validation.validateRegistrationForm(formData);
    
    if (validation.isValid) {
        try {
            window.auth.registerUser(
                formData.username,
                formData.email,
                formData.password,
                formData.firstName,
                formData.lastName
            );
            window.ui.showNotification('Registration successful! You can now login.', 'success');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        } catch (error) {
            window.ui.showNotification(error.message, 'error');
        }
    } else {
        // Display errors
        $('.register-error').remove();
        for (const field in validation.errors) {
            $(`#register-${field}`).after(`<div class="register-error error-message">${validation.errors[field]}</div>`);
        }
    }
}

// Function to handle profile update
function handleProfileUpdate() {
    // Get form data
    const formData = {
        firstName: $('#profile-first-name').val(),
        lastName: $('#profile-last-name').val(),
        email: $('#profile-email').val(),
        bio: $('#profile-bio').val()
    };
    
    // Validate form
    const validation = window.validation.validateProfileForm(formData);
    
    if (validation.isValid) {
        try {
            window.auth.updateUserProfile(
                formData.firstName,
                formData.lastName,
                formData.email,
                formData.bio
            );
            window.ui.showNotification('Profile updated successfully!', 'success');
        } catch (error) {
            window.ui.showNotification(error.message, 'error');
        }
    } else {
        // Display errors
        $('.profile-error').remove();
        for (const field in validation.errors) {
            $(`#profile-${field}`).after(`<div class="profile-error error-message">${validation.errors[field]}</div>`);
        }
    }
}

// Function to handle logout
function handleLogout() {
    window.auth.logoutUser();
    window.ui.updateAuthUI();
    window.ui.showNotification('You have been logged out.', 'info');
    
    // Redirect to homepage
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Function to initialize page-specific features
function initPageSpecificFeatures() {
    // Get current page
    const page = document.body.className.split(' ')[0];
    
    switch(page) {
        case 'dashboard-page':
            initDashboardPage();
            break;
        case 'profile-page':
            initProfilePage();
            break;
        case 'calendar-page':
            initCalendarPage();
            break;
        case 'auth-page':
            // Login or register page
            break;
    }
}

// Function to initialize dashboard page
function initDashboardPage() {
    // Load user data
    const user = window.auth.getCurrentUser();
    if (user) {
        $('#user-full-name').text(`${user.firstName} ${user.lastName}`);
        $('#user-email').text(user.email);
    }
    
    // Load registered events
    loadRegisteredEvents();
    
    // Dashboard menu navigation
    $('.dashboard-menu a').on('click', function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        
        // Update active menu item
        $('.dashboard-menu a').removeClass('active');
        $(this).addClass('active');
        
        // Show selected section
        $('.dashboard-section').hide();
        $(target).show();
    });
    
    // Cancel registration buttons
    $(document).on('click', '.cancel-registration', function() {
        const eventItem = $(this).closest('.event-item');
        const eventId = parseInt(eventItem.data('event-id'));
        const eventName = eventItem.find('h4').text();
        
        if (confirm(`Are you sure you want to cancel your registration for ${eventName}?`)) {
            try {
                window.auth.cancelEventRegistration(eventId);
                eventItem.remove();
                window.ui.showNotification('Registration cancelled successfully.', 'success');
            } catch (error) {
                window.ui.showNotification(error.message, 'error');
            }
        }
    });
}

// Function to load registered events for dashboard
function loadRegisteredEvents() {
    const registeredEventIds = window.auth.getUserRegisteredEvents();
    const container = $('#registered-events-container');
    
    if (registeredEventIds.length === 0) {
        container.html('<p>You have not registered for any events yet.</p>');
        return;
    }
    
    container.empty();
    
    registeredEventIds.forEach(eventId => {
        const event = window.eventsData.getEventById(eventId);
        if (event) {
            const eventElement = $(`
                <div class="event-item" data-event-id="${event.id}">
                    <div class="event-info">
                        <h4>${event.title}</h4>
                        <p class="event-date"><i class="fas fa-calendar"></i> ${window.ui.formatDate(event.date)}</p>
                        <p class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn secondary">View Details</button>
                        <button class="btn outline cancel-registration">Cancel Registration</button>
                    </div>
                </div>
            `);
            
            container.append(eventElement);
        }
    });
    
    // Add event listeners
    $('.event-actions .btn.secondary').on('click', function() {
        const eventItem = $(this).closest('.event-item');
        const eventId = parseInt(eventItem.data('event-id'));
        showEventDetails(eventId);
    });
}

// Function to initialize profile page
function initProfilePage() {
    // Load user data
    const user = window.auth.getCurrentUser();
    if (user) {
        $('#profile-first-name').val(user.firstName);
        $('#profile-last-name').val(user.lastName);
        $('#profile-email').val(user.email);
        $('#profile-bio').val(user.bio);
    }
}

// Function to initialize calendar page
function initCalendarPage() {
    // Initialize jQuery UI datepicker
    $('#event-calendar').datepicker({
        inline: true,
        firstDay: 1,
        showOtherMonths: true,
        dayNamesMin: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        onSelect: function(dateText) {
            // Handle date selection
            console.log('Selected date: ' + dateText);
        },
        beforeShowDay: function(date) {
            // Highlight dates with events
            const dateString = date.toISOString().split('T')[0];
            const events = window.eventsData.getEventsByDate(dateString);
            if (events.length > 0) {
                return [true, 'event-date', 'Event: ' + events[0].title];
            }
            return [true, '', ''];
        }
    });
    
    // Load upcoming events
    loadUpcomingEvents();
}

// Function to load upcoming events for calendar page
function loadUpcomingEvents() {
    const upcomingEvents = window.eventsData.getUpcomingEvents().slice(0, 5);
    const container = $('#upcoming-events-list');
    
    if (upcomingEvents.length === 0) {
        container.html('<p>No upcoming events.</p>');
        return;
    }
    
    container.empty();
    
    upcomingEvents.forEach(event => {
        const eventElement = $(`
            <div class="event-item">
                <h4>${event.title}</h4>
                <p class="event-date"><i class="fas fa-calendar"></i> ${window.ui.formatDate(event.date)}</p>
                <p class="event-location"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                <button class="btn outline small view-event-details" data-event-id="${event.id}">View Details</button>
            </div>
        `);
        
        container.append(eventElement);
    });
    
    // Add event listeners
    $('.view-event-details').on('click', function() {
        const eventId = parseInt($(this).data('event-id'));
        showEventDetails(eventId);
    });
}

// Global variables
let allEvents = [];
let filteredEvents = [];
let currentPage = 1;
let totalPages = 1;
const eventsPerPage = 6;