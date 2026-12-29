
const barsEl = document.getElementById("bars");
const sizeSlider = document.getElementById("sizeSlider");
const speedSlider = document.getElementById("speedSlider");
const generateBtn = document.getElementById("generateBtn");
const pauseBtn = document.getElementById("pauseBtn");
const algoBtns = document.querySelectorAll(".algo-btn");

const algoNameEl = document.getElementById("algoName");
const complexityEl = document.getElementById("complexity");
const comparisonsEl = document.getElementById("comparisons");
const swapsEl = document.getElementById("swaps");

let arr = [];
let comparisons = 0;
let swaps = 0;
let sorting = false;
let paused = false;
let resumeResolver = null;

const complexities = {
  bubble: [
    "Bubble Sort",
    "Best: O(n) | Avg: O(n²) | Worst: O(n²)"
  ],
  selection: [
    "Selection Sort",
    "Best: O(n²) | Avg: O(n²) | Worst: O(n²)"
  ],
  insertion: [
    "Insertion Sort",
    "Best: O(n) | Avg: O(n²) | Worst: O(n²)"
  ],
  merge: [
    "Merge Sort",
    "Best: O(n log n) | Avg: O(n log n) | Worst: O(n log n)"
  ],
  quick: [
    "Quick Sort",
    "Best: O(n log n) | Avg: O(n log n) | Worst: O(n²)"
  ]
};

// Delay depends on speed slider
function getDelay() {
  return Math.max(5, 160 - Number(speedSlider.value) * 1.5);
}

// Pause support
async function waitIfPaused() {
  while (paused) {
    await new Promise(resolve => {
      resumeResolver = resolve;
    });
  }
}

// Animation delay
async function sleep(ms) {
  await waitIfPaused();

  await new Promise(resolve => setTimeout(resolve, ms));

  await waitIfPaused();
}

// Update statistics
function updateStats() {
  comparisonsEl.textContent = comparisons;
  swapsEl.textContent = swaps;
}

// Update controls
function setControlsDisabled(disabled) {
  generateBtn.disabled = disabled;
  sizeSlider.disabled = disabled;

  algoBtns.forEach(btn => {
    btn.disabled = disabled;
  });

  pauseBtn.disabled = !disabled;

  if (!disabled) {
    paused = false;
    pauseBtn.textContent = "Pause";

    if (resumeResolver) {
      resumeResolver();
      resumeResolver = null;
    }
  }
}

// Pause and Resume button
pauseBtn.addEventListener("click", () => {
  if (!sorting) return;

  paused = !paused;

  pauseBtn.textContent = paused ? "Resume" : "Pause";

  if (!paused && resumeResolver) {
    const resolve = resumeResolver;
    resumeResolver = null;
    resolve();
  }
});

// Generate random array
function generateArray() {
  const size = Number(sizeSlider.value);

  arr = Array.from(
    { length: size },
    () => Math.floor(Math.random() * 90) + 10
  );

  comparisons = 0;
  swaps = 0;

  updateStats();

  algoNameEl.textContent = "—";
  complexityEl.textContent = "—";

  algoBtns.forEach(btn => {
    btn.classList.remove("active");
  });

  renderBars();
}

// Render bars
function renderBars() {
  barsEl.innerHTML = "";

  arr.forEach(value => {
    const bar = document.createElement("div");

    bar.className = "bar";
    bar.style.height = `${value}%`;

    barsEl.appendChild(bar);
  });
}

// Get bars
function getBars() {
  return barsEl.querySelectorAll(".bar");
}

// Mark every bar sorted
function markAllSorted() {
  getBars().forEach(bar => {
    bar.style.background = "var(--sorted)";
  });
}

// Bubble Sort
async function bubbleSort() {
  const bars = getBars();

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      bars[j].style.background = "var(--compare)";
      bars[j + 1].style.background = "var(--compare)";

      comparisons++;
      updateStats();

      await sleep(getDelay());

      if (arr[j] > arr[j + 1]) {

        bars[j].style.background = "var(--swap)";
        bars[j + 1].style.background = "var(--swap)";

        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        bars[j].style.height = `${arr[j]}%`;
        bars[j + 1].style.height = `${arr[j + 1]}%`;

        swaps++;
        updateStats();

        await sleep(getDelay());
      }

      bars[j].style.background = "var(--bar)";
      bars[j + 1].style.background = "var(--bar)";
    }

    bars[arr.length - i - 1].style.background = "var(--sorted)";
  }

  if (bars.length) {
    bars[0].style.background = "var(--sorted)";
  }
}

// Selection Sort
async function selectionSort() {
  const bars = getBars();

  for (let i = 0; i < arr.length - 1; i++) {

    let minIdx = i;

    bars[minIdx].style.background = "var(--swap)";

    for (let j = i + 1; j < arr.length; j++) {

      bars[j].style.background = "var(--compare)";

      comparisons++;
      updateStats();

      await sleep(getDelay());

      if (arr[j] < arr[minIdx]) {

        if (minIdx !== i) {
          bars[minIdx].style.background = "var(--bar)";
        }

        minIdx = j;
        bars[minIdx].style.background = "var(--swap)";

      } else {
        bars[j].style.background = "var(--bar)";
      }
    }

    if (minIdx !== i) {

      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];

      bars[i].style.height = `${arr[i]}%`;
      bars[minIdx].style.height = `${arr[minIdx]}%`;

      swaps++;
      updateStats();

      await sleep(getDelay());
    }

    bars[i].style.background = "var(--sorted)";
  }

  if (bars.length) {
    bars[bars.length - 1].style.background = "var(--sorted)";
  }
}

// Insertion Sort
async function insertionSort() {
  const bars = getBars();

  for (let i = 1; i < arr.length; i++) {

    const key = arr[i];
    let j = i - 1;

    bars[i].style.background = "var(--compare)";

    await sleep(getDelay());

    while (j >= 0) {

      comparisons++;
      updateStats();

      await sleep(getDelay());

      if (arr[j] <= key) {
        break;
      }

      arr[j + 1] = arr[j];

      bars[j + 1].style.height = `${arr[j + 1]}%`;
      bars[j + 1].style.background = "var(--swap)";

      swaps++;
      updateStats();

      await sleep(getDelay());

      bars[j + 1].style.background = "var(--bar)";

      j--;
    }

    arr[j + 1] = key;

    bars[j + 1].style.height = `${key}%`;

    swaps++;
    updateStats();

    bars[i].style.background = "var(--bar)";
  }

  markAllSorted();
}

// Merge Sort
async function mergeSort(l = 0, r = arr.length - 1) {
  if (l >= r) return;

  const mid = Math.floor((l + r) / 2);

  await mergeSort(l, mid);
  await mergeSort(mid + 1, r);

  await merge(l, mid, r);
}

// Merge helper
async function merge(l, mid, r) {
  const bars = getBars();

  const left = arr.slice(l, mid + 1);
  const right = arr.slice(mid + 1, r + 1);

  let i = 0;
  let j = 0;
  let k = l;

  while (i < left.length && j < right.length) {

    bars[k].style.background = "var(--compare)";

    comparisons++;
    updateStats();

    await sleep(getDelay());

    if (left[i] <= right[j]) {
      arr[k] = left[i++];
    } else {
      arr[k] = right[j++];
    }

    bars[k].style.height = `${arr[k]}%`;
    bars[k].style.background = "var(--swap)";

    swaps++;
    updateStats();

    await sleep(getDelay());

    bars[k].style.background = "var(--bar)";

    k++;
  }

  while (i < left.length) {

    arr[k] = left[i++];

    bars[k].style.height = `${arr[k]}%`;
    bars[k].style.background = "var(--swap)";

    swaps++;
    updateStats();

    await sleep(getDelay());

    bars[k].style.background = "var(--bar)";

    k++;
  }

  while (j < right.length) {

    arr[k] = right[j++];

    bars[k].style.height = `${arr[k]}%`;
    bars[k].style.background = "var(--swap)";

    swaps++;
    updateStats();

    await sleep(getDelay());

    bars[k].style.background = "var(--bar)";

    k++;
  }
}

// Quick Sort
async function quickSort(low = 0, high = arr.length - 1) {
  if (low < high) {

    const pi = await partition(low, high);

    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}

// Partition helper
async function partition(low, high) {
  const bars = getBars();

  const pivot = arr[high];

  bars[high].style.background = "var(--compare)";

  let i = low - 1;

  for (let j = low; j < high; j++) {

    bars[j].style.background = "var(--compare)";

    comparisons++;
    updateStats();

    await sleep(getDelay());

    if (arr[j] < pivot) {

      i++;

      if (i !== j) {

        [arr[i], arr[j]] = [arr[j], arr[i]];

        bars[i].style.height = `${arr[i]}%`;
        bars[j].style.height = `${arr[j]}%`;

        swaps++;
        updateStats();

        bars[i].style.background = "var(--swap)";
        bars[j].style.background = "var(--swap)";

        await sleep(getDelay());
      }
    }

    bars[j].style.background = "var(--bar)";
  }

  if (i + 1 !== high) {

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

    bars[i + 1].style.height = `${arr[i + 1]}%`;
    bars[high].style.height = `${arr[high]}%`;

    swaps++;
    updateStats();

    await sleep(getDelay());
  }

  bars[high].style.background = "var(--bar)";
  bars[i + 1].style.background = "var(--sorted)";

  return i + 1;
}

// Start sorting
algoBtns.forEach(btn => {

  btn.addEventListener("click", async () => {

    if (sorting) return;

    sorting = true;

    setControlsDisabled(true);

    try {

      algoBtns.forEach(button => {
        button.classList.remove("active");
      });

      btn.classList.add("active");

      const algo = btn.dataset.algo;

      comparisons = 0;
      swaps = 0;

      updateStats();

      algoNameEl.textContent = complexities[algo][0];
      complexityEl.textContent = complexities[algo][1];

      getBars().forEach(bar => {
        bar.style.background = "var(--bar)";
      });

      if (algo === "bubble") {
        await bubbleSort();
      }

      else if (algo === "selection") {
        await selectionSort();
      }

      else if (algo === "insertion") {
        await insertionSort();
      }

      else if (algo === "merge") {
        await mergeSort();
        markAllSorted();
      }

      else if (algo === "quick") {
        await quickSort();
        markAllSorted();
      }

    } catch (error) {

      console.error("Sorting error:", error);
      alert("Something went wrong while sorting. Check the console.");

    } finally {

      sorting = false;
      setControlsDisabled(false);
      markAllSorted();
    }
  });
});

// Event listeners
generateBtn.addEventListener("click", generateArray);

sizeSlider.addEventListener("input", generateArray);

// Initial array
generateArray();
