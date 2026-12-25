(function () {
  var storageKey = "portfolio-lang";
  var themeKey = "portfolio-theme";
  var catalogs = { "pt-BR": null, en: null };
  var activeCopy = null;

  document.documentElement.classList.add("js");

  function currentTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    try {
      var saved = localStorage.getItem(themeKey);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return "dark";
  }

  function syncThemeControl(theme, copy) {
    var btn = document.querySelector("[data-theme-toggle]");
    var lbl = document.querySelector("[data-theme-label]");
    var isLight = theme === "light";
    var c = copy || activeCopy || {};
    var aria = isLight
      ? (c.themeToDark || "Ativar tema escuro")
      : (c.themeToLight || "Ativar tema claro");
    var shortText = isLight
      ? (c.themeDarkShort || "Escuro")
      : (c.themeLightShort || "Claro");

    if (btn) {
      btn.setAttribute("aria-label", aria);
      btn.setAttribute("title", aria);
      btn.setAttribute("data-current-theme", theme);
    }
    if (lbl) lbl.textContent = shortText;
    setMeta("theme-color", isLight ? "#f6f5f1" : "#111214");
  }

  function applyTheme(theme, persist) {
    var next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (persist) {
      try {
        localStorage.setItem(themeKey, next);
      } catch (e) {}
    }
    syncThemeControl(next, activeCopy);
  }

  function allowedHref(href) {
    return typeof href === "string" && (href.indexOf("https://") === 0 || href.indexOf("mailto:") === 0);
  }

  function readChoice() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved === "pt-BR" || saved === "en") return saved;
    } catch (error) {
      return "pt-BR";
    }
    return "pt-BR";
  }

  function saveChoice(lang) {
    try {
      localStorage.setItem(storageKey, lang);
    } catch (error) {
      return;
    }
  }

  function setMeta(name, content) {
    var node = document.querySelector('meta[name="' + name + '"]');
    if (node && typeof content === "string") node.setAttribute("content", content);
  }

  function setProperty(property, content) {
    var node = document.querySelector('meta[property="' + property + '"]');
    if (node && typeof content === "string") node.setAttribute("content", content);
  }

  function fill(selector, value) {
    if (typeof value !== "string") return;
    var node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function fillPresent(selector, value) {
    if (typeof value !== "string" || value === "") return;
    fill(selector, value);
  }

  function createSvg(paths, viewBox) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", viewBox || "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.85");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) {
      var p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function stackIcon(kind) {
    if (kind === "database") {
      return createSvg([
        "M3 5c0 1.66 4.03 3 9 3s9-1.34 9-3-4.03-3-9-3-9 1.34-9 3Z",
        "M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5",
        "M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"
      ]);
    }
    if (kind === "cloud") {
      return createSvg([
        "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"
      ]);
    }
    if (kind === "layout") {
      return createSvg([
        "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Z",
        "M3 9h18",
        "M9 21V9"
      ]);
    }
    return createSvg([
      "m16 18 6-6-6-6",
      "m8 6-6 6 6 6"
    ]);
  }

  function renderAbout(copy) {
    var root = document.querySelector("[data-about-prose]");
    if (!root) return;
    if (!Array.isArray(copy.aboutParagraphs) || !copy.aboutParagraphs.length) {
      fill('[data-i18n="lede"]', copy.lede);
      return;
    }
    root.replaceChildren();
    copy.aboutParagraphs.forEach(function (entry, idx) {
      var p = document.createElement("p");
      p.className = idx === 0 ? "about-lead" : "about-sub";
      if (entry.before) p.appendChild(document.createTextNode(entry.before));
      if (entry.highlight) {
        var span = document.createElement("span");
        span.className = "about-highlight";
        span.textContent = entry.highlight;
        p.appendChild(span);
      }
      if (entry.after) p.appendChild(document.createTextNode(entry.after));
      root.appendChild(p);
    });
  }

  function renderJobs(copy) {
    var root = document.querySelector("[data-jobs]");
    if (!root || !Array.isArray(copy.jobs)) return;
    root.replaceChildren();
    copy.jobs.forEach(function (job, index) {
      var article = document.createElement("article");
      var isCurrent = job.current === true || index === 0;
      article.className = "job-entry" + (isCurrent ? " is-current" : "");

      var dot = document.createElement("span");
      dot.className = "job-dot";
      dot.setAttribute("aria-hidden", "true");

      var top = document.createElement("div");
      top.className = "job-top";

      var headLeft = document.createElement("div");
      var role = document.createElement("h3");
      role.className = "job-role";
      role.textContent = job.role;
      var company = document.createElement("p");
      company.className = "job-company";
      company.textContent = job.company;
      var when = document.createElement("p");
      when.className = "job-when";
      when.textContent = job.when;
      headLeft.append(role, company, when);

      var badge = document.createElement("span");
      badge.className = "job-badge";
      badge.textContent = job.badge || "";

      top.append(headLeft, badge);

      var body = document.createElement("div");
      body.className = "job-body";
      job.body.forEach(function (paragraph) {
        var text = document.createElement("p");
        text.textContent = paragraph;
        body.appendChild(text);
      });

      article.append(dot, top, body);
      root.appendChild(article);
    });
  }

  function renderProjects(copy) {
    var root = document.querySelector("[data-projects]");
    if (!root || !Array.isArray(copy.projects)) return;
    root.replaceChildren();
    copy.projects.forEach(function (project, idx) {
      var article = document.createElement("article");
      article.className = "work-card card";
      if (idx > 0) article.setAttribute("hidden", "");

      var num = document.createElement("div");
      num.className = "work-num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = idx < 9 ? "0" + (idx + 1) : String(idx + 1);

      var content = document.createElement("div");
      content.className = "work-content";

      if (project.category) {
        var cat = document.createElement("p");
        cat.className = "work-cat";
        cat.textContent = project.category;
        content.appendChild(cat);
      }

      var title = document.createElement("h3");
      title.className = "work-title";
      title.textContent = project.title;
      content.appendChild(title);

      var summary = document.createElement("p");
      summary.className = "work-summary";
      summary.textContent = project.summary;
      content.appendChild(summary);

      if (project.tools) {
        var toolsRow = document.createElement("div");
        toolsRow.className = "work-tools-row";
        var toolsLabel = document.createElement("span");
        toolsLabel.className = "work-tools-label";
        toolsLabel.textContent = copy.workToolsLabel || "Stack";
        var toolsVal = document.createElement("span");
        toolsVal.className = "work-tools-val";
        toolsVal.textContent = project.tools;
        toolsRow.append(toolsLabel, toolsVal);
        content.appendChild(toolsRow);
      }

      var linksWrap = document.createElement("div");
      linksWrap.className = "work-links";
      (project.links || []).forEach(function (link) {
        if (!allowedHref(link.href)) return;
        var anchor = document.createElement("a");
        anchor.className = "work-pill-link";
        anchor.href = link.href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.appendChild(document.createTextNode(link.label));
        anchor.appendChild(createSvg(["M7 7h10v10", "M7 17 17 7"]));
        linksWrap.appendChild(anchor);
      });
      content.appendChild(linksWrap);

      article.append(num, content);
      root.appendChild(article);
    });
  }

  function renderEducation(copy) {
    var root = document.querySelector("[data-education]");
    if (!root || !Array.isArray(copy.education)) return;
    root.replaceChildren();
    copy.education.forEach(function (course) {
      var article = document.createElement("article");
      article.className = "edu-card";
      var title = document.createElement("h4");
      title.textContent = course.title;
      var school = document.createElement("p");
      school.className = "edu-school";
      school.textContent = course.school;
      var when = document.createElement("p");
      when.className = "edu-when";
      when.textContent = course.when;
      article.append(title, school, when);
      root.appendChild(article);
    });
  }

  function renderStackGroups(copy) {
    var root = document.querySelector("[data-stack-groups]");
    if (!root || !Array.isArray(copy.stackGroups)) return;
    root.replaceChildren();
    copy.stackGroups.forEach(function (group) {
      var card = document.createElement("article");
      card.className = "stack-card";

      var head = document.createElement("div");
      head.className = "stack-card-head";

      var chip = document.createElement("span");
      chip.className = "icon-chip";
      chip.setAttribute("aria-hidden", "true");
      chip.appendChild(stackIcon(group.icon));

      var title = document.createElement("h3");
      title.textContent = group.title;

      head.append(chip, title);

      var ul = document.createElement("ul");
      ul.className = "stack-list";
      (group.items || []).forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });

      card.append(head, ul);
      root.appendChild(card);
    });
  }

  function renderAiCards(copy) {
    var root = document.querySelector("[data-ai-cards]");
    if (!root || !Array.isArray(copy.aiCards)) return;
    root.replaceChildren();
    copy.aiCards.forEach(function (item, idx) {
      var card = document.createElement("article");
      card.className = "ai-card";

      var head = document.createElement("div");
      head.className = "ai-card-head";

      var iconBox = document.createElement("span");
      iconBox.className = "ai-icon-box";
      iconBox.setAttribute("aria-hidden", "true");
      iconBox.appendChild(
        idx === 0
          ? createSvg(["M6 3v12", "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M18 9a9 9 0 0 1-9 9"])
          : createSvg(["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z", "M14 2v6h6", "m9 15 2 2 4-4"])
      );

      var titles = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.textContent = item.name;
      var role = document.createElement("p");
      role.className = "ai-role";
      role.textContent = item.role;
      titles.append(h3, role);

      head.append(iconBox, titles);

      var desc = document.createElement("p");
      desc.className = "ai-desc";
      desc.textContent = item.description;

      var tags = document.createElement("ul");
      tags.className = "ai-tags";
      (item.tags || []).forEach(function (tag) {
        var li = document.createElement("li");
        li.textContent = tag;
        tags.appendChild(li);
      });

      card.append(head, desc, tags);
      root.appendChild(card);
    });
  }

  function renderStudyCards(copy) {
    var root = document.querySelector("[data-study-cards]");
    if (!root || !Array.isArray(copy.studyCards)) return;
    root.replaceChildren();
    copy.studyCards.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "study-card";

      var chip = document.createElement("span");
      chip.className = "icon-chip";
      chip.setAttribute("aria-hidden", "true");
      chip.appendChild(createSvg([
        "M12 7v14",
        "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z"
      ]));

      var h3 = document.createElement("h3");
      h3.textContent = item.title;
      var cat = document.createElement("p");
      cat.className = "study-cat";
      cat.textContent = item.category;
      var text = document.createElement("p");
      text.className = "study-text";
      text.textContent = item.text;

      card.append(chip, h3, cat, text);
      root.appendChild(card);
    });
  }

  function renderPlainList(selector, items) {
    var root = document.querySelector(selector);
    if (!root || !Array.isArray(items)) return;
    root.replaceChildren();
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      root.appendChild(li);
    });
  }

  function whatsappContact(copy) {
    var list = copy && copy.contacts;
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].icon === "whatsapp" && allowedHref(list[i].href)) return list[i];
    }
    return null;
  }

  function renderContacts(copy) {
    var root = document.querySelector("[data-contacts]");
    if (!root || !Array.isArray(copy.contacts)) return;
    root.replaceChildren();
    copy.contacts.forEach(function (contact) {
      if (!allowedHref(contact.href) || contact.href.indexOf("mailto:") === 0) return;
      var li = document.createElement("li");
      var anchor = document.createElement("a");
      anchor.href = contact.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.appendChild(document.createTextNode(contact.label));
      anchor.appendChild(createSvg(["M7 7h10v10", "M7 17 17 7"]));
      li.appendChild(anchor);
      root.appendChild(li);
    });
  }

  function updatePerson(copy) {
    var node = document.getElementById("person-ld");
    if (!node) return;
    try {
      var data = JSON.parse(node.textContent);
      data.jobTitle = copy.jobTitle;
      data.description = copy.personDescription;
      node.textContent = JSON.stringify(data);
    } catch (e) {
      return;
    }
  }

  function markLanguage(lang) {
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var selected = button.getAttribute("data-set-lang") === lang;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function fillNav(key, text) {
    if (typeof text !== "string" || !text) return;
    fill('[data-nav="' + key + '"]', text);
    fill('[data-nav-clone="' + key + '"]', text);
  }

  function apply(copy) {
    document.documentElement.lang = copy.lang;
    document.title = copy.metaTitle;
    setMeta("description", copy.metaDescription);
    setProperty("og:title", copy.metaTitle);
    setProperty("og:description", copy.metaDescription);
    setProperty("og:locale", copy.locale);

    fill(".skip-link", copy.skip);
    fillPresent('[data-i18n="brandSub"]', copy.brandSub);

    var photo = document.querySelector("[data-photo-alt]");
    if (photo && copy.photoAlt) photo.setAttribute("alt", copy.photoAlt);

    fillPresent('[data-i18n="greeting"]', copy.greeting);
    fillPresent('[data-i18n="firstName"]', copy.firstName);
    fillPresent('[data-i18n="lastName"]', copy.lastName);
    fill('[data-i18n="role"]', copy.role);
    fillPresent('[data-i18n="heroCompany"]', copy.heroCompany);
    fillPresent('[data-i18n="heroContext"]', copy.heroContext);
    fill('[data-i18n="place"]', copy.place);
    fillPresent('[data-i18n="placeFooter"]', copy.place);

    var nav = document.querySelector(".topnav");
    if (nav && copy.navLabel) nav.setAttribute("aria-label", copy.navLabel);
    var rail = document.querySelector("[data-social-rail]");
    if (rail && copy.socialRailLabel) rail.setAttribute("aria-label", copy.socialRailLabel);
    var zap = whatsappContact(copy);
    document.querySelectorAll("[data-whatsapp]").forEach(function (node) {
      if (!zap) return;
      node.href = zap.href;
      if (zap.label) node.setAttribute("aria-label", zap.label);
    });
    var langGroup = document.querySelector("[data-lang-group]");
    if (langGroup && copy.langLabel) langGroup.setAttribute("aria-label", copy.langLabel);

    if (copy.nav) {
      fillNav("about", copy.nav.about);
      fillNav("career", copy.nav.career || copy.nav.experience);
      fillNav("work", copy.nav.work || copy.nav.projects);
      fillNav("stack", copy.nav.stack);
      fillNav("contact", copy.nav.contact);
    }

    fill('[data-i18n="cta-projects"]', copy.ctaProjects);
    fill('[data-i18n="cta-contact"]', copy.ctaContact);

    fillPresent('[data-i18n="askBarPrompt"]', copy.askBarPrompt);
    fillPresent('[data-i18n="askBarBtn"]', copy.askBarBtn);
    fillPresent('[data-i18n="chatTitle"]', copy.chatTitle);
    fillPresent('[data-i18n="chatSubtitle"]', copy.chatSubtitle);
    fillPresent('[data-i18n="chatWelcomeTitle"]', copy.chatWelcomeTitle);
    fillPresent('[data-i18n="chatWelcomeBody"]', copy.chatWelcomeBody);
    var chatClose = document.querySelector("[data-chat-close]");
    if (chatClose && copy.chatCloseLabel) chatClose.setAttribute("aria-label", copy.chatCloseLabel);

    fillPresent('[data-i18n="askLabel"]', copy.askLabel);
    fillPresent('[data-i18n="askSend"]', copy.askSend);

    fillPresent('[data-i18n="aboutEyebrow"]', copy.aboutEyebrow);
    fill('[data-i18n="about"]', copy.aboutTitle);
    renderAbout(copy);

    if (copy.whatIDo) {
      fill('[data-i18n="whatL1Strong"]', copy.whatIDo.line1Strong);
      fill('[data-i18n="whatL1Muted"]', copy.whatIDo.line1Muted);
      fill('[data-i18n="whatL2Strong"]', copy.whatIDo.line2Strong);
      fill('[data-i18n="whatL2Accent"]', copy.whatIDo.line2Accent);
    }

    fillPresent('[data-i18n="lifecycleEyebrow"]', copy.lifecycleEyebrow);
    fillPresent('[data-i18n="layersTitle"]', copy.layersTitle);
    fillPresent('[data-i18n="layersHint"]', copy.layersHint);

    fillPresent('[data-i18n="careerHeadingTop"]', copy.careerHeadingTop);
    fillPresent('[data-i18n="careerHeadingBottom"]', copy.careerHeadingBottom);
    fillPresent('[data-i18n="educationEyebrow"]', copy.educationEyebrow);
    fill('[data-i18n="education"]', copy.educationTitle);

    fillPresent('[data-i18n="workHeadingPrefix"]', copy.workHeadingPrefix);
    fillPresent('[data-i18n="workHeadingAccent"]', copy.workHeadingAccent);
    var prevBtn = document.querySelector('[data-step="prev"]');
    var nextBtn = document.querySelector('[data-step="next"]');
    if (prevBtn && copy.stepPrev) prevBtn.setAttribute("aria-label", copy.stepPrev);
    if (nextBtn && copy.stepNext) nextBtn.setAttribute("aria-label", copy.stepNext);

    fillPresent('[data-i18n="stackEyebrow"]', copy.stackEyebrow);
    fill('[data-i18n="stack"]', copy.stackTitle);
    fillPresent('[data-i18n="stackSubtitle"]', copy.stackSubtitle);

    fillPresent('[data-i18n="aiEyebrow"]', copy.aiEyebrow);
    fillPresent('[data-i18n="aiTitle"]', copy.aiTitle);
    fillPresent('[data-i18n="aiSubtitle"]', copy.aiSubtitle);

    fillPresent('[data-i18n="flowEyebrow"]', copy.flowEyebrow);
    fillPresent('[data-i18n="flowTitle"]', copy.flowTitle);
    fillPresent('[data-i18n="flowHint"]', copy.flowHint);
    fillPresent('[data-i18n="flowKeyLabel"]', copy.flowKeyLabel);

    fillPresent('[data-i18n="studiesEyebrow"]', copy.studiesEyebrow);
    fill('[data-i18n="studies"]', copy.studiesTitle);

    fillPresent('[data-i18n="contactEyebrow"]', copy.contactEyebrow);
    fill('[data-i18n="contact"]', copy.contactTitle);
    fillPresent('[data-i18n="contactEmailHeading"]', copy.contactEmailHeading);
    fillPresent('[data-i18n="contactSocialHeading"]', copy.contactSocialHeading);
    fillPresent('[data-i18n="contactLocationHeading"]', copy.contactLocationHeading);

    fill('[data-i18n="footer"]', copy.footer);
    fillPresent('[data-i18n="footerYear"]', copy.footerYear);

    renderPlainList("[data-stack]", copy.stack);
    renderStackGroups(copy);
    renderJobs(copy);
    renderProjects(copy);
    renderEducation(copy);
    renderAiCards(copy);
    renderStudyCards(copy);
    renderPlainList("[data-studies]", copy.studies);
    renderContacts(copy);
    updatePerson(copy);
    markLanguage(copy.lang);
    activeCopy = copy;
    syncThemeControl(currentTheme(), copy);

    document.body.classList.add("is-ready");
    document.dispatchEvent(new CustomEvent("portfolio-copy", { detail: copy }));
  }

  function show(lang) {
    if (lang !== "pt-BR" && lang !== "en") lang = "pt-BR";
    saveChoice(lang);
    var copy = catalogs[lang] || catalogs["pt-BR"];
    if (!copy) return;
    apply(copy);
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      show(button.getAttribute("data-set-lang"));
    });
  });

  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light", true);
    });
  }

  applyTheme(currentTheme(), false);


  function catalogRoot() {
    var scripts = document.getElementsByTagName("script");
    var index;
    for (index = scripts.length - 1; index >= 0; index -= 1) {
      var src = scripts[index].getAttribute("src") || "";
      if (src.indexOf("i18n.js") !== -1) return src.replace(/js\/i18n\.js.*$/, "");
    }
    return "";
  }

  var root = catalogRoot();

  Promise.all([
    fetch(root + "i18n/pt-BR.json").then(function (response) { return response.json(); }),
    fetch(root + "i18n/en.json").then(function (response) { return response.json(); })
  ]).then(function (loaded) {
    catalogs["pt-BR"] = loaded[0];
    catalogs.en = loaded[1];
    show(readChoice());
  }).catch(function () {
    var note = document.createElement("p");
    note.className = "noscript";
    note.textContent = "Não foi possível carregar os textos.";
    document.querySelector("main").prepend(note);
    document.body.classList.add("is-ready");
  });
}());
