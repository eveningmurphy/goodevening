/*
 * goodevening scrapbook initialiser
 * FlipBook.js 1.1.1 is loaded from jsDelivr by flipbook.html.
 */
(() => {
    "use strict";

    function initialiseScrapbook() {
        const bookElement = document.getElementById("scrapbook-book");
        if (!bookElement) return; // Empty-state template: there is no book to initialise.

        const previousButton = document.getElementById("previous-page");
        const nextButton = document.getElementById("next-page");
        const status = document.getElementById("flipbook-status");

        if (typeof window.FlipBook !== "function") {
            if (status) {
                status.textContent = "The page-turn library did not load. Check your internet connection and refresh.";
            }
            console.error("FlipBook.js was not found on window. Check the jsDelivr script request.");
            return;
        }

        try {
            /*
             * The stage supplies the dimensions; the library uses the same
             * width/height for every page so the spread stays consistent.
             * Index entries use turnPage() with the cover at page 0 and the
             * first photograph at page 1.
             */
            const scrapbook = new window.FlipBook("scrapbook-book", {
                nextButton: nextButton,
                previousButton: previousButton,
                canClose: true,
                arrowKeys: true,
                initialActivePage: 0,
                initialCall: false,
                width: "100%",
                height: "100%"
            });

            // Expose a named handle for the index buttons and optional console debugging.
            window.scrapbookFlipbook = scrapbook;

            document.querySelectorAll("[data-page-index]").forEach((button) => {
                button.addEventListener("click", () => {
                    const pageIndex = Number.parseInt(button.dataset.pageIndex, 10);
                    if (!Number.isInteger(pageIndex) || pageIndex < 0) return;

                    if (window.scrapbookFlipbook && typeof window.scrapbookFlipbook.turnPage === "function") {
                        window.scrapbookFlipbook.turnPage(pageIndex);
                    }
                });
            });

            if (status) {
                status.textContent = "Use prev / next, choose a photo from the index, or press ← and →.";
            }
        } catch (error) {
            console.error("Unable to initialise the scrapbook flipbook:", error);
            if (status) {
                status.textContent = "The scrapbook could not be opened. Refresh the page or check the browser console.";
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialiseScrapbook, { once: true });
    } else {
        initialiseScrapbook();
    }
})();
