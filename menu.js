/* Phone menu button and the drop-down panel under the header. */
(function(){
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navPanel = document.getElementById("navPanel");

  function setMenu(open){
    menuToggle.setAttribute("aria-expanded",open ? "true" : "false");
    menuToggle.setAttribute("aria-label",open ? "Close menu" : "Open menu");
    navPanel.classList.toggle("open",open);
  }

  menuToggle.addEventListener("click",function(){
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navPanel.querySelectorAll("a").forEach(function(link){
    link.addEventListener("click",function(){
      setMenu(false);
    });
  });

  document.addEventListener("keydown",function(event){
    if(event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true"){
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click",function(event){
    if(menuToggle.getAttribute("aria-expanded") !== "true"){ return; }
    if(header.contains(event.target)){ return; }
    setMenu(false);
  });

  window.addEventListener("resize",function(){
    if(window.innerWidth > 900){
      setMenu(false);
    }
  });
})();
