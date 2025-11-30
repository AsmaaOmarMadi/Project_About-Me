
// ------------------------------
// Fetch Data from JSON Files
// ------------------------------
async function loadData() {
    try {
        const aboutRes = await fetch("./starter/data/aboutMeData.json");
        const projectsRes = await fetch("./starter/data/projectsData.json");

        const aboutData = await aboutRes.json();
        const projectsData = await projectsRes.json();

        populateAboutMe(aboutData);
        populateProjects(projectsData);
        setupProjectScrolling();
        setupSpotlight(projectsData);
        setupFormValidation();
    } catch (error) {
        console.error("Error loading JSON data:", error);
    }
}

document.addEventListener("DOMContentLoaded", loadData);

// ------------------------------
// Populate About Me Section
// ------------------------------
function populateAboutMe(data) {
    const container = document.getElementById("aboutMe");
    container.innerHTML = "";

    // Bio
    const bio = document.createElement("p");
    bio.textContent = data.aboutMe;
    container.appendChild(bio);

    // Headshot container
    const headshotDiv = document.createElement("div");
    headshotDiv.classList.add("headshotContainer");

    const img = document.createElement("img");
    img.src = data.headshot || "./starter/images/default_headshot.webp";
    img.alt = "Profile photo";

    headshotDiv.appendChild(img);
    container.appendChild(headshotDiv);
}

// ------------------------------
// Populate Projects Section
// ------------------------------
function populateProjects(projects) {
    const list = document.getElementById("projectList");
    list.innerHTML = "";

    projects.forEach(project => {
        const card = document.createElement("div");
        card.classList.add("projectCard");
        card.id = project.project_id;

        // card image (fallback image)
        const cardImg = project.card_image || "./starter/images/card_placeholder_bg.webp";

        card.style.backgroundImage = `url(${cardImg})`;
        card.style.backgroundSize = "cover";
        card.style.backgroundPosition = "center";

        const title = document.createElement("h3");
        title.textContent = project.project_name;

        const shortDesc = document.createElement("p");
        shortDesc.textContent = project.short_description || "No description available.";

        card.appendChild(title);
        card.appendChild(shortDesc);

        // clicking card updates spotlight
        card.addEventListener("click", () => updateSpotlight(project));

        list.appendChild(card);
    });
}

// ------------------------------
// Spotlight (default project + updates)
// ------------------------------
function setupSpotlight(projects) {
    if (projects.length > 0) {
        updateSpotlight(projects[0]); // load first project by default
    }
}

function updateSpotlight(project) {
    const spotlight = document.getElementById("projectSpotlight");
    const titles = document.getElementById("spotlightTitles");

    // fallback spotlight image
    const spotlightImg = project.spotlight_image || "./starter/images/spotlight_placeholder_bg.webp";

    spotlight.style.backgroundImage = `url(${spotlightImg})`;
    spotlight.style.backgroundSize = "cover";
    spotlight.style.backgroundPosition = "center";

    titles.innerHTML = `
        <h2>${project.project_name}</h2>
        <p>${project.long_description || "No additional project details available."}</p>
        <a href="${project.url || "#"}" target="_blank">View Project</a>
    `;
}

// ------------------------------
// Scroll Arrows for Projects
// ------------------------------
function setupProjectScrolling() {
    const list = document.getElementById("projectList");
    const leftArrow = document.querySelector(".arrow-left");
    const rightArrow = document.querySelector(".arrow-right");

    // MOBILE → horizontal scroll
    leftArrow.addEventListener("click", () => {
        list.scrollBy({ left: -200, behavior: "smooth" });
    });

    rightArrow.addEventListener("click", () => {
        list.scrollBy({ left: 200, behavior: "smooth" });
    });

    // DESKTOP → vertical scroll (CSS switches layout)
    leftArrow.addEventListener("click", () => {
        list.scrollBy({ top: -200, behavior: "smooth" });
    });

    rightArrow.addEventListener("click", () => {
        list.scrollBy({ top: 200, behavior: "smooth" });
    });
}

// ------------------------------
// Form Validation
// ------------------------------
function setupFormValidation() {
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");
    const form = document.getElementById("formSection");

    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const charactersLeft = document.getElementById("charactersLeft");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const illegalChars = /[^a-zA-Z0-9@._-]/;

    // live counter
    messageInput.addEventListener("input", () => {
        const count = messageInput.value.length;
        charactersLeft.textContent = `Characters: ${count}/300`;

        if (count > 300) {
            messageError.textContent = "Message is too long. Max 300 characters.";
        } else {
            messageError.textContent = "";
        }
    });

    // submit validation
    form.addEventListener("submit", event => {
        let valid = true;

        // email validation
        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email cannot be empty.";
            valid = false;
        } else if (illegalChars.test(emailInput.value)) {
            emailError.textContent = "Email contains invalid characters.";
            valid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = "Email format is incorrect.";
            valid = false;
        } else {
            emailError.textContent = "";
        }

        // message validation
        if (messageInput.value.trim() === "") {
            messageError.textContent = "Message cannot be empty.";
            valid = false;
        } else if (messageInput.value.length > 300) {
            messageError.textContent = "Message exceeds 300 characters.";
            valid = false;
        } else {
            messageError.textContent = "";
        }

        if (!valid) {
            event.preventDefault();
        }
    });
}
