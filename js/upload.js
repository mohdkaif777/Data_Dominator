// Upload page JavaScript
document.addEventListener('DOMContentLoaded', () => {
  initializeUpload();
});

function initializeUpload() {
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  
  // Click to upload
  uploadArea.addEventListener('click', () => {
    fileInput.click();
  });
  
  // File input change
  fileInput.addEventListener('change', handleFileSelect);
  
  // Drag and drop
  uploadArea.addEventListener('dragover', handleDragOver);
  uploadArea.addEventListener('dragleave', handleDragLeave);
  uploadArea.addEventListener('drop', handleDrop);
  
  // Prevent default drag behaviors
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadArea.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });
}

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

function handleDragOver(e) {
  document.getElementById('uploadArea').classList.add('dragover');
}

function handleDragLeave(e) {
  document.getElementById('uploadArea').classList.remove('dragover');
}

function handleDrop(e) {
  const uploadArea = document.getElementById('uploadArea');
  uploadArea.classList.remove('dragover');
  
  const files = e.dataTransfer.files;
  handleFiles(files);
}

function handleFileSelect(e) {
  const files = e.target.files;
  handleFiles(files);
}

function handleFiles(files) {
  if (files.length === 0) return;
  
  // Validate file types
  const validTypes = ['.csv', '.pdf', '.xlsx'];
  const invalidFiles = [];
  
  Array.from(files).forEach(file => {
    const extension = '.' + file.name.split('.').pop().toLowerCase();
    if (!validTypes.includes(extension)) {
      invalidFiles.push(file.name);
    }
  });
  
  if (invalidFiles.length > 0) {
    alert(`Invalid file types: ${invalidFiles.join(', ')}\n\nSupported formats: CSV, PDF, XLSX`);
    return;
  }
  
  // Start upload process
  uploadFiles(Array.from(files));
}

async function uploadFiles(files) {
  const uploadArea = document.getElementById('uploadArea');
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadResults = document.getElementById('uploadResults');
  
  // Show progress
  uploadArea.style.display = 'none';
  uploadProgress.style.display = 'block';
  
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  
  // Simulate upload progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 20;
    if (progress > 100) progress = 100;
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Uploading... ${Math.round(progress)}%`;
    
    if (progress >= 100) {
      clearInterval(interval);
      showUploadResults(files);
    }
  }, 200);
}

function showUploadResults(files) {
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadResults = document.getElementById('uploadResults');
  const fileList = document.getElementById('fileList');
  
  uploadProgress.style.display = 'none';
  uploadResults.style.display = 'block';
  
  // Display uploaded files
  fileList.innerHTML = '';
  files.forEach(file => {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    
    const extension = file.name.split('.').pop().toLowerCase();
    const icon = getFileIcon(extension);
    
    fileItem.innerHTML = `
      <div class="file-icon">${icon}</div>
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${formatFileSize(file.size)}</div>
      </div>
      <div class="file-status success">Ready</div>
    `;
    
    fileList.appendChild(fileItem);
  });
}

function getFileIcon(extension) {
  const icons = {
    'csv': '📊',
    'pdf': '📄',
    'xlsx': '📈'
  };
  return icons[extension] || '📁';
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function processData() {
  // Show processing animation
  const button = event.target;
  const originalText = button.textContent;
  button.textContent = 'Processing...';
  button.disabled = true;
  
  // Simulate processing
  setTimeout(() => {
    alert('Data processed successfully! Redirecting to visualization page...');
    window.location.href = 'visualization.html';
  }, 2000);
}

function resetUpload() {
  const uploadArea = document.getElementById('uploadArea');
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadResults = document.getElementById('uploadResults');
  const fileInput = document.getElementById('fileInput');
  
  uploadArea.style.display = 'block';
  uploadProgress.style.display = 'none';
  uploadResults.style.display = 'none';
  fileInput.value = '';
}

function loadSampleData(type) {
  const sampleData = {
    sales: {
      name: 'Sales Performance Data',
      rows: 1200,
      columns: 12,
      description: 'Monthly sales data with regional breakdown'
    },
    financial: {
      name: 'Financial Metrics Data',
      rows: 800,
      columns: 15,
      description: 'Quarterly financial KPIs and metrics'
    },
    marketing: {
      name: 'Marketing Campaign Data',
      rows: 2500,
      columns: 8,
      description: 'Campaign performance and engagement metrics'
    }
  };
  
  const data = sampleData[type];
  if (!data) return;
  
  // Simulate loading sample data
  const uploadArea = document.getElementById('uploadArea');
  const uploadResults = document.getElementById('uploadResults');
  const fileList = document.getElementById('fileList');
  
  uploadArea.style.display = 'none';
  uploadResults.style.display = 'block';
  
  fileList.innerHTML = `
    <div class="file-item">
      <div class="file-icon">📊</div>
      <div class="file-info">
        <div class="file-name">${data.name}.csv</div>
        <div class="file-size">${data.rows} rows • ${data.columns} columns</div>
      </div>
      <div class="file-status success">Sample Data</div>
    </div>
  `;
  
  // Show info about sample data
  setTimeout(() => {
    alert(`Sample ${type} data loaded!\n\nThis dataset contains ${data.rows} rows and ${data.columns} columns of ${data.description.toLowerCase()}.`);
  }, 500);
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
