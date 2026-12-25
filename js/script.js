
const mainCategories = document.getElementById("main-categories");
const subcategories = document.getElementById("subcategories");
const imageSection = document.getElementById("image-section");

const mainTitle = document.getElementById("main-title");
const categoryTitle = document.getElementById("category-title");
const imageContainer = document.getElementById("image-container");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const imageCounter = document.getElementById("image-counter");

const closeLightbox = document.getElementById("close-lightbox");
const prevImage = document.getElementById("prev-image");
const nextImage = document.getElementById("next-image");

let currentImages = [];
let currentIndex = 0;

// BROWSER BACK BUTTON SUPPORT

history.replaceState({ view: "home" }, "", location.href);

window.addEventListener("popstate", function(event) {

    const view = event.state?.view || "home";

    if (view === "home") {
        mainCategories.hidden = false;
        subcategories.hidden = true;
        imageSection.hidden = true;
        lightbox.hidden = true;
    }

    else if (view === "subcategories") {
        mainCategories.hidden = true;
        subcategories.hidden = false;
        imageSection.hidden = true;
        lightbox.hidden = true;
    }

    else if (view === "images") {
        mainCategories.hidden = true;
        subcategories.hidden = true;
        imageSection.hidden = false;
        lightbox.hidden = true;
    }

    else if (view === "lightbox") {
        lightbox.hidden = false;
    }

});

const categoryOptions = {

    art: [
        { name: "Sketches", id: "sketches" },
        { name: "Logo Design", id: "logo" },
        { name: "Digital Arts", id: "digital-arts" },
        { name: "Posters", id: "posters" },
        { name: "UI Design", id: "ui_design" }
    ],

    food: [
        { name: "Junk Food", id: "junk-food" },
        { name: "Indian Food", id: "indian-food" },
        { name: "Desserts", id: "desserts" },
        { name: "Drinks", id: "drinks" },
        { name: "Fruits", id: "fruits" }
    ],

    nature: [
        { name: "Flowers", id: "flowers" },
        { name: "Mountains", id: "mountains" },
        { name: "Waterfalls", id: "waterfalls" },
        { name: "Sunsets", id: "sunsets" },
        { name: "Animals", id: "animals" },
        { name: "Trees & Forests", id: "forests" }
    ],

    photography: [
        { name: "Portrait Photography", id: "portraits" },
        { name: "Street Photography", id: "street" },
        { name: "Travel Photography", id: "travel" },
        { name: "Architecture", id: "architecture" },
        { name: "Macro Photography", id: "macro" },
        { name: "Night Photography", id: "night" }
    ]

};

const galleryImages = {

    sketches: [
        "images/art-and-design/sketches/cartoonboy.jpg",
        "images/art-and-design/sketches/couple.jpg",
        "images/art-and-design/sketches/cuple.jpg",
        "images/art-and-design/sketches/devi.jpg",
        "images/art-and-design/sketches/eyes.jpg",
        "images/art-and-design/sketches/flowergirl.jpg",
        "images/art-and-design/sketches/girl.jpg",
        "images/art-and-design/sketches/girl1.jpg",
        "images/art-and-design/sketches/girl.png",
        "images/art-and-design/sketches/kanha.jpg",
        "images/art-and-design/sketches/koreancuple.jpg",
        "images/art-and-design/sketches/krishna.jpg",
        "images/art-and-design/sketches/moon.jpg",
        "images/art-and-design/sketches/radharaman.png",
        "images/art-and-design/sketches/shawdow.jpg",
        "images/art-and-design/sketches/shiv.jpg"
    ],

    logo: [
        "images/art-and-design/logos/log1.jpg",
        "images/art-and-design/logos/logo2.png",
        "images/art-and-design/logos/logo3.jpg",
        "images/art-and-design/logos/logo4.jpg",
        "images/art-and-design/logos/logo5.jpg",
        "images/art-and-design/logos/logo6.jpg",
        "images/art-and-design/logos/logo7.jpg",
        "images/art-and-design/logos/logo8.jpg",
        "images/art-and-design/logos/logo9.jpg",
        "images/art-and-design/logos/logo10.jpg",
        "images/art-and-design/logos/logo11.png"
    ],

    "digital-arts": [
        "images/art-and-design/digital_arts/bharatnatyamgirl.jpg",
        "images/art-and-design/digital_arts/down3.jpg",
        "images/art-and-design/digital_arts/down4.jpg",
        "images/art-and-design/digital_arts/down05.jpg",
        "images/art-and-design/digital_arts/down06.jpg",
        "images/art-and-design/digital_arts/down7.jpg",
        "images/art-and-design/digital_arts/down8.jpg",
        "images/art-and-design/digital_arts/down9.jpg",
        "images/art-and-design/digital_arts/download (1).png",
        "images/art-and-design/digital_arts/download (2).png",
        "images/art-and-design/digital_arts/download.png",
        "images/art-and-design/digital_arts/ganesha.jpg",
        "images/art-and-design/digital_arts/image.png",
        "images/art-and-design/digital_arts/mirror girl.jpg",
        "images/art-and-design/digital_arts/shiv.jpg",
        "images/art-and-design/digital_arts/spiderman.jpg",
        "images/art-and-design/digital_arts/sunflowergirl.jpg"
    ],

    posters: [
        "images/art-and-design/posters/poster1.jpg",
        "images/art-and-design/posters/poster2.jpg",
        "images/art-and-design/posters/poster3.jpg",
        "images/art-and-design/posters/poster4.png",
        "images/art-and-design/posters/poster5.png",
        "images/art-and-design/posters/poster7.jpg",
        "images/art-and-design/posters/poster8.jpg",
        "images/art-and-design/posters/poster9.jpg",
        "images/art-and-design/posters/poster10.jpg",
        "images/art-and-design/posters/poster11.png",
        "images/art-and-design/posters/poster12.png"
    ],

    ui_design: [
        "images/art-and-design/ui_design/ui1.jpg",
        "images/art-and-design/ui_design/ui2.jpg",
        "images/art-and-design/ui_design/ui3.jpg",
        "images/art-and-design/ui_design/ui4.png",
        "images/art-and-design/ui_design/ui5.jpg",
        "images/art-and-design/ui_design/ui6.jpg",
        "images/art-and-design/ui_design/ui7.jpg",
        "images/art-and-design/ui_design/ui8.jpg",
        "images/art-and-design/ui_design/ui9.jpg",
        "images/art-and-design/ui_design/ui10.jpg",
        "images/art-and-design/ui_design/ui11.jpg",
        "images/art-and-design/ui_design/ui12.jpg",
        "images/art-and-design/ui_design/ui13.jpg"
    ],

    "junk-food": [
        "images/food items/junk-food/junk1.jpg",
        "images/food items/junk-food/junk2.jpg",
        "images/food items/junk-food/junk3.jpg",
        "images/food items/junk-food/junk4.jpg",
        "images/food items/junk-food/junk5.jpg",
        "images/food items/junk-food/junk6.jpg",
        "images/food items/junk-food/junk7.jpg",
        "images/food items/junk-food/junk8.jpg",
        "images/food items/junk-food/junk9.jpg",
        "images/food items/junk-food/junk10.jpg",
        "images/food items/junk-food/junk11.jpg",
        "images/food items/junk-food/junk12.jpg"
    ],

    "indian-food": [
        "images/food items/indian-food/food1.jpg",
        "images/food items/indian-food/food2.jpg",
        "images/food items/indian-food/food3.jpg",
        "images/food items/indian-food/food4.jpg",
        "images/food items/indian-food/food5.jpg",
        "images/food items/indian-food/food6.jpg",
        "images/food items/indian-food/food7.jpg",
        "images/food items/indian-food/food8.jpg",
        "images/food items/indian-food/food9.jpg",
        "images/food items/indian-food/food10.jpg",
        "images/food items/indian-food/food11.jpg",
        "images/food items/indian-food/food12.jpg"
    ],

    desserts: [
        "images/food items/desserts/dessert1.jpg",
        "images/food items/desserts/dessert2.jpg",
        "images/food items/desserts/dessert3.jpg",
        "images/food items/desserts/dessert4.jpg",
        "images/food items/desserts/dessert5.jpg",
        "images/food items/desserts/dessert6.jpg",
        "images/food items/desserts/dessert7.jpg",
        "images/food items/desserts/dessert8.jpg",
        "images/food items/desserts/dessert9.jpg",
        "images/food items/desserts/dessert10.jpg",
        "images/food items/desserts/dessert11.jpg",
        "images/food items/desserts/dessert12.jpg"
    ],

    drinks: [
        "images/food items/drinks/drink1.jpg",
        "images/food items/drinks/drink2.jpg",
        "images/food items/drinks/drink3.jpg",
        "images/food items/drinks/drink4.jpg",
        "images/food items/drinks/drink5.jpg",
        "images/food items/drinks/drink6.jpg",
        "images/food items/drinks/drink7.jpg",
        "images/food items/drinks/drink8.jpg",
        "images/food items/drinks/drink9.jpg",
        "images/food items/drinks/drink10.jpg",
        "images/food items/drinks/drink11.png",
        "images/food items/drinks/drink12.jpg"

    ],

    fruits: [
        "images/food items/fruits/fruits1.jpg",
        "images/food items/fruits/fruits2.jpg",
        "images/food items/fruits/fruits3.jpg",
        "images/food items/fruits/fruits4.jpg",
        "images/food items/fruits/fruits5.jpg",
        "images/food items/fruits/fruits6.jpg",
        "images/food items/fruits/fruits7.jpg",
        "images/food items/fruits/fruits8.jpg",
        "images/food items/fruits/fruits9.png",
        "images/food items/fruits/fruits10.jpg",
        "images/food items/fruits/fruits11.jpg",
        "images/food items/fruits/fruits12.jpg"

    ],

    flowers: [
         "images/nature/flowers/flow1.jpg",
         "images/nature/flowers/flow2.jpg",
         "images/nature/flowers/flow3.jpg",
         "images/nature/flowers/flow4.jpg",
         "images/nature/flowers/flow5.jpg",
         "images/nature/flowers/flow6.jpg",
         "images/nature/flowers/flow7.jpg",
         "images/nature/flowers/flow8.jpg",
         "images/nature/flowers/flow9.jpg",
         "images/nature/flowers/flow10.png",
         "images/nature/flowers/flow11.jpg",
         "images/nature/flowers/flow12.jpg"
         
    ],
    mountains: [ 
        "images/nature/mountains/moun1.jpg",
        "images/nature/mountains/moun2.jpg",
        "images/nature/mountains/moun3.jpg",
        "images/nature/mountains/moun4.jpg",
        "images/nature/mountains/moun5.jpg",
        "images/nature/mountains/moun6.jpg",
        "images/nature/mountains/moun7.jpg",
        "images/nature/mountains/moun8.jpg",
        "images/nature/mountains/moun9.jpg",
        "images/nature/mountains/moun10.jpg",
        "imagesnature/mountains/moun11.jpg",
        "images/nature/mountains/moun12.jpg"
    ],
    waterfalls: [
        "images/nature/waterfalls/water1.jpg",
        "images/nature/waterfalls/water2.jpg",
        "images/nature/waterfalls/water3.jpg",
        "images/nature/waterfalls/water4.jpg",
        "images/nature/waterfalls/water5.jpg",
        "images/nature/waterfalls/water6.jpg",
        "images/nature/waterfalls/water7.jpg",
        "images/nature/waterfalls/water8.jpg",
        "images/nature/waterfalls/water9.jpg",
        "images/nature/waterfalls/water10.jpg",
        "images/nature/waterfalls/water11.jpg",
        "images/nature/waterfalls/water13.jpg"

    ],
    sunsets: [
        "images/nature/sunsets/sunset1.jpg",
        "images/nature/sunsets/sunset2.jpg",
        "images/nature/sunsets/sunset3.jpg",
        "images/nature/sunsets/sunset4.jpg",
        "images/nature/sunsets/sunset5.jpg",
        "images/nature/sunsets/sunset6.jpg",
        "images/nature/sunsets/sunset7.jpg",
        "images/nature/sunsets/sunset8.jpg",
        "images/nature/sunsets/sunset9.jpg",
        "images/nature/sunsets/sunset10.jpg",
        "images/nature/sunsets/sunset11.jpg",
        "images/nature/sunsets/sunset12.jpg"
    ],
    animals: [
        "images/nature/animals/animal1.jpg",
        "images/nature/animals/animal2.jpg",
        "images/nature/animals/animal3.jpg",
        "images/nature/animals/animal4.jpg",
        "images/nature/animals/animal5.jpg",
        "images/nature/animals/animal6.jpg",
        "images/nature/animals/animal7.jpg",
        "images/nature/animals/animal8.jpg",
        "images/nature/animals/animal9.jpg",
        "images/nature/animals/animal10.jpg",
        "images/nature/animals/animal11.jpg",
        "images/nature/animals/animal12.jpg",
        "images/nature/animals/animal13.jpg",
        "images/nature/animals/animal14.png"
    ],
    forests: [
    "images/nature/trees & forests/tree1.jpg",
    "images/nature/trees & forests/tree2.jpg",
    "images/nature/trees & forests/tree3.jpg",
    "images/nature/trees & forests/tree4.jpg",
    "images/nature/trees & forests/tree5.jpg",
    "images/nature/trees & forests/tree6.jpg",
    "images/nature/trees & forests/tree7.jpg",
    "images/nature/trees & forests/tree8.jpg",
    "images/nature/trees & forests/tree9.jpg",
    "images/nature/trees & forests/tree10.jpg",
    "images/nature/trees & forests/tree11.jpg",
    "images/nature/trees & forests/tree12.jpg",
    "images/nature/trees & forests/tree13.jpg",
    "images/nature/trees & forests/tree14.jpg"
],

    portraits: [
        "images/photography/portrait/por1.jpg",
        "images/photography/portrait/por2.jpg",
        "images/photography/portrait/por3.jpg",
        "images/photography/portrait/por4.jpg",
        "images/photography/portrait/por5.jpg",
        "images/photography/portrait/por6.jpg",
        "images/photography/portrait/por7.jpg",
        "images/photography/portrait/por8.jpg",
        "images/photography/portrait/por9.jpg",
        "images/photography/portrait/por10.jpg",
        "images/photography/portrait/por11.jpg",
        "images/photography/portrait/por12.jpg",
        "images/photography/portrait/por13.jpg"
        
    ],
    street: [
       "images/photography/street/street1.jpg",
        "images/photography/street/street2.jpg",
        "images/photography/street/street3.jpg",
        "images/photography/street/street4.jpg",
        "images/photography/street/street5.jpg",
        "images/photography/street/street6.jpg",
        "images/photography/street/street7.jpg",
        "images/photography/street/street8.jpg",
        "images/photography/street/street9.jpg"

    ],
    travel: [
    "images/photography/travel/travle1.jpg",
    "images/photography/travel/travle2.jpg",
    "images/photography/travel/travle3.jpg",
    "images/photography/travel/travle4.jpg",
    "images/photography/travel/travle5.jpg",
    "images/photography/travel/travle6.jpg",
    "images/photography/travel/travle7.jpg",
    "images/photography/travel/travle9.jpg",
    "images/photography/travel/travle10.jpg",
    "images/photography/travel/travle11.jpg"
],

    architecture: [
        "images/photography/architecture/arch1.jpg",
        "images/photography/architecture/arch2.jpg",
        "images/photography/architecture/arch3.jpg",
        "images/photography/architecture/arch4.jpg",
        "images/photography/architecture/arch5.jpg",
        "images/photography/architecture/arch6.jpg",
        "images/photography/architecture/arch7.jpg",
        "images/photography/architecture/arch8.jpg",
        "images/photography/architecture/arch9.jpg",
        "images/photography/architecture/arch10.jpg",
        "images/photography/architecture/arch11.jpg"
    ],
    macro: [
        "images/photography/macro/macro1.jpg",
        "images/photography/macro/macro2.jpg",
        "images/photography/macro/macro3.jpg",
        "images/photography/macro/macro4.jpg",
        "images/photography/macro/macro5.jpg",
        "images/photography/macro/macro6.jpg",
        "images/photography/macro/macro7.jpg",
        "images/photography/macro/macro8.jpg",
        "images/photography/macro/macro9.jpg",
        "images/photography/macro/macro11.jpg",
        "images/photography/macro/macro12.jpg"
    ],
    night: [
        "images/photography/night/night1.png",
        "images/photography/night/night2.jpg",
        "images/photography/night/night3.jpg",
        "images/photography/night/night4.jpg",
        "images/photography/night/night5.jpg",
        "images/photography/night/night6.jpg",
        "images/photography/night/night7.png",
        "images/photography/night/night8.jpg",
        "images/photography/night/night9.jpg",
        "images/photography/night/night10.jpg",
        "images/photography/night/night11.jpg"
    ]

};

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        mainCategories.hidden = true;
        subcategories.hidden = false;
        history.pushState({ view: "subcategories" }, "", "#categories");

        mainTitle.textContent =
            card.querySelector("h3").textContent;

        const list = document.getElementById("subcategory-list");

        list.innerHTML = "";

        const options = categoryOptions[category] || [];

        options.forEach(item => {

            const button = document.createElement("button");

            button.className = "subcategory-card";
            button.textContent = item.name;
            button.dataset.subcategory = item.id;

            list.appendChild(button);

        });

    });

});

document.getElementById("subcategory-list").addEventListener("click", event => {

    const card = event.target.closest(".subcategory-card");

    if (!card) return;

    const category = card.dataset.subcategory;

    subcategories.hidden = true;
    imageSection.hidden = false;
    history.pushState({ view: "images" }, "", "#images");


    categoryTitle.textContent = card.textContent;

    imageContainer.innerHTML = "";

    const images = galleryImages[category] || [];

    if (images.length === 0) {

        imageContainer.innerHTML =
            "<p>Images coming soon!</p>";

        return;

    }

    images.forEach((path, index) => {

    const img = document.createElement("img");

    img.src = path;
    img.alt = card.textContent;

    img.addEventListener("click", () => {
        currentImages = images;
        currentIndex = index;

        lightboxImage.src = currentImages[currentIndex];
updateImageCounter();
lightbox.hidden = false;
history.pushState({ view: "lightbox" }, "", "#lightbox");

    });

    img.onerror = function () {
        console.log("Image not found:", path);
    };

    imageContainer.appendChild(img);

});

});

document.getElementById("back-main").addEventListener("click", () => {
    history.back();
});

document.getElementById("back-sub").addEventListener("click", () => {
    history.back();
});

function updateImageCounter() {
    imageCounter.textContent =
        `Image ${currentIndex + 1} of ${currentImages.length}`;
}

closeLightbox.addEventListener("click", () => {
    history.back();
});

nextImage.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    lightboxImage.src = currentImages[currentIndex];
    updateImageCounter();

});

prevImage.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    lightboxImage.src = currentImages[currentIndex];
    updateImageCounter();

});

document.addEventListener("keydown", (event) => {

    if (lightbox.hidden) return;

    if (event.key === "ArrowRight") {
        nextImage.click();
    }

    if (event.key === "ArrowLeft") {
        prevImage.click();
    }

    if (event.key === "Escape") {
    history.back();
}

});

const filterButtons = document.querySelectorAll(".filter-btn");
const filterMessage = document.getElementById("filter-message");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.dataset.filter;

        const images = document.querySelectorAll("#image-container img");

        let visibleCount = 0;

        images.forEach(img => {

            const width = img.naturalWidth;
            const height = img.naturalHeight;

            let shape = "";

            if (width > height) {
                shape = "landscape";
            }
            else if (height > width) {
                shape = "portrait";
            }
            else {
                shape = "square";
            }

            if (filterValue === "all" || shape === filterValue) {
                img.style.display = "block";
                visibleCount++;
            }
            else {
                img.style.display = "none";
            }

        });

        if (visibleCount === 0) {
            filterMessage.hidden = false;
        }
        else {
            filterMessage.hidden = true;
        }

    });

});