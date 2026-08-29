// ==============================
// SEC 1
// ==============================

var searchInput = document.getElementById("apod-date-input");
var loadDateBtn = document.getElementById("load-date-btn");
var todayApodBtn = document.getElementById("today-apod-btn");

var apodLoading = document.getElementById("apod-loading");
var apodImage = document.getElementById("apod-image");
var apodVideo = document.getElementById("apod-video");

var apodTitle = document.getElementById("apod-title");
var apodExplanation = document.getElementById("apod-explanation");
var apodDate = document.getElementById("apod-date");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodCopyright = document.getElementById("apod-copyright");
var apodDateInfo = document.getElementById("apod-date-info");
var apodMediaType = document.getElementById("apod-media-type");

var apodDateDisplay = document.getElementById("apod-date-display");
var apodViewFullBtn = document.getElementById("apod-view-full-btn");

var currentResourceUrl = "";

var allLinks = document.querySelectorAll(".nav-link");
var allSections = document.querySelectorAll(".app-section");

//  API Key
var apiKey = "BBRymKxSk7KYVvI414Bp6lqrWSpU4DN3PJfTVR4A";

// Date
function getLocalDateString(dateObj) {

    var year = dateObj.getFullYear();

    var month = String(dateObj.getMonth() + 1).padStart(2, "0");

    var day = String(dateObj.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

function parseLocalDate(dateString) {

    return new Date(dateString + "T00:00:00");
}

var dateNow = getLocalDateString(new Date());

searchInput.value = dateNow;
searchInput.max = dateNow;

function updateDateDisplay(dateString) {

    apodDateDisplay.innerHTML = parseLocalDate(dateString).toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );
}

updateDateDisplay(dateNow);


searchInput.addEventListener("change", function () {

    updateDateDisplay(searchInput.value);

});

//*********************

allLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        allSections.forEach(function (section) {

            section.classList.add("hidden");

        });


        var sectionId = link.getAttribute("data-section");

        document.getElementById(sectionId).classList.remove("hidden");


        allLinks.forEach(function (navLink) {

            navLink.classList.remove("bg-blue-500/10");

            navLink.classList.remove("text-blue-400");

            navLink.classList.add("text-slate-300");

        });


        link.classList.add("bg-blue-500/10");

        link.classList.add("text-blue-400");

        link.classList.remove("text-slate-300");

    });

});

//
loadApod(dateNow);

//fetch
async function getSpaceToday(date) {

    apodLoading.classList.remove("hidden");

    apodImage.classList.add("hidden");

    apodVideo.classList.add("hidden");


    apodTitle.innerHTML = "Loading...";
    apodExplanation.innerHTML = "Loading........";
    apodDate.innerHTML = "Astronomy Picture of the Day - Loading...";
    apodDateDetail.innerHTML = "";
    apodCopyright.innerHTML = "";
    apodDateInfo.innerHTML = "—";
    apodMediaType.innerHTML = "—";

    currentResourceUrl = "";

    var response = await fetch(
        "https://api.nasa.gov/planetary/apod?api_key=" + apiKey + "&date=" + date);

    var data = await response.json();

    // Check API error
    if (!response.ok || data.error) {

        apodTitle.innerHTML = "Unable to load image";

        apodExplanation.innerHTML =
            "Something went wrong while fetching this date's picture.";

        apodCopyright.innerHTML = "";
        apodDate.innerHTML = "Astronomy Picture of the Day - ";

        apodLoading.classList.add("hidden");

        return;
    }
    // *********
    var myDate = parseLocalDate(data.date).toLocaleDateString("en-US", {

        month: "long",
        day: "numeric",
        year: "numeric"

    });

    // Image
    if (data.media_type === "image") {

        var newImage = new Image();

        newImage.src = data.url;


        newImage.onload = function () {

            apodImage.setAttribute("src", data.url);

            apodImage.setAttribute("alt", data.title);

            apodImage.classList.remove("hidden");

            apodLoading.classList.add("hidden");

        };

        if (data.hdurl) {

            currentResourceUrl = data.hdurl;

        }

        else {

            currentResourceUrl = data.url;

        }

    }

    // Video
    else if (data.media_type === "video") {

        apodVideo.classList.remove("hidden");

        apodVideo.setAttribute("src", data.url);

        currentResourceUrl = data.url;

        apodLoading.classList.add("hidden");

    }

    //Information

    apodTitle.innerHTML = data.title;

    apodExplanation.innerHTML = data.explanation;

    apodDate.innerHTML =
        "Astronomy Picture of the Day - " + myDate;

    apodDateDetail.innerHTML =
        '<i class="far fa-calendar mr-2"></i>' + myDate;

    apodDateInfo.innerHTML = myDate;

    apodMediaType.innerHTML = data.media_type;


    if (data.copyright) {

        apodCopyright.innerHTML = "&copy; " + data.copyright;

    }

    else {

        apodCopyright.innerHTML = "";

    }


    //
    updateDateDisplay(data.date);
}

function loadApod(date) {

    searchInput.value = date;

    getSpaceToday(date);

}


loadDateBtn.addEventListener("click", function () {

    loadApod(searchInput.value);

});


todayApodBtn.addEventListener("click", function () {

    loadApod(getLocalDateString(new Date()));

});



// Resolution
apodViewFullBtn.addEventListener("click", function () {

    if (currentResourceUrl) {

        window.open(currentResourceUrl, "_blank");

    }

});


// ==============================
// SEC 2
// ==============================

var featuredLaunch = document.getElementById("featured-launch");
var launchesGrid = document.getElementById("launches-grid");
var launchesCount = document.getElementById("launches-count");
var launchesCountMobile = document.getElementById("launches-count-mobile");

// Fetch 
async function getLaunches() {

    featuredLaunch.innerHTML = "<p class=\"text-slate-400\">Loading launches...</p>";

    launchesGrid.innerHTML = "";

    var response = await fetch(
        "https://ll.thespacedevs.com/2.3.0/launches/upcoming"
    );

    var data = await response.json();

    displayLaunches(data.results);

}

getLaunches();

// Display Launches
function displayLaunches(launches) {

    // Featured Launch
    var launch = launches[0];

    var launchDate = new Date(launch.window_start);

    var featuredDate = launchDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    var featuredTime = launchDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    var daysUntilLaunch = Math.ceil((launchDate - new Date()) / (1000 * 60 * 60 * 24));

    if (daysUntilLaunch < 0) {

        daysUntilLaunch = 0;

    }

    //Image

    var featuredImage = "";

    if (launch.image) {

        featuredImage = `
            <img
                src="${launch.image.image_url}"
                class="w-full h-full object-cover"
                alt="${launch.name}"
            >
        `;

    }
    else {

        featuredImage = `
            <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
            </div>
        `;

    }

    // Featured Launch HTML
    featuredLaunch.innerHTML = `

        <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
        >

            <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
            ></div>

            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

                <div class="flex flex-col justify-between">

                    <div>

                        <div class="flex items-center gap-3 mb-4">

                            <span
                                class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                            >
                                <i class="fas fa-star"></i>
                                Featured Launch
                            </span>

                            <span
                                class="text-green-400 text-sm font-semibold"
                            >
                                ${launch.status.abbrev}
                            </span>

                        </div>


                        <h3 class="text-3xl font-bold mb-3 leading-tight">
                            ${launch.name}
                        </h3>


                        <div
                            class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                        >

                            <div class="flex items-center gap-2">
                                <i class="fas fa-building"></i>
                                <span>
                                    ${launch.launch_service_provider.name}
                                </span>
                            </div>

                            <div class="flex items-center gap-2">
                                <i class="fas fa-rocket"></i>
                                <span>
                                    ${launch.rocket.configuration.full_name}
                                </span>
                            </div>

                        </div>


                        <div
                            class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                        >

                            <i class="fas fa-clock text-2xl text-blue-400"></i>

                            <div>

                                <p class="text-2xl font-bold text-blue-400">
                                    ${daysUntilLaunch}
                                </p>

                                <p class="text-xs text-slate-400">
                                    Days Until Launch
                                </p>

                            </div>

                        </div>


                        <div class="grid xl:grid-cols-2 gap-4 mb-6">

                            <div class="bg-slate-900/50 rounded-xl p-4">

                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-calendar"></i>
                                    Launch Date
                                </p>

                                <p class="font-semibold">
                                    ${featuredDate}
                                </p>

                            </div>


                            <div class="bg-slate-900/50 rounded-xl p-4">

                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-clock"></i>
                                    Launch Time
                                </p>

                                <p class="font-semibold">
                                    ${featuredTime} UTC
                                </p>

                            </div>


                            <div class="bg-slate-900/50 rounded-xl p-4">

                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-map-marker-alt"></i>
                                    Location
                                </p>

                                <p class="font-semibold text-sm">
                                    ${launch.pad.location.name}
                                </p>

                            </div>


                            <div class="bg-slate-900/50 rounded-xl p-4">

                                <p
                                    class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                                >
                                    <i class="fas fa-globe"></i>
                                    Country
                                </p>

                                <p class="font-semibold">
                                    ${launch.pad.country.name}
                                </p>

                            </div>

                        </div>


                        <p class="text-slate-300 leading-relaxed mb-6">
                            ${launch.mission
            ? launch.mission.description
            : "No mission description available."
        }
                        </p>

                    </div>


                    <div class="flex flex-col md:flex-row gap-3">

                        <button
                            class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                        >
                            <i class="fas fa-info-circle"></i>
                            View Full Details
                        </button>

                        <div class="icons self-end md:self-center">

                            <button
                                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                            >
                                <i class="far fa-heart"></i>
                            </button>

                            <button
                                class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                            >
                                <i class="fas fa-bell"></i>
                            </button>

                        </div>

                    </div>

                </div>


                <div class="relative">

                    <div
                        class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                    >

                        ${featuredImage}

                        <div
                            class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                        ></div>

                    </div>

                </div>

            </div>

        </div>

    `;


    // Small Launch Cards
    var box = "";

    for (var i = 1; i < launches.length; i++) {

        var cardLaunchDate = new Date(launches[i].window_start);

        var date = cardLaunchDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

        var time = cardLaunchDate.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });


        var image = "";


        if (launches[i].image) {

            image = `
                <img
                    src="${launches[i].image.image_url}"
                    class="w-full h-full object-cover"
                    alt="${launches[i].name}"
                >
            `;

        }
        else {

            image = `
                <i class="fas fa-rocket text-5xl text-slate-700"></i>
            `;

        }


        box += `

            <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >

                <div
                    class="relative h-48 bg-slate-900/50 flex items-center justify-center"
                >

                    ${image}

                    <div class="absolute top-3 right-3">

                        <span
                            class="px-3 py-1 bg-black/60 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                        >
                            ${launches[i].status.abbrev}
                        </span>

                    </div>

                </div>


                <div class="p-5">

                    <div class="mb-3">

                        <h4
                            class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                        >
                            ${launches[i].name}
                        </h4>

                        <p class="text-sm text-slate-400 flex items-center gap-2">

                            <i class="fas fa-building text-xs"></i>

                            ${launches[i].launch_service_provider.name}

                        </p>

                    </div>


                    <div class="space-y-2 mb-4">

                        <div class="flex items-center gap-2 text-sm">

                            <i class="fas fa-calendar text-slate-500 w-4"></i>

                            <span class="text-slate-300">
                                ${date}
                            </span>

                        </div>


                        <div class="flex items-center gap-2 text-sm">

                            <i class="fas fa-clock text-slate-500 w-4"></i>

                            <span class="text-slate-300">
                                ${time} UTC
                            </span>

                        </div>


                        <div class="flex items-center gap-2 text-sm">

                            <i class="fas fa-rocket text-slate-500 w-4"></i>

                            <span class="text-slate-300">
                                ${launches[i].rocket.configuration.full_name}
                            </span>

                        </div>


                        <div class="flex items-center gap-2 text-sm">

                            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>

                            <span class="text-slate-300 line-clamp-1">
                                ${launches[i].pad.location.name}
                            </span>

                        </div>

                    </div>


                    <div
                        class="flex items-center gap-2 pt-4 border-t border-slate-700"
                    >

                        <button
                            class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                        >
                            Details
                        </button>

                        <button
                            class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                        >
                            <i class="far fa-heart"></i>
                        </button>

                    </div>

                </div>

            </div>

        `;

    }


    launchesGrid.innerHTML = box;


    // Launches Count
    launchesCount.innerHTML = launches.length + " Launches";

    launchesCountMobile.innerHTML = launches.length;

}

// ==============================
// SEC 3
// ==============================

// Get HTML Elements

var planetsGrid = document.getElementById("planets-grid");
var comparisonTbody = document.getElementById("planet-comparison-tbody");
 
var planetDetailImage = document.getElementById("planet-detail-image");
var planetDetailName = document.getElementById("planet-detail-name");
var planetDetailDescription = document.getElementById("planet-detail-description");
var planetDistance = document.getElementById("planet-distance");
var planetRadius = document.getElementById("planet-radius");
var planetMass = document.getElementById("planet-mass");
var planetDensity = document.getElementById("planet-density");
var planetOrbitalPeriod = document.getElementById("planet-orbital-period");
var planetRotation = document.getElementById("planet-rotation");
var planetMoons = document.getElementById("planet-moons");
var planetGravity = document.getElementById("planet-gravity");
var planetDiscoverer = document.getElementById("planet-discoverer");
var planetDiscoveryDate = document.getElementById("planet-discovery-date");
var planetBodyType = document.getElementById("planet-body-type");
var planetVolume = document.getElementById("planet-volume");
var planetFactMass = document.getElementById("planet-fact-mass");
var planetFactGravity = document.getElementById("planet-fact-gravity");
var planetFactDensity = document.getElementById("planet-fact-density");
var planetFactAxialTilt = document.getElementById("planet-fact-axial-tilt");
var planetPerihelion = document.getElementById("planet-perihelion");
var planetAphelion = document.getElementById("planet-aphelion");
var planetEccentricity = document.getElementById("planet-eccentricity");
var planetInclination = document.getElementById("planet-inclination");
var planetAxialTilt = document.getElementById("planet-axial-tilt");
var planetTemp = document.getElementById("planet-temp");
var planetEscape = document.getElementById("planet-escape");


// Store all planets

var allPlanets = [];


// Planet Colors

var planetColors = {
    mercury: "#9ca3af",
    venus: "#f97316",
    earth: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fb923c",
    saturn: "#facc15",
    uranus: "#06b6d4",
    neptune: "#2563eb"
};


// Type Badge Colors

var typeBadgeColors = {
    "Terrestrial": {
        bg: "rgba(249, 115, 22, 0.5)",
        text: "#fed7aa"
    },

    "Gas Giant": {
        bg: "rgba(168, 85, 247, 0.5)",
        text: "#e9d5ff"
    },

    "Ice Giant": {
        bg: "rgba(59, 130, 246, 0.5)",
        text: "#bfdbfe"
    }
};


// Format Scientific Numbers

function formatScientific(value, exponent, unit) {

    return value+ " × 10<sup>" + exponent + "</sup> " + unit;

}


// Fetch Planets

async function getPlanets() {

    planetsGrid.innerHTML =
        "<p class=\"text-slate-400\">Loading planets...</p>";

    comparisonTbody.innerHTML = "";

    var response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");

    var data = await response.json();

    var planets = data.bodies;

    allPlanets = planets;

    displayPlanets(planets);
}


// Run Function

getPlanets();


// Display Planets

function displayPlanets(planets) {

    var earthMassKg = 0;

    var defaultPlanet = planets[0];

    var boxCard = "";

    var tableRows = "";


    for (var i = 0; i < planets.length; i++) {

        var planet = planets[i];

        if (planet.englishName === "Earth") {

            earthMassKg = planet.mass.massValue * Math.pow(10, planet.mass.massExponent);

            defaultPlanet = planet;
        }


        var accentColor = planetColors[planet.englishName.toLowerCase()];

        var badgeColor = typeBadgeColors[planet.type];

        var distanceAU = (planet.semimajorAxis / 149597870.7).toFixed(2);

        // Card
        boxCard += `
            <div
                class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
                style="--planet-color: ${accentColor}"
                onclick="showPlanetDetail(allPlanets[${i}])"
                onmouseover="this.style.borderColor='${accentColor}80'"
                onmouseout="this.style.borderColor='#334155'">

                <div class="relative mb-3 h-24 flex items-center justify-center">

                    <img
                        class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                        src="${planet.image}"
                        alt="${planet.englishName}"
                    />

                </div>

                <h4 class="font-semibold text-center text-sm">
                    ${planet.englishName}
                </h4>

                <p class="text-xs text-slate-400 text-center">
                    ${distanceAU} AU
                </p>

            </div>
        `;

        // Table Row

        var diameter = Math.round(planet.meanRadius * 2);

        var orbitYears = (planet.sideralOrbit / 365.25).toFixed(1);

        var periodText = orbitYears + " years";


        if (planet.sideralOrbit < 365.25) {

            periodText = Math.round(planet.sideralOrbit) + " days";
        }


        var moonCount = 0;


        if (planet.moons) {

            moonCount = planet.moons.length;
        }


        var thisMassKg =
            planet.mass.massValue * Math.pow(10, planet.mass.massExponent);

        var massRatio = (thisMassKg / earthMassKg).toFixed(3);


        tableRows += `
            <tr class="hover:bg-slate-800/30 transition-colors">

                <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">

                    <div class="flex items-center space-x-2 md:space-x-3">

                        <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color: ${accentColor}">
                        </div>

                        <span class="font-semibold text-sm md:text-base whitespace-nowrap">
                            ${planet.englishName}
                        </span>

                    </div>

                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                    ${distanceAU}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                    ${diameter.toLocaleString()}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                    ${massRatio}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                    ${periodText}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap">
                    ${moonCount}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">

                    <span
                        class="px-2 py-1 rounded text-xs"
                        style="background-color: ${badgeColor.bg}; color: ${badgeColor.text}">
                        ${planet.type}
                    </span>

                </td>

            </tr>
        `;
    }


    planetsGrid.innerHTML = boxCard;

    comparisonTbody.innerHTML = tableRows;

    showPlanetDetail(defaultPlanet);
}

//  Big Detail
function showPlanetDetail(planet) {

    planetDetailImage.setAttribute("src",planet.image);

    planetDetailImage.setAttribute("alt",planet.englishName);

    planetDetailName.innerHTML = planet.englishName;

    planetDetailDescription.innerHTML = planet.description;


    planetDistance.innerHTML = (planet.semimajorAxis / 1000000).toFixed(1) +"M km";

    planetRadius.innerHTML =Math.round(planet.meanRadius)+" km";

    planetMass.innerHTML =formatScientific(planet.mass.massValue,planet.mass.massExponent,"kg");

    planetDensity.innerHTML =planet.density.toFixed(2)  +" g/cm³";

    planetOrbitalPeriod.innerHTML =planet.sideralOrbit.toFixed(2)  +" days";

    // planetRotation.innerHTML =planet.sideralRotation.toFixed(2) +" hours";
    if (planet.sideralRotation < 0) {

        planetRotation.innerHTML =Math.abs(planet.sideralRotation).toFixed(2) +" hours (retrograde)";

    }
    else {

        planetRotation.innerHTML =planet.sideralRotation.toFixed(2) +" hours";
    }


    if (planet.moons) {

        planetMoons.innerHTML =planet.moons.length;

    }
    else {

        planetMoons.innerHTML = 0;
    }


    planetGravity.innerHTML =planet.gravity.toFixed(2) +" m/s²";


    // Discovery Info
    if (planet.discoveredBy) {

        planetDiscoverer.innerHTML =planet.discoveredBy;

        planetDiscoveryDate.innerHTML =planet.discoveryDate;

    }
    else {

        planetDiscoverer.innerHTML ="Known since antiquity";

        planetDiscoveryDate.innerHTML ="Ancient";
    }


    planetBodyType.innerHTML = planet.bodyType;


    planetVolume.innerHTML =
        formatScientific(planet.vol.volValue, planet.vol.volExponent,"km³");

    planetPerihelion.innerHTML =(planet.perihelion / 1000000).toFixed(1) +"M km";

    planetAphelion.innerHTML =(planet.aphelion / 1000000).toFixed(1) +"M km";

    planetEccentricity.innerHTML =  planet.eccentricity.toFixed(5);

    if (planet.inclination) {

        planetInclination.innerHTML =  planet.inclination.toFixed(2) +  "°";

    }
    else {

        planetInclination.innerHTML = "N/A";
    }

    planetAxialTilt.innerHTML = planet.axialTilt + "°";

    planetTemp.innerHTML = planet.avgTemp + "°C";

    planetEscape.innerHTML =
        (planet.escape / 1000).toFixed(2) +" km/s";

    // Quick Facts
    planetFactMass.innerHTML = "Mass: " + formatScientific(planet.mass.massValue, planet.mass.massExponent, "kg") + ".";
 
    planetFactGravity.innerHTML = "Surface gravity: " + planet.gravity + " m/s².";
 
    planetFactDensity.innerHTML = "Density: " + planet.density + " g/cm³.";
 
    planetFactAxialTilt.innerHTML = "Axial tilt: " + planet.axialTilt + "°.";
 
}