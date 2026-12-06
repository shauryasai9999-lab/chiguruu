// A short decorative welcome. The site is already usable underneath.
const flowerLoader = document.getElementById("flower-loader");
document.body.classList.add("intro-playing");
flowerLoader.classList.remove("hidden");
setTimeout(function () {
    flowerLoader.classList.add("leaving");
    document.body.classList.remove("intro-playing");
    document.body.classList.add("intro-finished");
}, 950);
setTimeout(function () {
    flowerLoader.classList.add("hidden");
}, 1350);

// Visitors can pause the continuous decorative petals if they wish.
const petalToggle = document.getElementById("petal-toggle");
petalToggle.addEventListener("click", function () {
    document.body.classList.toggle("petals-paused");
    if (document.body.classList.contains("petals-paused")) {
        petalToggle.innerText = "Resume petals";
    } else {
        petalToggle.innerText = "Pause petals";
    }
});

// Mobile navigation
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("navlinks");
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    if (navLinks.classList.contains("open")) {
        menuButton.innerText = "Close";
    } else {
        menuButton.innerText = "Menu";
    }
});

// Close the mobile menu after choosing a section.
const navigation = navLinks.getElementsByTagName("a");
for (const link of navigation) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuButton.innerText = "Menu";
    });
}

// Show only the chosen product category.
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");
function showCategory(category) {
    let count = 0;
    for (const button of filters) {
        button.classList.remove("active");
        if (button.getAttribute("value") === category) {
            button.classList.add("active");
        }
    }
    for (const product of products) {
        if (category === "all" || product.classList.contains(category)) {
            product.classList.remove("hidden");
            count++;
        } else {
            product.classList.add("hidden");
        }
    }
    document.getElementById("product-count").innerText = `${count} items`;
    revealOnScroll();
}
for (const button of filters) {
    button.addEventListener("click", function () {
        showCategory(button.getAttribute("value"));
    });
}
document.getElementById("roses-link").addEventListener("click", function () {
    showCategory("roses");
});
document.getElementById("mixed-link").addEventListener("click", function () {
    showCategory("mixed");
});
document.getElementById("gifts-link").addEventListener("click", function () {
    showCategory("gifts");
});

// Save ideas in an array. Nothing is stored after leaving the page.
const saved = [];
const saveButtons = document.querySelectorAll(".save-button");
for (const button of saveButtons) {
    button.addEventListener("click", function () {
        const name = button.getAttribute("value");
        if (saved.includes(name)) {
            let index = 0;
            for (const item of saved) {
                if (item === name) {
                    break;
                }
                index++;
            }
            saved.splice(index, 1);
            button.classList.remove("active");
            button.innerText = "+ Save";
        } else {
            saved.push(name);
            button.classList.add("active");
            button.innerText = "Saved";
        }
        let names = "";
        for (const item of saved) {
            if (names !== "") {
                names += ", ";
            }
            names += item;
        }
        const savedLink = document.getElementById("saved-link");
        if (saved.length === 0) {
            document.getElementById("saved-items").innerText = "No bouquets saved yet.";
            savedLink.classList.add("hidden");
        } else {
            document.getElementById("saved-items").innerText = `${saved.length} saved: ${names}`;
            savedLink.setAttribute("href", `https://wa.me/918095036899?text=Hi, I would like to ask about: ${names}`);
            savedLink.classList.remove("hidden");
        }
    });
}

// A small gallery with next and previous buttons.
const slideImage = document.getElementById("slide-image");
if (slideImage !== null) {
    const slides = [
        {photo: "images/white-lilies.webp", caption: "White lilies in a vase"},
        {photo: "images/purple-yellow.webp", caption: "Yellow roses and purple flowers"},
        {photo: "images/chocolate-bouquet.webp", caption: "Chocolate and rose bouquet"},
        {photo: "images/pink-roses.webp", caption: "Pink roses in delicate wrapping"}
    ];
    let slideIndex = 0;
    function showSlide() {
        slideImage.setAttribute("src", slides[slideIndex].photo);
        slideImage.setAttribute("alt", slides[slideIndex].caption);
        fadePhoto(slideImage);
        document.getElementById("slide-caption").innerText = slides[slideIndex].caption;
        document.getElementById("slide-number").innerText = `${slideIndex + 1} / ${slides.length}`;
    }
    document.getElementById("next-slide").addEventListener("click", function () {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide();
    });
    document.getElementById("previous-slide").addEventListener("click", function () {
        slideIndex = (slideIndex + slides.length - 1) % slides.length;
        showSlide();
    });
}

// The builder uses three groups of buttons and a text summary.
const builder = document.getElementById("builder");
if (builder !== null) {
    let flower = "Roses";
    let wrapping = "Pink";
    let occasion = "Birthday";
    function updateBuilder() {
        document.getElementById("builder-summary").innerText = `${flower} · ${wrapping} wrapping · ${occasion}`;
        document.getElementById("builder-link").setAttribute("href", `https://wa.me/918095036899?text=Hi, I would like a bouquet with ${flower}, ${wrapping} wrapping, for ${occasion}`);
        const image = document.getElementById("builder-image");
        if (flower === "Roses") {
            image.setAttribute("src", "images/red-roses.webp");
        } else if (flower === "Mixed flowers") {
            image.setAttribute("src", "images/sunflower-mix.webp");
        } else {
            image.setAttribute("src", "images/white-lilies.webp");
        }
        image.setAttribute("alt", `Example of ${flower}`);
        fadePhoto(image);
        // Alternate the class so the little flower can bloom again.
        const preview = document.querySelector(".builder-preview");
        if (preview.classList.contains("bloom-a")) {
            preview.classList.remove("bloom-a");
            preview.classList.add("bloom-b");
        } else {
            preview.classList.remove("bloom-b");
            preview.classList.add("bloom-a");
        }
    }
    function setupChoices(group) {
        const buttons = document.querySelectorAll(group);
        for (const button of buttons) {
            button.addEventListener("click", function () {
                for (const item of buttons) {
                    item.classList.remove("active");
                }
                button.classList.add("active");
                const selected = button.getAttribute("value");
                if (group === ".flower") {
                    flower = selected;
                } else if (group === ".wrap") {
                    wrapping = selected;
                } else {
                    occasion = selected;
                }
                updateBuilder();
            });
        }
    }
    setupChoices(".flower");
    setupChoices(".wrap");
    setupChoices(".occasion");
}

// A short fade when the visitor selects another photo.
function fadePhoto(image) {
    if (image.classList.contains("image-fade-a")) {
        image.classList.remove("image-fade-a");
        image.classList.add("image-fade-b");
    } else {
        image.classList.remove("image-fade-b");
        image.classList.add("image-fade-a");
    }
}

// Scroll reveal: check each element and animate it only once.
// getBoundingClientRect gives its position relative to the screen.
// innerHeight is the height of the visible browser window.
const revealItems = document.querySelectorAll(".section-heading, .featured-card, .occasion-card, .product-card, .builder-preview, .about-photo, .editorial-copy, .gallery-photo, .contact-details, .form-panel");
function revealOnScroll() {
    for (const item of revealItems) {
        if (!item.classList.contains("revealed") && !item.classList.contains("hidden")) {
            const position = item.getBoundingClientRect();
            if (position.top < window.innerHeight && position.bottom > 0) {
                item.classList.add("revealed");
            }
        }
    }
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
