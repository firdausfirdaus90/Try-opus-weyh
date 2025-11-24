// Vaccination data for different destinations
const destinations = [
    // Africa
    {
        country: "Kenya",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Cholera"]
    },
    {
        country: "Tanzania",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Cholera", "Meningitis ACWY"]
    },
    {
        country: "South Africa",
        region: "africa",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Egypt",
        region: "africa",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Morocco",
        region: "africa",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Ghana",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Meningitis ACWY", "Cholera"]
    },
    {
        country: "Nigeria",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Meningitis ACWY", "Cholera"]
    },
    {
        country: "Uganda",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Cholera"]
    },
    {
        country: "Ethiopia",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Meningitis ACWY"]
    },
    {
        country: "Senegal",
        region: "africa",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Meningitis ACWY"]
    },

    // Asia
    {
        country: "Thailand",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "India",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies", "Cholera"]
    },
    {
        country: "Vietnam",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Cambodia",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Indonesia",
        region: "asia",
        required: ["Yellow Fever (if arriving from infected area)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Philippines",
        region: "asia",
        required: ["Yellow Fever (if arriving from infected area)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Malaysia",
        region: "asia",
        required: ["Yellow Fever (if arriving from infected area)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis"]
    },
    {
        country: "Singapore",
        region: "asia",
        required: ["Yellow Fever (if arriving from infected area)"],
        recommended: ["Hepatitis A", "Hepatitis B"]
    },
    {
        country: "Nepal",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Sri Lanka",
        region: "asia",
        required: ["Yellow Fever (if arriving from infected area)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "China",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Japanese Encephalitis", "Rabies"]
    },
    {
        country: "Japan",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Japanese Encephalitis"]
    },
    {
        country: "South Korea",
        region: "asia",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Japanese Encephalitis"]
    },

    // Central America
    {
        country: "Costa Rica",
        region: "central-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B"]
    },
    {
        country: "Panama",
        region: "central-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Guatemala",
        region: "central-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Belize",
        region: "central-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B"]
    },
    {
        country: "Nicaragua",
        region: "central-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Mexico",
        region: "central-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B"]
    },

    // South America
    {
        country: "Brazil",
        region: "south-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Peru",
        region: "south-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Argentina",
        region: "south-america",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Chile",
        region: "south-america",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B"]
    },
    {
        country: "Colombia",
        region: "south-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Ecuador",
        region: "south-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Bolivia",
        region: "south-america",
        required: ["Yellow Fever (certain areas)"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },
    {
        country: "Venezuela",
        region: "south-america",
        required: ["Yellow Fever"],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies"]
    },

    // Middle East
    {
        country: "United Arab Emirates",
        region: "middle-east",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B"]
    },
    {
        country: "Saudi Arabia",
        region: "middle-east",
        required: ["Meningitis ACWY (for Hajj/Umrah)"],
        recommended: ["Hepatitis A", "Hepatitis B", "Typhoid"]
    },
    {
        country: "Jordan",
        region: "middle-east",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B"]
    },
    {
        country: "Israel",
        region: "middle-east",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B"]
    },
    {
        country: "Turkey",
        region: "middle-east",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Typhoid", "Rabies"]
    },
    {
        country: "Oman",
        region: "middle-east",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Typhoid"]
    },

    // Oceania
    {
        country: "Australia",
        region: "oceania",
        required: [],
        recommended: ["Hepatitis B"]
    },
    {
        country: "New Zealand",
        region: "oceania",
        required: [],
        recommended: ["Hepatitis B"]
    },
    {
        country: "Fiji",
        region: "oceania",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B"]
    },
    {
        country: "Papua New Guinea",
        region: "oceania",
        required: [],
        recommended: ["Hepatitis A", "Typhoid", "Hepatitis B", "Rabies", "Japanese Encephalitis"]
    },

    // Europe
    {
        country: "Russia",
        region: "europe",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Tick-borne Encephalitis", "Rabies"]
    },
    {
        country: "Poland",
        region: "europe",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Tick-borne Encephalitis"]
    },
    {
        country: "Czech Republic",
        region: "europe",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Tick-borne Encephalitis"]
    },
    {
        country: "Austria",
        region: "europe",
        required: [],
        recommended: ["Hepatitis A", "Tick-borne Encephalitis"]
    },
    {
        country: "Albania",
        region: "europe",
        required: [],
        recommended: ["Hepatitis A", "Hepatitis B", "Typhoid"]
    }
];

// DOM Elements
const searchInput = document.getElementById('destination-search');
const searchResults = document.getElementById('search-results');
const regionFilter = document.getElementById('region-filter');
const resultsContainer = document.getElementById('results-container');

// Search functionality
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();

    if (searchTerm === '') {
        searchResults.innerHTML = '';
        return;
    }

    const filtered = destinations.filter(dest =>
        dest.country.toLowerCase().includes(searchTerm)
    );

    displaySearchResults(filtered);
});

function displaySearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="padding: 10px; color: #999;">No destinations found</p>';
        return;
    }

    searchResults.innerHTML = results.map(dest =>
        `<div class="search-result-item" onclick="showDestination('${dest.country}')">
            ${dest.country} - ${formatRegion(dest.region)}
        </div>`
    ).join('');
}

// Region filter
regionFilter.addEventListener('change', function() {
    const region = this.value;

    if (region === 'all') {
        displayAllDestinations();
    } else {
        const filtered = destinations.filter(dest => dest.region === region);
        displayDestinations(filtered);
    }
});

function showDestination(countryName) {
    const destination = destinations.find(dest => dest.country === countryName);
    if (destination) {
        displayDestinations([destination]);
        searchInput.value = '';
        searchResults.innerHTML = '';

        // Scroll to results
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function displayDestinations(dests) {
    if (dests.length === 0) {
        resultsContainer.innerHTML = '<p class="instruction">No destinations found for this region</p>';
        return;
    }

    resultsContainer.innerHTML = dests.map(dest => `
        <div class="destination-card">
            <h2>${dest.country}</h2>
            <span class="region-tag">${formatRegion(dest.region)}</span>

            ${dest.required.length > 0 ? `
                <div class="vaccine-category">
                    <h3>🔴 Required Vaccinations</h3>
                    <div class="vaccine-list">
                        ${dest.required.map(vaccine => `
                            <div class="vaccine-item required">
                                <div class="vaccine-name">${vaccine}</div>
                                <span class="vaccine-badge required">Required</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            ${dest.recommended.length > 0 ? `
                <div class="vaccine-category">
                    <h3>🟠 Recommended Vaccinations</h3>
                    <div class="vaccine-list">
                        ${dest.recommended.map(vaccine => `
                            <div class="vaccine-item recommended">
                                <div class="vaccine-name">${vaccine}</div>
                                <span class="vaccine-badge recommended">Recommended</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            ${dest.required.length === 0 && dest.recommended.length === 0 ? `
                <p style="color: #4caf50; font-weight: 600;">✓ No specific vaccinations required beyond routine UK vaccines</p>
            ` : ''}
        </div>
    `).join('');
}

function displayAllDestinations() {
    const groupedByRegion = {};

    destinations.forEach(dest => {
        if (!groupedByRegion[dest.region]) {
            groupedByRegion[dest.region] = [];
        }
        groupedByRegion[dest.region].push(dest);
    });

    let html = '<h2 style="color: #667eea; margin-bottom: 30px;">All Destinations</h2>';

    Object.keys(groupedByRegion).sort().forEach(region => {
        html += `
            <h3 style="color: #764ba2; margin: 30px 0 20px 0; font-size: 1.5em;">
                ${formatRegion(region)}
            </h3>
        `;
        html += groupedByRegion[region].map(dest => `
            <div class="destination-card">
                <h2>${dest.country}</h2>

                ${dest.required.length > 0 ? `
                    <div class="vaccine-category">
                        <h3>🔴 Required</h3>
                        <div class="vaccine-list">
                            ${dest.required.map(vaccine => `
                                <div class="vaccine-item required">
                                    <div class="vaccine-name">${vaccine}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${dest.recommended.length > 0 ? `
                    <div class="vaccine-category">
                        <h3>🟠 Recommended</h3>
                        <div class="vaccine-list">
                            ${dest.recommended.map(vaccine => `
                                <div class="vaccine-item recommended">
                                    <div class="vaccine-name">${vaccine}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `).join('');
    });

    resultsContainer.innerHTML = html;
}

function formatRegion(region) {
    return region.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Accordion functionality
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
        const isActive = this.classList.contains('active');

        // Close all accordions
        document.querySelectorAll('.accordion-header').forEach(h => {
            h.classList.remove('active');
            h.nextElementSibling.style.maxHeight = null;
        });

        // Open clicked accordion if it wasn't active
        if (!isActive) {
            this.classList.add('active');
            const content = this.nextElementSibling;
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('UK Travel Vaccination Checker loaded');
    console.log(`Total destinations: ${destinations.length}`);
});
