
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const searchForm = document.getElementById("searchForm");
const destinationInput = document.getElementById("destinationInput");
const offerCards = [...document.querySelectorAll(".offer-card")];
const noResults = document.getElementById("noResults");

const toast = document.getElementById("toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

document.getElementById("focusSearch")?.addEventListener("click", () => {
    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => destinationInput.focus(), 400);
});

searchForm?.addEventListener("submit", event => {
    event.preventDefault();

    const query = destinationInput.value.trim().toLocaleLowerCase("sq");
    let visible = 0;

    offerCards.forEach(card => {
        const matches = !query ||
            card.dataset.search.toLocaleLowerCase("sq").includes(query) ||
            card.textContent.toLocaleLowerCase("sq").includes(query);

        card.hidden = !matches;

        if (matches) {
            visible++;
        }
    });

    noResults.hidden = visible !== 0;

    document.getElementById("ofertat").scrollIntoView({
        behavior: "smooth"
    });

    if (query && visible === 0) {
        showToast("Nuk gjetëm oferta për “" + destinationInput.value + "”. Provo Prizren, Brezovicë ose Mirusha.");
    } else if (query) {
        showToast("U gjetën " + visible + " oferta për kërkimin tënd.");
    }
});
