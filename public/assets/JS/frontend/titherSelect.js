const removeSelected = document.querySelector(".removeSelected");
const insertSelected = document.querySelector(".insertSelected");
const checkbox = document.querySelectorAll(".select");

let entriesChecked = 0;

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

  return id;
};

const sendDeletions = () => {
  removeSelected.addEventListener("click", (e) => {
    const id = getAllSelectedRows();
    window.location.href = `/cadastro-geral/editar/excluirvarios/${id}`;
  });
};

const sendInsertions = () => {
  insertSelected.addEventListener("click", (e) => {
    const id = getAllSelectedRows();
    window.location.href = `/cadastro-mensal/cadastrarvarios/${id}`;
  });
};

selectRow();
sendDeletions();
sendInsertions();
