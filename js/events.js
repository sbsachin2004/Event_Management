// Mock event data
const events = [
    {
        id: 1,
        title: "Tech Conference 2025",
        date: "2025-09-15",
        time: "10:00 AM - 5:00 PM",
        location: "Convention Center",
        category: "Seminar",
        description: "Annual technology conference featuring industry experts discussing the latest trends in AI, machine learning, and blockchain technology. Network with professionals and learn from keynote speakers.",
        organizer: "Tech Solutions Inc.",
        image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 200,
        registeredCount: 142
    },
    {
        id: 2,
        title: "Summer Music Festival",
        date: "2025-08-22",
        time: "4:00 PM - 11:00 PM",
        location: "Central Park",
        category: "Concert",
        description: "Join us for an evening of live music featuring local and international artists across multiple genres. Food trucks and beverages will be available.",
        organizer: "City Events Committee",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 500,
        registeredCount: 320
    },
    {
        id: 3,
        title: "Digital Marketing Workshop",
        date: "2025-09-05",
        time: "9:00 AM - 4:00 PM",
        location: "Business Hub",
        category: "Workshop",
        description: "Learn the latest digital marketing strategies from industry professionals. Covering SEO, social media marketing, content creation, and analytics.",
        organizer: "Marketing Pros LLC",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 50,
        registeredCount: 45
    },
    {
        id: 4,
        title: "Art Exhibition Opening",
        date: "2025-08-30",
        time: "6:00 PM - 9:00 PM",
        location: "Downtown Gallery",
        category: "Seminar",
        description: "Opening night for our contemporary art exhibition featuring works from emerging artists. Meet the artists and enjoy refreshments.",
        organizer: "Contemporary Art Society",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 150,
        registeredCount: 87
    },
    {
        id: 5,
        title: "Fitness Bootcamp",
        date: "2025-09-10",
        time: "7:00 AM - 9:00 AM",
        location: "Community Park",
        category: "Workshop",
        description: "High-intensity fitness bootcamp suitable for all fitness levels. Bring water and workout gear. Professional trainers will guide you through exercises.",
        organizer: "FitLife Gym",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 30,
        registeredCount: 28
    },
    {
        id: 6,
        title: "Cooking Masterclass",
        date: "2025-08-25",
        time: "5:00 PM - 8:00 PM",
        location: "Culinary School",
        category: "Workshop",
        description: "Learn to cook authentic Italian cuisine from a professional chef. All ingredients and equipment provided. Recipes to take home included.",
        organizer: "Italian Culinary Institute",
        image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 20,
        registeredCount: 19
    },
    {
        id: 7,
        title: "Photography Workshop",
        date: "2025-09-12",
        time: "10:00 AM - 3:00 PM",
        location: "City Museum",
        category: "Workshop",
        description: "Learn the fundamentals of photography from professional photographers. Covering composition, lighting, and post-processing techniques.",
        organizer: "Creative Lens Studio",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 25,
        registeredCount: 18
    },
    {
        id: 8,
        title: "Business Networking Event",
        date: "2025-08-28",
        time: "6:00 PM - 9:00 PM",
        location: "Grand Hotel",
        category: "Seminar",
        description: "Connect with like-minded professionals in various industries. Speed networking sessions and keynote speakers from successful startups.",
        organizer: "Business Connect Group",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
        capacity: 100,
        registeredCount: 76
    }
];

// Function to get all events
function getAllEvents() {
    return events;
}

// Function to get event by ID
function getEventById(id) {
    return events.find(event => event.id === id);
}

// Function to get events by category
function getEventsByCategory(category) {
    return events.filter(event => event.category === category);
}

// Function to get events by location
function getEventsByLocation(location) {
    return events.filter(event => event.location === location);
}

// Function to search events by title or description
function searchEvents(query) {
    const lowerQuery = query.toLowerCase();
    return events.filter(event => 
        event.title.toLowerCase().includes(lowerQuery) || 
        event.description.toLowerCase().includes(lowerQuery) ||
        event.organizer.toLowerCase().includes(lowerQuery)
    );
}

// Function to get events by date
function getEventsByDate(date) {
    return events.filter(event => event.date === date);
}

// Function to get events within a date range
function getEventsByDateRange(startDate, endDate) {
    return events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate >= new Date(startDate) && eventDate <= new Date(endDate);
    });
}

// Function to get upcoming events
function getUpcomingEvents() {
    const today = new Date();
    return events.filter(event => new Date(event.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Function to get featured events (events with high registration)
function getFeaturedEvents() {
    return events.filter(event => event.registeredCount > event.capacity * 0.7)
        .sort((a, b) => b.registeredCount - a.registeredCount);
}

// Export functions
window.eventsData = {
    getAllEvents,
    getEventById,
    getEventsByCategory,
    getEventsByLocation,
    searchEvents,
    getEventsByDate,
    getEventsByDateRange,
    getUpcomingEvents,
    getFeaturedEvents
};