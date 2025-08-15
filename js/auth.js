// User data structure
let users = JSON.parse(localStorage.getItem('users')) || [
    {
        id: 1,
        username: "john_doe",
        email: "john@example.com",
        password: "password123",
        firstName: "John",
        lastName: "Doe",
        bio: "Tech enthusiast"
    },
    {
        id: 2,
        username: "jane_smith",
        email: "jane@example.com",
        password: "password456",
        firstName: "Jane",
        lastName: "Smith",
        bio: "Marketing professional"
    }
];

// Current user
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Auth token
let authToken = localStorage.getItem('authToken') || null;

// Function to generate a simple token
function generateToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Function to save users to localStorage
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

// Function to save current user to localStorage
function saveCurrentUser() {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
}

// Function to save auth token to localStorage
function saveAuthToken() {
    if (authToken) {
        localStorage.setItem('authToken', authToken);
    } else {
        localStorage.removeItem('authToken');
    }
}

// Function to register a new user
function registerUser(username, email, password, firstName, lastName) {
    // Check if username or email already exists
    const existingUser = users.find(user => user.username === username || user.email === email);
    if (existingUser) {
        throw new Error('Username or email already exists');
    }
    
    // Create new user
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        username,
        email,
        password, // In a real app, this would be hashed
        firstName,
        lastName,
        bio: ""
    };
    
    users.push(newUser);
    saveUsers();
    
    return newUser;
}

// Function to login user
function loginUser(identifier, password) {
    // Find user by username or email
    const user = users.find(u => u.username === identifier || u.email === identifier);
    
    if (!user) {
        throw new Error('User not found');
    }
    
    if (user.password !== password) {
        throw new Error('Invalid password');
    }
    
    // Set current user
    currentUser = user;
    saveCurrentUser();
    
    // Generate and save auth token
    authToken = generateToken();
    saveAuthToken();
    
    return { user, token: authToken };
}

// Function to logout user
function logoutUser() {
    currentUser = null;
    authToken = null;
    saveCurrentUser();
    saveAuthToken();
}

// Function to check if user is authenticated
function isAuthenticated() {
    return !!currentUser && !!authToken;
}

// Function to get current user
function getCurrentUser() {
    return currentUser;
}

// Function to update user profile
function updateUserProfile(firstName, lastName, email, bio) {
    if (!currentUser) {
        throw new Error('No user logged in');
    }
    
    // Check if email is already used by another user
    const emailUser = users.find(u => u.email === email && u.id !== currentUser.id);
    if (emailUser) {
        throw new Error('Email already used by another user');
    }
    
    // Update current user
    currentUser.firstName = firstName;
    currentUser.lastName = lastName;
    currentUser.email = email;
    currentUser.bio = bio;
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
        saveUsers();
    }
    
    saveCurrentUser();
    
    return currentUser;
}

// Function to check if auth token is valid (simplified)
function isTokenValid() {
    // In a real app, this would check token expiration
    return !!authToken;
}

// Function to initialize auth state
function initAuth() {
    // Check if we have a stored token
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
        authToken = storedToken;
    }
    
    // Check if we have a stored user
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    if (storedUser) {
        currentUser = storedUser;
    }
    
    // If we have a token but no user, or vice versa, clear both
    if ((authToken && !currentUser) || (!authToken && currentUser)) {
        logoutUser();
    }
}

// Function to register for an event
function registerForEvent(eventId, name, email, attendees, requirements) {
    if (!currentUser) {
        throw new Error('No user logged in');
    }
    
    // Check if user is already registered for this event
    if (currentUser.registeredEvents && currentUser.registeredEvents.includes(eventId)) {
        throw new Error('Already registered for this event');
    }
    
    // Add event to user's registered events
    if (!currentUser.registeredEvents) {
        currentUser.registeredEvents = [];
    }
    currentUser.registeredEvents.push(eventId);
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
        saveUsers();
    }
    
    saveCurrentUser();
    
    // In a real application, we would also store registration details
    // For this demo, we'll just return success
    return { success: true, message: 'Successfully registered for event' };
}

// Function to get user's registered events
function getUserRegisteredEvents() {
    if (!currentUser) {
        return [];
    }
    
    return currentUser.registeredEvents || [];
}

// Function to cancel event registration
function cancelEventRegistration(eventId) {
    if (!currentUser) {
        throw new Error('No user logged in');
    }
    
    // Remove event from user's registered events
    if (currentUser.registeredEvents) {
        const eventIndex = currentUser.registeredEvents.indexOf(eventId);
        if (eventIndex !== -1) {
            currentUser.registeredEvents.splice(eventIndex, 1);
        }
    }
    
    // Update user in users array
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...currentUser };
        saveUsers();
    }
    
    saveCurrentUser();
    
    return { success: true, message: 'Registration cancelled successfully' };
}

// Export functions
window.auth = {
    registerUser,
    loginUser,
    logoutUser,
    isAuthenticated,
    getCurrentUser,
    updateUserProfile,
    registerForEvent,
    getUserRegisteredEvents,
    cancelEventRegistration,
    isTokenValid,
    initAuth
};

// Initialize auth state when script loads
initAuth();