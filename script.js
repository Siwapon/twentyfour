// ==========================================
// IUX24 Prototype
// Global JavaScript
// ==========================================

// -------------------------------
// Dropdown Menu (Home Page)
// -------------------------------

const articleBtn = document.getElementById("articleBtn");
const articleMenu = document.getElementById("articleMenu");

if (articleBtn && articleMenu) {

    articleBtn.addEventListener("click", function (event) {

        event.stopPropagation();

        articleMenu.classList.toggle("show");

    });

    document.addEventListener("click", function () {

        articleMenu.classList.remove("show");

    });

    articleMenu.addEventListener("click", function (event) {

        event.stopPropagation();

    });

}

// -------------------------------
// Stocks Filter
// -------------------------------

const filterButtons = document.querySelectorAll(".filter-btn");
const articleCards = document.querySelectorAll(".article-card");

if (filterButtons.length > 0 && articleCards.length > 0) {

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            // Active Button
            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            const filter = this.dataset.filter;

            articleCards.forEach(card => {

                if (
                    filter === "all" ||
                    card.dataset.category === filter
                ) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });

}