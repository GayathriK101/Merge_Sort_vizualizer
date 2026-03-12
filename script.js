/**
 * Merge Sort Visualizer – Divide and Conquer
 * DAA Project - Step-by-step visualization with time complexity analysis
 */

// ============ State ============
let array = [];
let bars = [];
let treeLevels = [];
let isSorting = false;
let speed = 5;

// ============ DOM Elements ============
const visualizationArea = document.getElementById('visualization-area');
const stepValue = document.getElementById('step-value');
const stepIndicator = document.getElementById('step-indicator');
const explanationBox = document.getElementById('explanation-box');
const recursionTreeContent = document.getElementById('recursion-tree-content');
const generateBtn = document.getElementById('generate-btn');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const speedSlider = document.getElementById('speed-slider');

// ============ Utility Functions ============

/**
 * Sleep for animation delay (ms controlled by speed slider)
 * Higher speed = lower delay = faster animation
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Get delay based on speed slider (1-10)
 * Speed 1 = slowest (200ms), Speed 10 = fastest (50ms)
 */
function getDelay() {
    const minDelay = 50;
    const maxDelay = 200;
    return maxDelay - ((speed - 1) / 9) * (maxDelay - minDelay);
}

// ============ Generate & Display Array ============

/**
 * Generate array of 25 random numbers between 10 and 300
 */
function generateArray() {
    array = [];
    for (let i = 0; i < 25; i++) {
        array.push(Math.floor(Math.random() * (300 - 10 + 1)) + 10);
    }
    renderBars();
}

/**
 * Create bar elements and append to visualization area
 */
function renderBars(indicesToHighlight = [], highlightClass = '') {
    visualizationArea.innerHTML = '';
    bars = [];

    const maxVal = Math.max(...array, 1);

    array.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${(val / maxVal) * 320}px`;
        bar.dataset.index = i;
        bar.title = `${val}`;

        if (indicesToHighlight.includes(i)) {
            bar.classList.add(highlightClass);
        }

        visualizationArea.appendChild(bar);
        bars.push(bar);
    });
}

/**
 * Update bar heights (for merge step) and apply class
 */
function updateBar(index, value, className = '') {
    if (index < 0 || index >= array.length) return;
    array[index] = value;
    const maxVal = Math.max(...array, 1);
    const bar = bars[index];
    if (bar) {
        bar.style.height = `${(value / maxVal) * 320}px`;
        bar.title = `${value}`;
        bar.className = 'bar ' + (className || '');
    }
}

/**
 * Apply class to bars at given indices
 */
function highlightBars(indices, className) {
    bars.forEach((bar, i) => {
        bar.classList.remove('comparing', 'divide-phase', 'sorted');
        if (indices.includes(i)) {
            bar.classList.add(className);
        }
    });
}

/**
 * Set step indicator phase
 */
function setStep(phase) {
    stepValue.textContent = phase;
    stepIndicator.className = 'step-indicator phase-' + phase.toLowerCase();

    // Update explanation panel active state
    document.querySelectorAll('.explanation-item').forEach((el) => {
        el.classList.remove('active');
        if (el.dataset.phase === phase.toLowerCase()) {
            el.classList.add('active');
        }
    });
}

/**
 * Update recursion tree display
 */
function updateRecursionTree(levels) {
    if (levels.length === 0) {
        recursionTreeContent.innerHTML =
            '<p class="tree-placeholder">Generate an array and start the sort to see the recursion tree.</p>';
        return;
    }

    let html = '';
    levels.forEach((level, depth) => {
        const indent = '→'.repeat(depth);
        html += `<div class="tree-node tree-split">${indent} ${level}</div>`;
    });
    recursionTreeContent.innerHTML = html;
}

/**
 * Add level to recursion tree
 */
function addTreeLevel(arr, left, right, depth = 0) {
    const leftPart = arr.slice(left, Math.floor((left + right) / 2) + 1);
    const rightPart = arr.slice(Math.floor((left + right) / 2) + 1, right + 1);
    const str = `[${leftPart.join(' ')}] [${rightPart.join(' ')}]`;
    if (!treeLevels[depth]) treeLevels[depth] = [];
    treeLevels[depth].push(str);
}

// ============ Merge Sort Algorithm ============

/**
 * Merge two sorted subarrays [left..mid] and [mid+1..right]
 */
async function merge(left, mid, right) {
    setStep('Combine');

    const leftArr = array.slice(left, mid + 1);
    const rightArr = array.slice(mid + 1, right + 1);
    let i = 0,
        j = 0,
        k = left;

    while (i < leftArr.length && j < rightArr.length) {
        const leftIdx = left + i;
        const rightIdx = mid + 1 + j;

        highlightBars([leftIdx, rightIdx], 'comparing');
        await sleep(getDelay());

        if (leftArr[i] <= rightArr[j]) {
            updateBar(k, leftArr[i], 'sorted');
            i++;
        } else {
            updateBar(k, rightArr[j], 'sorted');
            j++;
        }
        k++;
        await sleep(getDelay());
    }

    while (i < leftArr.length) {
        updateBar(k, leftArr[i], 'sorted');
        i++;
        k++;
        await sleep(getDelay());
    }

    while (j < rightArr.length) {
        updateBar(k, rightArr[j], 'sorted');
        j++;
        k++;
        await sleep(getDelay());
    }

    // Mark merged region as sorted
    for (let idx = left; idx <= right; idx++) {
        bars[idx]?.classList.add('sorted');
        bars[idx]?.classList.remove('comparing');
    }
}

/**
 * Recursive Merge Sort with visualization
 */
async function mergeSort(left = 0, right = array.length - 1, depth = 0) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    // ---------- DIVIDE ----------
    setStep('Divide');
    highlightBars(
        Array.from({ length: right - left + 1 }, (_, i) => left + i),
        'divide-phase'
    );

    const leftPart = array.slice(left, mid + 1);
    const rightPart = array.slice(mid + 1, right + 1);
    const treeStr = `[${leftPart.join(' ')}] [${rightPart.join(' ')}]`;
    if (!treeLevels[depth]) treeLevels[depth] = [];
    treeLevels[depth].push(treeStr);
    updateRecursionTreeFromLevels(treeLevels);

    await sleep(getDelay());

    // ---------- CONQUER ----------
    setStep('Conquer');
    await sleep(getDelay());

    await mergeSort(left, mid, depth + 1);
    await mergeSort(mid + 1, right, depth + 1);

    // ---------- COMBINE ----------
    await merge(left, mid, right);
}

/**
 * Build recursion tree HTML from treeLevels
 */
function updateRecursionTreeFromLevels(levels) {
    if (!levels || levels.length === 0) {
        recursionTreeContent.innerHTML =
            '<p class="tree-placeholder">Generate an array and start the sort.</p>';
        return;
    }

    let html = '';
    const flat = levels.flat();
    flat.forEach((str, i) => {
        html += `<div class="tree-node tree-split">${str}</div>`;
    });
    recursionTreeContent.innerHTML = html;
}

// ============ Main Sort Runner ============

async function startMergeSort() {
    if (isSorting || array.length === 0) return;

    isSorting = true;
    generateBtn.disabled = true;
    startBtn.disabled = true;
    treeLevels = [];
    treeLevels[0] = [`[${array.join(' ')}]`];
    updateRecursionTreeFromLevels(treeLevels);

    try {
        await mergeSort();

        setStep('Done');
        highlightBars(
            Array.from({ length: array.length }, (_, i) => i),
            'sorted'
        );

        // Update tree with final result
        recursionTreeContent.innerHTML += `<div class="tree-node tree-result">Sorted: [${array.join(' ')}]</div>`;
    } finally {
        isSorting = false;
        generateBtn.disabled = false;
        startBtn.disabled = false;
    }
}

// ============ Reset ============

function reset() {
    if (isSorting) return;

    treeLevels = [];
    updateRecursionTree([]);
    setStep('—');
    stepIndicator.className = 'step-indicator';
    document.querySelectorAll('.explanation-item').forEach((el) => el.classList.remove('active'));
    generateArray();
}

// ============ Event Listeners ============

generateBtn.addEventListener('click', () => {
    if (!isSorting) {
        reset();
    }
});

startBtn.addEventListener('click', startMergeSort);

resetBtn.addEventListener('click', reset);

speedSlider.addEventListener('input', (e) => {
    speed = parseInt(e.target.value, 10);
});

// ============ Initialize ============

generateArray();
