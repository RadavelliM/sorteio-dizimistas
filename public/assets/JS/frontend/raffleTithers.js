const confirmSubmitListener = document
  .querySelector("#ConfirmSubmit")
  .addEventListener("click", (e) => {
    const winnerText = document.querySelector("#WinnerName").innerHTML;
    const winnerId = parseInt(winnerText);
    const idInput = (document.querySelector("#Invisible").value = winnerId);
  });
