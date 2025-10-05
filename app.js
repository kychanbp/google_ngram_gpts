// Google Ngrams GPT Trend Analysis Application

const API_BASE = 'https://api.ngrams.dev';
const CORPUS = 'eng';

// Application state
const state = {
  selectedGPTs: new Set(),
  ngramData: new Map(), // Cache for fetched data
  loading: false,
  yearRange: { start: 1500, end: 2020 }
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  initializeUI();
  renderGPTSelectors();
});

// Render GPT checkbox selectors
function renderGPTSelectors() {
  const container = document.getElementById('gpt-selectors');

  GPT_CONFIG.forEach(gpt => {
    const div = document.createElement('div');
    div.className = 'gpt-checkbox';

    const headerRow = document.createElement('div');
    headerRow.className = 'gpt-header-row';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `gpt-${gpt.id}`;
    checkbox.value = gpt.id;
    checkbox.addEventListener('change', handleGPTSelection);

    const label = document.createElement('label');
    label.htmlFor = `gpt-${gpt.id}`;
    label.innerHTML = `
      <span class="color-indicator" style="background-color: ${gpt.color}"></span>
      <strong>${gpt.name}</strong> (${gpt.period})
    `;

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-terms-btn';
    editBtn.textContent = '⚙';
    editBtn.title = 'Edit search terms';
    editBtn.onclick = (e) => {
      e.preventDefault();
      toggleSearchTermsEditor(gpt.id);
    };

    const termsEditor = document.createElement('div');
    termsEditor.className = 'search-terms-editor';
    termsEditor.id = `editor-${gpt.id}`;
    termsEditor.style.display = 'none';
    termsEditor.innerHTML = `
      <div class="terms-header">
        <strong>Search Terms:</strong>
      </div>
      <div class="terms-list" id="terms-list-${gpt.id}"></div>
      <div class="add-term-container">
        <input type="text" id="new-term-${gpt.id}" placeholder="Add new term..." class="new-term-input" onkeypress="if(event.key==='Enter') addSearchTerm('${gpt.id}')">
        <button onclick="addSearchTerm('${gpt.id}')" class="btn-add-term">+</button>
      </div>
    `;

    headerRow.appendChild(checkbox);
    headerRow.appendChild(label);
    headerRow.appendChild(editBtn);

    div.appendChild(headerRow);
    div.appendChild(termsEditor);
    container.appendChild(div);

    renderSearchTerms(gpt.id);
  });
}

// Toggle search terms editor visibility
function toggleSearchTermsEditor(gptId) {
  const editor = document.getElementById(`editor-${gptId}`);
  editor.style.display = editor.style.display === 'none' ? 'block' : 'none';
}

// Render search terms for a GPT
function renderSearchTerms(gptId) {
  const gpt = GPT_CONFIG.find(g => g.id === gptId);
  const termsList = document.getElementById(`terms-list-${gptId}`);

  termsList.innerHTML = '';
  gpt.searchTerms.forEach((term, index) => {
    const termDiv = document.createElement('div');
    termDiv.className = 'search-term-item';
    termDiv.innerHTML = `
      <span class="term-text">${term}</span>
      <button onclick="removeSearchTerm('${gptId}', ${index})" class="btn-remove-term" title="Remove term">×</button>
    `;
    termsList.appendChild(termDiv);
  });
}

// Add a new search term
function addSearchTerm(gptId) {
  const input = document.getElementById(`new-term-${gptId}`);
  const newTerm = input.value.trim();

  if (!newTerm) {
    alert('Please enter a search term');
    return;
  }

  const gpt = GPT_CONFIG.find(g => g.id === gptId);
  if (gpt.searchTerms.includes(newTerm)) {
    alert('This term already exists');
    return;
  }

  gpt.searchTerms.push(newTerm);
  input.value = '';
  renderSearchTerms(gptId);

  // Clear cache for this GPT's terms and refresh if selected
  if (state.selectedGPTs.has(gptId)) {
    clearCacheForGPT(gptId);
    updateVisualization();
  }
}

// Remove a search term
function removeSearchTerm(gptId, index) {
  const gpt = GPT_CONFIG.find(g => g.id === gptId);

  if (gpt.searchTerms.length <= 1) {
    alert('Cannot remove the last search term');
    return;
  }

  const removedTerm = gpt.searchTerms[index];
  gpt.searchTerms.splice(index, 1);
  renderSearchTerms(gptId);

  // Clear cache for the removed term and refresh if selected
  state.ngramData.delete(removedTerm);
  if (state.selectedGPTs.has(gptId)) {
    updateVisualization();
  }
}

// Clear cache for all terms of a GPT
function clearCacheForGPT(gptId) {
  const gpt = GPT_CONFIG.find(g => g.id === gptId);
  gpt.searchTerms.forEach(term => {
    state.ngramData.delete(term);
  });
}

// Handle GPT selection changes
function handleGPTSelection(event) {
  const gptId = event.target.value;

  if (event.target.checked) {
    state.selectedGPTs.add(gptId);
  } else {
    state.selectedGPTs.delete(gptId);
  }

  updateVisualization();
}

// Initialize UI controls
function initializeUI() {
  document.getElementById('select-all').addEventListener('click', () => {
    document.querySelectorAll('.gpt-checkbox input').forEach(cb => {
      cb.checked = true;
      state.selectedGPTs.add(cb.value);
    });
    updateVisualization();
  });

  document.getElementById('clear-all').addEventListener('click', () => {
    document.querySelectorAll('.gpt-checkbox input').forEach(cb => {
      cb.checked = false;
    });
    state.selectedGPTs.clear();
    updateVisualization();
  });

  document.getElementById('export-csv').addEventListener('click', exportToCSV);

  // Year range controls
  const startYearInput = document.getElementById('start-year');
  const endYearInput = document.getElementById('end-year');
  const startYearSlider = document.getElementById('start-year-slider');
  const endYearSlider = document.getElementById('end-year-slider');
  const startLabel = document.getElementById('slider-start-label');
  const endLabel = document.getElementById('slider-end-label');

  function updateYearRange(startYear, endYear) {
    if (startYear >= endYear) {
      alert('Start year must be less than end year');
      return false;
    }
    state.yearRange.start = startYear;
    state.yearRange.end = endYear;

    // Update all controls
    startYearInput.value = startYear;
    endYearInput.value = endYear;
    startYearSlider.value = startYear;
    endYearSlider.value = endYear;
    startLabel.textContent = startYear;
    endLabel.textContent = endYear;

    updateVisualization();
    return true;
  }

  startYearInput.addEventListener('change', () => {
    const startYear = parseInt(startYearInput.value);
    const endYear = parseInt(endYearInput.value);
    if (!updateYearRange(startYear, endYear)) {
      startYearInput.value = state.yearRange.start;
    }
  });

  endYearInput.addEventListener('change', () => {
    const startYear = parseInt(startYearInput.value);
    const endYear = parseInt(endYearInput.value);
    if (!updateYearRange(startYear, endYear)) {
      endYearInput.value = state.yearRange.end;
    }
  });

  startYearSlider.addEventListener('input', () => {
    const startYear = parseInt(startYearSlider.value);
    const endYear = parseInt(endYearSlider.value);
    if (startYear < endYear) {
      state.yearRange.start = startYear;
      startYearInput.value = startYear;
      startLabel.textContent = startYear;
    }
  });

  startYearSlider.addEventListener('change', () => {
    updateVisualization();
  });

  endYearSlider.addEventListener('input', () => {
    const startYear = parseInt(startYearSlider.value);
    const endYear = parseInt(endYearSlider.value);
    if (endYear > startYear) {
      state.yearRange.end = endYear;
      endYearInput.value = endYear;
      endLabel.textContent = endYear;
    }
  });

  endYearSlider.addEventListener('change', () => {
    updateVisualization();
  });

  document.getElementById('reset-range').addEventListener('click', () => {
    updateYearRange(1500, 2020);
  });
}

// Fetch ngram data from API
async function fetchNgramData(searchTerm) {
  // Check cache first
  if (state.ngramData.has(searchTerm)) {
    return state.ngramData.get(searchTerm);
  }

  try {
    // Step 1: Search for the ngram to get its ID
    const searchUrl = `${API_BASE}/${CORPUS}/search?query=${encodeURIComponent(searchTerm)}&limit=1`;
    console.log(`Fetching: ${searchTerm}`);
    const searchResponse = await fetch(searchUrl);

    if (!searchResponse.ok) {
      console.error(`Search failed for ${searchTerm}: ${searchResponse.status}`);
      return null;
    }

    const searchData = await searchResponse.json();
    console.log(`Search result for "${searchTerm}":`, searchData);

    if (!searchData.ngrams || searchData.ngrams.length === 0) {
      console.warn(`No data found for: ${searchTerm}`);
      return null;
    }

    const ngramId = searchData.ngrams[0].id;

    // Step 2: Fetch full time series data
    const dataUrl = `${API_BASE}/${CORPUS}/${ngramId}`;
    const dataResponse = await fetch(dataUrl);

    if (!dataResponse.ok) {
      console.error(`Data fetch failed for ${searchTerm}: ${dataResponse.status}`);
      return null;
    }

    const ngramData = await dataResponse.json();
    console.log(`Ngram data for "${searchTerm}":`, ngramData);

    // Check if stats exists
    if (!ngramData.stats || !Array.isArray(ngramData.stats)) {
      console.error(`No stats data for ${searchTerm}`, ngramData);
      return null;
    }

    // Extract year and frequency data, filtering out noise
    // Filter by absolute match count to remove OCR errors and spurious early matches
    const MIN_ABS_MATCH_COUNT = 1000;
    const timeSeriesData = ngramData.stats
      .filter(entry => entry.absMatchCount >= MIN_ABS_MATCH_COUNT)
      .map(entry => ({
        year: entry.year,
        frequency: entry.relMatchCount
      }));

    console.log(`Processed ${timeSeriesData.length} data points for ${searchTerm}`);

    // Cache the result
    state.ngramData.set(searchTerm, timeSeriesData);

    return timeSeriesData;
  } catch (error) {
    console.error(`Error fetching data for ${searchTerm}:`, error);
    return null;
  }
}

// Aggregate data for multiple search terms
async function aggregateGPTData(gpt) {
  const allData = [];

  for (const term of gpt.searchTerms) {
    updateLoadingStatus(`Fetching "${term}"...`);
    const data = await fetchNgramData(term);
    if (data) {
      allData.push({ term, data });
    }
  }

  if (allData.length === 0) {
    console.warn(`No data found for any term in ${gpt.name}`);
    return null;
  }

  console.log(`Aggregating ${allData.length} terms for ${gpt.name}`);

  // Combine data: take maximum frequency across all terms by year
  const yearMap = new Map();

  allData.forEach(({ data }) => {
    data.forEach(({ year, frequency }) => {
      if (!yearMap.has(year)) {
        yearMap.set(year, []);
      }
      yearMap.get(year).push(frequency);
    });
  });

  // Calculate maximum for each year
  const aggregated = Array.from(yearMap.entries())
    .map(([year, frequencies]) => ({
      year: parseInt(year),
      frequency: Math.max(...frequencies)
    }))
    .sort((a, b) => a.year - b.year);

  return aggregated;
}

// Update loading status message
function updateLoadingStatus(message) {
  const loadingEl = document.getElementById('loading');
  const statusEl = loadingEl.querySelector('p');
  if (statusEl) {
    statusEl.textContent = message;
  }
}

// Update visualization
async function updateVisualization() {
  if (state.selectedGPTs.size === 0) {
    // Clear chart
    Plotly.purge('chart');
    document.getElementById('loading').style.display = 'none';
    return;
  }

  document.getElementById('loading').style.display = 'block';
  updateLoadingStatus('Loading data...');
  state.loading = true;

  const traces = [];
  const shapes = []; // For takeoff markers

  for (const gptId of state.selectedGPTs) {
    const gpt = GPT_CONFIG.find(g => g.id === gptId);
    if (!gpt) continue;

    updateLoadingStatus(`Processing ${gpt.name}...`);
    const data = await aggregateGPTData(gpt);

    if (data && data.length > 0) {
      // Add trace for this GPT
      traces.push({
        x: data.map(d => d.year),
        y: data.map(d => d.frequency * 100),
        name: gpt.name,
        type: 'scatter',
        mode: 'lines',
        line: {
          color: gpt.color,
          width: 2
        },
        hovertemplate: '<b>%{fullData.name}</b><br>Year: %{x}<br>Frequency: %{y:.4f}%<extra></extra>'
      });

      // Add vertical line for takeoff year
      shapes.push({
        type: 'line',
        x0: gpt.takeoffYear,
        x1: gpt.takeoffYear,
        y0: 0,
        y1: 1,
        yref: 'paper',
        line: {
          color: gpt.color,
          width: 2,
          dash: 'dash'
        }
      });
    }
  }

  console.log(`Created ${traces.length} traces for visualization`);

  if (traces.length === 0) {
    document.getElementById('loading').style.display = 'none';
    state.loading = false;
    alert('No data could be loaded. Please check the browser console for errors.');
    return;
  }

  // Create linear scale plot
  const layoutLinear = {
    title: 'General Purpose Technology Publication Trends',
    xaxis: {
      title: 'Year',
      gridcolor: '#eee',
      range: [state.yearRange.start, state.yearRange.end]
    },
    yaxis: {
      title: 'Relative Frequency (%)',
      gridcolor: '#eee'
    },
    hovermode: 'closest',
    showlegend: true,
    legend: {
      x: 0,
      y: 1,
      bgcolor: 'rgba(255,255,255,0.8)'
    },
    shapes: shapes,
    margin: { t: 50, r: 50, b: 50, l: 80 }
  };

  // Create log scale plot
  const layoutLog = {
    title: 'General Purpose Technology Publication Trends (Log Scale)',
    xaxis: {
      title: 'Year',
      gridcolor: '#eee',
      range: [state.yearRange.start, state.yearRange.end]
    },
    yaxis: {
      title: 'Relative Frequency (%, log scale)',
      gridcolor: '#eee',
      type: 'log'
    },
    hovermode: 'closest',
    showlegend: true,
    legend: {
      x: 0,
      y: 1,
      bgcolor: 'rgba(255,255,255,0.8)'
    },
    shapes: shapes,
    margin: { t: 50, r: 50, b: 50, l: 80 }
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToRemove: ['lasso2d', 'select2d'],
    toImageButtonOptions: {
      format: 'png',
      filename: 'gpt-trends',
      height: 800,
      width: 1200,
      scale: 2
    }
  };

  Plotly.newPlot('chart-linear', traces, layoutLinear, config);
  Plotly.newPlot('chart-log', traces, layoutLog, config);

  document.getElementById('loading').style.display = 'none';
  state.loading = false;
}

// Export data to CSV
function exportToCSV() {
  if (state.selectedGPTs.size === 0) {
    alert('Please select at least one technology to export');
    return;
  }

  const rows = [['GPT', 'Term', 'Year', 'Frequency']];

  state.selectedGPTs.forEach(gptId => {
    const gpt = GPT_CONFIG.find(g => g.id === gptId);

    gpt.searchTerms.forEach(term => {
      const data = state.ngramData.get(term);
      if (data) {
        data.forEach(({ year, frequency }) => {
          rows.push([gpt.name, term, year, frequency]);
        });
      }
    });
  });

  const csv = rows.map(row => row.join(',').replace(/,/g, ',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'gpt-ngram-data.csv';
  a.click();

  URL.revokeObjectURL(url);
}
