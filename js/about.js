// About page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  initializeAbout();
});

function initializeAbout() {
  // Add smooth animations
  const cards = document.querySelectorAll('.value-card, .team-member, .stat-item');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.8s ease';
    
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 150);
  });

  // Add interactive hover effects
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Animate stats on scroll
  const statNumbers = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumber(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });

  statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element) {
  const text = element.textContent;
  const number = parseInt(text.replace(/[^\d]/g, ''));
  const suffix = text.replace(/[\d]/g, '');
  
  if (isNaN(number)) return;
  
  let current = 0;
  const increment = number / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= number) {
      current = number;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 30);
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
