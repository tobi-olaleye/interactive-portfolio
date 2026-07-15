export const PROJECTS = [
  {
    id: 'real-estate-analytics',
    title: 'Real Estate Analytics',
    type: 'Tableau Dashboard',
    url: 'https://public.tableau.com/views/DealFinder_17840846113320/AustinDealFinder?:embed=y&:showVizHome=no',
    docPath: './docs/real-estate-analytics.md',
    description: 'Pipeline transforming synthesized CSVs into custom SQL schema views, outputting to a Tableau dashboard.'
  },
  {
    id: 'sports-scouting',
    title: 'Sports Scouting Engine',
    type: 'Streamlit Deployment',
    url: 'https://share.streamlit.io/', 
    docPath: './docs/sports-scouting.md',
    description: 'Python scraper caching league stats locally, serving match insights through a reactive Streamlit application.'
  },
  {
    id: 'geopolitics-tracker',
    title: 'Geopolitical Macro Tracker',
    type: 'n8n & GDELT Dashboard',
    url: 'https://example.com/',
    docPath: './docs/geopolitics-tracker.md',
    description: 'Automated workflow on Hetzner processing GDELT API feeds into visual macro alerts.'
  }
];