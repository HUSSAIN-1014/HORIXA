// Horixa — Live World Clock Script (with all Gulf & Asian countries)

const CITIES = [
  // ===== GULF (GCC) COUNTRIES =====
  { city: "Riyadh", country: "Saudi Arabia", tz: "Asia/Riyadh", code: "sa", region: "Gulf", keys: "gulf gcc middle east arabia ksa saudi jeddah makkah mecca madinah dammam khobar ast" },
  { city: "Jeddah", country: "Saudi Arabia", tz: "Asia/Riyadh", code: "sa", region: "Gulf", keys: "gulf gcc saudi arabia ksa makkah mecca" },
  { city: "Dubai", country: "UAE", tz: "Asia/Dubai", code: "ae", region: "Gulf", keys: "gulf gcc middle east united arab emirates sharjah ajman gst" },
  { city: "Abu Dhabi", country: "UAE", tz: "Asia/Dubai", code: "ae", region: "Gulf", keys: "gulf gcc united arab emirates uae" },
  { city: "Doha", country: "Qatar", tz: "Asia/Qatar", code: "qa", region: "Gulf", keys: "gulf gcc middle east qatar lusail al wakrah ast" },
  { city: "Kuwait City", country: "Kuwait", tz: "Asia/Kuwait", code: "kw", region: "Gulf", keys: "gulf gcc middle east kuwait ast" },
  { city: "Manama", country: "Bahrain", tz: "Asia/Bahrain", code: "bh", region: "Gulf", keys: "gulf gcc middle east bahrain muharraq ast" },
  { city: "Muscat", country: "Oman", tz: "Asia/Muscat", code: "om", region: "Gulf", keys: "gulf gcc middle east oman salalah gst" },

  // ===== WEST ASIA / MIDDLE EAST =====
  { city: "Sana'a", country: "Yemen", tz: "Asia/Aden", code: "ye", region: "West Asia", keys: "gulf middle east arabia yemen aden sanaa" },
  { city: "Baghdad", country: "Iraq", tz: "Asia/Baghdad", code: "iq", region: "West Asia", keys: "gulf middle east iraq basra erbil najaf karbala" },
  { city: "Tehran", country: "Iran", tz: "Asia/Tehran", code: "ir", region: "West Asia", keys: "gulf middle east iran mashhad isfahan shiraz" },
  { city: "Amman", country: "Jordan", tz: "Asia/Amman", code: "jo", region: "West Asia", keys: "middle east jordan levant" },
  { city: "Beirut", country: "Lebanon", tz: "Asia/Beirut", code: "lb", region: "West Asia", keys: "middle east lebanon levant" },
  { city: "Damascus", country: "Syria", tz: "Asia/Damascus", code: "sy", region: "West Asia", keys: "middle east syria aleppo levant" },
  { city: "Ramallah", country: "Palestine", tz: "Asia/Gaza", code: "ps", region: "West Asia", keys: "middle east palestine ramallah gaza jerusalem levant" },
  { city: "Istanbul", country: "Turkey", tz: "Europe/Istanbul", code: "tr", region: "West Asia", keys: "middle east turkey turkiye ankara izmir trt" },
  { city: "Nicosia", country: "Cyprus", tz: "Asia/Nicosia", code: "cy", region: "West Asia", keys: "middle east cyprus limassol" },
  { city: "Tbilisi", country: "Georgia", tz: "Asia/Tbilisi", code: "ge", region: "West Asia", keys: "caucasus georgia batumi" },
  { city: "Yerevan", country: "Armenia", tz: "Asia/Yerevan", code: "am", region: "West Asia", keys: "caucasus armenia" },
  { city: "Baku", country: "Azerbaijan", tz: "Asia/Baku", code: "az", region: "West Asia", keys: "caucasus azerbaijan" },

  // ===== SOUTH ASIA =====
  { city: "New Delhi", country: "India", tz: "Asia/Kolkata", code: "in", region: "South Asia", keys: "south asia india delhi ncr lucknow jaipur ahmedabad pune chennai hyderabad ist" },
  { city: "Mumbai", country: "India", tz: "Asia/Kolkata", code: "in", region: "South Asia", keys: "south asia india bombay maharashtra surat" },
  { city: "Bengaluru", country: "India", tz: "Asia/Kolkata", code: "in", region: "South Asia", keys: "south asia india bangalore karnataka mysore" },
  { city: "Kolkata", country: "India", tz: "Asia/Kolkata", code: "in", region: "South Asia", keys: "south asia india calcutta west bengal" },
  { city: "Karachi", country: "Pakistan", tz: "Asia/Karachi", code: "pk", region: "South Asia", keys: "south asia pakistan lahore islamabad rawalpindi peshawar multan pkt" },
  { city: "Islamabad", country: "Pakistan", tz: "Asia/Karachi", code: "pk", region: "South Asia", keys: "south asia pakistan rawalpindi lahore" },
  { city: "Dhaka", country: "Bangladesh", tz: "Asia/Dhaka", code: "bd", region: "South Asia", keys: "south asia bangladesh chittagong sylhet" },
  { city: "Colombo", country: "Sri Lanka", tz: "Asia/Colombo", code: "lk", region: "South Asia", keys: "south asia sri lanka kandy" },
  { city: "Kathmandu", country: "Nepal", tz: "Asia/Kathmandu", code: "np", region: "South Asia", keys: "south asia nepal pokhara npt" },
  { city: "Thimphu", country: "Bhutan", tz: "Asia/Thimphu", code: "bt", region: "South Asia", keys: "south asia bhutan paro" },
  { city: "Male", country: "Maldives", tz: "Indian/Maldives", code: "mv", region: "South Asia", keys: "south asia maldives" },
  { city: "Kabul", country: "Afghanistan", tz: "Asia/Kabul", code: "af", region: "South Asia", keys: "south asia afghanistan herat kandahar" },

  // ===== CENTRAL ASIA =====
  { city: "Almaty", country: "Kazakhstan", tz: "Asia/Almaty", code: "kz", region: "Central Asia", keys: "central asia kazakhstan astana nur-sultan" },
  { city: "Tashkent", country: "Uzbekistan", tz: "Asia/Tashkent", code: "uz", region: "Central Asia", keys: "central asia uzbekistan samarkand bukhara" },
  { city: "Ashgabat", country: "Turkmenistan", tz: "Asia/Ashgabat", code: "tm", region: "Central Asia", keys: "central asia turkmenistan" },
  { city: "Bishkek", country: "Kyrgyzstan", tz: "Asia/Bishkek", code: "kg", region: "Central Asia", keys: "central asia kyrgyzstan" },
  { city: "Dushanbe", country: "Tajikistan", tz: "Asia/Dushanbe", code: "tj", region: "Central Asia", keys: "central asia tajikistan" },

  // ===== EAST ASIA =====
  { city: "Beijing", country: "China", tz: "Asia/Shanghai", code: "cn", region: "East Asia", keys: "east asia china shanghai guangzhou shenzhen chengdu" },
  { city: "Shanghai", country: "China", tz: "Asia/Shanghai", code: "cn", region: "East Asia", keys: "east asia china beijing" },
  { city: "Tokyo", country: "Japan", tz: "Asia/Tokyo", code: "jp", region: "East Asia", keys: "east asia japan osaka kyoto yokohama sapporo jst" },
  { city: "Seoul", country: "South Korea", tz: "Asia/Seoul", code: "kr", region: "East Asia", keys: "east asia korea south korea busan incheon kst" },
  { city: "Pyongyang", country: "North Korea", tz: "Asia/Pyongyang", code: "kp", region: "East Asia", keys: "east asia north korea" },
  { city: "Ulaanbaatar", country: "Mongolia", tz: "Asia/Ulaanbaatar", code: "mn", region: "East Asia", keys: "east asia mongolia" },
  { city: "Taipei", country: "Taiwan", tz: "Asia/Taipei", code: "tw", region: "East Asia", keys: "east asia taiwan kaohsiung" },
  { city: "Hong Kong", country: "Hong Kong", tz: "Asia/Hong_Kong", code: "hk", region: "East Asia", keys: "east asia hong kong hkt" },
  { city: "Macau", country: "Macau", tz: "Asia/Macau", code: "mo", region: "East Asia", keys: "east asia macau macao" },

  // ===== SOUTHEAST ASIA =====
  { city: "Singapore", country: "Singapore", tz: "Asia/Singapore", code: "sg", region: "SE Asia", keys: "southeast asia se asia singapore sgt" },
  { city: "Kuala Lumpur", country: "Malaysia", tz: "Asia/Kuala_Lumpur", code: "my", region: "SE Asia", keys: "southeast asia se asia malaysia kl penang johor myt" },
  { city: "Jakarta", country: "Indonesia", tz: "Asia/Jakarta", code: "id", region: "SE Asia", keys: "southeast asia se asia indonesia surabaya bandung wib" },
  { city: "Denpasar (Bali)", country: "Indonesia", tz: "Asia/Makassar", code: "id", region: "SE Asia", keys: "southeast asia se asia indonesia bali makassar wita" },
  { city: "Bangkok", country: "Thailand", tz: "Asia/Bangkok", code: "th", region: "SE Asia", keys: "southeast asia se asia thailand phuket chiang mai ict" },
  { city: "Ho Chi Minh City", country: "Vietnam", tz: "Asia/Ho_Chi_Minh", code: "vn", region: "SE Asia", keys: "southeast asia se asia vietnam hanoi saigon da nang" },
  { city: "Manila", country: "Philippines", tz: "Asia/Manila", code: "ph", region: "SE Asia", keys: "southeast asia se asia philippines cebu davao pht" },
  { city: "Yangon", country: "Myanmar", tz: "Asia/Yangon", code: "mm", region: "SE Asia", keys: "southeast asia se asia myanmar burma mandalay" },
  { city: "Phnom Penh", country: "Cambodia", tz: "Asia/Phnom_Penh", code: "kh", region: "SE Asia", keys: "southeast asia se asia cambodia siem reap" },
  { city: "Vientiane", country: "Laos", tz: "Asia/Vientiane", code: "la", region: "SE Asia", keys: "southeast asia se asia laos" },
  { city: "Bandar Seri Begawan", country: "Brunei", tz: "Asia/Brunei", code: "bn", region: "SE Asia", keys: "southeast asia se asia brunei" },
  { city: "Dili", country: "Timor-Leste", tz: "Asia/Dili", code: "tl", region: "SE Asia", keys: "southeast asia se asia timor leste east timor" },

  // ===== POPULAR GLOBAL CITIES =====
  { city: "London", country: "United Kingdom", tz: "Europe/London", code: "gb", region: "Europe", keys: "uk britain england great britain gmt bst" },
  { city: "Paris", country: "France", tz: "Europe/Paris", code: "fr", region: "Europe", keys: "france cet cest" },
  { city: "Berlin", country: "Germany", tz: "Europe/Berlin", code: "de", region: "Europe", keys: "germany munich frankfurt cet cest" },
  { city: "Madrid", country: "Spain", tz: "Europe/Madrid", code: "es", region: "Europe", keys: "spain barcelona cet cest" },
  { city: "Rome", country: "Italy", tz: "Europe/Rome", code: "it", region: "Europe", keys: "italy milan cet cest" },
  { city: "Amsterdam", country: "Netherlands", tz: "Europe/Amsterdam", code: "nl", region: "Europe", keys: "netherlands holland cet cest" },
  { city: "Zurich", country: "Switzerland", tz: "Europe/Zurich", code: "ch", region: "Europe", keys: "switzerland geneva cet cest" },
  { city: "Moscow", country: "Russia", tz: "Europe/Moscow", code: "ru", region: "Europe", keys: "russia msk" },
  { city: "New York", country: "United States", tz: "America/New_York", code: "us", region: "Americas", keys: "usa us america nyc est edt washington miami" },
  { city: "Los Angeles", country: "United States", tz: "America/Los_Angeles", code: "us", region: "Americas", keys: "usa us america la california pst pdt san francisco" },
  { city: "Chicago", country: "United States", tz: "America/Chicago", code: "us", region: "Americas", keys: "usa us america cst cdt texas houston dallas" },
  { city: "Toronto", country: "Canada", tz: "America/Toronto", code: "ca", region: "Americas", keys: "canada montreal ottawa est edt" },
  { city: "Vancouver", country: "Canada", tz: "America/Vancouver", code: "ca", region: "Americas", keys: "canada pst pdt" },
  { city: "Mexico City", country: "Mexico", tz: "America/Mexico_City", code: "mx", region: "Americas", keys: "mexico cst" },
  { city: "Sao Paulo", country: "Brazil", tz: "America/Sao_Paulo", code: "br", region: "Americas", keys: "brazil rio brt" },
  { city: "Buenos Aires", country: "Argentina", tz: "America/Argentina/Buenos_Aires", code: "ar", region: "Americas", keys: "argentina art" },
  { city: "Cairo", country: "Egypt", tz: "Africa/Cairo", code: "eg", region: "Africa", keys: "africa middle east egypt eet" },
  { city: "Johannesburg", country: "South Africa", tz: "Africa/Johannesburg", code: "za", region: "Africa", keys: "africa south africa cape town sast" },
  { city: "Lagos", country: "Nigeria", tz: "Africa/Lagos", code: "ng", region: "Africa", keys: "africa nigeria wat" },
  { city: "Nairobi", country: "Kenya", tz: "Africa/Nairobi", code: "ke", region: "Africa", keys: "africa kenya eat" },
  { city: "Sydney", country: "Australia", tz: "Australia/Sydney", code: "au", region: "Oceania", keys: "australia melbourne aedt aest" },
  { city: "Perth", country: "Australia", tz: "Australia/Perth", code: "au", region: "Oceania", keys: "australia awst" },
  { city: "Auckland", country: "New Zealand", tz: "Pacific/Auckland", code: "nz", region: "Oceania", keys: "new zealand nzdt nzst" },
];

const ASIAN_REGIONS = new Set(["Gulf", "West Asia", "South Asia", "Central Asia", "East Asia", "SE Asia"]);
const FILTER_CHIPS = [
  { id: "all", label: "All" },
  { id: "Gulf", label: "Gulf" },
  { id: "South Asia", label: "South Asia" },
  { id: "SE Asia", label: "SE Asia" },
  { id: "East Asia", label: "East Asia" },
  { id: "West Asia", label: "West Asia" },
  { id: "Central Asia", label: "Central Asia" },
];

// DOM references
const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");

const digitalHm = document.getElementById("digital-hm");
const digitalSec = document.getElementById("digital-sec");
const digitalAmPm = document.getElementById("digital-ampm");
const digitalDate = document.getElementById("digital-date");

const cityEl = document.getElementById("city");
const countryEl = document.getElementById("country");
const timezoneEl = document.getElementById("timezone");

const searchInput = document.getElementById("city-search");
const searchClear = document.getElementById("search-clear");
const searchResults = document.getElementById("search-results");
const countryCards = Array.from(document.querySelectorAll(".country-box"));

// Search UI state
let activeFilter = "all";
let highlightedIndex = -1;
let currentMatches = [];
let dropdownOpen = false;

// Detect user's local timezone on initial load
function getInitialLocation() {
  let localTz = "Asia/Kolkata";
  try {
    localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  } catch {
    localTz = "Asia/Kolkata";
  }
  const match = CITIES.find((item) => item.tz === localTz);
  if (match) return { city: match.city, country: match.country, tz: match.tz };

  const parts = localTz.split("/");
  const fallbackCity = (parts[parts.length - 1] || localTz).replace(/_/g, " ");
  const fallbackRegion = parts.length > 1 ? parts[0].replace(/_/g, " ") : "Local";
  return { city: fallbackCity, country: fallbackRegion, tz: localTz };
}

let selectedLocation = getInitialLocation();

// Text normalization helper (case- and accent-insensitive)
function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Cached Intl.DateTimeFormat instances & timezone validity map
const safeTzCache = new Map();
const fullFormatterCache = new Map();
const h24FormatterCache = new Map();
const offsetFormatterCache = new Map();

function resolveTimeZone(timeZone) {
  if (safeTzCache.has(timeZone)) return safeTzCache.get(timeZone);
  let info = { safeTz: timeZone, isFallback: false };
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
  } catch {
    info = { safeTz: "UTC", isFallback: true };
  }
  safeTzCache.set(timeZone, info);
  return info;
}

// Extract exact hour/minute/second/period/date parts for any timezone
function getTimeParts(date, timeZone) {
  const { safeTz } = resolveTimeZone(timeZone);

  let formatter = fullFormatterCache.get(safeTz);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: safeTz,
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    fullFormatterCache.set(safeTz, formatter);
  }

  const map = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }

  let h24Formatter = h24FormatterCache.get(safeTz);
  if (!h24Formatter) {
    h24Formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: safeTz,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    h24FormatterCache.set(safeTz, h24Formatter);
  }

  const h24Map = {};
  for (const part of h24Formatter.formatToParts(date)) {
    if (part.type !== "literal") h24Map[part.type] = part.value;
  }

  const h24 = parseInt(h24Map.hour, 10) % 24;
  const min = parseInt(h24Map.minute, 10);
  const sec = parseInt(h24Map.second, 10);

  return {
    h24,
    min,
    sec,
    hour12: map.hour,
    minute: map.minute,
    second: map.second,
    dayPeriod: (map.dayPeriod || "").toUpperCase(),
    weekday: (map.weekday || "").toUpperCase(),
    day: map.day,
    month: (map.month || "").toUpperCase(),
    year: map.year,
  };
}

// Get short UTC offset label (e.g., GMT+5:30)
function getUtcOffset(date, timeZone) {
  const { safeTz } = resolveTimeZone(timeZone);
  try {
    let formatter = offsetFormatterCache.get(safeTz);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: safeTz,
        timeZoneName: "shortOffset",
      });
      offsetFormatterCache.set(safeTz, formatter);
    }
    const tzPart = formatter.formatToParts(date).find((p) => p.type === "timeZoneName");
    return tzPart ? tzPart.value : "";
  } catch {
    return "";
  }
}

// Update active highlight on the 6 featured country cards & Countries section cards
function updateActiveCard() {
  countryCards.forEach((card) => {
    const isMatch =
      card.dataset.tz === selectedLocation.tz &&
      card.dataset.country === selectedLocation.country;
    card.classList.toggle("active", isMatch);
  });

  if (countriesGrid) {
    countriesGrid.querySelectorAll(".all-country-card").forEach((card) => {
      const isMatch =
        card.dataset.tz === selectedLocation.tz &&
        card.dataset.country === selectedLocation.country;
      card.classList.toggle("active", isMatch);
    });
  }
}

// Update location metadata in the bottom-left corner
function updateLocationInfo(now) {
  const { safeTz, isFallback } = resolveTimeZone(selectedLocation.tz);
  const offset = getUtcOffset(now, safeTz);
  cityEl.textContent = selectedLocation.city;
  countryEl.textContent = selectedLocation.country;
  if (isFallback) {
    timezoneEl.textContent = offset
      ? `${safeTz} (${offset}) · fallback from ${selectedLocation.tz}`
      : `${safeTz} · fallback from ${selectedLocation.tz}`;
  } else {
    timezoneEl.textContent = offset
      ? `${selectedLocation.tz} (${offset})`
      : selectedLocation.tz;
  }
  updateActiveCard();
}

// Live-refresh times & dates inside an open search dropdown without losing scroll/focus
function updateDropdownTimes(now) {
  if (!dropdownOpen || !searchResults) return;
  const rows = searchResults.querySelectorAll(".search-result-item");
  rows.forEach((row) => {
    const tz = row.dataset.tz;
    if (!tz) return;
    const t = getTimeParts(now, tz);
    const timeNode = row.querySelector(".sr-time");
    const dateNode = row.querySelector(".sr-date");
    if (timeNode) timeNode.textContent = `${t.hour12}:${t.minute} ${t.dayPeriod}`;
    if (dateNode) dateNode.textContent = `${t.weekday} ${t.day} ${t.month}`;
  });
}

// Main clock render tick (Analog + Digital + 6 Country Cards + Open Search Dropdown)
function updateAllClocks() {
  const now = new Date();

  // 1. Selected location (Analog + Digital)
  const t = getTimeParts(now, selectedLocation.tz);

  const secondDeg = t.sec * 6;
  const minuteDeg = t.min * 6 + t.sec * 0.1;
  const hourDeg = (t.h24 % 12) * 30 + t.min * 0.5;

  if (hourHand) hourHand.style.transform = `rotate(${hourDeg}deg)`;
  if (minuteHand) minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
  if (secondHand) secondHand.style.transform = `rotate(${secondDeg}deg)`;

  if (digitalHm) digitalHm.textContent = `${t.hour12}:${t.minute}`;
  if (digitalSec) digitalSec.textContent = t.second;
  if (digitalAmPm) digitalAmPm.textContent = t.dayPeriod;
  if (digitalDate) digitalDate.textContent = `${t.weekday} · ${t.day} ${t.month} ${t.year}`;

  // 2. Country cards
  countryCards.forEach((card) => {
    const tz = card.dataset.tz;
    if (!tz) return;
    const ct = getTimeParts(now, tz);
    const timeEl = card.querySelector(".card-time");
    const dateEl = card.querySelector(".card-date");
    if (timeEl) timeEl.textContent = `${ct.hour12}:${ct.minute} ${ct.dayPeriod}`;
    if (dateEl) dateEl.textContent = `${ct.weekday} ${ct.day} ${ct.month}`;
  });

  // 3. Keep open search dropdown live
  updateDropdownTimes(now);

  // 4. Keep Countries section cards live
  updateCountriesSectionTimes(now);
}

// Switch selected location and immediately refresh clocks
function setLocation(loc) {
  selectedLocation = { city: loc.city, country: loc.country, tz: loc.tz };
  const now = new Date();
  updateLocationInfo(now);
  updateAllClocks();
}

// Country card click / keyboard support
countryCards.forEach((card) => {
  const activate = () => {
    setLocation({
      city: card.dataset.city,
      country: card.dataset.country,
      tz: card.dataset.tz,
    });
    if (searchInput && searchInput.value) {
      searchInput.value = "";
      syncClearButton();
    }
  };
  card.addEventListener("click", activate);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

// Toggle clear button visibility
function syncClearButton() {
  if (!searchClear || !searchInput) return;
  searchClear.hidden = searchInput.value.length === 0;
}

// Filter cities by search query and active region chip
function getFilteredCities(query, regionFilter) {
  const q = normalizeText(query.trim());

  let pool = CITIES;
  if (regionFilter !== "all") {
    pool = CITIES.filter((item) => item.region === regionFilter);
  }

  if (!q) {
    // When empty on "All", prioritize Gulf & Asian countries first
    if (regionFilter === "all") {
      return pool.filter((item) => ASIAN_REGIONS.has(item.region));
    }
    return pool;
  }

  // Special region keywords
  if (q === "asia" || q === "asian") {
    return pool.filter((item) => ASIAN_REGIONS.has(item.region));
  }
  if (q === "gulf" || q === "gcc") {
    return pool.filter((item) => item.region === "Gulf");
  }

  // Match city, country, "city, country", timezone city segment, region, or aliases
  const scored = [];
  for (const item of pool) {
    const cityL = normalizeText(item.city);
    const countryL = normalizeText(item.country);
    const cityCountryL = `${cityL}, ${countryL}`;
    const regionL = normalizeText(item.region);
    const tzCityL = normalizeText(item.tz.split("/").slice(1).join(" ").replace(/_/g, " "));
    const keysL = normalizeText(item.keys);

    let score = -1;
    if (cityL === q || countryL === q || cityCountryL === q) score = 0;
    else if (countryL.startsWith(q) || cityL.startsWith(q) || cityCountryL.startsWith(q)) score = 1;
    else if (cityL.includes(q) || countryL.includes(q)) score = 2;
    else if (regionL.includes(q) || tzCityL.includes(q)) score = 3;
    else if (keysL.includes(q)) score = 4;

    if (score >= 0) scored.push({ item, score });
  }

  scored.sort((a, b) => a.score - b.score || a.item.country.localeCompare(b.item.country));
  return scored.map((entry) => entry.item);
}

function hideResults() {
  dropdownOpen = false;
  highlightedIndex = -1;
  if (searchInput) {
    searchInput.setAttribute("aria-expanded", "false");
    searchInput.removeAttribute("aria-activedescendant");
  }
  if (searchResults) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
  }
}

function updateHighlight() {
  if (!searchResults) return;
  const rows = searchResults.querySelectorAll(".search-result-item");
  let activeId = "";
  rows.forEach((row, idx) => {
    const active = idx === highlightedIndex;
    row.classList.toggle("is-highlighted", active);
    row.setAttribute("aria-selected", String(active));
    if (active) {
      activeId = row.id;
      row.scrollIntoView({ block: "nearest" });
    }
  });
  if (searchInput) {
    if (activeId) searchInput.setAttribute("aria-activedescendant", activeId);
    else searchInput.removeAttribute("aria-activedescendant");
  }
}

function selectCity(item) {
  setLocation(item);
  if (searchInput) searchInput.value = `${item.city}, ${item.country}`;
  syncClearButton();
  hideResults();
}

function renderResults() {
  if (!searchResults || !searchInput) return;

  const query = searchInput.value;
  currentMatches = getFilteredCities(query, activeFilter);
  highlightedIndex = -1;
  dropdownOpen = true;
  searchInput.setAttribute("aria-expanded", "true");
  searchInput.removeAttribute("aria-activedescendant");

  searchResults.innerHTML = "";

  // 1. Region quick-filter chips
  const filtersBar = document.createElement("div");
  filtersBar.className = "search-filters";
  FILTER_CHIPS.forEach((chip) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `search-chip${activeFilter === chip.id ? " active" : ""}`;
    btn.textContent = chip.label;
    btn.addEventListener("mousedown", (e) => e.preventDefault());
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      activeFilter = chip.id;
      renderResults();
      searchInput.focus();
    });
    filtersBar.appendChild(btn);
  });
  searchResults.appendChild(filtersBar);

  // 2. Meta header (count + label)
  const meta = document.createElement("div");
  meta.className = "search-meta";
  const label = !query.trim() && activeFilter === "all"
    ? "GULF & ASIAN COUNTRIES"
    : activeFilter === "all"
      ? "SEARCH RESULTS"
      : `${activeFilter.toUpperCase()} COUNTRIES`;
  const leftMeta = document.createElement("span");
  leftMeta.textContent = label;
  const rightMeta = document.createElement("span");
  rightMeta.textContent = `${currentMatches.length}`;
  meta.appendChild(leftMeta);
  meta.appendChild(rightMeta);
  searchResults.appendChild(meta);

  // 3. Scrollable list with flag + city/country + live time & date
  const list = document.createElement("div");
  list.className = "search-list";

  if (currentMatches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "search-empty";
    empty.textContent = "No matching city or country found";
    list.appendChild(empty);
  } else {
    const now = new Date();
    currentMatches.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `search-opt-${idx}`;
      btn.className = "search-result-item";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", "false");
      btn.dataset.tz = item.tz;

      const left = document.createElement("div");
      left.className = "sr-left";

      const flag = document.createElement("img");
      flag.className = "sr-flag";
      flag.src = `https://flagcdn.com/w40/${item.code}.png`;
      flag.alt = `${item.country} Flag`;
      flag.loading = "lazy";

      const place = document.createElement("div");
      place.className = "sr-place";
      const cityName = document.createElement("span");
      cityName.className = "sr-city";
      cityName.textContent = item.city;
      const countryName = document.createElement("span");
      countryName.className = "sr-country";
      countryName.textContent = `${item.country} · ${item.region}`;
      place.appendChild(cityName);
      place.appendChild(countryName);

      left.appendChild(flag);
      left.appendChild(place);

      const right = document.createElement("div");
      right.className = "sr-right";
      const t = getTimeParts(now, item.tz);
      const timeNode = document.createElement("span");
      timeNode.className = "sr-time";
      timeNode.textContent = `${t.hour12}:${t.minute} ${t.dayPeriod}`;
      const dateNode = document.createElement("span");
      dateNode.className = "sr-date";
      dateNode.textContent = `${t.weekday} ${t.day} ${t.month}`;
      right.appendChild(timeNode);
      right.appendChild(dateNode);

      btn.appendChild(left);
      btn.appendChild(right);
      btn.addEventListener("click", () => selectCity(item));
      list.appendChild(btn);
    });
  }

  searchResults.appendChild(list);
  searchResults.hidden = false;
}

if (searchInput) {
  searchInput.addEventListener("focus", () => {
    renderResults();
  });

  searchInput.addEventListener("input", () => {
    syncClearButton();
    renderResults();
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      if (!dropdownOpen) renderResults();
      if (currentMatches.length > 0) {
        e.preventDefault();
        highlightedIndex = (highlightedIndex + 1) % currentMatches.length;
        updateHighlight();
      }
    } else if (e.key === "ArrowUp") {
      if (dropdownOpen && currentMatches.length > 0) {
        e.preventDefault();
        highlightedIndex =
          highlightedIndex <= 0 ? currentMatches.length - 1 : highlightedIndex - 1;
        updateHighlight();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0 && currentMatches[highlightedIndex]) {
        selectCity(currentMatches[highlightedIndex]);
      } else if (currentMatches.length > 0) {
        selectCity(currentMatches[0]);
      }
    } else if (e.key === "Escape") {
      hideResults();
      searchInput.blur();
    }
  });
}

if (searchClear) {
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";
    syncClearButton();
    renderResults();
    searchInput.focus();
  });
}

document.addEventListener("click", (e) => {
  if (!e.target.isConnected) return;
  if (!e.target.closest(".searchbox")) {
    hideResults();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && dropdownOpen) {
    const wasInsideResults = searchResults && searchResults.contains(document.activeElement);
    hideResults();
    if (wasInsideResults && searchInput) searchInput.focus();
  }
});

// Mobile hamburger menu
const hamburgerBtn = document.querySelector(".hamburger-btn");
const navLinks = document.getElementById("navlinks");

if (hamburgerBtn && navLinks) {
  const setMenuOpen = (isOpen) => {
    navLinks.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.textContent = isOpen ? "✕" : "☰";
  };

  hamburgerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !navLinks.classList.contains("open");
    setMenuOpen(isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(e.target) &&
      !hamburgerBtn.contains(e.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navLinks.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

// ==========================================================
// COUNTRIES SECTION (reuses CITIES + Intl.DateTimeFormat)
// ==========================================================
const CAPITAL_META = {
  UAE: { capital: "Abu Dhabi", tz: "Asia/Dubai" },
  Pakistan: { capital: "Islamabad", tz: "Asia/Karachi" },
  Kazakhstan: { capital: "Astana", tz: "Asia/Almaty" },
  Vietnam: { capital: "Hanoi", tz: "Asia/Ho_Chi_Minh" },
  Myanmar: { capital: "Naypyidaw", tz: "Asia/Yangon" },
  Turkey: { capital: "Ankara", tz: "Europe/Istanbul" },
  Palestine: { capital: "Ramallah", tz: "Asia/Gaza" },
  "South Africa": { capital: "Pretoria", tz: "Africa/Johannesburg" },
  Nigeria: { capital: "Abuja", tz: "Africa/Lagos" },
  Switzerland: { capital: "Bern", tz: "Europe/Zurich" },
  "United States": { capital: "Washington, D.C.", tz: "America/New_York", multiTz: true },
  Canada: { capital: "Ottawa", tz: "America/Toronto", multiTz: true },
  Russia: { capital: "Moscow", tz: "Europe/Moscow", multiTz: true },
  Australia: { capital: "Canberra", tz: "Australia/Sydney", multiTz: true },
  Brazil: { capital: "Brasília", tz: "America/Sao_Paulo", multiTz: true },
  Mexico: { capital: "Mexico City", tz: "America/Mexico_City", multiTz: true },
  Indonesia: { capital: "Jakarta", tz: "Asia/Jakarta", multiTz: true },
  "New Zealand": { capital: "Wellington", tz: "Pacific/Auckland", multiTz: true },
  Spain: { capital: "Madrid", tz: "Europe/Madrid", multiTz: true },
};

function buildCountriesList() {
  const byCountry = new Map();
  for (const item of CITIES) {
    if (!byCountry.has(item.country)) {
      const meta = CAPITAL_META[item.country] || {};
      byCountry.set(item.country, {
        country: item.country,
        capital: meta.capital || item.city,
        tz: meta.tz || item.tz,
        code: item.code,
        region: item.region,
        multiTz: Boolean(meta.multiTz),
        keys: `${item.city} ${item.keys || ""}`.trim(),
      });
    } else {
      const existing = byCountry.get(item.country);
      existing.keys += ` ${item.city} ${item.keys || ""}`;
    }
  }
  return Array.from(byCountry.values()).sort((a, b) =>
    a.country.localeCompare(b.country)
  );
}

const COUNTRIES_LIST = buildCountriesList();
const countriesGrid = document.getElementById("countries-grid");
const countriesSearch = document.getElementById("countries-search");
const countriesSearchClear = document.getElementById("countries-search-clear");
const countriesCount = document.getElementById("countries-count");
const countriesEmpty = document.getElementById("countries-empty");
const countriesSection = document.getElementById("countries");
const worldClockSection = document.getElementById("container2");

function filterCountries(query) {
  const q = normalizeText(query.trim());
  if (!q) return COUNTRIES_LIST;
  return COUNTRIES_LIST.filter(
    (item) =>
      normalizeText(item.country).includes(q) ||
      normalizeText(item.capital).includes(q) ||
      normalizeText(item.region).includes(q) ||
      normalizeText(item.tz.replace(/_/g, " ")).includes(q) ||
      normalizeText(item.keys).includes(q)
  );
}

function updateCountriesSectionTimes(now) {
  if (!countriesGrid) return;
  countriesGrid.querySelectorAll(".all-country-card").forEach((card) => {
    const tz = card.dataset.tz;
    if (!tz) return;
    const t = getTimeParts(now, tz);
    const offset = getUtcOffset(now, tz);
    const timeEl = card.querySelector(".acc-time");
    const dateEl = card.querySelector(".acc-date");
    const offsetEl = card.querySelector(".acc-offset");
    if (timeEl) timeEl.textContent = `${t.hour12}:${t.minute}:${t.second} ${t.dayPeriod}`;
    if (dateEl) dateEl.textContent = `${t.weekday} · ${t.day} ${t.month} ${t.year}`;
    if (offsetEl) offsetEl.textContent = offset;
  });
}

function renderCountriesSection() {
  if (!countriesGrid) return;
  const query = countriesSearch ? countriesSearch.value : "";
  const matches = filterCountries(query);

  if (countriesSearchClear) {
    countriesSearchClear.hidden = query.length === 0;
  }
  if (countriesCount) {
    countriesCount.textContent = `${matches.length} ${matches.length === 1 ? "country" : "countries"}`;
  }
  if (countriesEmpty) {
    countriesEmpty.hidden = matches.length > 0;
  }

  countriesGrid.innerHTML = "";
  const now = new Date();
  const fragment = document.createDocumentFragment();

  matches.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "all-country-card";
    card.dataset.tz = item.tz;
    card.dataset.country = item.country;

    if (
      item.tz === selectedLocation.tz &&
      item.country === selectedLocation.country
    ) {
      card.classList.add("active");
    }

    const top = document.createElement("div");
    top.className = "acc-top";

    const flag = document.createElement("img");
    flag.className = "acc-flag";
    flag.src = `https://flagcdn.com/w80/${item.code}.png`;
    flag.alt = `${item.country} Flag`;
    flag.loading = "lazy";

    const titles = document.createElement("div");
    titles.className = "acc-titles";

    const countryName = document.createElement("span");
    countryName.className = "acc-country";
    countryName.textContent = item.country;

    const capitalName = document.createElement("span");
    capitalName.className = "acc-capital";
    capitalName.textContent = `Capital · ${item.capital}`;

    titles.appendChild(countryName);
    titles.appendChild(capitalName);
    top.appendChild(flag);
    top.appendChild(titles);
    card.appendChild(top);

    if (item.multiTz) {
      const badge = document.createElement("span");
      badge.className = "acc-multi-badge";
      badge.textContent = "Capital time · Multiple time zones";
      card.appendChild(badge);
    }

    const timeBlock = document.createElement("div");
    timeBlock.className = "acc-time-block";

    const t = getTimeParts(now, item.tz);
    const timeEl = document.createElement("span");
    timeEl.className = "acc-time";
    timeEl.textContent = `${t.hour12}:${t.minute}:${t.second} ${t.dayPeriod}`;

    const meta = document.createElement("div");
    meta.className = "acc-meta";

    const dateEl = document.createElement("span");
    dateEl.className = "acc-date";
    dateEl.textContent = `${t.weekday} · ${t.day} ${t.month} ${t.year}`;

    const offsetEl = document.createElement("span");
    offsetEl.className = "acc-offset";
    offsetEl.textContent = getUtcOffset(now, item.tz);

    meta.appendChild(dateEl);
    meta.appendChild(offsetEl);
    timeBlock.appendChild(timeEl);
    timeBlock.appendChild(meta);
    card.appendChild(timeBlock);

    card.addEventListener("click", () => {
      setLocation({
        city: item.capital,
        country: item.country,
        tz: item.tz,
      });
      if (searchInput && searchInput.value) {
        searchInput.value = "";
        syncClearButton();
      }
      if (worldClockSection) {
        worldClockSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    fragment.appendChild(card);
  });

  countriesGrid.appendChild(fragment);
}

if (countriesSearch) {
  countriesSearch.addEventListener("input", () => {
    renderCountriesSection();
  });
}

if (countriesSearchClear && countriesSearch) {
  countriesSearchClear.addEventListener("click", () => {
    countriesSearch.value = "";
    renderCountriesSection();
    countriesSearch.focus();
  });
}

// Smooth scroll for Countries nav link
document.querySelectorAll('a[href="#countries"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    if (countriesSection) {
      e.preventDefault();
      countriesSection.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#countries");
    }
  });
});

// Smooth scroll for About nav link
const aboutSection = document.getElementById("about");
document.querySelectorAll('a[href="#about"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    if (aboutSection) {
      e.preventDefault();
      aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#about");
    }
  });
});

// Start clocks immediately and update every second
syncClearButton();
renderCountriesSection();
updateLocationInfo(new Date());
updateAllClocks();
setInterval(updateAllClocks, 1000);
