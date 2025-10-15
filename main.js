// --- DOM Elements ---
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileList = document.getElementById('file-list');
const startIngestionBtn = document.getElementById('start-ingestion-btn');
const connectionStatusIndicator = document.getElementById('connection-status-indicator');
const connectionStatusText = document.getElementById('connection-status-text');
const progressBar = document.getElementById('progress-bar');
const progressPercentage = document.getElementById('progress-percentage');
const pipelineStatus = document.getElementById('pipeline-status');
const progressContainer = document.getElementById('progress-container');
const placeholderLi = document.getElementById('placeholder-li'); 
const uploadSpinner = document.getElementById('upload-spinner');

let uploadedFiles = [];

// --- 1. Connection Status Simulation ---
function checkConnection() {
    connectionStatusText.textContent = 'Checking Server Connection...';
    connectionStatusIndicator.classList.add('bg-yellow-50', 'border-yellow-400');
    connectionStatusText.classList.remove('text-indigo-600', 'text-green-600', 'text-red-600');
    connectionStatusText.classList.add('text-yellow-700');
    
    setTimeout(() => {
        connectionStatusText.textContent = 'MongoDB & ChromaDB Connected';
        connectionStatusIndicator.classList.remove('bg-yellow-50', 'border-yellow-400');
        connectionStatusIndicator.classList.add('bg-green-50', 'border-green-400');
        connectionStatusText.classList.remove('text-yellow-700');
        connectionStatusText.classList.add('text-green-600');
    }, 1500);
}

// --- Validation Function (Simplified) ---
function validateIngestionReadiness() {
    // Button is enabled if at least one file is present.
    if (uploadedFiles.length > 0) {
        startIngestionBtn.disabled = false;
    } else {
        startIngestionBtn.disabled = true;
    }
}

// --- 2. File Handling (Drag & Drop) - SIMPLIFIED FOR NO CATEGORIZATION ---
function handleFiles(files) {
    if (files.length === 0) return;

    // Remove the placeholder if it exists
    const currentPlaceholder = document.getElementById('placeholder-li');
    if (currentPlaceholder) currentPlaceholder.remove();

    // Reset and merge new files
    uploadedFiles = Array.from(files); // Just store the file objects
    
    fileList.innerHTML = '';
    
    uploadedFiles.forEach((file) => {
        const listItem = document.createElement('li');
        listItem.classList.add('p-3', 'rounded-lg', 'border', 'border-gray-100', 'bg-gray-50');
        
        // Displaying only file name and size (No categories/dropdowns)
        listItem.innerHTML = `
            <div class="flex justify-between items-center text-sm">
                <span class="font-medium text-gray-700">${file.name}</span>
                <span class="text-xs text-gray-500">${(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
            <div class="mt-1 text-xs text-gray-400">
                Type: ${file.type || 'Unknown'} (Processing pipeline will auto-detect structure)
            </div>
        `;
        fileList.appendChild(listItem);
    });

    validateIngestionReadiness(); // Enable button immediately
}

// Event Listeners for Drag & Drop
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});


// --- 3. Ingestion Progress Tracker Simulation ---
startIngestionBtn.addEventListener('click', () => {
    if (uploadedFiles.length === 0 || startIngestionBtn.disabled) return;

    startIngestionBtn.disabled = true;
    progressContainer.classList.remove('hidden');
    uploadSpinner.classList.remove('hidden');
    progressBar.classList.remove('bg-green-500');
    progressBar.classList.add('bg-indigo-500'); // Reset color

    const pipeline = [
        { status: 'Phase 1: Uploading to Secure Buffer...', target: 20, duration: 1000 },
        { status: 'Phase 2: Translation/Transcription in Progress (Auto-Detecting Structure)...', target: 45, duration: 2000 },
        { status: 'Phase 3: Extraction & Metadata Chunking...', target: 75, duration: 3000 },
        { status: 'Phase 4: Vector Embedding & DB Storage...', target: 100, duration: 2000 }
    ];

    let currentProgress = 0;
    let phaseIndex = 0;

    function updateProgress() {
        if (phaseIndex >= pipeline.length) {
            pipelineStatus.textContent = 'Ingestion Complete! Knowledge Base Updated.';
            progressBar.classList.remove('bg-indigo-500');
            progressBar.classList.add('bg-green-500'); 
            uploadSpinner.classList.add('hidden');
            return;
        }

        const phase = pipeline[phaseIndex];
        pipelineStatus.textContent = phase.status;

        const interval = setInterval(() => {
            if (currentProgress >= phase.target) {
                clearInterval(interval);
                phaseIndex++;
                setTimeout(updateProgress, 500); 
            } else {
                currentProgress++;
                progressBar.style.width = `${currentProgress}%`;
                progressPercentage.textContent = `${currentProgress}%`;
            }
        }, phase.duration / (phase.target - currentProgress));
    }

    updateProgress();
});

// --- Initialization ---
checkConnection();