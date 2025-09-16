// ---------------------------------------------
// Highlight active page in navbar
// ---------------------------------------------
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});

// ---------------------------------------------
// Mobile menu toggle
// ---------------------------------------------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// ---------------------------------------------
// Reveal-on-scroll
// ---------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // only reveal once
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }
});

// ---------------------------------------------
// Chatbot modal (open/close)
// ---------------------------------------------
const openChatBtn = document.getElementById('open-chat');
const chatModal = document.getElementById('chat-modal');
const closeChatBtn = document.getElementById('close-chat');
const chatForm = document.getElementById('chat-form');
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');

if (openChatBtn && chatModal) {
  openChatBtn.addEventListener('click', () => {
    chatModal.classList.add('show');
    chatModal.setAttribute('aria-hidden', 'false');
    chatInput && chatInput.focus();
  });
  closeChatBtn && closeChatBtn.addEventListener('click', () => {
    chatModal.classList.remove('show');
    chatModal.setAttribute('aria-hidden', 'true');
  });
}

// ---------------------------------------------
// Doubt Exchange - Add new doubts + upvote (with localStorage)
// ---------------------------------------------
const doubtForm = document.getElementById('doubt-form');
const doubtInput = document.getElementById('doubt-input');
const doubtList = document.getElementById('doubt-list');

// Load saved doubts
document.addEventListener('DOMContentLoaded', () => {
  if (doubtList) {
    const savedDoubts = JSON.parse(localStorage.getItem('doubts')) || [];
    savedDoubts.forEach(d => renderDoubt(d.question, d.answer, d.upvotes));
  }
});

function renderDoubt(question, answer, upvotes = 0) {
  const card = document.createElement('div');
  card.className = 'doubt-card';
  card.innerHTML = `
    <p class="question"><strong>Q:</strong> ${question}</p>
    <p class="answer"><strong>A:</strong> ${answer || "(Waiting for peers to answer...)"}</p>
    <button class="upvote"><i class="fas fa-thumbs-up"></i> <span>${upvotes}</span></button>
  `;

  const upvoteBtn = card.querySelector('.upvote');
  const span = upvoteBtn.querySelector('span');
  upvoteBtn.addEventListener('click', () => {
    span.textContent = parseInt(span.textContent) + 1;
    saveDoubts();
  });

  doubtList.prepend(card);
  saveDoubts();
}

function saveDoubts() {
  const allCards = [...document.querySelectorAll('.doubt-card')].map(card => {
    return {
      question: card.querySelector('.question').textContent.replace("Q:", "").trim(),
      answer: card.querySelector('.answer').textContent.replace("A:", "").trim(),
      upvotes: parseInt(card.querySelector('span').textContent)
    };
  });
  localStorage.setItem('doubts', JSON.stringify(allCards));
}

if (doubtForm && doubtInput && doubtList) {
  doubtForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = doubtInput.value.trim();
    if (!text) return;
    renderDoubt(text, "(Waiting for peers to answer...)", 0);
    doubtInput.value = '';
  });
}

// ---------------------------------------------
// Dashboard Charts (dynamic demo data)
// ---------------------------------------------
const progressCtx = document.getElementById('progressChart');
if (progressCtx) {
  const progressData = [
    60 + Math.floor(Math.random() * 20),
    65 + Math.floor(Math.random() * 20),
    70 + Math.floor(Math.random() * 20),
    75 + Math.floor(Math.random() * 20)
  ];

  new Chart(progressCtx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{
        label: 'Average Score (%)',
        data: progressData,
        borderColor: '#004aad',
        backgroundColor: 'rgba(0,74,173,0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

const engagementCtx = document.getElementById('engagementChart');
if (engagementCtx) {
  const engagementData = [
    Math.floor(Math.random() * 15) + 5,
    Math.floor(Math.random() * 15) + 5,
    Math.floor(Math.random() * 15) + 5,
    Math.floor(Math.random() * 15) + 5
  ];

  new Chart(engagementCtx, {
    type: 'bar',
    data: {
      labels: ['Math', 'Science', 'History', 'English'],
      datasets: [{
        label: 'Hours Spent',
        data: engagementData,
        backgroundColor: ['#004aad','#0099ff','#66ccff','#99e6ff']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// ---------------------------------------------
// Chatbot (frontend-only demo, no backend)
// ---------------------------------------------
async function sendToBackend(message) {
  const faq = {
    "hello": "Hi there! How can I help you today?",
    "doubt": "You can post doubts in the Doubt Exchange section.",
    "lab": "Virtual Labs help you try experiments digitally!",
    "bye": "Goodbye! Keep learning 🚀"
  };

  const lower = message.toLowerCase();
  return faq[lower] || "🤖 I’m a demo bot. You said: " + message;
}

const chatFormPage = document.getElementById('chat-form');
const chatInputPage = document.getElementById('chat-input');
const chatWindowPage = document.getElementById('chat-window');

if (chatFormPage && chatInputPage && chatWindowPage) {
  chatFormPage.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = chatInputPage.value.trim();
    if (!text) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'user-msg';
    userMsg.textContent = text;
    chatWindowPage.appendChild(userMsg);
    chatWindowPage.scrollTop = chatWindowPage.scrollHeight;
    chatInputPage.value = '';

    const reply = await sendToBackend(text);
    const bot = document.createElement('div');
    bot.className = 'bot-msg';
    bot.textContent = reply;
    chatWindowPage.appendChild(bot);
    chatWindowPage.scrollTop = chatWindowPage.scrollHeight;
  });
}

// ---------------------------------------------
// Sign In / Sign Out demo
// ---------------------------------------------
const signinForm = document.getElementById('signin-form');
const signinLink = document.getElementById('signin-link');
const signoutLink = document.getElementById('signout-link');

if (signinForm) {
  signinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    localStorage.setItem('user', username);
    alert("Signed in as " + username);
    window.location.href = "index.html";
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const user = localStorage.getItem('user');
  if (user) {
    if (signinLink) signinLink.style.display = "none";
    if (signoutLink) signoutLink.style.display = "inline-block";
  }
});

if (signoutLink) {
  signoutLink.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert("Signed out successfully!");
    window.location.href = "index.html";
  });
}
// ---------------------------------------------
// Contact Form Demo (frontend only)
// ---------------------------------------------
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("✅ Thank you! Your message has been received.");
    contactForm.reset();
  });
}
