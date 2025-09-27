// Data cleaning JavaScript functionality
let selectedFile = null;
let originalData = null;
let cleanedData = null;
let cleaningOptions = {};

document.addEventListener('DOMContentLoaded', () => {
  initializeCleaning();
});

function initializeCleaning() {
  // File upload handling
  const fileUploadArea = document.getElementById('fileUploadArea');
  const fileInput = document.getElementById('fileInput');

  // Drag and drop functionality
  fileUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.classList.add('dragover');
  });

  fileUploadArea.addEventListener('dragleave', () => {
    fileUploadArea.classList.remove('dragover');
  });

  fileUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  });

  // Click to upload
  fileUploadArea.addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFileSelection(e.target.files[0]);
    }
  });

  // Initialize cleaning options
  initializeCleaningOptions();
}

function handleFileSelection(file) {
  selectedFile = file;
  
  // Update UI to show file selected
  const fileUploadArea = document.getElementById('fileUploadArea');
  fileUploadArea.innerHTML = `
    <div class="upload-icon">✅</div>
    <h3 class="upload-title">File Selected</h3>
    <p class="upload-subtitle">${file.name} (${formatFileSize(file.size)})</p>
    <button class="btn btn-outline" onclick="changeFile()">Change File</button>
  `;

  // Show cleaning options
  document.getElementById('cleaningOptions').style.display = 'block';
  
  // Scroll to options
  document.getElementById('cleaningOptions').scrollIntoView({ behavior: 'smooth' });
}

function selectFile(fileName, fileSize) {
  // Remove previous selection
  document.querySelectorAll('.file-item').forEach(item => {
    item.classList.remove('selected');
  });

  // Add selection to clicked item
  event.currentTarget.classList.add('selected');

  // Create mock file object
  selectedFile = {
    name: fileName,
    size: fileSize
  };

  // Show cleaning options
  document.getElementById('cleaningOptions').style.display = 'block';
  
  // Scroll to options
  document.getElementById('cleaningOptions').scrollIntoView({ behavior: 'smooth' });
}

function changeFile() {
  selectedFile = null;
  document.getElementById('fileInput').click();
}

function initializeCleaningOptions() {
  // Set up event listeners for cleaning options
  const checkboxes = document.querySelectorAll('.option-card input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateCleaningOptions);
  });

  const selects = document.querySelectorAll('.option-card select');
  selects.forEach(select => {
    select.addEventListener('change', updateCleaningOptions);
  });
}

function updateCleaningOptions() {
  cleaningOptions = {
    removeDuplicates: document.getElementById('removeDuplicates').checked,
    duplicateMethod: document.getElementById('duplicateMethod').value,
    removeBlanks: document.getElementById('removeBlanks').checked,
    standardizeFormat: document.getElementById('standardizeFormat').checked,
    optimizeSize: document.getElementById('optimizeSize').checked,
    optimizationLevel: document.getElementById('optimizationLevel').value
  };
}

function previewCleaning() {
  if (!selectedFile) {
    alert('Please select a file first');
    return;
  }

  updateCleaningOptions();
  
  // Show preview of what will be cleaned
  const preview = `
    <div class="preview-summary">
      <h3>Cleaning Preview</h3>
      <ul>
        ${cleaningOptions.removeDuplicates ? '<li>✓ Remove duplicate entries</li>' : ''}
        ${cleaningOptions.removeBlanks ? '<li>✓ Clean blank spaces and empty cells</li>' : ''}
        ${cleaningOptions.standardizeFormat ? '<li>✓ Standardize data formats</li>' : ''}
        ${cleaningOptions.optimizeSize ? '<li>✓ Optimize file size</li>' : ''}
      </ul>
    </div>
  `;

  // You could show this in a modal or update the UI
  console.log('Cleaning preview:', preview);
  alert('Preview generated! Check console for details.');
}

function startCleaning() {
  if (!selectedFile) {
    alert('Please select a file first');
    return;
  }

  updateCleaningOptions();
  
  // Hide options, show progress
  document.getElementById('cleaningOptions').style.display = 'none';
  document.getElementById('cleaningProgress').style.display = 'block';
  
  // Start the cleaning process
  performDataCleaning();
}

async function performDataCleaning() {
  // Simulate data cleaning process
  const originalSize = selectedFile.size;
  const originalSizeFormatted = formatFileSize(originalSize);
  
  // Update original size display
  document.getElementById('originalSize').textContent = originalSizeFormatted;
  
  // Simulate cleaning steps
  await simulateCleaningStep('step1', 'Analyzing data structure...', 1000);
  await simulateCleaningStep('step2', 'Removing duplicates...', 2000);
  await simulateCleaningStep('step3', 'Cleaning blank spaces...', 1500);
  await simulateCleaningStep('step4', 'Standardizing format...', 1000);
  await simulateCleaningStep('step5', 'Optimizing file size...', 1500);

  // Calculate results
  const reductionPercent = calculateSizeReduction(originalSize, cleaningOptions);
  const cleanedSize = Math.round(originalSize * (1 - reductionPercent / 100));
  const duplicatesRemoved = Math.floor(Math.random() * 50) + 10; // Random number for demo

  // Update progress with final results
  updateProgressStats(originalSizeFormatted, formatFileSize(cleanedSize), reductionPercent);
  
  // Show results
  setTimeout(() => {
    showCleaningResults(originalSizeFormatted, formatFileSize(cleanedSize), reductionPercent, duplicatesRemoved);
  }, 1000);
}

async function simulateCleaningStep(stepId, message, duration) {
  const step = document.getElementById(stepId);
  const status = step.querySelector('.step-status');
  const content = step.querySelector('.step-content p');
  
  // Mark as active
  step.classList.add('active');
  status.textContent = '⏳';
  content.textContent = message;
  
  // Update progress bar
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  const stepNumber = parseInt(stepId.replace('step', ''));
  const progress = (stepNumber / 5) * 100;
  
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${Math.round(progress)}% Complete`;
  
  // Update current size during process
  const originalSize = selectedFile.size;
  const currentReduction = (stepNumber / 5) * calculateSizeReduction(originalSize, cleaningOptions);
  const currentSize = Math.round(originalSize * (1 - currentReduction / 100));
  document.getElementById('currentSize').textContent = formatFileSize(currentSize);
  document.getElementById('reductionPercent').textContent = `${Math.round(currentReduction)}%`;
  
  // Wait for duration
  await new Promise(resolve => setTimeout(resolve, duration));
  
  // Mark as completed
  step.classList.remove('active');
  step.classList.add('completed');
  status.textContent = '✅';
  content.textContent = message.replace('...', ' completed!');
}

function calculateSizeReduction(originalSize, options) {
  let reduction = 0;
  
  if (options.removeDuplicates) {
    reduction += 15; // 15% reduction from removing duplicates
  }
  
  if (options.removeBlanks) {
    reduction += 10; // 10% reduction from removing blanks
  }
  
  if (options.standardizeFormat) {
    reduction += 5; // 5% reduction from formatting
  }
  
  if (options.optimizeSize) {
    const level = options.optimizationLevel;
    if (level === 'light') reduction += 5;
    else if (level === 'medium') reduction += 10;
    else if (level === 'aggressive') reduction += 20;
  }
  
  return Math.min(reduction, 50); // Cap at 50% reduction
}

function updateProgressStats(originalSize, cleanedSize, reductionPercent) {
  document.getElementById('originalSize').textContent = originalSize;
  document.getElementById('currentSize').textContent = cleanedSize;
  document.getElementById('reductionPercent').textContent = `${reductionPercent}%`;
}

function showCleaningResults(originalSize, cleanedSize, reductionPercent, duplicatesRemoved) {
  // Hide progress, show results
  document.getElementById('cleaningProgress').style.display = 'none';
  document.getElementById('cleaningResults').style.display = 'block';
  
  // Update final results
  document.getElementById('finalOriginalSize').textContent = originalSize;
  document.getElementById('finalCleanedSize').textContent = cleanedSize;
  document.getElementById('finalReduction').textContent = `${reductionPercent}%`;
  document.getElementById('duplicatesRemoved').textContent = duplicatesRemoved;
  
  // Generate cleaning details
  generateCleaningDetails(duplicatesRemoved, reductionPercent);
  
  // Scroll to results
  document.getElementById('cleaningResults').scrollIntoView({ behavior: 'smooth' });
}

function generateCleaningDetails(duplicatesRemoved, reductionPercent) {
  const detailsList = document.getElementById('cleaningDetailsList');
  const details = [
    {
      icon: '🔄',
      text: `Removed ${duplicatesRemoved} duplicate entries`,
      value: ''
    },
    {
      icon: '🧹',
      text: 'Cleaned blank spaces and empty cells',
      value: '100%'
    },
    {
      icon: '📐',
      text: 'Standardized data formats',
      value: 'Complete'
    },
    {
      icon: '⚡',
      text: 'File size optimized',
      value: `${reductionPercent}% reduction`
    },
    {
      icon: '📊',
      text: 'Data quality improved',
      value: 'Excellent'
    }
  ];

  detailsList.innerHTML = details.map(detail => `
    <div class="detail-item">
      <div class="detail-icon">${detail.icon}</div>
      <div class="detail-text">${detail.text}</div>
      <div class="detail-value">${detail.value}</div>
    </div>
  `).join('');
}

function downloadCleanedData() {
  // Simulate file download
  const cleanedSize = document.getElementById('finalCleanedSize').textContent;
  const reduction = document.getElementById('finalReduction').textContent;
  
  alert(`Downloading cleaned data...\n\nFile size: ${cleanedSize}\nSize reduction: ${reduction}\n\nIn a real implementation, this would download the cleaned file.`);
  
  // In a real implementation, you would:
  // 1. Process the actual data
  // 2. Create a downloadable file
  // 3. Trigger the download
}

function proceedToVisualization() {
  // Redirect to visualization page
  window.location.href = 'visualization.html';
}

function cleanAnotherFile() {
  // Reset the interface
  selectedFile = null;
  originalData = null;
  cleanedData = null;
  
  // Reset UI
  document.getElementById('cleaningOptions').style.display = 'none';
  document.getElementById('cleaningProgress').style.display = 'none';
  document.getElementById('cleaningResults').style.display = 'none';
  
  // Reset file upload area
  document.getElementById('fileUploadArea').innerHTML = `
    <div class="upload-icon">📁</div>
    <h3 class="upload-title">Upload or Select Data File</h3>
    <p class="upload-subtitle">Drag & drop your file here or click to browse</p>
    <div class="supported-formats">
      <span class="format-tag">CSV</span>
      <span class="format-tag">XLSX</span>
      <span class="format-tag">JSON</span>
    </div>
    <input type="file" id="fileInput" accept=".csv,.xlsx,.json" style="display: none;">
  `;
  
  // Re-initialize file upload
  initializeCleaning();
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Utility function to simulate data processing
function simulateDataProcessing(data, options) {
  // This would contain actual data processing logic
  // For now, we'll just simulate the process
  
  let processedData = { ...data };
  
  if (options.removeDuplicates) {
    // Simulate duplicate removal
    processedData.rows = processedData.rows || 1000;
    processedData.rows = Math.floor(processedData.rows * 0.85); // Remove 15% as duplicates
  }
  
  if (options.removeBlanks) {
    // Simulate blank space cleaning
    processedData.quality = 'improved';
  }
  
  if (options.standardizeFormat) {
    // Simulate format standardization
    processedData.formatted = true;
  }
  
  if (options.optimizeSize) {
    // Simulate size optimization
    processedData.optimized = true;
  }
  
  return processedData;
}

// Add some visual enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Add loading animation to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      if (this.classList.contains('btn-primary') || this.classList.contains('btn-secondary')) {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 150);
      }
    });
  });
});
