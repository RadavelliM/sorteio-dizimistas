const rowsPerPage = 20;

document.querySelectorAll("table tbody").forEach((tbody) => {
    const rows = Array.from(tbody.rows);
    const pageCount = Math.ceil(rows.length / rowsPerPage);

    if (pageCount <= 1) return;

    const pagination = document.createElement("nav");
    pagination.className = "tablePagination";
    pagination.setAttribute("aria-label", "Paginação da tabela");

    const table = tbody.closest("table");
    const tableContainer = document.createElement("div");
    tableContainer.className = "tableContainer";
    table.parentNode.insertBefore(tableContainer, table);
    tableContainer.append(table);

    const renderPage = (currentPage) => {
        rows.forEach((row, index) => {
            row.hidden =
                index < (currentPage - 1) * rowsPerPage ||
                index >= currentPage * rowsPerPage;
        });

        pagination.replaceChildren();

        const firstButton = document.createElement("button");
        firstButton.setAttribute("class", "scroll");
        firstButton.type = "button";
        firstButton.textContent = "«";
        firstButton.setAttribute("aria-label", "Primeira página");
        firstButton.disabled = currentPage === 1;
        firstButton.addEventListener("click", () => renderPage(1));
        pagination.append(firstButton);

        const previousButton = document.createElement("button");
        previousButton.setAttribute("class", "scroll");
        previousButton.type = "button";
        previousButton.textContent = "‹";
        previousButton.setAttribute("aria-label", "Página anterior");
        previousButton.disabled = currentPage === 1;
        previousButton.addEventListener("click", () =>
            renderPage(currentPage - 1),
        );
        pagination.append(previousButton);

        for (let page = 1; page <= pageCount; page += 1) {
            const pageButton = document.createElement("button");
            pageButton.setAttribute("class", "scroll");
            pageButton.type = "button";
            pageButton.textContent = page;
            pageButton.setAttribute("aria-label", `Página ${page}`);

            if (page === currentPage) {
                pageButton.classList.add("currentPage");
                pageButton.setAttribute("aria-current", "page");
            } else {
                pageButton.addEventListener("click", () => renderPage(page));
            }

            pagination.append(pageButton);
        }

        const nextButton = document.createElement("button");
        nextButton.setAttribute("class", "scroll");
        nextButton.type = "button";
        nextButton.textContent = "›";
        nextButton.setAttribute("aria-label", "Próxima página");
        nextButton.disabled = currentPage === pageCount;
        nextButton.addEventListener("click", () => renderPage(currentPage + 1));
        pagination.append(nextButton);

        const lastButton = document.createElement("button");
        lastButton.setAttribute("class", "scroll");
        lastButton.type = "button";
        lastButton.textContent = "»";
        lastButton.setAttribute("aria-label", "Última página");
        lastButton.disabled = currentPage === pageCount;
        lastButton.addEventListener("click", () => renderPage(pageCount));
        pagination.append(lastButton);
    };

    tableContainer.append(pagination);
    renderPage(1);
});

const scroll = () => {
    const scrollButton = document.body.addEventListener("click", (e) => {
        if (
            e.target.classList.contains("scroll") &&
            e.target.disabled == false
        ) {
            window.scroll({
                top: 0,
                behavior: "smooth",
            });
        }
    });
};

scroll();
