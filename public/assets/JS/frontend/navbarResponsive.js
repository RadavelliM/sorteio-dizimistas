const redirectHomeOnLogoClick = () => {
  const logo = document
    .querySelector(".ChurchImage")
    .addEventListener("click", (e) => {
      window.location.href = "/";
    });
};

const openNavbar = () => {
  window.addEventListener("click", (e) => {
    if (
      e.target.classList.contains("MenuButton") ||
      e.target.classList.contains("Line")
    ) {
      const menuWidth = (document.querySelector(".SideNav").style.width =
        "250px");

      createOpacityLayer();
    }
  });
};

const createOpacityLayer = () => {
  const body = document.body;
  const bodyStyle = window.getComputedStyle(body);
  const height = bodyStyle.height;
  const layer = document.createElement("div");
  layer.setAttribute("class", "Opacity");
  layer.style.height = height;
  document.body.appendChild(layer);
  body.style.overflow = "hidden";
};

const removeOpacityLayer = () => {
  const overlay = document.querySelector(".Opacity");
  overlay.remove();
  const body = document.body;
  body.style.overflow = "scroll";
};

const closeNavbar = () => {
  const closeButton = document
    .querySelector(".CloseButton")
    .addEventListener("click", (e) => {
      const menuWidth = (document.querySelector(".SideNav").style.width = "0px");

      removeOpacityLayer();
    });
};

const closeNavbarOnResize = () => {
  window.addEventListener("resize", (e) => {
    const menu = document.querySelector(".SideNav");
    const computedStyle = window.getComputedStyle(menu);

    if (computedStyle.width > "0") {
      menu.style.width = "0px";
      removeOpacityLayer();
    }
  });
};

const closeNavbarOnClickOutside = () => {
  window.addEventListener("click", (e) => {
    if (
      !e.target.classList.contains("SideNav") &&
      !e.target.classList.contains("MenuButton") &&
      !e.target.classList.contains("Line")
    ) {
      const menu = document.querySelector(".SideNav");
      const computedStyle = window.getComputedStyle(menu);

      if (computedStyle.width > "0") {
        menu.style.width = "0px";
        removeOpacityLayer();
      }
    }
  });
};

redirectHomeOnLogoClick();
openNavbar();
closeNavbar();
closeNavbarOnResize();
closeNavbarOnClickOutside();
