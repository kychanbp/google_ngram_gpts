# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a pure frontend web application that analyzes General Purpose Technology (GPT) publication trends using the Google Ngrams API. The hypothesis being tested: publication frequency increases before technology takeoff.

**No build process required** - just open `index.html` in a browser.

## Running the Application

```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use a local server to avoid CORS issues
python3 -m http.server 8000
# Then navigate to http://localhost:8000
```

## Architecture

### Data Flow

1. **User Selection** → `handleGPTSelection()` in `app.js`
2. **For each GPT** → `aggregateGPTData(gpt)` fetches data for all search terms
3. **For each term** → `fetchNgramData(term)`:
   - Calls `GET /eng/search?query={term}` to get ngram ID
   - Calls `GET /eng/{ngram_id}` to get timeseries data
   - Caches result in `state.ngramData` Map
4. **Aggregation** → Average `relMatchCount` across all terms by year
5. **Visualization** → `updateVisualization()` creates Plotly traces and shapes

### Key Files

- **`gpt-config.js`**: GPT definitions with search terms, takeoff dates, and colors
- **`app.js`**: Core logic - API integration, data aggregation, visualization
- **`index.html`**: Structure with Plotly.js CDN import
- **`styles.css`**: Responsive grid layout with sticky sidebar

### State Management

Global `state` object in `app.js`:
- `selectedGPTs`: Set of selected GPT IDs
- `ngramData`: Map caching API responses (key: search term, value: timeseries array)
- `loading`: Boolean for UI state

### Google Ngrams API

**Base URL**: `https://api.ngrams.dev`

**Response structure**:
```json
{
  "timeseries": [
    {
      "year": 1789,
      "absMatchCount": 716,
      "relMatchCount": 0.000006716572740806417
    }
  ]
}
```

**Important**: Use `relMatchCount` (pre-normalized frequency), not `absMatchCount`.

## Debugging

All API calls include `console.log()` statements. Open browser console to see:
- Fetch progress for each term
- API response structures
- Data processing steps
- Trace creation for Plotly

**Common Issues**:
- **CORS errors**: Run via local server instead of `file://`
- **Empty chart**: Check console for failed API calls or missing timeseries data
- **API changes**: The API is in beta - response structure may change

## Modifying GPT Definitions

Edit `gpt-config.js`:
- `searchTerms`: Array of strings to query (averaged together)
- `takeoffYear`: Shown as dashed vertical line on chart
- `color`: Used for both line and takeoff marker

Each search term is fetched independently and cached, then averaged by year.

## Adding New Features

**To add new GPT**:
1. Add object to `GPT_CONFIG` array in `gpt-config.js`
2. Checkbox will auto-generate in sidebar

**To modify aggregation logic**:
- Edit `aggregateGPTData()` in `app.js`
- Currently: simple average of all terms
- Could change to: weighted average, max, sum, etc.

**To add statistical analysis**:
- Process aggregated data before visualization
- Add to `updateVisualization()` after `aggregateGPTData()` call
- Could add: inflection point detection, growth rate calculation, smoothing

## CSV Export

`exportToCSV()` generates: `GPT, Term, Year, Frequency`
- Uses cached data from `state.ngramData`
- Only exports selected GPTs
- Individual term data (not aggregated)
