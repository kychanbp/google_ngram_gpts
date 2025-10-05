# General Purpose Technology Publication Trends Analysis

A web-based visualization tool for analyzing historical publication patterns of General Purpose Technologies (GPTs) using Google Ngrams data.

## Hypothesis

Before the takeoff of a general purpose technology, the number of publications related to that technology will increase. This application allows you to explore and test this hypothesis by visualizing publication frequency trends from the Google Ngrams dataset.

## Features

- **Interactive Timeline Visualization**: Explore publication trends from 1500-2019
- **Multiple Technology Comparison**: Overlay different GPTs to compare patterns
- **Takeoff Markers**: Dashed vertical lines indicate historical technology takeoff dates
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Data Export**: Download raw data as CSV for further analysis
- **No Backend Required**: Pure frontend application using vanilla JavaScript

## Technologies Covered

1. **Printing Press** (1450s) - Movable type and mass production of books
2. **Steam & Factory System** (1700s-1800s) - Industrial revolution
3. **Railways** (1830s-1870s) - High-speed transport networks
4. **Electricity & Telegraph** (Late 1800s-1900s) - Electric power and communication
5. **Internal Combustion & Aviation** (Early-mid 1900s) - Automobiles and flight
6. **Computers & Semiconductors** (1950s-1970s) - Digital computing
7. **Networks & Internet** (1980s-2000s) - Global connectivity
8. **Biotech & AI** (2000s-present) - Genomics and machine learning

## How It Works

### API Integration

The application uses the [Google Ngrams REST API](https://api.ngrams.dev):

**Workflow:**
1. **Search**: `GET /eng/search?query={term}` - Find ngram ID for each technology term
2. **Fetch Data**: `GET /eng/{ngram_id}` - Retrieve year-by-year frequency data
3. **Aggregate**: Average frequencies across multiple search terms for each GPT
4. **Visualize**: Plot `relMatchCount` (normalized frequency) over time

**Data Format:**
- `year`: Year of publication
- `relMatchCount`: Relative frequency (pre-normalized by ngram length)
- `absMatchCount`: Absolute count of occurrences

### File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # Responsive CSS styling
├── gpt-config.js       # GPT definitions and search terms
├── app.js              # Core application logic and API integration
└── README.md           # This file
```

## Usage

### Running Locally

1. Clone or download this repository
2. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge)
3. Select technologies using checkboxes in the sidebar
4. View interactive charts showing publication trends
5. Export data using the "Export Data (CSV)" button

**No build process or dependencies required!**

### Using the Interface

- **Select All / Clear All**: Quickly toggle all technologies
- **Individual Selection**: Click checkboxes to compare specific GPTs
- **Chart Interaction**:
  - Hover over lines to see exact values
  - Zoom by dragging on the chart
  - Pan by shift+drag
  - Download chart as PNG using toolbar
- **Dashed Lines**: Indicate historical takeoff dates for each technology
- **Color Coding**: Each GPT has a unique color matching its checkbox

## Search Terms by GPT

Each GPT is tracked using multiple related search terms:

- **Printing Press**: printing press, movable type, typography, printed book
- **Steam & Factory**: steam engine, steam power, factory system, mechanization
- **Railways**: railway, railroad, locomotive, rail transport, train
- **Electricity & Telegraph**: electricity, electric power, telegraph, telephone
- **Internal Combustion**: automobile, motor car, aviation, airplane, petroleum
- **Computers**: computer, semiconductor, transistor, integrated circuit, software
- **Internet**: internet, world wide web, email, mobile phone, personal computer
- **Biotech & AI**: biotechnology, genomics, artificial intelligence, machine learning

## Technical Details

### Tech Stack
- **Vanilla JavaScript** - No frameworks required
- **Plotly.js** - Interactive charting library
- **Google Ngrams API** - Historical publication data
- **CSS Grid & Flexbox** - Responsive layout

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### API Rate Limits
- Currently no explicit rate limiting on the Google Ngrams API
- API is in beta status - features may change

## Future Enhancements

- [ ] Add statistical analysis (inflection point detection, growth rate calculation)
- [ ] Include additional corpora (German, Russian)
- [ ] Add date range filtering
- [ ] Implement batch API requests for faster loading
- [ ] Add smoothing options for trend lines
- [ ] Include confidence intervals
- [ ] Add annotation support for key historical events

## Data Source

This application uses the [Google Ngrams API](https://github.com/ngrams-dev/general/wiki/REST-API), which provides access to:
- **23.6 billion** English ngrams
- Publication data from **1500-2019**
- Pre-normalized frequency calculations

## License

This project is open source and available for educational and research purposes.

## Contributing

Feel free to submit issues or pull requests to enhance the analysis capabilities or add new features.

---

**Hypothesis Testing Tip**: Look for sustained increases in publication frequency 10-20 years before the marked takeoff dates to validate the hypothesis that academic/technical writing precedes widespread technology adoption.
