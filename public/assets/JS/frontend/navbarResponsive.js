const navbarIconRedirectHome = () => {
  const churchImage = document
    .querySelector(".churchImage")
    .addEventListener("click", (e) => {
      window.location.href = "/";
    });
};

const openNavBar = () => {
  const closeNavbarOnClick = window.addEventListener("click", (e) => {
    if (
      e.target.classList.contains("menuButton") ||
      e.target.classList.contains("line")
    ) {
      const getMenu = (document.querySelector(".sidenav").style.width =
        "250px");

      createOpacity();
    }
  });
};

const createOpacity = () => {
  const body = document.body;
  const bodyStyle = window.getComputedStyle(body);
  const height = bodyStyle.height;
  const layer = document.createElement("div");
  layer.setAttribute("class", "opacity");
  layer.style.height = height;
  document.body.appendChild(layer);
  body.style.overflow = "hidden";
};

const removeOpacity = () => {
  const opacity = document.querySelector(".opacity");
  opacity.remove();
  const body = document.body;
  body.style.overflow = "scroll";
};

const closeNavBar = () => {
  const closebtn = document
    .querySelector(".closebutton")
    .addEventListener("click", (e) => {
      const getMenu = (document.querySelector(".sidenav").style.width = "0px");

      removeOpacity();
    });
};

const closeNavBarOnResize = () => {
  const checkResizeNavbarOpen = window.addEventListener("resize", (e) => {
    const getMenu = document.querySelector(".sidenav");
    const getStyle = window.getComputedStyle(getMenu);

    if (getStyle.width > "0") {
      getMenu.style.width = "0px";
      removeOpacity();
    }
  });
};

const closeNavbarOnClickOutside = () => {
  const closeNavbarOnClick = window.addEventListener("click", (e) => {
    if (
      !e.target.classList.contains("sidenav") &&
      !e.target.classList.contains("menuButton") &&
      !e.target.classList.contains("line")
    ) {
      const getMenu = document.querySelector(".sidenav");
      const getStyle = window.getComputedStyle(getMenu);

      if (getStyle.width > "0") {
        getMenu.style.width = "0px";
        removeOpacity();
      }
    }
  });
};

navbarIconRedirectHome();
openNavBar();
closeNavBar();
closeNavBarOnResize();
closeNavbarOnClickOutside();
