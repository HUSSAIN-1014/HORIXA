// Horixa — Live World Clock Script

const CITIES = [
  { city: "New Delhi", country: "India", tz: "Asia/Kolkata", keys: "india delhi mumbai kolkata bangalore chennai hyderabad ist" },
  { city: "Mumbai", country: "India", tz: "Asia/Kolkata", keys: "india bombay maharashtra" },
  { city: "Bengaluru", country: "India", tz: "Asia/Kolkata", keys: "india bangalore karnataka" },
  { city: "Kolkata", country: "India", tz: "Asia/Kolkata", keys: "india calcutta west bengal" },
  { city: "Tokyo", country: "Japan", tz: "Asia/Tokyo", keys: "japan osaka kyoto jst" },
  { city: "London", country: "United Kingdom", tz: "Europe/London", keys: "uk britain england great britain gmt bst" },
  { city: "New York", country: "United States", tz: "America/New_York", keys: "usa us america nyc est edt washington miami" },
  { city: "Los Angeles", country: "United States", tz: "America/Los_Angeles", keys: "usa us america la california pst pdt san francisco" },
  { city: "Chicago", country: "United States", tz: "America/Chicago", keys: "usa us america cst cdt texas houston dallas" },
  { city: "Riyadh", country: "Saudi Arabia", tz: "Asia/Riyadh", keys: "saudi ksa jeddah makkah mecca madinah ast" },
  { city: "Dubai", country: "UAE", tz: "Asia/Dubai", keys: "uae united arab emirates abu dhabi sharjah gst" },
  { city: "Abu Dhabi", country: "UAE", tz: "Asia/Dubai", keys: "uae united arab emirates" },
  { city: "Karachi", country: "Pakistan", tz: "Asia/Karachi", keys: "pakistan lahore islamabad pkt" },
  { city: "Dhaka", country: "Bangladesh", tz: "Asia/Dhaka", keys: "bangladesh bst" },
  { city: "Singapore", country: "Singapore", tz: "Asia/Singapore", keys: "singapore sgt" },
  { city: "Kuala Lumpur", country: "Malaysia", tz: "Asia/Kuala_Lumpur", keys: "malaysia kl myt" },
  { city: "Bangkok", country: "Thailand", tz: "Asia/Bangkok", keys: "thailand ict" },
  { city: "Jakarta", country: "Indonesia", tz: "Asia/Jakarta", keys: "indonesia wib" },
  { city: "Seoul", country: "South Korea", tz: "Asia/Seoul", keys: "korea south korea kst" },
  { city: "Beijing", country: "China", tz: "Asia/Shanghai", keys: "china shanghai cst" },
  { city: "Hong Kong", country: "Hong Kong", tz: "Asia/Hong_Kong", keys: "hong kong hkt" },
  { city: "Manila", country: "Philippines", tz: "Asia/Manila", keys: "philippines pht" },
  { city: "Doha", country: "Qatar", tz: "Asia/Qatar", keys: "qatar ast" },
  { city: "Kuwait City", country: "Kuwait", tz: "Asia/Kuwait", keys: "kuwait ast" },
  { city: "Muscat", country: "Oman", tz: "Asia/Muscat", keys: "oman gst" },
  { city: "Istanbul", country: "Turkey", tz: "Europe/Istanbul", keys: "turkey turkiye trt ankara" },
  { city: "Paris", country: "France", tz: "Europe/Paris", keys: "france cet cest" },
  { city: "Berlin", country: "Germany", tz: "Europe/Berlin", keys: "germany munich frankfurt cet cest" },
  { city: "Madrid", country: "Spain", tz: "Europe/Madrid", keys: "spain barcelona cet cest" },
  { city: "Rome", country: "Italy", tz: "Europe/Rome", keys: "italy milan cet cest" },
  { city: "Amsterdam", country: "Netherlands", tz: "Europe/Amsterdam", keys: "netherlands holland cet cest" },
  { city: "Zurich", country: "Switzerland", tz: "Europe/Zurich", keys: "switzerland geneva cet cest" },
  { city: "Moscow", country: "Russia", tz: "Europe/Moscow", keys: "russia msk" },
  { city: "Cairo", country: "Egypt", tz: "Africa/Cairo", keys: "egypt eet" },
  { city: "Johannesburg", country: "South Africa", tz: "Africa/Johannesburg", keys: "south africa cape town sast" },
  { city: "Lagos", country: "Nigeria", tz: "Africa/Lagos", keys: "nigeria wat" },
  { city: "Nairobi", country: "Kenya", tz: "Africa/Nairobi", keys: "kenya eat" },
  { city: "Toronto", country: "Canada", tz: "America/Toronto", keys: "canada montreal ottawa est edt" },
  { city: "Vancouver", country: "Canada", tz: "America/Vancouver", keys: "canada pst pdt" },
  { city: "Mexico City", country: "Mexico", tz: "America/Mexico_City", keys: "mexico cst" },
  { city: "Sao Paulo", country: "Brazil", tz: "America/Sao_Paulo", keys: "brazil rio brt" },
  { city: "Buenos Aires", country: "Argentina", tz: "America/Argentina/Buenos_Aires", keys: "argentina art" },
  { city: "Sydney", country: "Australia", tz: "Australia/Sydney", keys: "australia melbourne aedt aest" },
  { city: "Perth", country: "Australia", tz: "Australia/Perth", keys: "australia awst" },
  { city: "Auckland", country: "New Zealand", tz: "Pacific/Auckland", keys: "new zealand nzdt nzst" },
  { city: "Kathmandu", country: "Nepal", tz: "Asia/Kathmandu", keys: "nepal npt" },
  { city: "Colombo", country: "Sri Lanka", tz: "Asia/Colombo", keys: "sri lanka" },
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
const searchResults = document.getElementById("search-results");
const countryCards = Array.from(document.querySelectorAll(".country-box"));

// Detect user's local timezone on initial load
function getInitialLocation() {
  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  const match = CITIES.find((item) => item.tz === localTz);
  if (match) return { city: match.city, country: match.country, tz: match.tz };

  const parts = localTz.split("/");
  const fallbackCity = (parts[parts.length - 1] || localTz).replace(/_/g, " ");
  const fallbackRegion = parts.length > 1 ? parts[0].replace(/_/g, " ") : "Local";
  return { city: fallbackCity, country: fallbackRegion, tz: localTz };
}

let selectedLocation = getInitialLocation();

// Extract exact hour/minute/second/period/date parts for any timezone
function getTimeParts(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const map = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }

  const h24Formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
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
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "shortOffset",
    }).formatToParts(date);
    const tzPart = parts.find((p) => p.type === "timeZoneName");
    return tzPart ? tzPart.value : "";
  } catch {
    return "";
  }
}

// Update active highlight on the 6 country cards
function updateActiveCard() {
  countryCards.forEach((card) => {
    const isMatch = card.dataset.tz === selectedLocation.tz;
    card.classList.toggle("active", isMatch);
  });
}

// Update location metadata in the bottom-left corner
function updateLocationInfo(now) {
  const offset = getUtcOffset(now, selectedLocation.tz);
  cityEl.textContent = selectedLocation.city;
  countryEl.textContent = selectedLocation.country;
  timezoneEl.textContent = offset
    ? `${selectedLocation.tz} (${offset})`
    : selectedLocation.tz;
  updateActiveCard();
}

// Main clock render tick (Analog + Digital + 6 Country Cards)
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
  };
  card.addEventListener("click", activate);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate();
    }
  });
});

// Search filtering
function findMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return CITIES.filter(
    (item) =>
      item.city.toLowerCase().includes(q) ||
      item.country.toLowerCase().includes(q) ||
      item.tz.toLowerCase().includes(q) ||
      item.keys.toLowerCase().includes(q)
  ).slice(0, 6);
}

function hideResults() {
  if (searchResults) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
  }
}

function renderResults(matches) {
  if (!searchResults) return;
  if (!searchInput.value.trim()) {
    hideResults();
    return;
  }

  searchResults.innerHTML = "";
  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "search-empty";
    empty.textContent = "No matching city or country found";
    searchResults.appendChild(empty);
  } else {
    const now = new Date();
    matches.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";

      const left = document.createElement("span");
      left.textContent = `${item.city}, ${item.country}`;

      const right = document.createElement("span");
      right.className = "search-result-sub";
      const t = getTimeParts(now, item.tz);
      right.textContent = `${t.hour12}:${t.minute} ${t.dayPeriod}`;

      btn.appendChild(left);
      btn.appendChild(right);
      btn.addEventListener("click", () => {
        setLocation(item);
        searchInput.value = `${item.city}, ${item.country}`;
        hideResults();
      });
      searchResults.appendChild(btn);
    });
  }

  searchResults.hidden = false;
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderResults(findMatches(searchInput.value));
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const matches = findMatches(searchInput.value);
      if (matches.length > 0) {
        setLocation(matches[0]);
        searchInput.value = `${matches[0].city}, ${matches[0].country}`;
        hideResults();
      }
    } else if (e.key === "Escape") {
      hideResults();
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".searchbox")) {
      hideResults();
    }
  });
}

// Start clocks immediately and update every second
updateLocationInfo(new Date());
updateAllClocks();
setInterval(updateAllClocks, 1000);
