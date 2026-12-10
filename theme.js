/* Ink / Paper theme button in the header. */
(function(){
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  themeToggle.addEventListener("click",function(){
    const next = root.getAttribute("data-theme") === "ink" ? "paper" : "ink";
    root.setAttribute("data-theme",next);
    themeToggle.textContent = next === "ink" ? "Paper" : "Ink";
    themeToggle.setAttribute(
      "aria-label",
      next === "ink"
        ? "Switch to paper colour theme"
        : "Switch to ink colour theme"
    );
  });
})();
