
const places = [
{
name:"Jaipur",
category:"Heritage",
description:"The Pink City, famous for royal palaces, forts and colorful markets.",
attractions:["Amber Fort","Hawa Mahal","City Palace","Jantar Mantar","Nahargarh Fort"],
image:"https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85"
},
{
name:"Udaipur",
category:"Heritage",
description:"The City of Lakes, known for romantic views and magnificent palaces.",
attractions:["City Palace","Lake Pichola","Jag Mandir","Fateh Sagar Lake","Saheliyon Ki Bari"],
image:"https://i.ibb.co/G3H8ZPfm/UNADJUSTEDNONRAW-thumb-b808-1024x680.jpg"
},
{
name:"Jaisalmer",
category:"Adventure",
description:"Discover the Golden City and experience the magic of the Thar Desert.",
attractions:["Jaisalmer Fort","Sam Sand Dunes","Patwon Ki Haveli","Gadisar Lake","Kuldhara Village"],
image:"https://i.ibb.co/jPgX3wPX/6d7ad176-09a1-4e83-863d-6b3758518d4e.webp"
},
{
name:"Jodhpur",
category:"Heritage",
description:"The Blue City, featuring mighty forts and beautiful blue houses.",
attractions:["Mehrangarh Fort","Umaid Bhawan Palace","Jaswant Thada","Toorji Ka Jhalra"],
image:"https://i.ibb.co/fzL0B0NM/mehrangarh-fort-jodhpur-rajasthan-india-729113-2584.jpg"
},
{
name:"Pushkar",
category:"Spiritual",
description:"A sacred town with a holy lake, temples and colorful bazaars.",
attractions:["Brahma Temple","Pushkar Lake","Savitri Temple","Pushkar Market"],
image:"https://i.ibb.co/20ZbCZRQ/pushkar-lake.jpg"
},
{
name:"Mount Abu",
category:"Nature",
description:"A beautiful hill station with green landscapes and peaceful lakes.",
attractions:["Nakki Lake","Dilwara Temples","Guru Shikhar","Sunset Point"],
image:"https://i.ibb.co/GfLBrRYk/1790330736546236847-tr-w-1536-q-75-f-auto.jpg"
},
{
name:"Bikaner",
category:"Heritage",
description:"Explore desert architecture, traditional culture and delicious snacks.",
attractions:["Junagarh Fort","Karni Mata Temple","Lalgarh Palace","Rampuria Havelis"],
image:"https://i.ibb.co/Pvhd4BB6/The-Laxmi-Niwas-Palace-Bikaner-Rajasthan.jpg"
},
{
name:"Chittorgarh",
category:"Heritage",
description:"A historic land of Rajput bravery and magnificent architecture.",
attractions:["Chittorgarh Fort","Vijay Stambh","Kirti Stambh","Rani Padmini Palace"],
image:"https://i.ibb.co/hJV7x2PG/Chittorgarh-Fort-Guide-3943.jpg"
},
{
name:"Ranthambore",
category:"Wildlife",
description:"A famous wildlife destination known for tiger safaris and forests.",
attractions:["Ranthambore National Park","Ranthambore Fort","Padam Talao"],
image:"https://i.ibb.co/zg7mhmk/landscape-old-buildings-in-ranthambore-rajasthan-india.jpg"
},
{
name:"Ajmer",
category:"Spiritual",
description:"A spiritual destination with historic shrines and scenic surroundings.",
attractions:["Ajmer Sharif Dargah","Ana Sagar Lake","Adhai Din Ka Jhonpra"],
image:"https://i.ibb.co/sdwkpH86/IMG-20261228-164902.jpg"
},
{
name:"Kumbhalgarh",
category:"Heritage",
description:"Discover a legendary fort surrounded by the Aravalli hills.",
attractions:["Kumbhalgarh Fort","Badal Mahal","Kumbhalgarh Wildlife Sanctuary"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/kumbnalgarh"
},
{
name:"Bundi",
category:"Heritage",
description:"A charming historic town known for stepwells and painted palaces.",
attractions:["Taragarh Fort","Garh Palace","Raniji Ki Baori","Sukh Mahal"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/bundi"
},
{
name:"Bharatpur",
category:"Nature",
description:"A wonderful birdwatching destination with beautiful wetlands.",
attractions:["Keoladeo National Park","Lohagarh Fort","Deeg Palace"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/bharatpur"
},
{
name:"Alwar",
category:"Adventure",
description:"Explore ancient forts, lakes and the beautiful Aravalli landscape.",
attractions:["Bala Quila","Siliserh Lake","Bhangarh Fort","Sariska Tiger Reserve"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/alwar"
},
{
name:"Shekhawati",
category:"Culture",
description:"Discover painted havelis, frescoes and traditional Rajasthani art.",
attractions:["Mandawa Fort","Nawalgarh Havelis","Fatehpur Havelis"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/shekhawati"
},
{
name:"Osian",
category:"Spiritual",
description:"An ancient desert town famous for historic temples.",
attractions:["Sachiya Mata Temple","Osian Jain Temples","Desert Safari"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/osian"
},
{
name:"Ranakpur",
category:"Spiritual",
description:"A peaceful destination famous for extraordinary marble temples.",
attractions:["Ranakpur Jain Temple","Surya Narayan Temple","Aravalli Hills"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/ranakpur"
},
{
name:"Dholpur",
category:"Nature",
description:"Explore sandstone architecture and peaceful river landscapes.",
attractions:["Machkund","Shergarh Fort","National Chambal Sanctuary"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/dholpur"
},
{
name:"Jhalawar",
category:"Heritage",
description:"A lesser-known destination with palaces, temples and greenery.",
attractions:["Gagron Fort","Jhalawar Fort","Chandrabhaga Temples"],
image:"https://res.cloudinary.com/ws1zmizw/image/upload/f_auto,q_auto/jhalwar"
}
];

let activeFilter = "All";

// RENDER DESTINATIONS

function renderPlaces() {

    const grid = document.getElementById("placesGrid");
    const searchInput = document.getElementById("searchInput");

    if (!grid || !searchInput) return;

    const search = searchInput.value.toLowerCase().trim();

    const filtered = places.filter(p => {

        const categoryMatch =
            activeFilter === "All" ||
            p.category === activeFilter;

        const searchMatch =
            p.name.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search) ||
            p.attractions.join(" ").toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    grid.innerHTML = "";

    if (!filtered.length) {
        grid.innerHTML =
            '<div class="empty">No destinations found. Try another search.</div>';
        return;
    }

    filtered.forEach(p => {

        const card = document.createElement("article");
        card.className = "place-card";

        // IMAGE

        const img = document.createElement("img");

        img.src = p.image;
        img.alt = p.name;
        img.loading = "lazy";

        img.onerror = function () {
            this.onerror = null;
            this.src = "https://placehold.co/800x500?text=Image+Unavailable";
        };

        // PLACE INFORMATION

        const info = document.createElement("div");
        info.className = "place-info";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = p.category;

        const title = document.createElement("h3");
        title.textContent = p.name;

        const desc = document.createElement("p");
        desc.textContent = p.description;

        // FOOTER

        const footer = document.createElement("div");
        footer.className = "place-footer";

        const count = document.createElement("span");
        count.textContent = p.attractions.length + " attractions";

        const btn = document.createElement("button");
        btn.className = "text-btn";
        btn.textContent = "Explore →";

        btn.onclick = () => showPlace(p);

        footer.append(count, btn);

        info.append(tag, title, desc, footer);

        card.append(img, info);

        grid.append(card);
    });
}

// EXPLORE DESTINATION

function showPlace(p) {

    alert(
        p.name +
        "\n\n" +
        p.description +
        "\n\nMust Visit:\n• " +
        p.attractions.join("\n• ")
    );
}

// CATEGORY FILTERS

document.querySelectorAll(".filter-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("active");
        });

        btn.classList.add("active");

        activeFilter = btn.dataset.filter;

        renderPlaces();
    });
});

// SEARCH

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", renderPlaces);
}

// INTEREST SELECTION

document.querySelectorAll(".interest").forEach(btn => {

    btn.addEventListener("click", () => {
        btn.classList.toggle("selected");
    });
});

// ITINERARY GENERATOR

function generateItinerary() {

    const days = Number(document.getElementById("days").value);
    const start = document.getElementById("start").value;
    const budget = document.getElementById("budget").value;
    const pace = document.getElementById("pace").value;

    const interests = [
        ...document.querySelectorAll(".interest.selected")
    ].map(b => b.dataset.interest);

    const output = document.getElementById("itineraryOutput");

    if (!Number.isInteger(days) || days < 1 || days > 14) {

        output.innerHTML =
            "<p>Please select between 1 and 14 days.</p>";

        return;
    }

    if (!interests.length) {

        output.innerHTML =
            "<p>Please select at least one interest.</p>";

        return;
    }

    const matches = places.filter(p =>
        interests.includes(p.category) ||
        (interests.includes("Culture") && p.category === "Heritage") ||
        (interests.includes("Wildlife") && p.category === "Wildlife")
    );

    const startPlace = places.find(p => p.name === start);

    const pool = [
        startPlace,
        ...matches.filter(p => p.name !== start)
    ].filter(Boolean);

    const perDay =
        pace === "Relaxed" ? 1 :
        pace === "Balanced" ? 2 : 3;

    const itinerary = [];

    for (let i = 0; i < days; i++) {

        itinerary.push(
            pool.slice(i * perDay, (i + 1) * perDay)
        );
    }

    let html = `
        <h2>Your Rajasthan Adventure</h2>

        <p style="color:var(--muted);margin:10px 0 20px">
            ${days} days · ${budget} budget · ${pace} pace · Starting from ${start}
        </p>
    `;

    itinerary.forEach((day, index) => {

        html += `<div class="day"><h3>Day ${index + 1}</h3>`;

        if (day.length) {

            day.forEach(p => {

                html += `
                    <p>
                        <b>${p.name}</b> (${p.category})<br>
                        Visit: ${p.attractions.join(", ")}<br>
                        ${p.description}
                    </p>
                    <br>
                `;
            });

        } else {

            html += `
                <p>
                    Enjoy a relaxed day, explore local markets
                    or travel to your next destination.
                </p>
            `;
        }

        html += "</div>";
    });

    html += `
        <p style="color:var(--muted);font-size:12px;margin:15px 0">
            This is a suggested itinerary, not a geographically optimized route.
            Check travel distances, opening hours, entry fees and safari availability before booking.
        </p>

        <button class="primary-btn" onclick="window.print()">
            Print / Save PDF
        </button>
    `;

    output.innerHTML = html;
}

// THEME TOGGLE

function toggleTheme() {

    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    localStorage.setItem(
        "rajasthan-theme",
        dark ? "dark" : "light"
    );

    const toggle = document.getElementById("themeToggle");

    if (toggle) {
        toggle.setAttribute("aria-pressed", dark);
    }
}

// LOAD SAVED THEME

function loadTheme() {

    const dark =
        localStorage.getItem("rajasthan-theme") === "dark";

    document.body.classList.toggle("dark", dark);

    const toggle = document.getElementById("themeToggle");

    if (toggle) {
        toggle.setAttribute("aria-pressed", dark);
    }
}

// MOBILE MENU

function toggleMenu() {

    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("show");
    }
}

function closeMenu() {

    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.remove("show");
    }
}

// INITIALIZE WEBSITE

renderPlaces();
loadTheme();
