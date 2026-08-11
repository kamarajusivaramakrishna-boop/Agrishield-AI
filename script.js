/**
 * Student Hub - Main JavaScript Application
 * Handles interactions, responsive menu, scroll spy, interactive modals, code sandbox & quiz.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initContactForm();
  initScrollSpy();
  initBackToTop();
});

/* ==========================================================================
   1. Header Navigation & Mobile Menu
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   2. Scroll Spy (Active Link Highlight)
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   3. Back To Top Button
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   4. Modal Management & Overlays
   ========================================================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Close modal when clicking outside content box or pressing ESC key
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal(overlay.id);
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      closeModal(modal.id);
    });
  }
});

// Modal triggers for Service Cards
function openStudyModal() {
  openModal('study-modal');
}

function openCodeModal() {
  openModal('code-modal');
}

function openQuizModal() {
  openModal('quiz-modal');
  renderQuizQuestion();
}

/* ==========================================================================
   5. Interactive Coding Practice Sandbox
   ========================================================================== */
const codePresets = {
  reverse: `// Challenge 1: Reverse String
function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log("Input: 'StudentHub'");
console.log("Output: '" + reverseString("StudentHub") + "'");`,

  fibonacci: `// Challenge 2: Fibonacci Sequence
function generateFibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq;
}

console.log("Fibonacci (First 8 Numbers):");
console.log(generateFibonacci(8).join(", "));`,

  primes: `// Challenge 3: Prime Number Checker
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

console.log("Is 17 Prime?", isPrime(17));
console.log("Is 20 Prime?", isPrime(20));`
};

function loadCodePreset(key) {
  const codeInput = document.getElementById('code-input');
  if (codeInput && codePresets[key]) {
    codeInput.value = codePresets[key];
    document.getElementById('console-output').textContent = 'Preset loaded. Click "Run Code" to execute.';
  }
}

function runSandboxCode() {
  const codeInput = document.getElementById('code-input');
  const consoleOutput = document.getElementById('console-output');
  if (!codeInput || !consoleOutput) return;

  const logs = [];
  const originalLog = console.log;

  // Intercept console.log
  console.log = (...args) => {
    logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
  };

  try {
    // Execute string code safely inside Function context
    const run = new Function(codeInput.value);
    run();

    consoleOutput.textContent = logs.length > 0 ? logs.join('\n') : 'Code executed successfully (no console outputs).';
    consoleOutput.style.color = '#a7f3d0';
  } catch (err) {
    consoleOutput.textContent = `Execution Error: ${err.message}`;
    consoleOutput.style.color = '#fca5a5';
  } finally {
    console.log = originalLog;
  }
}

/* ==========================================================================
   6. Interactive Exam Quiz Engine
   ========================================================================== */
const quizQuestions = [
  {
    question: "What is the time complexity of searching in a balanced Binary Search Tree (BST)?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctIndex: 1
  },
  {
    question: "Which HTML element is used to specify the main header for a web document?",
    options: ["<header>", "<h1>", "<head>", "<section>"],
    correctIndex: 0
  },
  {
    question: "What does CSS stand for in web development?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets"
    ],
    correctIndex: 1
  }
];

let currentQuizIndex = 0;
let quizScore = 0;
let answeredCurrent = false;

function renderQuizQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (currentQuizIndex >= quizQuestions.length) {
    // Render Score Summary Card
    container.innerHTML = `
      <div class="text-center">
        <h4 style="font-size: 1.5rem; margin-bottom: 0.5rem;">🎉 Quiz Completed!</h4>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          You scored <strong style="color: var(--primary); font-size: 1.3rem;">${quizScore}</strong> out of <strong>${quizQuestions.length}</strong>!
        </p>
        <button class="btn btn-primary" onclick="restartQuiz()">Try Again ↺</button>
      </div>
    `;
    return;
  }

  const q = quizQuestions[currentQuizIndex];
  answeredCurrent = false;

  container.innerHTML = `
    <div class="quiz-question-card">
      <div style="font-size: 0.85rem; color: var(--secondary); font-weight: 700; margin-bottom: 0.5rem;">
        Question ${currentQuizIndex + 1} of ${quizQuestions.length}
      </div>
      <h4 style="font-size: 1.15rem; margin-bottom: 1rem;">${q.question}</h4>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => `
          <button class="quiz-option-btn" onclick="checkQuizAnswer(${idx}, this)">${opt}</button>
        `).join('')}
      </div>
      <div id="quiz-feedback" style="margin-top: 1rem; min-height: 24px;"></div>
    </div>
  `;
}

function checkQuizAnswer(selectedIdx, btnElement) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const q = quizQuestions[currentQuizIndex];
  const buttons = document.querySelectorAll('.quiz-option-btn');
  const feedback = document.getElementById('quiz-feedback');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add('selected-correct');
    }
  });

  if (selectedIdx === q.correctIndex) {
    quizScore++;
    feedback.innerHTML = `<span style="color: #34d399; font-weight: 600;">✓ Correct! Great job.</span>`;
  } else {
    btnElement.classList.add('selected-wrong');
    feedback.innerHTML = `<span style="color: #f87171; font-weight: 600;">✗ Incorrect. The correct answer was "${q.options[q.correctIndex]}".</span>`;
  }

  setTimeout(() => {
    currentQuizIndex++;
    renderQuizQuestion();
  }, 1800);
}

function restartQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

/* ==========================================================================
   7. Contact Form Validation & Toast Notification
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'name-error');
      isValid = false;
    } else {
      hideError(nameInput, 'name-error');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, 'email-error');
      isValid = false;
    } else {
      hideError(emailInput, 'email-error');
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showError(messageInput, 'message-error');
      isValid = false;
    } else {
      hideError(messageInput, 'message-error');
    }

    if (isValid) {
      const userName = nameInput.value.trim();
      form.reset();
      showToast(`Thank you, ${userName}! Your message has been sent successfully.`);
    }
  });
}

function showError(inputElement, errorId) {
  const parentGroup = inputElement.closest('.form-group');
  if (parentGroup) {
    parentGroup.classList.add('error');
  }
}

function hideError(inputElement, errorId) {
  const parentGroup = inputElement.closest('.form-group');
  if (parentGroup) {
    parentGroup.classList.remove('error');
  }
}

/* ==========================================================================
   8. Toast Notification System
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
