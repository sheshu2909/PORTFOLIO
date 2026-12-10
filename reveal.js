/* Scroll work: reading progress line, header hide/show, and the reveal animation. */
(function(){
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("progress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let previousScrollY = Math.max(window.scrollY,0);
  let scrollDirection = "down";
  let scrollTicking = false;

  function updateScrollInterface(){
    const currentScrollY = Math.max(window.scrollY,0);
    const difference = currentScrollY - previousScrollY;
    const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = maximumScroll > 0
      ? currentScrollY / maximumScroll * 100
      : 0;

    progress.style.width = Math.min(100,Math.max(0,progressValue)) + "%";

    if(Math.abs(difference) > 4){
      scrollDirection = difference > 0 ? "down" : "up";

      if(scrollDirection === "down" && currentScrollY > 120){
        header.classList.add("nav-hidden");
      }else{
        header.classList.remove("nav-hidden");
      }

      previousScrollY = currentScrollY;
    }

    if(currentScrollY < 40){
      header.classList.remove("nav-hidden");
    }

    scrollTicking = false;
  }

  window.addEventListener("scroll",function(){
    if(!scrollTicking){
      window.requestAnimationFrame(updateScrollInterface);
      scrollTicking = true;
    }
  },{passive:true});

  updateScrollInterface();

  const revealElements = document.querySelectorAll(".reveal");

  revealElements.forEach(function(element,index){
    element.classList.add("from-bottom");
    element.style.setProperty("--reveal-delay",(index % 3) * 55 + "ms");
  });

  if(reduceMotion){
    revealElements.forEach(function(element){
      element.classList.add("visible");
    });
  }else{
    const observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        const element = entry.target;

        if(entry.isIntersecting){
          element.classList.remove("visible","from-top","from-bottom");
          element.classList.add(
            scrollDirection === "up" ? "from-top" : "from-bottom"
          );

          window.requestAnimationFrame(function(){
            window.requestAnimationFrame(function(){
              element.classList.add("visible");
            });
          });
        }else{
          element.classList.remove("visible","from-top","from-bottom");

          if(entry.boundingClientRect.top < 0){
            element.classList.add("from-top");
          }else{
            element.classList.add("from-bottom");
          }
        }
      });
    },{
      threshold:.12,
      rootMargin:"-3% 0px -8% 0px"
    });

    revealElements.forEach(function(element){
      observer.observe(element);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener("click",function(){
      header.classList.remove("nav-hidden");
    });
  });
})();
