// Visualization JavaScript
let currentChart = null;
let chartData = null;

document.addEventListener('DOMContentLoaded', () => {
  initializeVisualization();
});

function initializeVisualization() {
  // Initialize with sample data
  chartData = generateSampleData();
  
  // Create initial chart
  createChart('bar');
  
  // Add event listeners
  setupEventListeners();
  
  // Add smooth animations
  animateElements();
}

function setupEventListeners() {
  // Chart type buttons
  document.querySelectorAll('.chart-type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-type-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      createChart(btn.dataset.type);
    });
  });
  
  // Control selects
  document.getElementById('xAxisSelect').addEventListener('change', updateChart);
  document.getElementById('yAxisSelect').addEventListener('change', updateChart);
  document.getElementById('colorScheme').addEventListener('change', updateChart);
}

function generateSampleData() {
  return {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Sales',
      data: [12000, 15000, 18000, 16000, 22000, 25000, 28000, 26000, 24000, 20000, 18000, 32000],
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(6, 182, 212, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(14, 165, 233, 0.8)',
        'rgba(236, 72, 153, 0.8)'
      ],
      borderColor: [
        'rgba(99, 102, 241, 1)',
        'rgba(236, 72, 153, 1)',
        'rgba(6, 182, 212, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(139, 92, 246, 1)',
        'rgba(34, 197, 94, 1)',
        'rgba(251, 191, 36, 1)',
        'rgba(168, 85, 247, 1)',
        'rgba(14, 165, 233, 1)',
        'rgba(236, 72, 153, 1)'
      ],
      borderWidth: 2
    }]
  };
}

function createChart(type) {
  const ctx = document.getElementById('mainChart').getContext('2d');
  
  // Destroy existing chart
  if (currentChart) {
    currentChart.destroy();
  }
  
  const config = getChartConfig(type);
  currentChart = new Chart(ctx, config);
  
  // Update chart info
  updateChartInfo(type);
}

function getChartConfig(type) {
  const baseConfig = {
    data: chartData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#ffffff',
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(99, 102, 241, 0.5)',
          borderWidth: 1
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#94a3b8'
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        y: {
          ticks: {
            color: '#94a3b8',
            callback: function(value) {
              return '$' + value.toLocaleString();
            }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  };
  
  switch(type) {
    case 'bar':
      return {
        ...baseConfig,
        type: 'bar'
      };
    case 'line':
      return {
        ...baseConfig,
        type: 'line',
        data: {
          ...chartData,
          datasets: [{
            ...chartData.datasets[0],
            fill: false,
            tension: 0.4,
            pointBackgroundColor: chartData.datasets[0].backgroundColor,
            pointBorderColor: chartData.datasets[0].borderColor,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        }
      };
    case 'pie':
      return {
        ...baseConfig,
        type: 'pie',
        options: {
          ...baseConfig.options,
          scales: {}
        }
      };
    case 'doughnut':
      return {
        ...baseConfig,
        type: 'doughnut',
        options: {
          ...baseConfig.options,
          scales: {}
        }
      };
    case 'scatter':
      return {
        ...baseConfig,
        type: 'scatter',
        data: {
          labels: chartData.labels,
          datasets: [{
            label: 'Sales vs Time',
            data: chartData.datasets[0].data.map((value, index) => ({
              x: index,
              y: value
            })),
            backgroundColor: 'rgba(99, 102, 241, 0.8)',
            borderColor: 'rgba(99, 102, 241, 1)',
            borderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        }
      };
    case 'radar':
      return {
        ...baseConfig,
        type: 'radar',
        data: {
          labels: chartData.labels,
          datasets: [{
            label: 'Sales Performance',
            data: chartData.datasets[0].data,
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            borderColor: 'rgba(99, 102, 241, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(99, 102, 241, 1)',
            pointBorderColor: '#ffffff',
            pointRadius: 4
          }]
        },
        options: {
          ...baseConfig.options,
          scales: {
            r: {
              ticks: {
                color: '#94a3b8',
                callback: function(value) {
                  return '$' + value.toLocaleString();
                }
              },
              grid: {
                color: 'rgba(255, 255, 255, 0.1)'
              }
            }
          }
        }
      };
    default:
      return baseConfig;
  }
}

function updateChart() {
  if (!currentChart) return;
  
  // Update colors based on scheme
  const colorScheme = document.getElementById('colorScheme').value;
  const colors = getColorScheme(colorScheme);
  
  currentChart.data.datasets[0].backgroundColor = colors.background;
  currentChart.data.datasets[0].borderColor = colors.border;
  currentChart.update();
}

function getColorScheme(scheme) {
  const schemes = {
    default: {
      background: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(6, 182, 212, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      border: [
        'rgba(99, 102, 241, 1)',
        'rgba(236, 72, 153, 1)',
        'rgba(6, 182, 212, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(239, 68, 68, 1)'
      ]
    },
    rainbow: {
      background: [
        'rgba(255, 0, 0, 0.8)',
        'rgba(255, 127, 0, 0.8)',
        'rgba(255, 255, 0, 0.8)',
        'rgba(0, 255, 0, 0.8)',
        'rgba(0, 0, 255, 0.8)',
        'rgba(75, 0, 130, 0.8)'
      ],
      border: [
        'rgba(255, 0, 0, 1)',
        'rgba(255, 127, 0, 1)',
        'rgba(255, 255, 0, 1)',
        'rgba(0, 255, 0, 1)',
        'rgba(0, 0, 255, 1)',
        'rgba(75, 0, 130, 1)'
      ]
    },
    monochrome: {
      background: [
        'rgba(255, 255, 255, 0.8)',
        'rgba(200, 200, 200, 0.8)',
        'rgba(150, 150, 150, 0.8)',
        'rgba(100, 100, 100, 0.8)',
        'rgba(50, 50, 50, 0.8)',
        'rgba(0, 0, 0, 0.8)'
      ],
      border: [
        'rgba(255, 255, 255, 1)',
        'rgba(200, 200, 200, 1)',
        'rgba(150, 150, 150, 1)',
        'rgba(100, 100, 100, 1)',
        'rgba(50, 50, 50, 1)',
        'rgba(0, 0, 0, 1)'
      ]
    },
    pastel: {
      background: [
        'rgba(255, 182, 193, 0.8)',
        'rgba(255, 218, 185, 0.8)',
        'rgba(255, 255, 224, 0.8)',
        'rgba(173, 216, 230, 0.8)',
        'rgba(221, 160, 221, 0.8)',
        'rgba(255, 192, 203, 0.8)'
      ],
      border: [
        'rgba(255, 182, 193, 1)',
        'rgba(255, 218, 185, 1)',
        'rgba(255, 255, 224, 1)',
        'rgba(173, 216, 230, 1)',
        'rgba(221, 160, 221, 1)',
        'rgba(255, 192, 203, 1)'
      ]
    }
  };
  
  return schemes[scheme] || schemes.default;
}

function updateChartInfo(type) {
  const titles = {
    bar: 'Sales Performance by Month',
    line: 'Sales Trend Analysis',
    pie: 'Sales Distribution',
    doughnut: 'Sales Breakdown',
    scatter: 'Sales Correlation Analysis',
    radar: 'Sales Performance Radar'
  };
  
  const descriptions = {
    bar: 'Bar chart showing monthly sales performance with clear visual comparison.',
    line: 'Line chart displaying sales trends and growth patterns over time.',
    pie: 'Pie chart illustrating the distribution of sales across different periods.',
    doughnut: 'Doughnut chart providing a focused view of sales distribution.',
    scatter: 'Scatter plot revealing correlations and patterns in sales data.',
    radar: 'Radar chart showing multi-dimensional sales performance metrics.'
  };
  
  document.getElementById('chartTitle').textContent = titles[type];
  document.getElementById('chartDescription').textContent = descriptions[type];
}

function generateAIInsights() {
  const button = event.target;
  const originalText = button.textContent;
  
  button.textContent = '🤖 Analyzing...';
  button.disabled = true;
  
  // Simulate AI processing
  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
    
    // Show success message
    alert('AI insights generated! Check the AI panel for detailed analysis.');
    
    // Auto-open AI panel
    toggleAIPanel();
  }, 2000);
}

function toggleAIPanel() {
  const panel = document.getElementById('aiPanel');
  if (panel.style.display === 'none') {
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth' });
  } else {
    panel.style.display = 'none';
  }
}

function exportChart(format) {
  if (!currentChart) return;
  
  const canvas = document.getElementById('mainChart');
  const url = canvas.toDataURL(`image/${format}`);
  
  const link = document.createElement('a');
  link.download = `datasnap-chart.${format}`;
  link.href = url;
  link.click();
  
  // Show success message
  alert(`Chart exported as ${format.toUpperCase()} successfully!`);
}

function shareChart() {
  // Generate shareable link (in real app, this would create a unique URL)
  const shareUrl = `${window.location.origin}${window.location.pathname}?chart=shared&id=12345`;
  
  // Copy to clipboard
  navigator.clipboard.writeText(shareUrl).then(() => {
    alert('Shareable link copied to clipboard!');
  }).catch(() => {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = shareUrl;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    alert('Shareable link copied to clipboard!');
  });
}

function animateElements() {
  const elements = document.querySelectorAll('.chart-type-btn, .control-group, .ai-controls');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });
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
