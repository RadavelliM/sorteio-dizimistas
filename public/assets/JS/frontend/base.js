const disableDraggable = () => {
  const images = document
    .querySelectorAll("img")
    .forEach((element) => element.setAttribute("draggable", "false"));
  const links = document
    .querySelectorAll("a")
    .forEach((element) => element.setAttribute("draggable", "false"));
};

disableDraggable();
