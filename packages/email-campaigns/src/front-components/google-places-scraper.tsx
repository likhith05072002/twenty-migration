import { defineFrontComponent } from 'twenty-sdk/define';
import React, { useState, useEffect, useCallback, useRef } from 'react';

import { GOOGLE_PLACES_FC_IDENTIFIER } from 'src/constants/universal-identifiers';
import { callAppRoute } from 'src/front-components/call-app-route';

// ── Types ──────────────────────────────────────────────────────────────────

type Grid = {
  id: string;
  gridRef: string;
  centerLat: number;
  centerLng: number;
  status: string;
  placesFound: number;
};

type PlaceLead = {
  id: string;
  name: string;
  businessAddress: string;
  phone?: string;
  website?: string;
  searchQuery?: string;
  cityName?: string;
  categories?: string;
  status: 'PENDING' | 'ANALYZED' | 'PUSHED';
  opportunityScore: number;
  recommendedSolution?: string;
  replacesSaas?: string;
  companySummary?: string;
  pitch?: string;
  estimatedSavings?: string;
  aiAnalysis?: string;
  pushedToLeads: boolean;
};

type GridsResult = { success: boolean; grids: Grid[]; cityName: string; total: number; cached?: boolean; error?: string };
type SearchResult = { success: boolean; newCount: number; totalFound: number; gridsSearched: number; message: string; error?: string };
type AnalyzeResult = { success: boolean; analyzedCount: number; results: Array<{ id: string; name: string; score: number; solution: string; success: boolean }>; message?: string; error?: string };
type PushResult = { success: boolean; pushed: number; total: number; groupName: string; message: string; error?: string };
type LeadsResult = { leads: PlaceLead[] };

// ── Helpers ────────────────────────────────────────────────────────────────

function scoreColor(score: number) {
  if (score >= 70) return '#16a34a';
  if (score >= 40) return '#d97706';
  return '#dc2626';
}

function truncate(s: string | undefined, n: number) {
  if (!s) return '';
  return s.length > n ? s.slice(0, n) + '…' : s;
}

// ── City list ─────────────────────────────────────────────────────────────

const ALL_CITIES = [
  // India
  { name: 'New Delhi, India', country: 'IN' },
  { name: 'Mumbai, India', country: 'IN' },
  { name: 'Bangalore, India', country: 'IN' },
  { name: 'Chennai, India', country: 'IN' },
  { name: 'Kolkata, India', country: 'IN' },
  { name: 'Hyderabad, India', country: 'IN' },
  { name: 'Pune, India', country: 'IN' },
  // UK
  { name: 'London, UK', country: 'UK' },
  { name: 'Manchester, UK', country: 'UK' },
  { name: 'Birmingham, UK', country: 'UK' },
  // USA
  { name: 'New York, NY, USA', country: 'US' },
  { name: 'Los Angeles, CA, USA', country: 'US' },
  { name: 'Chicago, IL, USA', country: 'US' },
  { name: 'Houston, TX, USA', country: 'US' },
  { name: 'Phoenix, AZ, USA', country: 'US' },
  { name: 'Philadelphia, PA, USA', country: 'US' },
  { name: 'San Antonio, TX, USA', country: 'US' },
  { name: 'San Diego, CA, USA', country: 'US' },
  { name: 'Dallas, TX, USA', country: 'US' },
  { name: 'San Jose, CA, USA', country: 'US' },
  { name: 'Austin, TX, USA', country: 'US' },
  { name: 'Jacksonville, FL, USA', country: 'US' },
  { name: 'Fort Worth, TX, USA', country: 'US' },
  { name: 'Columbus, OH, USA', country: 'US' },
  { name: 'San Francisco, CA, USA', country: 'US' },
  { name: 'Charlotte, NC, USA', country: 'US' },
  { name: 'Indianapolis, IN, USA', country: 'US' },
  { name: 'Seattle, WA, USA', country: 'US' },
  { name: 'Denver, CO, USA', country: 'US' },
  { name: 'Washington, DC, USA', country: 'US' },
  { name: 'Boston, MA, USA', country: 'US' },
  { name: 'El Paso, TX, USA', country: 'US' },
  { name: 'Detroit, MI, USA', country: 'US' },
  { name: 'Nashville, TN, USA', country: 'US' },
  { name: 'Portland, OR, USA', country: 'US' },
  { name: 'Las Vegas, NV, USA', country: 'US' },
  { name: 'Louisville, KY, USA', country: 'US' },
  { name: 'Baltimore, MD, USA', country: 'US' },
  { name: 'Milwaukee, WI, USA', country: 'US' },
  { name: 'Albuquerque, NM, USA', country: 'US' },
  { name: 'Tucson, AZ, USA', country: 'US' },
  { name: 'Fresno, CA, USA', country: 'US' },
  { name: 'Sacramento, CA, USA', country: 'US' },
  { name: 'Kansas City, MO, USA', country: 'US' },
  { name: 'Mesa, AZ, USA', country: 'US' },
  { name: 'Atlanta, GA, USA', country: 'US' },
  { name: 'Omaha, NE, USA', country: 'US' },
  { name: 'Colorado Springs, CO, USA', country: 'US' },
  { name: 'Raleigh, NC, USA', country: 'US' },
  { name: 'Miami, FL, USA', country: 'US' },
  { name: 'Oakland, CA, USA', country: 'US' },
  { name: 'Minneapolis, MN, USA', country: 'US' },
  { name: 'Tulsa, OK, USA', country: 'US' },
  { name: 'Cleveland, OH, USA', country: 'US' },
  { name: 'Wichita, KS, USA', country: 'US' },
  { name: 'Arlington, TX, USA', country: 'US' },
  { name: 'New Orleans, LA, USA', country: 'US' },
  { name: 'Tampa, FL, USA', country: 'US' },
  { name: 'Aurora, CO, USA', country: 'US' },
  { name: 'Anaheim, CA, USA', country: 'US' },
  { name: 'St. Louis, MO, USA', country: 'US' },
  { name: 'Pittsburgh, PA, USA', country: 'US' },
  { name: 'Stockton, CA, USA', country: 'US' },
  { name: 'Cincinnati, OH, USA', country: 'US' },
  { name: 'Orlando, FL, USA', country: 'US' },
  { name: 'Chandler, AZ, USA', country: 'US' },
  { name: 'Durham, NC, USA', country: 'US' },
  { name: 'Madison, WI, USA', country: 'US' },
  { name: 'Irvine, CA, USA', country: 'US' },
  { name: 'Scottsdale, AZ, USA', country: 'US' },
  { name: 'Fremont, CA, USA', country: 'US' },
  { name: 'Boise, ID, USA', country: 'US' },
  { name: 'Richmond, VA, USA', country: 'US' },
  { name: 'Spokane, WA, USA', country: 'US' },
  { name: 'Des Moines, IA, USA', country: 'US' },
  { name: 'Tacoma, WA, USA', country: 'US' },
  { name: 'Montgomery, AL, USA', country: 'US' },
  { name: 'Shreveport, LA, USA', country: 'US' },
  { name: 'Akron, OH, USA', country: 'US' },
  { name: 'Little Rock, AR, USA', country: 'US' },
  { name: 'Augusta, GA, USA', country: 'US' },
  { name: 'Amarillo, TX, USA', country: 'US' },
  { name: 'Grand Rapids, MI, USA', country: 'US' },
  { name: 'Salt Lake City, UT, USA', country: 'US' },
  { name: 'Tallahassee, FL, USA', country: 'US' },
  { name: 'Huntsville, AL, USA', country: 'US' },
  { name: 'Knoxville, TN, USA', country: 'US' },
  { name: 'Worcester, MA, USA', country: 'US' },
  { name: 'Providence, RI, USA', country: 'US' },
  { name: 'Chattanooga, TN, USA', country: 'US' },
  { name: 'Jackson, MS, USA', country: 'US' },
  { name: 'Fort Lauderdale, FL, USA', country: 'US' },
  { name: 'Tempe, AZ, USA', country: 'US' },
  { name: 'Sioux Falls, SD, USA', country: 'US' },
  { name: 'Springfield, MO, USA', country: 'US' },
  { name: 'Salem, OR, USA', country: 'US' },
  { name: 'Eugene, OR, USA', country: 'US' },
  { name: 'Fort Collins, CO, USA', country: 'US' },
  { name: 'Cary, NC, USA', country: 'US' },
  { name: 'Alexandria, VA, USA', country: 'US' },
  { name: 'McKinney, TX, USA', country: 'US' },
  { name: 'Sunnyvale, CA, USA', country: 'US' },
  { name: 'Naperville, IL, USA', country: 'US' },
  { name: 'Dayton, OH, USA', country: 'US' },
  { name: 'Savannah, GA, USA', country: 'US' },
  { name: 'Bellevue, WA, USA', country: 'US' },
  { name: 'Ann Arbor, MI, USA', country: 'US' },
  { name: 'Berkeley, CA, USA', country: 'US' },
  { name: 'Provo, UT, USA', country: 'US' },
  { name: 'Lansing, MI, USA', country: 'US' },
  { name: 'Fargo, ND, USA', country: 'US' },
  { name: 'Wilmington, NC, USA', country: 'US' },
  { name: 'Baton Rouge, LA, USA', country: 'US' },
  { name: 'Columbus, GA, USA', country: 'US' },
  { name: 'Oklahoma City, OK, USA', country: 'US' },
  { name: 'Louisville, KY, USA', country: 'US' },
  { name: 'Plano, TX, USA', country: 'US' },
  { name: 'Henderson, NV, USA', country: 'US' },
  { name: 'Lincoln, NE, USA', country: 'US' },
  { name: 'Buffalo, NY, USA', country: 'US' },
  { name: 'Jersey City, NJ, USA', country: 'US' },
  { name: 'Fort Wayne, IN, USA', country: 'US' },
  { name: 'Cape Coral, FL, USA', country: 'US' },
  { name: 'Reno, NV, USA', country: 'US' },
  { name: 'St. Paul, MN, USA', country: 'US' },
  { name: 'Greensboro, NC, USA', country: 'US' },
  { name: 'Newark, NJ, USA', country: 'US' },
  { name: 'Hialeah, FL, USA', country: 'US' },
  { name: 'North Las Vegas, NV, USA', country: 'US' },
  { name: 'Gilbert, AZ, USA', country: 'US' },
  { name: 'Garland, TX, USA', country: 'US' },
  { name: 'Irving, TX, USA', country: 'US' },
  { name: 'Laredo, TX, USA', country: 'US' },
  { name: 'Norfolk, VA, USA', country: 'US' },
  { name: 'Lubbock, TX, USA', country: 'US' },
  { name: 'Winston-Salem, NC, USA', country: 'US' },
  { name: 'Glendale, AZ, USA', country: 'US' },
  { name: 'Chesapeake, VA, USA', country: 'US' },
  { name: 'Virginia Beach, VA, USA', country: 'US' },
  { name: 'Frisco, TX, USA', country: 'US' },
  { name: 'Killeen, TX, USA', country: 'US' },
  { name: 'Waco, TX, USA', country: 'US' },
  { name: 'Denton, TX, USA', country: 'US' },
  { name: 'Midland, TX, USA', country: 'US' },
  { name: 'McAllen, TX, USA', country: 'US' },
  { name: 'Corpus Christi, TX, USA', country: 'US' },
  { name: 'Brownsville, TX, USA', country: 'US' },
  { name: 'Grand Prairie, TX, USA', country: 'US' },
  { name: 'Pasadena, TX, USA', country: 'US' },
  { name: 'Overland Park, KS, USA', country: 'US' },
  { name: 'Charleston, SC, USA', country: 'US' },
  { name: 'Columbia, SC, USA', country: 'US' },
  { name: 'Lexington, KY, USA', country: 'US' },
  { name: 'Anchorage, AK, USA', country: 'US' },
  { name: 'Honolulu, HI, USA', country: 'US' },
  { name: 'Santa Rosa, CA, USA', country: 'US' },
  { name: 'Pasadena, CA, USA', country: 'US' },
  { name: 'Hayward, CA, USA', country: 'US' },
  { name: 'Pomona, CA, USA', country: 'US' },
  { name: 'Torrance, CA, USA', country: 'US' },
  { name: 'Escondido, CA, USA', country: 'US' },
  { name: 'Salinas, CA, USA', country: 'US' },
  { name: 'Palmdale, CA, USA', country: 'US' },
  { name: 'Lancaster, CA, USA', country: 'US' },
  { name: 'Elk Grove, CA, USA', country: 'US' },
  { name: 'Corona, CA, USA', country: 'US' },
  { name: 'Rancho Cucamonga, CA, USA', country: 'US' },
  { name: 'Santa Clarita, CA, USA', country: 'US' },
  { name: 'Garden Grove, CA, USA', country: 'US' },
  { name: 'Oceanside, CA, USA', country: 'US' },
  { name: 'Ontario, CA, USA', country: 'US' },
  { name: 'Glendale, CA, USA', country: 'US' },
  { name: 'Santa Ana, CA, USA', country: 'US' },
  { name: 'Huntington Beach, CA, USA', country: 'US' },
  { name: 'Fontana, CA, USA', country: 'US' },
  { name: 'Moreno Valley, CA, USA', country: 'US' },
  { name: 'Oxnard, CA, USA', country: 'US' },
  { name: 'Riverside, CA, USA', country: 'US' },
  { name: 'Bakersfield, CA, USA', country: 'US' },
  { name: 'Chula Vista, CA, USA', country: 'US' },
  { name: 'Visalia, CA, USA', country: 'US' },
  { name: 'Roseville, CA, USA', country: 'US' },
  { name: 'Concord, CA, USA', country: 'US' },
  { name: 'Victorville, CA, USA', country: 'US' },
  { name: 'Santa Clara, CA, USA', country: 'US' },
  { name: 'San Bernardino, CA, USA', country: 'US' },
  { name: 'El Monte, CA, USA', country: 'US' },
  { name: 'Downey, CA, USA', country: 'US' },
  { name: 'Costa Mesa, CA, USA', country: 'US' },
  { name: 'Thousand Oaks, CA, USA', country: 'US' },
  { name: 'Simi Valley, CA, USA', country: 'US' },
  { name: 'Vallejo, CA, USA', country: 'US' },
  { name: 'Berkeley, CA, USA', country: 'US' },
  { name: 'Modesto, CA, USA', country: 'US' },
  { name: 'Stockton, CA, USA', country: 'US' },
  { name: 'Fremont, CA, USA', country: 'US' },
  { name: 'Oakland, CA, USA', country: 'US' },
  { name: 'Sacramento, CA, USA', country: 'US' },
  { name: 'Portland, OR, USA', country: 'US' },
  { name: 'Spokane, WA, USA', country: 'US' },
  { name: 'Vancouver, WA, USA', country: 'US' },
  { name: 'Kent, WA, USA', country: 'US' },
  { name: 'Birmingham, AL, USA', country: 'US' },
  { name: 'Mobile, AL, USA', country: 'US' },
  { name: 'New Haven, CT, USA', country: 'US' },
  { name: 'Stamford, CT, USA', country: 'US' },
  { name: 'Hartford, CT, USA', country: 'US' },
  { name: 'Bridgeport, CT, USA', country: 'US' },
  { name: 'Yonkers, NY, USA', country: 'US' },
  { name: 'Rochester, NY, USA', country: 'US' },
  { name: 'Buffalo, NY, USA', country: 'US' },
  { name: 'Syracuse, NY, USA', country: 'US' },
  { name: 'Paterson, NJ, USA', country: 'US' },
  { name: 'Elizabeth, NJ, USA', country: 'US' },
  { name: 'Allentown, PA, USA', country: 'US' },
  { name: 'Pittsburgh, PA, USA', country: 'US' },
  { name: 'Peoria, IL, USA', country: 'US' },
  { name: 'Rockford, IL, USA', country: 'US' },
  { name: 'Aurora, IL, USA', country: 'US' },
  { name: 'Joliet, IL, USA', country: 'US' },
  { name: 'Springfield, IL, USA', country: 'US' },
  { name: 'Springfield, MA, USA', country: 'US' },
  { name: 'Lowell, MA, USA', country: 'US' },
  { name: 'Lafayette, LA, USA', country: 'US' },
  { name: 'Gainesville, FL, USA', country: 'US' },
  { name: 'Pembroke Pines, FL, USA', country: 'US' },
  { name: 'Hollywood, FL, USA', country: 'US' },
  { name: 'Miramar, FL, USA', country: 'US' },
  { name: 'Port St. Lucie, FL, USA', country: 'US' },
  { name: 'Coral Springs, FL, USA', country: 'US' },
  { name: 'Pompano Beach, FL, USA', country: 'US' },
  { name: 'St. Petersburg, FL, USA', country: 'US' },
  { name: 'Warren, MI, USA', country: 'US' },
  { name: 'Sterling Heights, MI, USA', country: 'US' },
  { name: 'Cedar Rapids, IA, USA', country: 'US' },
  { name: 'Topeka, KS, USA', country: 'US' },
  { name: 'Olathe, KS, USA', country: 'US' },
  { name: 'Kansas City, KS, USA', country: 'US' },
  { name: 'Thornton, CO, USA', country: 'US' },
  { name: 'Lakewood, CO, USA', country: 'US' },
  { name: 'Peoria, AZ, USA', country: 'US' },
  { name: 'Surprise, AZ, USA', country: 'US' },
  { name: 'Murfreesboro, TN, USA', country: 'US' },
  { name: 'Clarksville, TN, USA', country: 'US' },
  { name: 'Evansville, IN, USA', country: 'US' },
  { name: 'West Jordan, UT, USA', country: 'US' },
  { name: 'West Valley City, UT, USA', country: 'US' },
  { name: 'Columbia, MO, USA', country: 'US' },
  { name: 'Independence, MO, USA', country: 'US' },
  { name: 'Norman, OK, USA', country: 'US' },
  { name: 'Hampton, VA, USA', country: 'US' },
  { name: 'Newport News, VA, USA', country: 'US' },
  { name: 'Athens, GA, USA', country: 'US' },
  { name: 'Beaumont, TX, USA', country: 'US' },
  { name: 'Abilene, TX, USA', country: 'US' },
  { name: 'Amarillo, TX, USA', country: 'US' },
  { name: 'Carrollton, TX, USA', country: 'US' },
  { name: 'Mesquite, TX, USA', country: 'US' },
  { name: 'Round Rock, TX, USA', country: 'US' },
  { name: 'Lewisville, TX, USA', country: 'US' },
];

// ── Component ─────────────────────────────────────────────────────────────

const GooglePlacesScraper = () => {
  // City / Grid state
  // cityInput = confirmed city sent to API (set on selection or kept as typed)
  // filterText = what the user is currently typing (drives the dropdown list)
  const [cityInput, setCityInput] = useState('');
  const [filterText, setFilterText] = useState('');
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [selectedCityIndex, setSelectedCityIndex] = useState(-1);
  const cityBlurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Always derived from filterText — no stale-state risk
  const term = filterText.trim().toLowerCase();
  const filteredCities = term
    ? ALL_CITIES.filter(c => c.name.toLowerCase().includes(term))
    : ALL_CITIES;
  const [grids, setGrids] = useState<Grid[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [gridsLoading, setGridsLoading] = useState(false);
  const [gridMsg, setGridMsg] = useState('');

  // Search state
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(60);
  const [searching, setSearching] = useState(false);
  const [searchMsg, setSearchMsg] = useState('');

  // Results state
  const [leads, setLeads] = useState<PlaceLead[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);

  // Analysis state
  const [analyzingIds, setAnalyzingIds] = useState<Set<string>>(new Set());
  const [analyzingAll, setAnalyzingAll] = useState(false);
  const [analyzeMsg, setAnalyzeMsg] = useState('');

  // Push state
  const [pushing, setPushing] = useState(false);
  const [minScore, setMinScore] = useState(60);
  const [pushMsg, setPushMsg] = useState('');

  const [error, setError] = useState('');

  const stats = {
    total: leads.length,
    analyzed: leads.filter(l => l.status === 'ANALYZED' || l.status === 'PUSHED').length,
    pending: leads.filter(l => l.status === 'PENDING').length,
    pushed: leads.filter(l => l.pushedToLeads).length,
    pushable: leads.filter(l => l.status === 'ANALYZED' && !l.pushedToLeads && l.opportunityScore >= minScore).length,
  };

  const loadLeads = useCallback(async () => {
    if (leads.length === 0 && !searching) return;
    setLeadsLoading(true);
    try {
      const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
      setLeads(data.leads ?? []);
    } catch {
      // silently ignore
    } finally {
      setLeadsLoading(false);
    }
  }, [leads.length, searching]);

  // Load leads initially if any exist
  useEffect(() => {
    const init = async () => {
      try {
        const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
        setLeads(data.leads ?? []);
      } catch {
        // no leads yet, that's fine
      }
    };
    void init();
  }, []);

  const handleCityInput = (value: string) => {
    setFilterText(value);   // drives the filter — always current
    setCityInput(value);    // kept in sync so API call uses latest typed value too
    setShowCityDropdown(true);
    setSelectedCityIndex(-1);
  };

  const selectCity = (cityName: string) => {
    setFilterText(cityName);
    setCityInput(cityName);
    setShowCityDropdown(false);
    setSelectedCityIndex(-1);
  };

  const handleCityKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showCityDropdown) return;
    const visible = filteredCities.slice(0, 50);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedCityIndex(i => Math.min(i + 1, visible.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedCityIndex(i => Math.max(i - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedCityIndex >= 0) {
        selectCity(visible[selectedCityIndex].name);
      } else {
        void handleLoadGrids();
      }
    } else if (e.key === 'Escape') {
      setShowCityDropdown(false);
    }
  };

  const handleLoadGrids = async () => {
    if (!cityInput.trim()) { setError('Please enter a city name'); return; }
    setGridsLoading(true);
    setError('');
    setGridMsg('');
    try {
      const res = await callAppRoute('/places/get-city-grids', { cityName: cityInput.trim() }) as GridsResult;
      if (!res.success) {
        setError(res.error ?? 'Failed to load grids');
      } else {
        const loadedGrids = res.grids ?? [];
        setGrids(loadedGrids);
        setSelectedIds(loadedGrids.map(g => g.id));
        setGridMsg(`${res.total} grids loaded for "${res.cityName}"${res.cached ? ' (cached)' : ''}`);
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setGridsLoading(false);
    }
  };

  const toggleGrid = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  };

  const handleSearch = async () => {
    if (selectedIds.length === 0) { setError('Select at least one grid'); return; }
    if (!query.trim()) { setError('Enter a search query'); return; }
    setSearching(true);
    setSearchMsg('');
    setError('');
    try {
      const res = await callAppRoute('/places/search-grids', {
        gridIds: selectedIds,
        query: query.trim(),
        limit,
      }) as SearchResult;
      if (!res.success) {
        setError(res.error ?? 'Search failed');
      } else {
        setSearchMsg(res.message);
        // Reload leads
        const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
        setLeads(data.leads ?? []);
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setSearching(false);
    }
  };

  const handleAnalyzeSingle = async (leadId: string) => {
    setAnalyzingIds(prev => new Set(prev).add(leadId));
    setError('');
    try {
      const res = await callAppRoute('/places/analyze-leads', { placeLeadIds: [leadId] }) as AnalyzeResult;
      if (!res.success) setError(res.error ?? 'Analysis failed');
      else {
        // Update the single lead in state
        const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
        setLeads(data.leads ?? []);
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setAnalyzingIds(prev => { const s = new Set(prev); s.delete(leadId); return s; });
    }
  };

  const handleAnalyzeAll = async () => {
    const pending = leads.filter(l => l.status === 'PENDING').map(l => l.id);
    if (pending.length === 0) { setError('No pending leads to analyze'); return; }

    setAnalyzingAll(true);
    setAnalyzeMsg('');
    setError('');

    let totalAnalyzed = 0;
    const batchSize = 10;

    for (let i = 0; i < pending.length; i += batchSize) {
      const batch = pending.slice(i, i + batchSize);
      try {
        const res = await callAppRoute('/places/analyze-leads', { placeLeadIds: batch }) as AnalyzeResult;
        if (res.success) totalAnalyzed += res.analyzedCount;
      } catch {
        // continue
      }
      // Refresh leads after each batch
      try {
        const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
        setLeads(data.leads ?? []);
      } catch {
        // ignore
      }
    }

    setAnalyzeMsg(`Analysis complete — ${totalAnalyzed} companies analyzed`);
    setAnalyzingAll(false);
  };

  const handlePush = async () => {
    setPushing(true);
    setPushMsg('');
    setError('');
    try {
      const res = await callAppRoute('/places/push-to-crm', { minScore }) as PushResult;
      if (!res.success) setError(res.error ?? 'Push failed');
      else {
        setPushMsg(res.message);
        const data = await callAppRoute('/places/get-leads', {}) as LeadsResult;
        setLeads(data.leads ?? []);
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setPushing(false);
    }
  };

  // ── Styles ───────────────────────────────────────────────────────────────
  const s = {
    wrap: { fontFamily: 'Inter, sans-serif', padding: '20px', overflowY: 'auto' as const, height: '100%', boxSizing: 'border-box' as const, background: '#fafafa' },
    header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap' as const, gap: '12px' },
    title: { fontSize: '20px', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' },
    subtitle: { fontSize: '12px', color: '#64748b', marginTop: '3px' },
    actions: { display: 'flex', gap: '8px', flexWrap: 'wrap' as const, alignItems: 'center' },

    // Buttons
    btn: (color: string, disabled = false) => ({
      background: disabled ? '#e5e7eb' : color,
      color: disabled ? '#9ca3af' : '#fff',
      border: 'none',
      borderRadius: '8px',
      padding: '9px 16px',
      fontSize: '13px',
      fontWeight: 600,
      cursor: disabled ? 'not-allowed' : 'pointer',
      display: 'flex', alignItems: 'center', gap: '6px',
      whiteSpace: 'nowrap' as const,
    }) as React.CSSProperties,
    btnSm: (color: string, disabled = false) => ({
      background: disabled ? '#f1f5f9' : color,
      color: disabled ? '#94a3b8' : '#fff',
      border: `1px solid ${disabled ? '#e2e8f0' : color}`,
      borderRadius: '6px',
      padding: '5px 10px',
      fontSize: '12px',
      fontWeight: 600,
      cursor: disabled ? 'not-allowed' : 'pointer',
      whiteSpace: 'nowrap' as const,
    }) as React.CSSProperties,

    // Cards / panels
    card: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px 16px', marginBottom: '14px' },
    cardTitle: { fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.05em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' },
    stepBadge: (n: number) => ({ background: '#3b82f6', color: '#fff', borderRadius: '50%', width: '18px', height: '18px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, flexShrink: 0 }),

    // Inputs
    input: { border: '1px solid #e2e8f0', borderRadius: '6px', padding: '8px 10px', fontSize: '13px', color: '#374151', background: '#fff', outline: 'none', flex: 1 } as React.CSSProperties,
    row: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' as const },

    // Grid squares
    gridWrap: { display: 'flex', flexWrap: 'wrap' as const, gap: '3px', maxWidth: '380px' },
    gridSquare: (selected: boolean, searched: boolean) => ({
      width: '36px', height: '36px',
      background: selected ? '#2563eb' : searched ? '#dbeafe' : '#f1f5f9',
      color: selected ? '#fff' : searched ? '#1d4ed8' : '#374151',
      border: `1px solid ${selected ? '#2563eb' : '#e2e8f0'}`,
      borderRadius: '4px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', fontSize: '10px', fontWeight: 700,
      userSelect: 'none' as const,
    }) as React.CSSProperties,

    // Stats bar
    statsBar: { display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' as const },
    statCard: (color: string, bg: string) => ({ background: bg, border: `1px solid ${color}30`, borderRadius: '8px', padding: '8px 14px', textAlign: 'center' as const, minWidth: '80px' }),
    statNum: (color: string) => ({ fontSize: '20px', fontWeight: 800, color, lineHeight: 1 }),
    statLabel: { fontSize: '11px', color: '#64748b', marginTop: '2px' },

    // Messages
    msg: (color: string, bg: string) => ({ background: bg, border: `1px solid ${color}30`, borderRadius: '8px', padding: '9px 12px', fontSize: '12px', color, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }),

    // Table
    tableWrap: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' as const },
    th: { textAlign: 'left' as const, padding: '9px 12px', fontSize: '10px', fontWeight: 700, color: '#64748b', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textTransform: 'uppercase' as const, letterSpacing: '0.04em' },
    td: { padding: '9px 12px', fontSize: '12px', color: '#374151', borderBottom: '1px solid #f1f5f9', verticalAlign: 'top' as const },
    empty: { textAlign: 'center' as const, padding: '40px', color: '#94a3b8', fontSize: '13px' },
  };

  const pendingCount = leads.filter(l => l.status === 'PENDING').length;

  return (
    <div style={s.wrap}>
      {/* Header */}
      <div style={s.header}>
        <div>
          <div style={s.title}>📍 Google Places Bulk Leads</div>
          <div style={s.subtitle}>Scrape businesses from Google Places + AI Cocolevio scoring</div>
        </div>
        <div style={s.actions}>
          <button
            style={s.btn('linear-gradient(135deg,#8b5cf6,#7c3aed)', analyzingAll || pendingCount === 0)}
            onClick={handleAnalyzeAll}
            disabled={analyzingAll || pendingCount === 0}
          >
            {analyzingAll ? '⏳' : '🧠'} {analyzingAll ? 'Analyzing…' : `Analyze All (${pendingCount})`}
          </button>
          <button
            style={s.btn('linear-gradient(135deg,#10b981,#059669)', pushing || stats.pushable === 0)}
            onClick={handlePush}
            disabled={pushing || stats.pushable === 0}
          >
            {pushing ? '⏳' : '🚀'} {pushing ? 'Pushing…' : `Push to CRM (${stats.pushable})`}
          </button>
        </div>
      </div>

      {/* Error / messages */}
      {error && (
        <div style={s.msg('#dc2626', '#fef2f2')}>
          ⚠️ {error}
          <button onClick={() => setError('')} style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700, fontSize: '14px' }}>✕</button>
        </div>
      )}
      {searchMsg && !error && <div style={s.msg('#0369a1', '#eff6ff')}>🔍 {searchMsg}</div>}
      {analyzeMsg && !error && <div style={s.msg('#7c3aed', '#faf5ff')}>🧠 {analyzeMsg}</div>}
      {pushMsg && !error && <div style={s.msg('#15803d', '#f0fdf4')}>🚀 {pushMsg}</div>}
      {gridMsg && !error && <div style={s.msg('#0369a1', '#eff6ff')}>📍 {gridMsg}</div>}

      {/* Step 1: City */}
      <div style={s.card}>
        <div style={s.cardTitle}>
          <span style={s.stepBadge(1)}>1</span> Select City
        </div>
        <div style={s.row}>
          {/* City autocomplete */}
          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                style={{ ...s.input, paddingRight: filterText ? '28px' : '10px' }}
                placeholder="Search for a city…"
                value={filterText}
                onChange={e => handleCityInput(e.target.value)}
                onKeyDown={handleCityKeyDown}
                onFocus={() => {
                  if (cityBlurTimer.current) clearTimeout(cityBlurTimer.current);
                  setShowCityDropdown(true);
                }}
                onBlur={() => {
                  cityBlurTimer.current = setTimeout(() => setShowCityDropdown(false), 200);
                }}
                autoComplete="off"
              />
              {filterText && (
                <button
                  onClick={() => { setFilterText(''); setCityInput(''); setShowCityDropdown(false); }}
                  style={{ position: 'absolute', right: '8px', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '14px', lineHeight: 1, padding: 0 }}
                  tabIndex={-1}
                >×</button>
              )}
            </div>

            {showCityDropdown && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, right: 0,
                background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.12)', zIndex: 9999,
                maxHeight: '280px', overflowY: 'auto', marginTop: '4px',
              }}>
                {filteredCities.slice(0, 50).map((city, i) => (
                  <div
                    key={city.name}
                    onMouseDown={() => selectCity(city.name)}
                    style={{
                      padding: '8px 12px', cursor: 'pointer', fontSize: '13px',
                      background: i === selectedCityIndex ? '#eff6ff' : 'transparent',
                      color: i === selectedCityIndex ? '#1d4ed8' : '#374151',
                      display: 'flex', alignItems: 'center', gap: '8px',
                      borderBottom: i < Math.min(filteredCities.length, 50) - 1 ? '1px solid #f8fafc' : 'none',
                    }}
                    onMouseEnter={() => setSelectedCityIndex(i)}
                  >
                    <span style={{
                      fontSize: '10px', fontWeight: 700, letterSpacing: '0.04em',
                      background: city.country === 'IN' ? '#fef3c7' : city.country === 'UK' ? '#dbeafe' : '#f0fdf4',
                      color: city.country === 'IN' ? '#b45309' : city.country === 'UK' ? '#1d4ed8' : '#15803d',
                      borderRadius: '4px', padding: '1px 5px', minWidth: '24px', textAlign: 'center',
                    }}>{city.country}</span>
                    {city.name}
                  </div>
                ))}
                {filteredCities.length === 0 && (
                  <div style={{ padding: '10px 14px', fontSize: '13px', color: '#94a3b8' }}>No cities found</div>
                )}
              </div>
            )}
          </div>

          <button
            style={s.btn('linear-gradient(135deg,#3b82f6,#2563eb)', gridsLoading || !cityInput.trim())}
            onClick={handleLoadGrids}
            disabled={gridsLoading || !cityInput.trim()}
          >
            {gridsLoading ? '⏳ Loading…' : '📍 Load Grids'}
          </button>
        </div>
      </div>

      {/* Step 2: Grid selection + Search */}
      {grids.length > 0 && (
        <div style={s.card}>
          <div style={s.cardTitle}>
            <span style={s.stepBadge(2)}>2</span>
            Select Grids &amp; Search
            <span style={{ background: '#e0f2fe', color: '#0369a1', borderRadius: '12px', padding: '1px 8px', fontSize: '11px' }}>{grids.length} grids</span>
            <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#64748b' }}>Selected: {selectedIds.length}</span>
            <button style={s.btnSm('#64748b')} onClick={() => setSelectedIds(grids.map(g => g.id))}>All</button>
            <button style={s.btnSm('#94a3b8')} onClick={() => setSelectedIds([])}>Clear</button>
          </div>

          <div style={s.gridWrap}>
            {grids.map((grid, i) => (
              <div
                key={grid.id}
                style={s.gridSquare(selectedIds.includes(grid.id), grid.status === 'SEARCHED')}
                onClick={() => toggleGrid(grid.id)}
                title={`Grid ${i + 1} | ${grid.status}${grid.placesFound ? ` | ${grid.placesFound} places` : ''}`}
              >
                {i + 1}
              </div>
            ))}
          </div>

          <div style={{ ...s.row, marginTop: '12px' }}>
            <input
              style={{ ...s.input, maxWidth: '320px' }}
              placeholder="Business type e.g. software companies, IT agencies"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <input
              style={{ ...s.input, maxWidth: '70px', textAlign: 'center' as const }}
              type="number"
              value={limit}
              min={1}
              max={200}
              onChange={e => setLimit(Number(e.target.value))}
              title="Max leads"
            />
            <button
              style={s.btn('linear-gradient(135deg,#10b981,#059669)', searching || !query.trim())}
              onClick={handleSearch}
              disabled={searching || !query.trim()}
            >
              {searching ? '⏳ Searching…' : '🔍 Search'}
            </button>
          </div>
        </div>
      )}

      {/* Stats bar */}
      {leads.length > 0 && (
        <div style={s.statsBar}>
          <div style={s.statCard('#64748b', '#f8fafc')}>
            <div style={s.statNum('#0f172a')}>{stats.total}</div>
            <div style={s.statLabel}>Total</div>
          </div>
          <div style={s.statCard('#d97706', '#fffbeb')}>
            <div style={s.statNum('#d97706')}>{stats.pending}</div>
            <div style={s.statLabel}>Pending</div>
          </div>
          <div style={s.statCard('#2563eb', '#eff6ff')}>
            <div style={s.statNum('#2563eb')}>{stats.analyzed}</div>
            <div style={s.statLabel}>Analyzed</div>
          </div>
          <div style={s.statCard('#16a34a', '#f0fdf4')}>
            <div style={s.statNum('#16a34a')}>{stats.pushed}</div>
            <div style={s.statLabel}>In CRM</div>
          </div>
          <div style={{ ...s.statCard('#7c3aed', '#faf5ff'), display: 'flex', flexDirection: 'column' as const, gap: '2px' }}>
            <div style={s.statNum('#7c3aed')}>{stats.pushable}</div>
            <div style={s.statLabel}>Score ≥
              <input
                type="number"
                value={minScore}
                min={0}
                max={100}
                onChange={e => setMinScore(Number(e.target.value))}
                style={{ width: '34px', marginLeft: '4px', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '1px 3px', fontSize: '11px' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Results table */}
      {leadsLoading ? (
        <div style={s.empty}>Loading…</div>
      ) : leads.length === 0 ? (
        <div style={s.empty}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>📍</div>
          <div style={{ fontWeight: 600, color: '#374151', marginBottom: '6px' }}>No leads yet</div>
          <div>Load a city, select grids, and click Search</div>
        </div>
      ) : (
        <div style={s.tableWrap}>
          <table style={{ width: '100%', borderCollapse: 'collapse' as const }}>
            <thead>
              <tr>
                <th style={{ ...s.th, width: '16%' }}>Business</th>
                <th style={{ ...s.th, width: '14%' }}>Address</th>
                <th style={{ ...s.th, width: '8%' }}>Website</th>
                <th style={{ ...s.th, width: '22%' }}>Company Intel</th>
                <th style={{ ...s.th, width: '22%' }}>Cocolevio Opportunity</th>
                <th style={{ ...s.th, width: '8%' }}>Score</th>
                <th style={{ ...s.th, width: '10%' }}>Status</th>
                <th style={{ ...s.th, width: '6%' }}>AI</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => {
                const analyzing = analyzingIds.has(lead.id);
                const analysis = lead.aiAnalysis ? (() => { try { return JSON.parse(lead.aiAnalysis ?? '{}') as Record<string, unknown>; } catch { return null; } })() : null;

                return (
                  <tr key={lead.id} style={{ background: lead.pushedToLeads ? '#f0fdf4' : 'transparent' }}>
                    {/* Name */}
                    <td style={s.td}>
                      <div style={{ fontWeight: 600, fontSize: '12px', color: '#0f172a' }}>{lead.name}</div>
                      {lead.searchQuery && <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>{lead.searchQuery}</div>}
                    </td>

                    {/* Address */}
                    <td style={{ ...s.td, fontSize: '11px', color: '#64748b' }}>
                      {truncate(lead.businessAddress, 60)}
                    </td>

                    {/* Website */}
                    <td style={s.td}>
                      {lead.website ? (
                        <a href={lead.website} target="_blank" rel="noreferrer" style={{ color: '#3b82f6', fontSize: '11px' }}>🔗 Link</a>
                      ) : <span style={{ color: '#cbd5e1', fontSize: '11px' }}>—</span>}
                    </td>

                    {/* Company Intel */}
                    <td style={s.td}>
                      {analyzing && <div style={{ color: '#7c3aed', fontSize: '11px' }}>⏳ Researching…</div>}
                      {!analyzing && lead.companySummary ? (
                        <div>
                          <div style={{ fontSize: '11px', color: '#374151', marginBottom: '4px' }}>{truncate(lead.companySummary, 100)}</div>
                          {analysis && (analysis['company_size'] || analysis['industry']) && (
                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' as const }}>
                              {analysis['company_size'] && (
                                <span style={{ background: '#f1f5f9', color: '#475569', borderRadius: '10px', padding: '1px 6px', fontSize: '10px' }}>
                                  {String(analysis['company_size'])}
                                </span>
                              )}
                              {analysis['industry'] && (
                                <span style={{ background: '#e0f2fe', color: '#0369a1', borderRadius: '10px', padding: '1px 6px', fontSize: '10px' }}>
                                  {String(analysis['industry'])}
                                </span>
                              )}
                            </div>
                          )}
                          {analysis && Array.isArray(analysis['likely_saas_stack']) && (analysis['likely_saas_stack'] as string[]).length > 0 && (
                            <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap' as const, marginTop: '3px' }}>
                              {(analysis['likely_saas_stack'] as string[]).slice(0, 3).map((tool: string) => (
                                <span key={tool} style={{ background: '#fafafa', border: '1px solid #e2e8f0', color: '#374151', borderRadius: '8px', padding: '1px 5px', fontSize: '10px' }}>{tool}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : !analyzing && <span style={{ color: '#94a3b8', fontSize: '11px' }}>—</span>}
                    </td>

                    {/* Cocolevio Opportunity */}
                    <td style={s.td}>
                      {!analyzing && lead.recommendedSolution ? (
                        <div>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap' as const }}>
                            <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: '10px', padding: '1px 7px', fontSize: '10px', fontWeight: 700 }}>{lead.replacesSaas || '?'}</span>
                            <span style={{ color: '#94a3b8', fontSize: '10px' }}>→</span>
                            <span style={{ background: '#dcfce7', color: '#15803d', borderRadius: '10px', padding: '1px 7px', fontSize: '10px', fontWeight: 700 }}>{lead.recommendedSolution}</span>
                          </div>
                          {lead.pitch && <div style={{ fontSize: '11px', color: '#475569', fontStyle: 'italic' }}>{truncate(lead.pitch, 100)}</div>}
                          {lead.estimatedSavings && <div style={{ fontSize: '11px', color: '#16a34a', fontWeight: 600, marginTop: '2px' }}>💰 Save {lead.estimatedSavings}</div>}
                        </div>
                      ) : !analyzing && <span style={{ color: '#94a3b8', fontSize: '11px' }}>—</span>}
                    </td>

                    {/* Score */}
                    <td style={{ ...s.td, textAlign: 'center' as const }}>
                      {lead.status !== 'PENDING' ? (
                        <div>
                          <div style={{ background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden', height: '6px', marginBottom: '2px' }}>
                            <div style={{ height: '100%', width: `${lead.opportunityScore}%`, background: scoreColor(lead.opportunityScore), borderRadius: '4px' }} />
                          </div>
                          <span style={{ fontSize: '13px', fontWeight: 800, color: scoreColor(lead.opportunityScore) }}>{lead.opportunityScore}</span>
                        </div>
                      ) : <span style={{ color: '#94a3b8', fontSize: '11px' }}>—</span>}
                    </td>

                    {/* Status */}
                    <td style={s.td}>
                      {lead.pushedToLeads ? (
                        <span style={{ background: '#dcfce7', color: '#15803d', borderRadius: '12px', padding: '2px 7px', fontSize: '10px', fontWeight: 700 }}>✓ In CRM</span>
                      ) : lead.status === 'ANALYZED' ? (
                        <span style={{ background: '#dbeafe', color: '#1d4ed8', borderRadius: '12px', padding: '2px 7px', fontSize: '10px', fontWeight: 700 }}>Analyzed</span>
                      ) : (
                        <span style={{ background: '#fef9c3', color: '#b45309', borderRadius: '12px', padding: '2px 7px', fontSize: '10px', fontWeight: 700 }}>Pending</span>
                      )}
                    </td>

                    {/* AI button */}
                    <td style={{ ...s.td, textAlign: 'center' as const }}>
                      {lead.status === 'PENDING' ? (
                        <button
                          style={s.btnSm(analyzing ? '#94a3b8' : '#7c3aed', analyzing)}
                          onClick={() => handleAnalyzeSingle(lead.id)}
                          disabled={analyzing}
                          title="Analyze with AI"
                        >
                          {analyzing ? '⏳' : '🧠'}
                        </button>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '11px' }}>✓</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: GOOGLE_PLACES_FC_IDENTIFIER,
  name: 'google-places-scraper',
  component: GooglePlacesScraper,
});
