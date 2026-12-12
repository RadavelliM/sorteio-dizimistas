const removeSelected = document.querySelector(".removeSelected");
const insertSelected = document.querySelector(".insertSelected");
const checkbox = document.querySelectorAll(".select");
const rowsNumber = document.querySelectorAll(".rowsNumber");

let entriesChecked = 0;
let rowsSelected = [];

const enableDisableAllButtons = () => {
    if (entriesChecked > 0) {
        removeSelected.disabled = false;
        insertSelected.disabled = false;
    } else {
        removeSelected.disabled = true;
        insertSelected.disabled = true;
    }
};

const selectRow = () => {
    checkbox.forEach((entries) =>
        entries.addEventListener("click", (e) => {
            if (entries.checked) {
                const tr = entries.parentElement.parentElement.setAttribute(
                    "class",
                    "selected",
                );
                entriesChecked += 1;
            } else {
                const tr = entries.parentElement.parentElement.removeAttribute(
                    "class",
                    "selected",
                );
                entriesChecked -= 1;
            }

            getAllSelectedRows();
            enableDisableAllButtons();
        }),
    );
};

const getAllSelectedRows = () => {
    const id = [];
    const selected = document
        .querySelectorAll(".selected")
        .forEach((entries) => {
            const nextNumber = entries.children;
            const numbers = nextNumber[1].innerHTML;
            const idNumber = Number(numbers);
            id.push(idNumber);
        });

    rowsSelected = id;
    appendRowsNumbersSpans();
};

const appendRowsNumbersSpans = () => {
    rowsSelected.length >= 1
        ? rowsNumber.forEach((entries) => {
              entries.textContent = ` - ${rowsSelected.length}`;
          })
        : rowsNumber.forEach((entries) => {
              entries.textContent = "";
          });
};

const sendDeletions = () => {
    const message =
        rowsSelected.length > 1
            ? `Tem certeza que deseja excluir ${rowsSelected.length} registros selecionados?`
            : `Tem certeza que deseja excluir 1 registro selecionado?`;
    window.confirmOperation(message, () => {
        window.location.href = `/cadastro-geral/editar/excluirvarios/${rowsSelected}`;
    });
};

const sendInsertions = () => {
    const message =
        rowsSelected.length > 1
            ? `Tem certeza que deseja adicionar ${rowsSelected.length} registros selecionados?`
            : `Tem certeza que deseja adicionar 1 registro selecionado?`;
    window.confirmOperation(message, () => {
        window.location.href = `/cadastro-mensal/cadastrarvarios/${rowsSelected}`;
    });
};

selectRow();

removeSelected.addEventListener("click", (e) => {
    sendDeletions();
});

insertSelected.addEventListener("click", (e) => {
    sendInsertions();
});
