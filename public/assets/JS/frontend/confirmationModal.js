const dialog = document.querySelector("#operationConfirmation");
const message = document.querySelector("#confirmationMessage");
const cancelButton = dialog.querySelector(".confirmationCancel");
const confirmButton = dialog.querySelector(".confirmationConfirm");
let onConfirm = null;

window.confirmOperation = (confirmationMessage, confirmAction) => {
    message.textContent = confirmationMessage;
    onConfirm = confirmAction;
    dialog.showModal();
    cancelButton.focus();
};

dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
});

cancelButton.addEventListener("click", () => {
    onConfirm = null;
    dialog.close();
});

confirmButton.addEventListener("click", () => {
    const confirmAction = onConfirm;
    onConfirm = null;
    dialog.close();
    if (confirmAction) confirmAction();
});

document.addEventListener("click", (e) => {
    const deleteLink = e.target.closest(".delete[data-confirm-url]");
    if (!deleteLink) return;

    e.preventDefault();
    window.confirmOperation(
        "Tem certeza que deseja excluir este registro?",
        () => {
            window.location.href = deleteLink.dataset.confirmUrl;
        },
    );
});
