/* =========================================================
   MAHOGANYS BAR & GRILL
   WEBSITE JAVASCRIPT
========================================================= */

function initializeMahoganysWebsite() {

    /* =====================================================
       1. MOBILE NAVIGATION
    ===================================================== */

    const navigation = document.querySelector(".main-navigation");
    const header = document.querySelector(".header-branding");

    if (navigation && header) {

        let menuButton = document.querySelector(".mobile-menu-button");

        if (!menuButton) {
            menuButton = document.createElement("button");
            menuButton.className = "mobile-menu-button";
            menuButton.type = "button";
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.setAttribute("aria-expanded", "false");

            header.appendChild(menuButton);
        }

        if (!document.querySelector("#mobile-navigation-styles")) {

            const mobileStyles = document.createElement("style");
            mobileStyles.id = "mobile-navigation-styles";

            mobileStyles.textContent = `
                .mobile-menu-button {
                    display: none;
                    padding: 7px 12px;
                    color: #F5F0E7;
                    background: #075B45;
                    border: 1px solid #B58A63;
                    border-radius: 4px;
                    font-size: 1.5rem;
                    cursor: pointer;
                }

                @media screen and (max-width: 600px) {
                    .mobile-menu-button {
                        display: block;
                        position: absolute;
                        right: 5px;
                        bottom: 45px;
                        z-index: 1001;
                    }

                    .main-navigation {
                        display: none;
                        position: absolute;
                        top: 100%;
                        right: 0;
                        bottom: auto;
                        left: 0;
                        z-index: 1000;
                        width: 100%;
                        padding: 15px;
                        background: #482820;
                        border: 1px solid #B58A63;
                        transform: none;
                    }

                    .main-navigation.mobile-open {
                        display: block;
                    }

                    .main-navigation > ul {
                        flex-direction: column;
                        align-items: center;
                        gap: 10px;
                    }

                    .main-navigation > ul > li > a {
                        font-size: 1rem;
                    }
                }
            `;

            document.head.appendChild(mobileStyles);
        }

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("mobile-open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("mobile-open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

                menuButton.textContent = "☰";
            });
        });
    }


    /* =====================================================
       2. SMOOTH SCROLLING
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") {
                return;
            }

            const target = document.querySelector(targetID);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* =====================================================
       3. REVIEW SYSTEM
    ===================================================== */

    const reviewForm = document.querySelector(".guest-review-form");

    if (reviewForm) {

        const reviewsList = document.querySelector("#reviews-list");
        const previewArea = document.querySelector("#review-preview");

        const reviewStorageKey = "mahoganysGuestReviews";

        const ratingFields = [
            "food-rating",
            "drink-rating",
            "service-rating",
            "cleanliness-rating",
            "overall-rating"
        ];

        /* -------------------------------------------------
           REVIEW STYLES
        ------------------------------------------------- */

        if (!document.querySelector("#review-javascript-styles")) {

            const reviewStyles = document.createElement("style");
            reviewStyles.id = "review-javascript-styles";

            reviewStyles.textContent = `

                .rating-select-native {
                    position: absolute !important;
                    width: 1px !important;
                    height: 1px !important;
                    padding: 0 !important;
                    margin: -1px !important;
                    overflow: hidden !important;
                    clip: rect(0, 0, 0, 0) !important;
                    white-space: nowrap !important;
                    border: 0 !important;
                }

                .interactive-rating {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    margin-top: 8px;
                }

                .interactive-rating button {
                    padding: 3px;
                    border: none;
                    background: transparent;
                    color: #B58A63;
                    font-size: 1.7rem;
                    cursor: pointer;
                    transition: transform 0.2s ease, color 0.2s ease;
                }

                .interactive-rating button:hover {
                    transform: scale(1.2);
                }

                .interactive-rating button.selected {
                    color: #B58A63;
                }

                .interactive-rating button.unselected {
                    color: #77716A;
                }

                .interactive-rating button:focus-visible {
                    outline: 2px solid #075B45;
                    outline-offset: 3px;
                }

                .review-preview {
                    margin: 25px 0;
                    padding: 22px;
                    border: 1px solid #B58A63;
                    border-radius: 5px;
                    background: rgba(72, 40, 32, 0.08);
                }

                .review-preview h3 {
                    margin-top: 0;
                    color: #B58A63;
                }

                .review-preview-card {
                    padding: 15px;
                    border: 1px solid rgba(181, 138, 99, 0.6);
                    border-radius: 4px;
                }

                .review-preview-card p {
                    overflow-wrap: anywhere;
                }

                .review-preview-rating {
                    margin: 8px 0;
                    color: #B58A63;
                    letter-spacing: 2px;
                }

                .review-preview-note {
                    font-size: 0.85rem;
                    opacity: 0.8;
                }

                .review-success-message {
                    margin: 20px 0;
                    padding: 15px;
                    border-left: 4px solid #075B45;
                    background: rgba(7, 91, 69, 0.1);
                }

                .guest-review-card.user-submitted-review {
                    animation: reviewAppear 0.5s ease;
                }

                @keyframes reviewAppear {
                    from {
                        opacity: 0;
                        transform: translateY(12px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .photo-preview-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
                    gap: 15px;
                    margin-top: 20px;
                }

                .photo-preview-card {
                    position: relative;
                    padding: 8px;
                    border: 1px solid #B58A63;
                    border-radius: 5px;
                    background: rgba(72, 40, 32, 0.08);
                }

                .photo-preview-card img {
                    display: block;
                    width: 100%;
                    height: 140px;
                    object-fit: cover;
                    border-radius: 3px;
                }

                .photo-preview-card p {
                    margin: 8px 0;
                    font-size: 0.8rem;
                    overflow-wrap: anywhere;
                }

                .remove-preview-photo {
                    width: 100%;
                    padding: 7px;
                    color: #F5F0E7;
                    background: #482820;
                    border: 1px solid #B58A63;
                    border-radius: 3px;
                    cursor: pointer;
                }

                .remove-preview-photo:hover {
                    background: #075B45;
                }

                .photo-preview-message {
                    margin-top: 15px;
                }

                @media screen and (max-width: 600px) {
                    .interactive-rating button {
                        font-size: 1.5rem;
                    }

                    .review-preview {
                        padding: 15px;
                    }
                }
            `;

            document.head.appendChild(reviewStyles);
        }


        /* -------------------------------------------------
           INITIALIZE CLICKABLE STAR RATINGS
        ------------------------------------------------- */

        ratingFields.forEach(function (fieldID) {

            const select = document.getElementById(fieldID);

            if (!select) {
                return;
            }

            select.classList.add("rating-select-native");

            const ratingContainer = document.createElement("div");

            ratingContainer.className = "interactive-rating";
            ratingContainer.setAttribute("role", "radiogroup");
            ratingContainer.setAttribute(
                "aria-label",
                select.labels && select.labels.length
                    ? select.labels[0].textContent.trim()
                    : "Rating"
            );

            for (let rating = 1; rating <= 5; rating++) {

                const starButton = document.createElement("button");

                starButton.type = "button";
                starButton.textContent = "★";
                starButton.dataset.rating = rating;

                starButton.setAttribute(
                    "aria-label",
                    rating + " out of 5 stars"
                );

                starButton.setAttribute("aria-pressed", "false");

                starButton.classList.add("unselected");

                starButton.addEventListener("click", function () {

                    select.value = String(rating);

                    updateStars(ratingContainer, rating);

                    updateReviewPreview();
                });

                ratingContainer.appendChild(starButton);
            }

            select.insertAdjacentElement("afterend", ratingContainer);

            function refreshStars() {
                updateStars(ratingContainer, Number(select.value) || 0);
            }

            select.addEventListener("change", refreshStars);

            refreshStars();
        });


        /* -------------------------------------------------
           UPDATE STAR APPEARANCE
        ------------------------------------------------- */

        function updateStars(container, selectedRating) {

            container.querySelectorAll("button").forEach(function (button) {

                const rating = Number(button.dataset.rating);

                const selected = rating <= selectedRating;

                button.classList.toggle("selected", selected);
                button.classList.toggle("unselected", !selected);

                button.setAttribute("aria-pressed", String(selected));
            });
        }


        /* -------------------------------------------------
           GET REVIEW FORM DATA
        ------------------------------------------------- */

        function getReviewData() {

            const formData = new FormData(reviewForm);

            return {
                name: String(formData.get("guest-name") || "").trim(),

                food: Number(formData.get("food-rating")) || 0,

                drinks: Number(formData.get("drink-rating")) || 0,

                service: Number(formData.get("service-rating")) || 0,

                cleanliness: Number(formData.get("cleanliness-rating")) || 0,

                overall: Number(formData.get("overall-rating")) || 0,

                comments: String(formData.get("guest-comments") || "").trim()
            };
        }


        /* -------------------------------------------------
           CREATE STAR DISPLAY
        ------------------------------------------------- */

        function createStarDisplay(rating) {

            const safeRating = Math.min(5, Math.max(0, Number(rating) || 0));

            return "★".repeat(safeRating) + "☆".repeat(5 - safeRating);
        }


        /* -------------------------------------------------
           LIVE REVIEW PREVIEW
        ------------------------------------------------- */

        function updateReviewPreview() {

            if (!previewArea) {
                return;
            }

            const review = getReviewData();

            const hasContent =
                review.name ||
                review.comments ||
                review.food ||
                review.drinks ||
                review.service ||
                review.cleanliness ||
                review.overall;

            if (!hasContent) {
                previewArea.hidden = true;
                previewArea.innerHTML = "";
                return;
            }

            previewArea.hidden = false;
            previewArea.innerHTML = "";

            const heading = document.createElement("h3");
            heading.textContent = "Your Review Preview";

            const card = document.createElement("div");
            card.className = "review-preview-card";

            const guestName = document.createElement("strong");
            guestName.textContent = review.name || "Your Name";

            const overallRating = document.createElement("div");
            overallRating.className = "review-preview-rating";
            overallRating.textContent = createStarDisplay(review.overall);

            const comments = document.createElement("p");
            comments.textContent =
                review.comments || "Your review will appear here.";

            const note = document.createElement("p");
            note.className = "review-preview-note";
            note.textContent =
                "This is a preview. Your review will be added when you submit the form.";

            card.appendChild(guestName);
            card.appendChild(overallRating);
            card.appendChild(comments);
            card.appendChild(note);

            previewArea.appendChild(heading);
            previewArea.appendChild(card);
        }


        reviewForm.addEventListener("input", updateReviewPreview);
        reviewForm.addEventListener("change", updateReviewPreview);


        /* -------------------------------------------------
           CREATE REVIEW CARD
        ------------------------------------------------- */

        function createReviewCard(review) {

            const article = document.createElement("article");

            article.className = "guest-review-card user-submitted-review";

            const header = document.createElement("div");
            header.className = "review-card-header";

            const initials = document.createElement("span");
            initials.className = "guest-initials";

            initials.textContent = review.name
                .split(/\s+/)
                .filter(Boolean)
                .map(function (part) {
                    return part.charAt(0).toUpperCase();
                })
                .slice(0, 2)
                .join(".");

            const date = document.createElement("span");
            date.className = "review-date";

            date.textContent = review.date || "Recently submitted";

            header.appendChild(initials);
            header.appendChild(date);

            const rating = document.createElement("div");
            rating.className = "review-rating";

            rating.textContent = createStarDisplay(review.overall);

            rating.setAttribute(
                "aria-label",
                review.overall + " out of 5 stars"
            );

            const comments = document.createElement("p");
            comments.textContent = review.comments;

            const categoryDetails = document.createElement("p");

            categoryDetails.className = "review-category-details";

            categoryDetails.textContent =
                "Food: " + review.food + "/5 | " +
                "Drinks: " + review.drinks + "/5 | " +
                "Service: " + review.service + "/5 | " +
                "Cleanliness: " + review.cleanliness + "/5";

            article.appendChild(header);
            article.appendChild(rating);
            article.appendChild(comments);
            article.appendChild(categoryDetails);

            return article;
        }


        /* -------------------------------------------------
           LOAD SAVED REVIEWS
        ------------------------------------------------- */

        function loadSavedReviews() {

            if (!reviewsList) {
                return;
            }

            try {

                const savedReviews = JSON.parse(
                    localStorage.getItem(reviewStorageKey) || "[]"
                );

                if (!Array.isArray(savedReviews)) {
                    return;
                }

                savedReviews.forEach(function (review) {

                    const card = createReviewCard(review);

                    reviewsList.appendChild(card);
                });

            } catch (error) {

                console.warn("Unable to load saved reviews:", error);
            }
        }

        loadSavedReviews();


        /* -------------------------------------------------
           SUBMIT REVIEW
        ------------------------------------------------- */

        reviewForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!reviewForm.checkValidity()) {
                reviewForm.reportValidity();
                return;
            }

            const review = getReviewData();

            if (
                !review.name ||
                !review.comments ||
                ratingFields.some(function (fieldID) {
                    const field = document.getElementById(fieldID);
                    return !field || !field.value;
                })
            ) {

                alert("Please complete all fields before submitting your review.");
                return;
            }

            review.date = new Date().toLocaleDateString();

            review.id = Date.now();

            /* Add the new review to the page. */

            if (reviewsList) {

                const newCard = createReviewCard(review);

                reviewsList.prepend(newCard);
            }

            /* Save the review in the visitor's browser. */

            let savedReviews = [];

            try {

                savedReviews = JSON.parse(
                    localStorage.getItem(reviewStorageKey) || "[]"
                );

                if (!Array.isArray(savedReviews)) {
                    savedReviews = [];
                }

            } catch (error) {

                savedReviews = [];
            }

            savedReviews.unshift(review);

            let storageSuccessful = true;

            try {

                localStorage.setItem(
                    reviewStorageKey,
                    JSON.stringify(savedReviews)
                );

            } catch (error) {

                storageSuccessful = false;

                console.warn("Review could not be saved in browser storage:", error);
            }

            /* Show confirmation. */

            const successMessage = document.createElement("p");

            successMessage.className = "review-success-message";
            successMessage.setAttribute("role", "status");

            successMessage.textContent = storageSuccessful
                ? "Thank you! Your review has been added to this browser."
                : "Thank you! Your review has been displayed, but browser storage was unavailable.";

            reviewForm.insertAdjacentElement("beforebegin", successMessage);

            reviewForm.reset();

            /* Reset all clickable star ratings. */

            reviewForm.querySelectorAll(".interactive-rating").forEach(
                function (container) {
                    updateStars(container, 0);
                }
            );

            if (previewArea) {
                previewArea.hidden = true;
                previewArea.innerHTML = "";
            }

            successMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }


    /* =====================================================
       4. GUEST PHOTO UPLOAD PREVIEW
    ===================================================== */

    const photoInput = document.querySelector(
        '.guest-photo-form input[type="file"]'
    );

    if (photoInput) {

        const photoForm = photoInput.closest(".guest-photo-form");

        let previewContainer = photoForm.querySelector(".photo-preview");

        if (!previewContainer) {

            previewContainer = document.createElement("div");
            previewContainer.className = "photo-preview";

            photoForm.appendChild(previewContainer);
        }

        const previewGrid = document.createElement("div");
        previewGrid.className = "photo-preview-grid";

        const message = document.createElement("p");
        message.className = "photo-preview-message";
        message.setAttribute("aria-live", "polite");

        previewContainer.appendChild(message);
        previewContainer.appendChild(previewGrid);

        const selectedPhotos = [];

        const maximumSize = 10 * 1024 * 1024;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];


        /* -------------------------------------------------
           DISPLAY PHOTO PREVIEWS
        ------------------------------------------------- */

        function displayPhotoPreviews() {

            previewGrid.innerHTML = "";

            selectedPhotos.forEach(function (photo, index) {

                const card = document.createElement("div");

                card.className = "photo-preview-card";

                const image = document.createElement("img");

                image.src = photo.url;
                image.alt = "Preview of " + photo.file.name;

                const filename = document.createElement("p");

                filename.textContent = photo.file.name;

                const removeButton = document.createElement("button");

                removeButton.type = "button";
                removeButton.className = "remove-preview-photo";
                removeButton.textContent = "Remove Photo";

                removeButton.setAttribute(
                    "aria-label",
                    "Remove " + photo.file.name
                );

                removeButton.addEventListener("click", function () {

                    URL.revokeObjectURL(photo.url);

                    selectedPhotos.splice(index, 1);

                    displayPhotoPreviews();
                });

                card.appendChild(image);
                card.appendChild(filename);
                card.appendChild(removeButton);

                previewGrid.appendChild(card);
            });

            message.textContent = selectedPhotos.length
                ? selectedPhotos.length + " photo(s) selected. These are previews only and have not been uploaded."
                : "No photos selected.";
        }


        /* -------------------------------------------------
           HANDLE SELECTED PHOTOS
        ------------------------------------------------- */

        photoInput.addEventListener("change", function () {

            const files = Array.from(photoInput.files);

            files.forEach(function (file) {

                if (!allowedTypes.includes(file.type)) {

                    alert(
                        file.name +
                        " is not a supported image. Please choose JPG, PNG, or WebP."
                    );

                    return;
                }

                if (file.size > maximumSize) {

                    alert(
                        file.name +
                        " is larger than 10 MB. Please choose a smaller image."
                    );

                    return;
                }

                const alreadySelected = selectedPhotos.some(function (photo) {
                    return (
                        photo.file.name === file.name &&
                        photo.file.size === file.size &&
                        photo.file.lastModified === file.lastModified
                    );
                });

                if (alreadySelected) {
                    return;
                }

                selectedPhotos.push({
                    file: file,
                    url: URL.createObjectURL(file)
                });
            });

            displayPhotoPreviews();

            /* Allows the same file to be selected again later. */
            photoInput.value = "";
        });


        /* Initial message */

        displayPhotoPreviews();
    }


    /* =====================================================
       5. AUTOMATIC FOOTER YEAR
    ===================================================== */

    document.querySelectorAll(".current-year").forEach(function (element) {

        element.textContent = new Date().getFullYear();
    });


    /* =====================================================
       6. IMAGE ERROR DETECTION
    ===================================================== */

    document.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn("Image could not be loaded:", image.src);

            image.classList.add("image-error");
        });
    });


    /* =====================================================
       7. PHOTO GALLERY LIGHTBOX
    ===================================================== */

    const galleryImages = Array.from(
        document.querySelectorAll("img")
    ).filter(function (image) {

        return (
            !image.closest(".brand-logo") &&
            !image.closest(".hotel-logo") &&
            !image.closest(".photo-preview") &&
            !image.closest(".reviews-tree-column") &&
            !image.closest(".menu-tree")
        );
    });

    if (galleryImages.length > 0) {

        let currentImageIndex = 0;

        const lightbox = document.createElement("div");

        lightbox.className = "photo-lightbox";

        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Photo gallery");
        lightbox.setAttribute("aria-hidden", "true");

        lightbox.innerHTML = `
            <button class="lightbox-close"
                    type="button"
                    aria-label="Close photo gallery">
                &times;
            </button>

            <button class="lightbox-prev"
                    type="button"
                    aria-label="Previous photo">
                &#10094;
            </button>

            <figure class="lightbox-figure">
                <img class="lightbox-image" src="" alt="">
                <figcaption class="lightbox-caption"></figcaption>
            </figure>

            <button class="lightbox-next"
                    type="button"
                    aria-label="Next photo">
                &#10095;
            </button>

            <div class="lightbox-counter"></div>
        `;

        document.body.appendChild(lightbox);

        const lightboxImage = lightbox.querySelector(".lightbox-image");
        const lightboxCaption = lightbox.querySelector(".lightbox-caption");
        const lightboxCounter = lightbox.querySelector(".lightbox-counter");

        const closeButton = lightbox.querySelector(".lightbox-close");
        const previousButton = lightbox.querySelector(".lightbox-prev");
        const nextButton = lightbox.querySelector(".lightbox-next");


        /* LIGHTBOX STYLING */

        const lightboxStyles = document.createElement("style");

        lightboxStyles.textContent = `

            .photo-gallery-image {
                cursor: zoom-in;
                transition: opacity 0.25s ease;
            }

            .photo-gallery-image:hover {
                opacity: 0.88;
            }

            .photo-lightbox {
                display: none;
                position: fixed;
                inset: 0;
                z-index: 99999;
                align-items: center;
                justify-content: center;
                padding: 65px 75px;
                background: rgba(20, 15, 13, 0.96);
            }

            .photo-lightbox.active {
                display: flex;
            }

            .lightbox-figure {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                max-width: 90%;
                max-height: 85vh;
                margin: 0;
            }

            .lightbox-image {
                display: block;
                max-width: 100%;
                max-height: 78vh;
                width: auto;
                height: auto;
                object-fit: contain;
                border: 2px solid #B58A63;
                box-shadow: 0 10px 35px rgba(0, 0, 0, 0.5);
            }

            .lightbox-caption {
                margin-top: 12px;
                color: #F5F0E7;
                font-family: Georgia, serif;
                font-size: 1rem;
                text-align: center;
            }

            .lightbox-close,
            .lightbox-prev,
            .lightbox-next {
                position: absolute;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #F5F0E7;
                background: rgba(72, 40, 32, 0.85);
                border: 1px solid #B58A63;
                border-radius: 50%;
                cursor: pointer;
                transition: background 0.2s ease;
            }

            .lightbox-close:hover,
            .lightbox-prev:hover,
            .lightbox-next:hover {
                color: #292522;
                background: #D4B28D;
            }

            .lightbox-close {
                top: 20px;
                right: 25px;
                width: 45px;
                height: 45px;
                font-size: 2rem;
            }

            .lightbox-prev,
            .lightbox-next {
                top: 50%;
                width: 48px;
                height: 48px;
                font-size: 1.25rem;
                transform: translateY(-50%);
            }

            .lightbox-prev {
                left: 20px;
            }

            .lightbox-next {
                right: 20px;
            }

            .lightbox-counter {
                position: absolute;
                bottom: 20px;
                left: 50%;
                color: #D4B28D;
                font-size: 0.9rem;
                transform: translateX(-50%);
            }

            @media screen and (max-width: 600px) {

                .photo-lightbox {
                    padding: 60px 12px;
                }

                .lightbox-figure {
                    max-width: 100%;
                }

                .lightbox-image {
                    max-width: 100%;
                    max-height: 72vh;
                }

                .lightbox-close {
                    top: 12px;
                    right: 12px;
                    width: 40px;
                    height: 40px;
                }

                .lightbox-prev,
                .lightbox-next {
                    top: auto;
                    bottom: 15px;
                    width: 42px;
                    height: 42px;
                    transform: none;
                }

                .lightbox-prev {
                    left: 25%;
                }

                .lightbox-next {
                    right: 25%;
                }

                .lightbox-counter {
                    bottom: 27px;
                }
            }

        `;

        document.head.appendChild(lightboxStyles);


        /* DISPLAY SELECTED PHOTO */

        function showPhoto(index) {

            currentImageIndex =
                (index + galleryImages.length) % galleryImages.length;

            const selectedImage = galleryImages[currentImageIndex];

            lightboxImage.src =
                selectedImage.currentSrc || selectedImage.src;

            lightboxImage.alt =
                selectedImage.alt || "Mahoganys photo";

            lightboxCaption.textContent =
                selectedImage.alt || "Mahoganys Bar & Grill";

            lightboxCounter.textContent =
                (currentImageIndex + 1) + " / " + galleryImages.length;
        }


        /* OPEN PHOTO */

        function openLightbox(index) {

            showPhoto(index);

            lightbox.classList.add("active");
            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

            closeButton.focus();
        }


        /* CLOSE PHOTO */

        function closeLightbox() {

            lightbox.classList.remove("active");
            lightbox.setAttribute("aria-hidden", "true");

            lightboxImage.src = "";

            document.body.style.overflow = "";
        }


        /* PREVIOUS PHOTO */

        function previousPhoto() {
            showPhoto(currentImageIndex - 1);
        }


        /* NEXT PHOTO */

        function nextPhoto() {
            showPhoto(currentImageIndex + 1);
        }


        /* MAKE PHOTOGRAPHS CLICKABLE */

        galleryImages.forEach(function (image, index) {

            image.classList.add("photo-gallery-image");

            image.setAttribute("tabindex", "0");
            image.setAttribute("role", "button");

            image.setAttribute(
                "aria-label",
                "Open photo: " + (image.alt || "Mahoganys photo")
            );

            image.addEventListener("click", function (event) {

                event.preventDefault();
                event.stopPropagation();

                openLightbox(index);
            });

            image.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();

                    openLightbox(index);
                }
            });
        });


        /* LIGHTBOX CONTROLS */

        closeButton.addEventListener("click", closeLightbox);

        previousButton.addEventListener("click", previousPhoto);

        nextButton.addEventListener("click", nextPhoto);


        /* CLOSE WHEN CLICKING DARK BACKGROUND */

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }
        });


        /* KEYBOARD CONTROLS */

        document.addEventListener("keydown", function (event) {

            if (!lightbox.classList.contains("active")) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowLeft") {
                previousPhoto();
            }

            if (event.key === "ArrowRight") {
                nextPhoto();
            }
        });

        console.log(
            "Mahoganys photo gallery initialized:",
            galleryImages.length,
            "photos found."
        );
    }


    /* =====================================================
       8. CONSOLE CONFIRMATION
    ===================================================== */

    console.log(
        "Mahoganys Bar & Grill website JavaScript loaded successfully."
    );
}


/* =========================================================
   START SCRIPT WHEN THE PAGE IS READY
========================================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeMahoganysWebsite
    );

} else {

    initializeMahoganysWebsite();
}