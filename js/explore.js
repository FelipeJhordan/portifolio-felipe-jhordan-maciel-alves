(function () {
  var catalog = null;
  var askBound = false;
  var chatBound = false;
  var stepperBound = false;
  var domWait = false;
  var currentModeId = "";
  var shownAnswer = null;
  var lastUserQuery = "";
  var activeProjectIndex = 0;
  var openLaneIndex = 0;
  var activeLayerIndex = 0;

  var askGroups = [
    ["stack", ["tecnolog", "technolog", "stack", "java", "react", "angular", "node", "spring", "php", "mongo", "kafka", "rabbit", "gcp", "aws", "kibana", "argo", "typescript", "golang"]],
    ["studies", ["estud", "study", "studies", "orca", "openspec", "sdd", "agent", "agente", "orquestr", "kubernet", "go", "jwt", "rbac", "acl", "arquitet"]],
    ["education", ["forma", "educa", "faculdad", "iftm", "uftm", "gradua", "curso", "college", "degree"]],
    ["projects", ["projet", "project", "work", "reposit", "github", "devhub", "dev hub", "mood", "blusy", "arduino"]],
    ["contact", ["contat", "contact", "email", "e-mail", "linkedin", "whatsapp", "uberaba", "remoto", "remote"]],
    ["experience", ["experi", "carreir", "career", "trabalh", "luiza", "marlabs", "madeira", "usemobile", "candido", "cândido", "fulfillment", "emprego", "job"]]
  ];

  function reduceMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function createChevronSvg() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.85");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("class", "lane-chevron");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "m6 9 6 6 6-6");
    svg.appendChild(path);
    return svg;
  }

  function matchAsk(value) {
    var text = String(value || "").toLowerCase();
    var group;
    var words;
    var index;
    for (group = 0; group < askGroups.length; group += 1) {
      words = askGroups[group][1];
      for (index = 0; index < words.length; index += 1) {
        if (text.indexOf(words[index]) !== -1) return askGroups[group][0];
      }
    }
    return "";
  }

  function answerText(id) {
    var ask = catalog && catalog.ask;
    if (!ask) return "";
    if (id && ask.answers && typeof ask.answers[id] === "string" && ask.answers[id]) {
      return ask.answers[id];
    }
    return typeof ask.fallback === "string" ? ask.fallback : "";
  }

  function suggestionLabelFor(id) {
    var list = (catalog && catalog.ask && catalog.ask.suggestions) || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === id) return list[i].label || id;
    }
    return "";
  }

  function writeAnswer(id, rawQuestion) {
    var exchange = document.querySelector("[data-chat-exchange]");
    var questionBubble = document.querySelector("[data-chat-question]");
    var answerBubble = document.querySelector("[data-ask-answer]");
    var welcome = document.querySelector("[data-chat-welcome]");
    var text = answerText(id);

    shownAnswer = id || "";
    if (typeof rawQuestion === "string" && rawQuestion.trim() !== "") {
      lastUserQuery = rawQuestion.trim();
    } else if (id) {
      lastUserQuery = suggestionLabelFor(id) || lastUserQuery;
    }

    if (welcome) welcome.setAttribute("hidden", "");
    if (exchange) exchange.removeAttribute("hidden");
    if (questionBubble) questionBubble.textContent = lastUserQuery || "...";
    if (answerBubble && text) answerBubble.textContent = text;
  }

  function pressSuggestion(id) {
    var root = document.querySelector("[data-ask-suggestions]");
    if (!root) return;
    var buttons = root.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i += 1) {
      var on = !!id && buttons[i].getAttribute("data-ask-id") === id;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function bindChatToggle() {
    if (chatBound) return;
    var openBtn = document.querySelector("[data-chat-open]");
    var closeBtn = document.querySelector("[data-chat-close]");
    var panel = document.querySelector("[data-chat-panel]");
    if (!openBtn || !panel) return;
    chatBound = true;

    openBtn.addEventListener("click", function () {
      var isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        openBtn.setAttribute("aria-expanded", "true");
        openBtn.setAttribute("hidden", "");
        var input = document.querySelector("[data-ask-input]");
        if (input) input.focus();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        panel.setAttribute("hidden", "");
        openBtn.removeAttribute("hidden");
        openBtn.setAttribute("aria-expanded", "false");
        openBtn.focus();
      });
    }
  }

  function bindAskForm() {
    var form = document.querySelector("[data-ask-form]");
    if (askBound || !form) return;
    askBound = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.querySelector("[data-ask-input]");
      var raw = input ? input.value : "";
      var id = matchAsk(raw);
      writeAnswer(id, raw || "?");
      pressSuggestion(id);
      if (input) input.value = "";
    });
  }

  function setAskPlaceholder(copy) {
    var input = document.querySelector("[data-ask-input]");
    if (input && typeof copy.askPlaceholder === "string" && copy.askPlaceholder) {
      input.setAttribute("placeholder", copy.askPlaceholder);
    }
  }

  function rebuildSuggestions(copy) {
    var root = document.querySelector("[data-ask-suggestions]");
    if (!root || !copy.ask || !Array.isArray(copy.ask.suggestions)) return;
    root.replaceChildren();
    copy.ask.suggestions.forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = item.label || item.id;
      button.setAttribute("data-ask-id", item.id);
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        lastUserQuery = item.label || item.id;
        writeAnswer(item.id, item.label);
        pressSuggestion(item.id);
      });
      root.appendChild(button);
    });
  }

  function buildAccordionLanes(items) {
    var root = document.querySelector("[data-lanes]");
    if (!root || !Array.isArray(items)) return;
    root.replaceChildren();
    if (openLaneIndex >= items.length) openLaneIndex = 0;

    items.forEach(function (item, idx) {
      var wrap = document.createElement("div");
      var isOpen = idx === openLaneIndex;
      wrap.className = "lane-item" + (isOpen ? " is-open" : "");

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lane-btn";
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");

      var titleWrap = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.className = "lane-heading";
      h3.textContent = item.title;
      titleWrap.appendChild(h3);

      if (item.subtitle) {
        var sub = document.createElement("span");
        sub.className = "lane-sub";
        sub.textContent = item.subtitle;
        titleWrap.appendChild(sub);
      }

      btn.append(titleWrap, createChevronSvg());

      var panel = document.createElement("div");
      panel.className = "lane-panel";
      if (!isOpen) panel.setAttribute("hidden", "");
      var p = document.createElement("p");
      p.textContent = item.text;
      panel.appendChild(p);

      btn.addEventListener("click", function () {
        var wasOpen = wrap.classList.contains("is-open");
        var allItems = root.querySelectorAll(".lane-item");
        for (var i = 0; i < allItems.length; i += 1) {
          allItems[i].classList.remove("is-open");
          var b = allItems[i].querySelector(".lane-btn");
          var pn = allItems[i].querySelector(".lane-panel");
          if (b) b.setAttribute("aria-expanded", "false");
          if (pn) pn.setAttribute("hidden", "");
        }
        if (!wasOpen) {
          openLaneIndex = idx;
          wrap.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.removeAttribute("hidden");
        } else {
          openLaneIndex = -1;
        }
      });

      wrap.append(btn, panel);
      root.appendChild(wrap);
    });
  }

  function buildFunnelLayers(items) {
    var root = document.querySelector("[data-layers]");
    var heading = document.querySelector("[data-layer-heading]");
    var detail = document.querySelector("[data-layer-detail]");
    if (!root || !Array.isArray(items)) return;
    root.replaceChildren();
    if (activeLayerIndex >= items.length) activeLayerIndex = 0;

    items.forEach(function (item, idx) {
      var btn = document.createElement("button");
      var pressed = idx === activeLayerIndex;
      btn.type = "button";
      btn.className = "funnel-layer";
      btn.textContent = item.title;
      btn.setAttribute("aria-pressed", pressed ? "true" : "false");

      if (pressed) {
        if (heading) heading.textContent = item.title;
        if (detail) detail.textContent = item.text;
      }

      btn.addEventListener("click", function () {
        activeLayerIndex = idx;
        var buttons = root.querySelectorAll("button");
        for (var i = 0; i < buttons.length; i += 1) {
          buttons[i].setAttribute("aria-pressed", buttons[i] === btn ? "true" : "false");
        }
        if (heading) heading.textContent = item.title;
        if (detail) detail.textContent = item.text;
      });

      root.appendChild(btn);
    });
  }

  function swapFlow(list) {
    list.classList.add("is-swap");
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        list.classList.remove("is-swap");
      });
    });
  }

  function selectMode(mode, animate) {
    var id = mode.id;
    var changed = id !== currentModeId;
    var stageRoot = document.querySelector("[data-flow]");
    var noteNode = document.querySelector("[data-flow-note]");
    currentModeId = id;

    if (stageRoot && animate && changed && !reduceMotion()) {
      swapFlow(stageRoot);
    }

    if (stageRoot) {
      stageRoot.replaceChildren();
      var stages = Array.isArray(mode.stages) ? mode.stages : [];
      stages.forEach(function (stage) {
        var box = document.createElement("article");
        box.className = "stage-box";
        var h3 = document.createElement("h3");
        h3.textContent = stage.name;
        box.appendChild(h3);

        var rowsWrap = document.createElement("div");
        rowsWrap.className = "stage-rows";
        (stage.rows || []).forEach(function (pair) {
          var row = document.createElement("div");
          row.className = "stage-row";
          var k = document.createElement("span");
          k.className = "stage-key";
          k.textContent = pair[0];
          var v = document.createElement("span");
          v.className = "stage-val";
          v.textContent = pair[1];
          row.append(k, v);
          rowsWrap.appendChild(row);
        });
        box.appendChild(rowsWrap);
        stageRoot.appendChild(box);
      });
    }

    if (noteNode && typeof mode.note === "string") {
      noteNode.textContent = mode.note;
    }
  }

  function rebuildModes(copy) {
    var root = document.querySelector("[data-modes]");
    if (!root || !Array.isArray(copy.modes) || !copy.modes.length) return;
    root.replaceChildren();

    var initialIndex = 0;
    for (var i = 0; i < copy.modes.length; i += 1) {
      if (copy.modes[i].id === (currentModeId || "spec")) {
        initialIndex = i;
        break;
      }
    }

    copy.modes.forEach(function (mode, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-card";
      btn.setAttribute("aria-pressed", idx === initialIndex ? "true" : "false");

      var title = document.createElement("span");
      title.className = "mode-card-title";
      title.textContent = mode.label;

      var sub = document.createElement("span");
      sub.className = "mode-card-sub";
      sub.textContent = mode.subtitle || "";

      var trail = document.createElement("span");
      trail.className = "mode-card-trail";
      trail.textContent = Array.isArray(mode.trail) ? mode.trail.join("  →  ") : "";

      btn.append(title, sub, trail);

      btn.addEventListener("click", function () {
        var buttons = root.querySelectorAll(".mode-card");
        for (var b = 0; b < buttons.length; b += 1) {
          buttons[b].setAttribute("aria-pressed", buttons[b] === btn ? "true" : "false");
        }
        selectMode(mode, true);
      });

      root.appendChild(btn);
    });

    var prevId = currentModeId;
    currentModeId = "";
    selectMode(copy.modes[initialIndex], false);
    if (prevId) currentModeId = copy.modes[initialIndex].id;
  }

  function showProjectCard(cards, nextIndex) {
    if (!cards.length) return;
    activeProjectIndex = (nextIndex + cards.length) % cards.length;
    for (var i = 0; i < cards.length; i += 1) {
      if (i === activeProjectIndex) cards[i].removeAttribute("hidden");
      else cards[i].setAttribute("hidden", "");
    }
    var dots = document.querySelectorAll("[data-step-dots] .step-dot");
    for (var d = 0; d < dots.length; d += 1) {
      dots[d].setAttribute("aria-pressed", d === activeProjectIndex ? "true" : "false");
    }
  }

  function refreshStepper(copy) {
    var stepper = document.querySelector("[data-stepper]");
    var dotsRoot = document.querySelector("[data-step-dots]");
    var cards = document.querySelectorAll("[data-projects] .card");
    if (!stepper) return;

    if (!cards.length) {
      stepper.setAttribute("hidden", "");
      return;
    }
    stepper.removeAttribute("hidden");

    if (dotsRoot) {
      dotsRoot.replaceChildren();
      var labelPrefix = (copy && copy.stepDotLabel) || "Projeto";
      for (var i = 0; i < cards.length; i += 1) {
        (function (idx) {
          var dotBtn = document.createElement("button");
          dotBtn.type = "button";
          dotBtn.className = "step-dot";
          dotBtn.setAttribute("aria-label", labelPrefix + " " + (idx + 1));
          dotBtn.setAttribute("aria-pressed", idx === activeProjectIndex ? "true" : "false");
          dotBtn.appendChild(document.createElement("i"));
          dotBtn.addEventListener("click", function () {
            var nowCards = document.querySelectorAll("[data-projects] .card");
            showProjectCard(nowCards, idx);
          });
          dotsRoot.appendChild(dotBtn);
        }(i));
      }
    }

    if (!stepperBound) {
      stepperBound = true;
      var prev = stepper.querySelector('[data-step="prev"]');
      var next = stepper.querySelector('[data-step="next"]');
      if (prev) {
        prev.addEventListener("click", function () {
          var nowCards = document.querySelectorAll("[data-projects] .card");
          showProjectCard(nowCards, activeProjectIndex - 1);
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          var nowCards = document.querySelectorAll("[data-projects] .card");
          showProjectCard(nowCards, activeProjectIndex + 1);
        });
      }
    }

    showProjectCard(cards, activeProjectIndex);
  }

  function applyCatalog(copy) {
    if (!copy) return;
    catalog = copy;
    bindChatToggle();
    bindAskForm();
    setAskPlaceholder(copy);
    rebuildSuggestions(copy);
    if (shownAnswer !== null) {
      var translatedLabel = shownAnswer ? suggestionLabelFor(shownAnswer) : lastUserQuery;
      writeAnswer(shownAnswer, translatedLabel || lastUserQuery);
      pressSuggestion(shownAnswer);
    }
    if (Array.isArray(copy.lanes)) buildAccordionLanes(copy.lanes);
    if (Array.isArray(copy.layers)) buildFunnelLayers(copy.layers);
    rebuildModes(copy);
    refreshStepper(copy);
  }

  document.addEventListener("portfolio-copy", function (event) {
    var copy = event && event.detail;
    if (!copy) return;
    if (document.readyState === "loading") {
      catalog = copy;
      if (!domWait) {
        domWait = true;
        document.addEventListener("DOMContentLoaded", function () {
          applyCatalog(catalog);
        });
      }
      return;
    }
    applyCatalog(copy);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      bindChatToggle();
      bindAskForm();
    });
  } else {
    bindChatToggle();
    bindAskForm();
  }
}());
