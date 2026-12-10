/* Page text, links and icons come from data.json.
   If data.json cannot load (for example when the page is opened from the
   folder as a file), the page keeps the text already written in index.html. */
(function(){
  const ICONS = {
    mail: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.7 8.1H3.4V20h3.3V8.1ZM5.1 3A2 2 0 1 0 5 7a2 2 0 0 0 .1-4ZM20.6 13.2c0-3.6-1.9-5.3-4.5-5.3-2 0-3 1.1-3.5 1.9V8.1H9.3V20h3.3v-5.9c0-1.6.3-3.1 2.3-3.1 1.9 0 2 1.8 2 3.2V20h3.3l.4-6.8Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2.5a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.8 9.8 0 0 1 5.1 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.7 5 .4.3.7 1 .7 1.9v2.7c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 2.5Z" clip-rule="evenodd"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.2 3.5 10 7.7c.2.5.1 1-.3 1.4L8.3 10.5a15.3 15.3 0 0 0 5.2 5.2l1.4-1.4c.4-.4.9-.5 1.4-.3l4.2 1.8c.5.2.8.7.8 1.2v2.6c0 .7-.6 1.3-1.3 1.3C10.7 20.9 3.1 13.3 3.1 4c0-.7.6-1.3 1.3-1.3H7c.5 0 1 .3 1.2.8Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4a9.4 9.4 0 0 0-8.2 14l-1.3 4.8 4.9-1.3A9.5 9.5 0 1 0 12 2.4Zm0 17.1a7.8 7.8 0 0 1-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.8 7.8 0 1 1 12 19.5Zm4.3-5.8c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5.3-.5c.1-.2 0-.4 0-.5L9.5 7.5c-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.4-.6 1.6-1.1.2-.6.2-1 .2-1.1-.1-.1-.3-.2-.5-.3l-1.2-.6Z"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };

  /* "hero.facts.0.value" -> the value in the JSON object below */
  function read(source, path){
    return path.split(".").reduce(function(value, key){
      if(value === undefined || value === null){ return undefined; }
      return value[key];
    }, source);
  }

  function write(element, value){
    if(value === undefined || value === null){ return; }
    const text = String(value);

    if(/[<&]/.test(text)){
      element.innerHTML = text;
    }else{
      element.textContent = text;
    }
  }

  function node(tag, className, text){
    const element = document.createElement(tag);

    if(className){ element.className = className; }
    if(text !== undefined){ element.textContent = text; }

    return element;
  }

  function fillPlainText(data){
    document.querySelectorAll("[data-content]").forEach(function(element){
      write(element, read(data, element.getAttribute("data-content")));
    });

    document.querySelectorAll("[data-content-href]").forEach(function(element){
      const href = read(data, element.getAttribute("data-content-href"));

      if(href){ element.setAttribute("href", href); }
    });
  }

  function fillTags(data){
    document.querySelectorAll("[data-tags]").forEach(function(box){
      const tags = read(data, box.getAttribute("data-tags"));

      if(!Array.isArray(tags)){ return; }

      box.textContent = "";

      tags.forEach(function(tag){
        box.appendChild(node("span","tag",tag));
      });
    });
  }

  function fillStudyAreas(data){
    document.querySelectorAll("[data-study-areas]").forEach(function(group){
      const areas = read(data, group.getAttribute("data-study-areas"));

      if(!Array.isArray(areas)){ return; }

      group.querySelectorAll(".skill-row").forEach(function(row){
        row.remove();
      });

      areas.forEach(function(area){
        const level = String(area.level || "");
        const row = node("div","skill-row");

        row.appendChild(node("span",null,area.name));
        row.appendChild(node("span","level level-" + level.toLowerCase(),level));
        group.appendChild(row);
      });
    });
  }

  function fillFacts(data){
    document.querySelectorAll("[data-facts]").forEach(function(box){
      const facts = read(data, box.getAttribute("data-facts"));

      if(!Array.isArray(facts)){ return; }

      box.textContent = "";

      facts.forEach(function(fact){
        const cell = node("div","fact");

        cell.appendChild(node("span","mono",fact.label));
        cell.appendChild(node("strong",null,fact.value));
        box.appendChild(cell);
      });
    });
  }

  function fillContactIcons(data){
    document.querySelectorAll("[data-contact-icons]").forEach(function(box){
      const links = read(data, box.getAttribute("data-contact-icons"));

      if(!Array.isArray(links)){ return; }

      box.textContent = "";

      links.forEach(function(link){
        const icon = node("a","contact-icon");

        icon.setAttribute("href", link.href);
        icon.setAttribute("data-label", link.label);

        if(link.ariaLabel){ icon.setAttribute("aria-label", link.ariaLabel); }

        if(link.newTab){
          icon.setAttribute("target", "_blank");
          icon.setAttribute("rel", "noopener");
        }

        icon.innerHTML = ICONS[link.icon] || "";
        icon.appendChild(node("span","sr-only",link.label));
        box.appendChild(icon);
      });
    });
  }

  function fill(data){
    if(!data || typeof data !== "object"){ return; }

    if(data.site){
      if(data.site.title){ document.title = data.site.title; }

      const description = document.querySelector('meta[name="description"]');
      if(description && data.site.description){
        description.setAttribute("content", data.site.description);
      }
    }

    fillPlainText(data);
    fillTags(data);
    fillStudyAreas(data);
    fillFacts(data);
    fillContactIcons(data);
  }

  function quiet(reason){
    console.log("content.js: data.json did not load, so the page keeps its own text. (" + reason + ")");
  }

  if(typeof window.fetch !== "function"){
    quiet("fetch is not available");
    return;
  }

  window.fetch("data.json", {cache:"no-store"})
    .then(function(response){
      if(!response.ok){ throw new Error("HTTP " + response.status); }
      return response.json();
    })
    .then(function(data){
      try{
        fill(data);
      }catch(error){
        quiet(error.message);
      }
    })
    .catch(function(error){
      quiet(error.message);
    });
})();
