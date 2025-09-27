// Contact page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  initializeContact();
});

function initializeContact() {
  // Add smooth animations
  const elements = document.querySelectorAll('.contact-method, .faq-item');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });

  // Setup form handling
  setupFormHandling();
}

function setupFormHandling() {
  const form = document.getElementById('contactForm');
  
  form.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  
  // Validate form
  if (!validateForm(data)) {
    return;
  }
  
  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  // Simulate form submission
  setTimeout(() => {
    // Show success message
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    
    // Reset form
    e.target.reset();
    
    // Reset button
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }, 2000);
}

function validateForm(data) {
  const errors = [];
  
  if (!data.firstName.trim()) {
    errors.push('First name is required');
  }
  
  if (!data.lastName.trim()) {
    errors.push('Last name is required');
  }
  
  if (!data.email.trim()) {
    errors.push('Email is required');
  } else if (!isValidEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  if (!data.subject) {
    errors.push('Please select a subject');
  }
  
  if (!data.message.trim()) {
    errors.push('Message is required');
  }
  
  if (errors.length > 0) {
    alert('Please fix the following errors:\n\n' + errors.join('\n'));
    return false;
  }
  
  return true;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function toggleFAQ(element) {
  const faqItem = element.parentElement;
  const isActive = faqItem.classList.contains('active');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add('active');
  }
}

function toggleUserMenu() {
  // Simple user menu toggle (can be expanded)
  const menu = document.createElement('div');
  menu.className = 'user-menu-dropdown';
  menu.innerHTML = `
    <div class="menu-item" onclick="window.location.href='profile.html'">Profile</div>
    <div class="menu-item" onclick="window.location.href='settings.html'">Settings</div>
    <div class="menu-item" onclick="logout()">Logout</div>
  `;
  
  // Remove existing menu if any
  const existingMenu = document.querySelector('.user-menu-dropdown');
  if (existingMenu) {
    existingMenu.remove();
    return;
  }
  
  // Position and show menu
  const avatar = document.querySelector('.user-avatar');
  const rect = avatar.getBoundingClientRect();
  menu.style.position = 'fixed';
  menu.style.top = rect.bottom + 'px';
  menu.style.right = '2rem';
  menu.style.background = 'var(--bg-card)';
  menu.style.border = '1px solid var(--border)';
  menu.style.borderRadius = '12px';
  menu.style.padding = '0.5rem';
  menu.style.zIndex = '1000';
  menu.style.minWidth = '150px';
  menu.style.boxShadow = 'var(--shadow)';
  
  document.body.appendChild(menu);
  
  // Close menu when clicking outside
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target) && e.target !== avatar) {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 100);
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'index.html';
  }
}

// Add parallax effect to floating elements
document.addEventListener('mousemove', (e) => {
  const mouseX = (e.clientX / window.innerWidth) * 100;
  const mouseY = (e.clientY / window.innerHeight) * 100;
  
  document.querySelectorAll('.chart-float').forEach((el, index) => {
    const speed = 0.02 + (index * 0.01);
    const x = (mouseX - 50) * speed;
    const y = (mouseY - 50) * speed;
    el.style.transform += ` translate(${x}px, ${y}px)`;
  });
});
