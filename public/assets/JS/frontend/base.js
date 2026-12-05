const disableDraggable = () => {
  const images = document
    .querySelectorAll("img")
    .forEach((entries) => entries.setAttribute("draggable", "false"));
  const links = document
    .querySelectorAll("a")
    .forEach((entries) => entries.setAttribute("draggable", "false"));
};

disableDraggable();
