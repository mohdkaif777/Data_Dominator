// Authentication JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Hide loading screen
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hidden');
  }, 1000);

  initializeAuth();
});

function initializeAuth() {
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');
  
  // Tab switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show corresponding form
      forms.forEach(form => {
        form.classList.remove('active');
        if (form.id === targetTab + 'Form') {
          form.classList.add('active');
        }
      });
      
      clearMessages();
    });
  });

  // Password toggles
  document.querySelectorAll('.password-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const targetId = toggle.dataset.target;
      const input = document.getElementById(targetId);
      
      if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
      } else {
        input.type = 'password';
        toggle.textContent = '👁️';
      }
    });
  });

  // Password strength meter
  const passwordInput = document.getElementById('signupPassword');
  const strengthMeter = document.getElementById('strengthMeter');
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');

  passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    if (password.length === 0) {
      strengthMeter.style.display = 'none';
      return;
    }
    
    strengthMeter.style.display = 'block';
    const strength = calculatePasswordStrength(password);
    updateStrengthMeter(strength);
  });

  // Demo credentials
  document.getElementById('demoCredentials').addEventListener('click', () => {
    document.getElementById('signinEmail').value = 'demo@datasnap.com';
    document.getElementById('signinPassword').value = 'demo123';
    
    // Switch to signin tab
    document.querySelector('[data-tab="signin"]').click();
    
    // Add visual feedback
    const demoEl = document.getElementById('demoCredentials');
    demoEl.style.background = 'rgba(99, 102, 241, 0.2)';
    setTimeout(() => {
      demoEl.style.background = 'rgba(99, 102, 241, 0.1)';
    }, 500);
  });

  // Form submissions
  document.getElementById('signinForm').addEventListener('submit', handleSignIn);
  document.getElementById('signupForm').addEventListener('submit', handleSignUp);

  // Guest access
  document.getElementById('guestAccess').addEventListener('click', (e) => {
    e.preventDefault();
    showMessage('signinMessage', 'Redirecting to guest dashboard...', 'success');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  });
}

function calculatePasswordStrength(password) {
  let score = 0;
  
  // Length checks
  if (password.length >= 8) score += 25;
  if (password.length >= 12) score += 10;
  
  // Character variety
  if (/[a-z]/.test(password)) score += 20;
  if (/[A-Z]/.test(password)) score += 20;
  if (/[0-9]/.test(password)) score += 15;
  if (/[^a-zA-Z0-9]/.test(password)) score += 10;
  
  return Math.min(100, score);
}

function updateStrengthMeter(strength) {
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');
  
  strengthFill.style.width = `${strength}%`;
  
  if (strength < 30) {
    strengthFill.style.background = 'linear-gradient(90deg, #ef4444, #f87171)';
    strengthText.textContent = 'Weak password';
    strengthText.style.color = '#ef4444';
  } else if (strength < 50) {
    strengthFill.style.background = 'linear-gradient(90deg, #f59e0b, #fbbf24)';
    strengthText.textContent = 'Fair password';
    strengthText.style.color = '#f59e0b';
  } else if (strength < 75) {
    strengthFill.style.background = 'linear-gradient(90deg, #3b82f6, #60a5fa)';
    strengthText.textContent = 'Good password';
    strengthText.style.color = '#3b82f6';
  } else {
    strengthFill.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
    strengthText.textContent = 'Strong password';
    strengthText.style.color = '#10b981';
  }
}

function showMessage(elementId, message, type = 'error') {
  const messageEl = document.getElementById(elementId);
  messageEl.textContent = message;
  messageEl.className = `form-message show ${type}`;
  
  // Auto-hide after 5 seconds for errors
  if (type === 'error') {
    setTimeout(() => {
      messageEl.classList.remove('show');
    }, 5000);
  }
}

function clearMessages() {
  document.querySelectorAll('.form-message').forEach(el => {
    el.classList.remove('show');
  });
}

function setButtonLoading(button, loading) {
  const btnText = button.querySelector('.btn-text');
  if (loading) {
    button.classList.add('loading');
    button.disabled = true;
    btnText.style.opacity = '0';
  } else {
    button.classList.remove('loading');
    button.disabled = false;
    btnText.style.opacity = '1';
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateUsername(username) {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

function validateName(name) {
  return /^[a-zA-Z\s]{2,30}$/.test(name.trim());
}

// API simulation
async function apiCall(endpoint, data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (endpoint === 'signin') {
        if ((data.email === 'demo@datasnap.com' && data.password === 'demo123') ||
            (data.email === 'user@example.com' && data.password === 'password123')) {
          resolve({
            success: true,
            message: 'Welcome back! Redirecting to your dashboard...',
            user: { email: data.email, name: 'Demo User' }
          });
        } else {
          reject({
            success: false,
            message: 'Invalid email or password. Please try again.'
          });
        }
      } else if (endpoint === 'signup') {
        if (data.email === 'test@example.com') {
          reject({
            success: false,
            message: 'Email already registered. Try signing in instead.'
          });
        } else if (data.username === 'admin') {
          reject({
            success: false,
            message: 'Username not available. Please choose another.'
          });
        } else {
          resolve({
            success: true,
            message: 'Account created successfully! Welcome to DataSnap.',
            user: { email: data.email, username: data.username }
          });
        }
      }
    }, 1000 + Math.random() * 1000);
  });
}

async function handleSignIn(e) {
  e.preventDefault();
  
  const email = document.getElementById('signinEmail').value.trim();
  const password = document.getElementById('signinPassword').value;
  const button = document.getElementById('signinBtn');

  clearMessages();

  // Validation
  if (!validateEmail(email)) {
    showMessage('signinMessage', 'Please enter a valid email address.');
    return;
  }
  
  if (password.length < 6) {
    showMessage('signinMessage', 'Password is too short.');
    return;
  }

  setButtonLoading(button, true);

  try {
    const response = await apiCall('signin', { email, password });
    showMessage('signinMessage', response.message, 'success');
    
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
    
  } catch (error) {
    showMessage('signinMessage', error.message);
    setButtonLoading(button, false);
  }
}

async function handleSignUp(e) {
  e.preventDefault();
  
  const firstName = document.getElementById('signupFirstName').value.trim();
  const lastName = document.getElementById('signupLastName').value.trim();
  const username = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const company = document.getElementById('signupCompany').value.trim();
  const role = document.getElementById('signupRole').value;
  const button = document.getElementById('signupBtn');

  clearMessages();

  // Validation
  if (!validateName(firstName)) {
    showMessage('signupMessage', 'First name must be 2-30 characters, letters only.');
    return;
  }
  
  if (!validateName(lastName)) {
    showMessage('signupMessage', 'Last name must be 2-30 characters, letters only.');
    return;
  }
  
  if (!validateUsername(username)) {
    showMessage('signupMessage', 'Username must be 3-20 characters: letters, numbers, and underscores only.');
    return;
  }
  
  if (!validateEmail(email)) {
    showMessage('signupMessage', 'Please enter a valid email address.');
    return;
  }
  
  if (password.length < 8) {
    showMessage('signupMessage', 'Password must be at least 8 characters long.');
    return;
  }
  
  const strength = calculatePasswordStrength(password);
  if (strength < 40) {
    showMessage('signupMessage', 'Please choose a stronger password.');
    return;
  }

  const userData = {
    firstName, lastName, username, email, password, company, role
  };

  setButtonLoading(button, true);

  try {
    const response = await apiCall('signup', userData);
    showMessage('signupMessage', response.message, 'success');
    
    setTimeout(() => {
      // Switch to signin tab and populate email
      document.querySelector('[data-tab="signin"]').click();
      document.getElementById('signinEmail').value = email;
      showMessage('signinMessage', 'Account created! Please sign in with your credentials.', 'success');
      setButtonLoading(button, false);
    }, 2500);
    
  } catch (error) {
    showMessage('signupMessage', error.message);
    setButtonLoading(button, false);
  }
}

// Enhanced interactions
document.addEventListener('mousemove', (e) => {
  const mouseX = (e.clientX / window.innerWidth) * 100;
  const mouseY = (e.clientY / window.innerHeight) * 100;
  
  // Subtle parallax effect on floating elements
  document.querySelectorAll('.chart-float').forEach((el, index) => {
    const speed = 0.02 + (index * 0.01);
    const x = (mouseX - 50) * speed;
    const y = (mouseY - 50) * speed;
    el.style.transform += ` translate(${x}px, ${y}px)`;
  });
});

// Dynamic background color shifting
let colorShift = 0;
setInterval(() => {
  colorShift = (colorShift + 0.5) % 360;
  const hue = 250 + Math.sin(colorShift * 0.01) * 20;
  document.documentElement.style.setProperty('--primary', `hsl(${hue}, 70%, 60%)`);
}, 100);

// Add smooth scroll reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature, .auth-section').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// Enhanced form input animations
document.querySelectorAll('.form-input').forEach(input => {
  input.addEventListener('focus', function() {
    this.parentNode.style.transform = 'translateY(-2px)';
    this.parentNode.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.15)';
  });
  
  input.addEventListener('blur', function() {
    this.parentNode.style.transform = 'translateY(0)';
    this.parentNode.style.boxShadow = 'none';
  });
});
