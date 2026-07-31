```javascript
const items = [
    ...document.querySelectorAll(
        ".gallery-item"
    )
];

const filters = [
    ...document.querySelectorAll(
        ".filter"
    )
];

const search =
    document.getElementById(
        "search"
    );

const empty =
    document.getElementById(
        "empty"
    );

const lightbox =
    document.getElementById(
        "lightbox"
    );

const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );

const lightboxTitle =
    document.getElementById(
        "lightboxTitle"
    );

const lightboxCategory =
    document.getElementById(
        "lightboxCategory"
    );

const download =
    document.getElementById(
        "download"
    );

const close =
    document.getElementById(
        "close"
    );

const previous =
    document.getElementById(
        "previous"
    );

const next =
    document.getElementById(
        "next"
    );


let currentIndex = 0;

let activeFilter = "all";


/*
==========================================================
FILTER GALLERY
==========================================================
*/

function filterGallery() {

    const keyword =
        search.value
            .toLowerCase()
            .trim();

    let visible = 0;


    items.forEach(
        item => {

            const category =
                item.dataset.category;

            const title =
                item.dataset.title
                    .toLowerCase();


            const categoryMatch =
                activeFilter === "all" ||
                category === activeFilter;


            const searchMatch =
                title.includes(
                    keyword
                );


            if (
                categoryMatch &&
                searchMatch
            ) {

                item.style.display =
                    "inline-block";

                visible++;

            } else {

                item.style.display =
                    "none";

            }

        }
    );


    empty.style.display =
        visible === 0
            ? "block"
            : "none";

}


/*
==========================================================
FILTER BUTTONS
==========================================================
*/

filters.forEach(
    filter => {

        filter.addEventListener(
            "click",
            () => {

                filters.forEach(
                    item => {

                        item.classList
                            .remove(
                                "active"
                            );

                    }
                );


                filter.classList
                    .add("active");


                activeFilter =
                    filter.dataset.filter;


                filterGallery();

            }
        );

    }
);


/*
==========================================================
SEARCH
==========================================================
*/

search.addEventListener(
    "input",
    filterGallery
);


/*
==========================================================
FAVORITE
==========================================================
*/

document
    .querySelectorAll(
        ".favorite"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                event => {

                    event.stopPropagation();


                    button.classList
                        .toggle(
                            "active"
                        );


                    button.textContent =
                        button.classList
                            .contains(
                                "active"
                            )
                            ? "♥"
                            : "♡";

                }
            );

        }
    );


/*
==========================================================
OPEN LIGHTBOX
==========================================================
*/

function openLightbox(index) {

    currentIndex = index;


    const item =
        items[currentIndex];


    lightboxImage.src =
        item.dataset.image;


    lightboxImage.alt =
        item.dataset.title;


    lightboxTitle.textContent =
        item.dataset.title;


    lightboxCategory.textContent =
        item.dataset.category;


    download.href =
        item.dataset.image;


    lightbox.classList
        .add("active");


    document.body.style
        .overflow = "hidden";

}


/*
==========================================================
CLOSE LIGHTBOX
==========================================================
*/

function closeLightbox() {

    lightbox.classList
        .remove("active");


    document.body.style
        .overflow = "";

}


/*
==========================================================
NEXT IMAGE
==========================================================
*/

function showNext() {

    const visibleItems =
        items.filter(
            item =>
                item.style.display !==
                "none"
        );


    if (
        visibleItems.length === 0
    ) {

        return;

    }


    const currentVisibleIndex =
        visibleItems.indexOf(
            items[currentIndex]
        );


    const nextIndex =
        (
            currentVisibleIndex + 1
        ) %
        visibleItems.length;


    currentIndex =
        items.indexOf(
            visibleItems[
                nextIndex
            ]
        );


    openLightbox(
        currentIndex
    );

}


/*
==========================================================
PREVIOUS IMAGE
==========================================================
*/

function showPrevious() {

    const visibleItems =
        items.filter(
            item =>
                item.style.display !==
                "none"
        );


    if (
        visibleItems.length === 0
    ) {

        return;

    }


    const currentVisibleIndex =
        visibleItems.indexOf(
            items[currentIndex]
        );


    const previousIndex =
        (
            currentVisibleIndex -
            1 +
            visibleItems.length
        ) %
        visibleItems.length;


    currentIndex =
        items.indexOf(
            visibleItems[
                previousIndex
            ]
        );


    openLightbox(
        currentIndex
    );

}


/*
==========================================================
CLICK GALLERY ITEM
==========================================================
*/

items.forEach(
    (item, index) => {

        item.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest(
                        ".favorite"
                    )
                ) {

                    return;

                }


                openLightbox(
                    index
                );

            }
        );

    }
);


/*
==========================================================
BUTTON EVENTS
==========================================================
*/

close.addEventListener(
    "click",
    closeLightbox
);


next.addEventListener(
    "click",
    showNext
);


previous.addEventListener(
    "click",
    showPrevious
);


/*
==========================================================
CLICK OUTSIDE IMAGE
==========================================================
*/

lightbox.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            lightbox
        ) {

            closeLightbox();

        }

    }
);


/*
==========================================================
KEYBOARD
==========================================================
*/

document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox.classList
                .contains("active")
        ) {

            return;

        }


        if (
            event.key === "Escape"
        ) {

            closeLightbox();

        }


        if (
            event.key === "ArrowRight"
        ) {

            showNext();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            showPrevious();

        }

    }
);
```
