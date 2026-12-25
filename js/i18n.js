(function () {
  var storageKey = "portfolio-lang";
  var catalogs = { "pt-BR": null, en: null };

  document.documentElement.classList.add("js");

  function allowedHref(href) {
    return href.indexOf("https://") === 0 || href.indexOf("mailto:") === 0;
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
    if (node) node.setAttribute("content", content);
  }

  function setProperty(property, content) {
    var node = document.querySelector('meta[property="' + property + '"]');
    if (node) node.setAttribute("content", content);
  }

  function fill(selector, value) {
    var node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function linkList(root, links) {
    var wrap = document.createElement("p");
    wrap.className = "card-links";
    links.forEach(function (link) {
      if (!allowedHref(link.href)) return;
      var anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      wrap.appendChild(anchor);
    });
    root.appendChild(wrap);
  }

  function renderJobs(copy) {
    var root = document.querySelector("[data-jobs]");
    root.replaceChildren();
    copy.jobs.forEach(function (job) {
      var article = document.createElement("article");
      article.className = "job";
      var title = document.createElement("h3");
      title.textContent = job.company;
      var line = document.createElement("div");
      line.className = "job-line";
      var role = document.createElement("p");
      role.className = "job-role";
      role.textContent = job.role;
      var when = document.createElement("p");
      when.className = "job-when";
      when.textContent = job.when;
      line.append(role, when);
      article.append(title, line);
      job.body.forEach(function (paragraph) {
        var text = document.createElement("p");
        text.textContent = paragraph;
        article.appendChild(text);
      });
      root.appendChild(article);
    });
  }

  function renderProjects(copy) {
    var root = document.querySelector("[data-projects]");
    root.replaceChildren();
    copy.projects.forEach(function (project) {
      var article = document.createElement("article");
      article.className = "card";
      var title = document.createElement("h3");
      title.textContent = project.title;
      var summary = document.createElement("p");
      summary.textContent = project.summary;
      article.append(title, summary);
      linkList(article, project.links);
      root.appendChild(article);
    });
  }

  function renderEducation(copy) {
    var root = document.querySelector("[data-education]");
    root.replaceChildren();
    copy.education.forEach(function (course) {
      var article = document.createElement("article");
      article.className = "job";
      var line = document.createElement("div");
      line.className = "job-line";
      var title = document.createElement("h3");
      title.textContent = course.title;
      var when = document.createElement("p");
      when.className = "job-when";
      when.textContent = course.when;
      var school = document.createElement("p");
      school.className = "meta";
      school.textContent = course.school;
      line.append(title, when);
      article.append(line, school);
      root.appendChild(article);
    });
  }

  function renderPlainList(selector, items) {
    var root = document.querySelector(selector);
    root.replaceChildren();
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      root.appendChild(li);
    });
  }

  function renderContacts(copy) {
    var root = document.querySelector("[data-contacts]");
    root.replaceChildren();
    copy.contacts.forEach(function (contact) {
      if (!allowedHref(contact.href)) return;
      var li = document.createElement("li");
      var anchor = document.createElement("a");
      anchor.href = contact.href;
      anchor.textContent = contact.label;
      li.appendChild(anchor);
      root.appendChild(li);
    });
  }

  function updatePerson(copy) {
    var node = document.getElementById("person-ld");
    if (!node) return;
    var data = JSON.parse(node.textContent);
    data.jobTitle = copy.jobTitle;
    data.description = copy.personDescription;
    node.textContent = JSON.stringify(data);
  }

  function markLanguage(lang) {
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      var selected = button.getAttribute("data-set-lang") === lang;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function apply(copy) {
    document.documentElement.lang = copy.lang;
    document.title = copy.metaTitle;
    setMeta("description", copy.metaDescription);
    setProperty("og:title", copy.metaTitle);
    setProperty("og:description", copy.metaDescription);
    setProperty("og:locale", copy.locale);
    fill(".skip-link", copy.skip);
    fill(".place", copy.place);
    fill("h1", copy.name);
    fill(".role", copy.role);
    document.querySelector("nav").setAttribute("aria-label", copy.navLabel);
    var langGroup = document.querySelector("[data-lang-group]");
    if (langGroup && copy.langLabel) langGroup.setAttribute("aria-label", copy.langLabel);
    fill('[data-i18n="about"]', copy.aboutTitle);
    fill('[data-i18n="stack"]', copy.stackTitle);
    fill('[data-i18n="experience"]', copy.experienceTitle);
    fill('[data-i18n="projects"]', copy.projectsTitle);
    fill('[data-i18n="education"]', copy.educationTitle);
    fill('[data-i18n="studies"]', copy.studiesTitle);
    fill('[data-i18n="contact"]', copy.contactTitle);
    fill('[data-i18n="lede"]', copy.lede);
    fill('[data-i18n="cta-projects"]', copy.ctaProjects);
    fill('[data-i18n="cta-contact"]', copy.ctaContact);
    fill('[data-i18n="footer"]', copy.footer);
    fill('[data-nav="about"]', copy.nav.about);
    fill('[data-nav="stack"]', copy.nav.stack);
    fill('[data-nav="experience"]', copy.nav.experience);
    fill('[data-nav="projects"]', copy.nav.projects);
    fill('[data-nav="education"]', copy.nav.education);
    fill('[data-nav="studies"]', copy.nav.studies);
    fill('[data-nav="contact"]', copy.nav.contact);
    renderPlainList("[data-stack]", copy.stack);
    renderJobs(copy);
    renderProjects(copy);
    renderEducation(copy);
    renderPlainList("[data-studies]", copy.studies);
    renderContacts(copy);
    updatePerson(copy);
    markLanguage(copy.lang);
    document.body.classList.add("is-ready");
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
