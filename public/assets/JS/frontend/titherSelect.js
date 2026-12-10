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
  const selected = document.querySelectorAll(".selected").forEach((entries) => {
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
  removeSelected.addEventListener("click", (e) => {
    window.location.href = `/cadastro-geral/editar/excluirvarios/${rowsSelected}`;
  });
};

const sendInsertions = () => {
  insertSelected.addEventListener("click", (e) => {
    window.location.href = `/cadastro-mensal/cadastrarvarios/${rowsSelected}`;
  });
};

selectRow();
sendDeletions();
sendInsertions();
