const removeButton = document.querySelector(".RemoveSelected");
const insertButton = document.querySelector(".InsertSelected");
const checkboxes = document.querySelectorAll(".Select");
const selectedCountLabels = document.querySelectorAll(".RowsNumber");

let selectedCount = 0;
let selectedIds = [];

const enableDisableAllButtons = () => {
  if (selectedCount > 0) {
    removeButton.disabled = false;
    insertButton.disabled = false;
  } else {
    removeButton.disabled = true;
    insertButton.disabled = true;
  }
};

const selectRow = () => {
  checkboxes.forEach((checkbox) =>
    checkbox.addEventListener("click", () => {
      if (checkbox.checked) {
        checkbox.parentElement.parentElement.setAttribute(
          "class",
          "Selected",
        );
        selectedCount += 1;
      } else {
        checkbox.parentElement.parentElement.removeAttribute("class");
        selectedCount -= 1;
      }

      getSelectedIds();
      enableDisableAllButtons();
    }),
  );
};

const getSelectedIds = () => {
  selectedIds = Array.from(document.querySelectorAll(".Selected")).map(
    (row) => Number(row.children[1].textContent),
  );

  updateSelectedCountLabels();
};

const updateSelectedCountLabels = () => {
  selectedCountLabels.forEach((label) => {
    label.textContent = selectedIds.length ? ` - ${selectedIds.length}` : "";
  });
};

const bindBulkDelete = () => {
  removeButton.addEventListener("click", () => {
    window.location.href = `/cadastro-geral/editar/excluirvarios/${selectedIds}`;
  });
};

const bindBulkRegistration = () => {
  insertButton.addEventListener("click", () => {
    window.location.href = `/cadastro-mensal/cadastrarvarios/${selectedIds}`;
  });
};

selectRow();
bindBulkDelete();
bindBulkRegistration();
