/* Project accordions: one open at a time. */
(function(){
  document.querySelectorAll(".project").forEach(function(project){
    const heading = project.querySelector(".project-heading");
    const body = project.querySelector(".project-body");

    heading.addEventListener("click",function(){
      const isOpen = project.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".project").forEach(function(item){
        item.setAttribute("aria-expanded","false");
        item.querySelector(".project-heading").setAttribute("aria-expanded","false");
        item.querySelector(".project-body").style.maxHeight = null;
      });

      if(!isOpen){
        project.setAttribute("aria-expanded","true");
        heading.setAttribute("aria-expanded","true");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  window.addEventListener("resize",function(){
    const openProject = document.querySelector('.project[aria-expanded="true"]');

    if(openProject){
      const body = openProject.querySelector(".project-body");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
})();
