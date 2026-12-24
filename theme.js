/* Ink / Paper theme button in the header. */
(function(){
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function apply(theme){
    root.setAttribute("data-theme", theme);

    if(themeToggle){
      themeToggle.textContent = theme === "ink" ? "Paper" : "Ink";
      themeToggle.setAttribute(
        "aria-label",
        theme === "ink"
          ? "Switch to paper colour theme"
          : "Switch to ink colour theme"
      );
    }
  }

  let saved = null;
  try{
    saved = localStorage.getItem("theme");
  }catch(error){}

  if(saved !== "ink" && saved !== "paper"){
    saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "ink"
      : "paper";
  }

  apply(saved);

  themeToggle.addEventListener("click",function(){
    const next = root.getAttribute("data-theme") === "ink" ? "paper" : "ink";
    apply(next);
    try{
      localStorage.setItem("theme", next);
    }catch(error){}
  });
})();
