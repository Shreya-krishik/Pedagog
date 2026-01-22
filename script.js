const header = document.getElementById('mainHeader');
const searchInput = document.getElementById('searchInput');

const placeholders = [
    "Explain zero in tens place – Class 4",
    "Students finish early during group work",
    "FLN activity for mixed-grade class",
    "How to handle distracted students?",
    "Simple fractions explanation for Class 3",
    "Managing multilevel classroom transitions"
];

let placeholderIndex = 0;

function rotatePlaceholder() {
    if (searchInput) {
        searchInput.placeholder = placeholders[placeholderIndex];
        placeholderIndex = (placeholderIndex + 1) % placeholders.length;
    }
}

setInterval(rotatePlaceholder, 3500);

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInElements = document.querySelectorAll('.gap-card, .feature-card, .audience-card, .impact-card, .flow-step');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeInElements.forEach(element => {
    observer.observe(element);
});

const searchBtn = document.querySelector('.btn-search');
if (searchBtn) {
    searchBtn.addEventListener('click', function () {
        const query = searchInput.value.trim();
        if (query) {
            console.log('Search query:', query);
            alert('Search functionality coming soon!\n\nYour query: ' + query);
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

const launchButtons = document.querySelectorAll('.btn-launch, .btn-primary');
launchButtons.forEach(button => {
    if (button.textContent.includes('Launch') || button.textContent.includes('Pilot') || button.textContent.includes('Partner')) {
        button.addEventListener('click', function () {
            alert('Thank you for your interest!\n\nTo schedule a pilot or partnership discussion, please contact:\neducation@classroomconnect.org');
        });
    }
});

// Filter button handling moved to resource filtering section below

document.addEventListener('DOMContentLoaded', function () {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '0';
        setTimeout(() => {
            hero.style.transition = 'opacity 0.8s ease';
            hero.style.opacity = '1';
        }, 100);
    }
});

// === CHATBOT SIMULATION ===

const chatMessages = document.getElementById('chatMessages');
const typingIndicator = document.getElementById('typingIndicator');
const quickButtons = document.querySelectorAll('.quick-btn');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessage');

const responses = {
    "How do I explain fractions to Class 4 students?": "Try using real objects! Divide an apple or chapati into equal parts. Start with halves, then quarters. Have students physically break items and count pieces. Make it hands-on and visual—they'll understand fractions as 'parts of a whole' much faster.",
    "Students are distracted during group work. What should I do?": "Set clear roles for each student (Reader, Writer, Timekeeper). Give a specific task with a time limit. Walk around and ask groups to explain their progress. Keep groups small (3-4 students) and change them regularly to maintain focus.",
    "I need a 5-minute activity for teaching place value": "Try the 'Number Builder' game! Call out a number (e.g., 347). Students use their fingers or draw circles to show hundreds, tens, and ones. Fast learners can build larger numbers while others practice basics. Quick, engaging, and works for multi-grade classes!"
};

// Keyword-based responses for custom input
const keywordResponses = {
    'fraction': "To teach fractions, use visual aids like cutting fruit or paper. Start with halves, then move to quarters and thirds. Hands-on activities work best!",
    'zero': "Explain zero as 'nothing' or 'empty'. Use real examples: 0 apples means no apples. For place value, show how zero holds a place (like in 305).",
    'distract': "For distractions, try: ✓ Clear routines ✓ Engaging activities ✓ Positive reinforcement ✓ Strategic seating ✓ Brain breaks every 15-20 minutes.",
    'group work': "Successful group work needs: assigned roles, clear tasks, time limits, and small groups (3-4 students). Walk around and check progress regularly.",
    'classroom management': "Key strategies: establish clear rules, use positive language, be consistent, build relationships, and create routines. Prevention is better than reaction!",
    'multi-grade': "For multi-grade teaching: use peer tutoring, differentiated tasks, learning stations, and activities that work across levels. Let advanced students help others.",
    'assessment': "Quick assessment ideas: thumbs up/down, exit tickets, mini whiteboards, oral questions, observation checklists. Keep it simple and frequent!",
    'numeracy': "Build numeracy through: counting games, number patterns, real-world math (cooking, shopping), manipulatives, and daily practice with fun activities.",
    'fln': "For FLN (Foundational Literacy & Numeracy): focus on phonics, number sense, hands-on learning, frequent practice, and making it fun and relevant."
};

quickButtons.forEach(button => {
    button.addEventListener('click', function () {
        const question = this.getAttribute('data-question');
        addUserMessage(question);

        setTimeout(() => {
            showTypingIndicator();
            setTimeout(() => {
                hideTypingIndicator();
                addAIMessage(responses[question]);
            }, 1500);
        }, 300);
    });
});

function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-bubble">${text}</div>
        <div class="message-avatar">👤</div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addAIMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-bubble">${text}</div>
    `;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    typingIndicator.style.display = 'flex';
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    typingIndicator.style.display = 'none';
}

function getAIResponse(question) {
    // Check for exact match first
    if (responses[question]) {
        return responses[question];
    }

    // Check for keyword matches
    const lowerQuestion = question.toLowerCase();
    for (const [keyword, response] of Object.entries(keywordResponses)) {
        if (lowerQuestion.includes(keyword)) {
            return response;
        }
    }

    // Default response
    return "That's a great question! Here are some general tips: Focus on student engagement, use hands-on activities, differentiate instruction, and create a positive learning environment. For specific guidance, try asking about classroom management, lesson planning, or specific topics like fractions or numeracy.";
}

// Chat input functionality
if (sendMessageBtn && chatInput) {
    sendMessageBtn.addEventListener('click', function () {
        sendChatMessage();
    });

    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
}

function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addUserMessage(message);
    chatInput.value = '';

    setTimeout(() => {
        showTypingIndicator();
        setTimeout(() => {
            hideTypingIndicator();
            addAIMessage(getAIResponse(message));
        }, 1500);
    }, 300);
}

// === VIDEO MODAL ===

const videoModal = document.getElementById('videoModal');
const openVideoBtn = document.getElementById('openVideoBtn');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const videoIframe = document.getElementById('videoIframe');

// Example YouTube video URL (can be changed)
const videoURL = 'https://www.youtube.com/embed/dQw4w9WgXcQ';

if (openVideoBtn) {
    openVideoBtn.addEventListener('click', function () {
        openModal();
    });
}

if (modalClose) {
    modalClose.addEventListener('click', function () {
        closeModal();
    });
}

if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function () {
        closeModal();
    });
}

// Close modal on ESC key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
        closeModal();
    }
});

function openModal() {
    if (videoModal && videoIframe) {
        videoModal.classList.add('active');
        videoIframe.src = videoURL;
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (videoModal && videoIframe) {
        videoModal.classList.remove('active');
        videoIframe.src = '';
        document.body.style.overflow = '';
    }
}

// === RESOURCE FILTERING ===

const filterButtons = document.querySelectorAll('.filter-btn');
const resourceCards = document.querySelectorAll('.resource-card');

filterButtons.forEach(button => {
    button.addEventListener('click', function () {
        // Remove active from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active to clicked button
        this.classList.add('active');

        const filterText = this.textContent.trim().toLowerCase();

        // Show all if "All Resources" is clicked
        if (filterText.includes('all')) {
            resourceCards.forEach(card => {
                card.style.display = 'block';
            });
            return;
        }

        // Filter cards based on category
        resourceCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const categoryMatch = filterText.includes(category) ||
                (filterText.includes('fln') && category === 'fln') ||
                (filterText.includes('classroom') && category === 'management') ||
                (filterText.includes('concept') && category === 'concepts') ||
                (filterText.includes('multi-grade') && category === 'multi-grade') ||
                (filterText.includes('assessment') && category === 'assessment');

            if (categoryMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// === MOBILE MENU ===

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// === EXISTING CODE ===
