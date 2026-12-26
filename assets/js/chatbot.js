/* ==========================================================================
   Chris Digitals - visitor assistant (v18)
   --------------------------------------------------------------------------
   A small, self-contained, scripted assistant. It answers the questions
   visitors ask most often about Christopher Bakare and Chris Digitals from
   a fixed knowledge base held in this file. It is NOT a live AI model and
   it does not send anything anywhere: every answer is local, so it works
   with no API key, no server and no third-party script.

   Anything it cannot answer is handed to a real person: the visitor is
   pointed at the contact page, email and WhatsApp.

   To add an answer, add an entry to KB below. Each entry has:
     keys  - lowercase words/phrases that should trigger it
     reply - the text shown (plain text, line breaks allowed)
   ========================================================================== */

(function () {
  "use strict";

  var KB = [
    {
      keys: ["who is christopher", "who is chris", "about christopher", "about you", "who are you", "your name", "founder"],
      reply:
        "Christopher Bakare is a website designer and brand identity designer based in Akure, Ondo State, Nigeria, and the founder of Chris Digitals.\n\nHe has 4 years of WordPress experience and works with clients worldwide, remotely."
    },
    {
      keys: ["what does chris digitals do", "what do you do", "services", "what services", "offer", "help with"],
      reply:
        "Chris Digitals designs and builds:\n\n- WordPress websites with Divi and Kadence\n- Website redesigns and modernisation\n- Landing pages and local SEO\n- Logo and brand identity\n- Graphic design and motion graphics\n\nEverything is scoped in writing before work starts."
    },
    {
      keys: ["price", "pricing", "cost", "how much", "budget", "rate", "quote", "fees"],
      reply:
        "Starting prices:\n\n- WordPress website design and development: from US$1,800\n- Website redesign and modernisation: from US$1,200\n- Logo and brand identity: from US$650\n- Website quick fix, landing page and local SEO: from US$350\n- Graphic design and motion graphics: by quote\n\nFinal cost depends on scope. A free 30-minute discovery call is the fastest way to get a clear number."
    },
    {
      keys: ["wordpress", "divi", "kadence", "elementor", "woocommerce", "platform", "cms"],
      reply:
        "WordPress is the main platform. Builds use Divi 5, Kadence, Elementor Pro, WPBakery, Gutenberg, WooCommerce and ACF, chosen to fit the project rather than forced on it.\n\nSites are built so your team can edit pages without breaking the design."
    },
    {
      keys: ["remote", "location", "where are you", "akure", "nigeria", "timezone", "time zone", "available", "hire", "role"],
      reply:
        "Based in Akure, Ondo State, Nigeria (WAT, UTC+1) and available for new projects and remote design roles worldwide.\n\nMost communication happens over email, WhatsApp or a scheduled call, whichever suits you."
    },
    {
      keys: ["how long", "timeline", "turnaround", "deadline", "duration", "when can you start"],
      reply:
        "Timelines depend on scope. A landing page or quick fix is usually days, a full WordPress build or redesign is usually a few weeks.\n\nYou get a written scope with pages, features, timeline and cost before anything starts, so the schedule is agreed up front."
    },
    {
      keys: ["process", "how does it work", "how do you work", "steps", "start a project", "get started", "next step"],
      reply:
        "Four stages:\n\n1. Discovery call, a free 30-minute conversation about your business and site\n2. Written scope with pages, features, timeline and cost\n3. Design and build, with checkpoints along the way\n4. Launch and handover, ready for you to edit\n\nStart with the contact page or WhatsApp."
    },
    {
      keys: ["contact", "email", "whatsapp", "call", "book", "reach", "talk to", "message"],
      reply:
        "You can reach Christopher directly:\n\n- Email: christopherbakare014@gmail.com\n- WhatsApp: +234 815 921 7021\n- Contact page: contact.html (free 30-minute discovery call)\n\nHe replies within one business day."
    },
    {
      keys: ["portfolio", "work", "projects", "examples", "case study", "case studies", "behance", "see your work"],
      reply:
        "Real client work includes Alevon Green, English Rose Language Centre, All Things Restored, Attic Zipper and RVA Construction Services.\n\nThe rest of the portfolio, including clearly labelled Design Concept mockups, is on the Work page and on Behance: behance.net/christopherbakare"
    },
    {
      keys: ["concept", "mockup", "mockups", "snapshop", "luxefind", "metromove", "fake", "real client"],
      reply:
        "Real client work is labelled Real Client Work: Alevon Green, English Rose Language Centre, All Things Restored, Attic Zipper and RVA Construction Services.\n\nWebsite Quick Fix, Landing Page and Local SEO is labelled Service Project. SnapShop, LuxeFind, MetroMove and the other app UI mockups are labelled Design Concept, they are concept work and not client projects.\n\nYou can see the labels on the Work page."
    },
    {
      keys: ["logo", "brand", "branding", "identity", "brand guidelines"],
      reply:
        "Logo and brand identity starts at US$650. It covers logo design, colour, typography and brand guidelines so your business looks consistent everywhere.\n\nSee the Services page for what is included."
    },
    {
      keys: ["redesign", "modernise", "modernize", "refresh", "old site", "update my site"],
      reply:
        "Website redesign and modernisation starts at US$1,200. The aim is to keep what works, fix what does not, and improve layout, hierarchy and credibility without losing your existing content."
    },
    {
      keys: ["seo", "google", "search", "ranking", "local seo", "found"],
      reply:
        "Local SEO basics are part of the Website Quick Fix, Landing Page and Local SEO service, from US$350. That covers on-page structure, clean-up and the local search basics done properly.\n\nFor a full site, SEO-friendly structure is built in from the start."
    },
    {
      keys: ["maintenance", "bug", "fix", "broken", "error", "not working", "support"],
      reply:
        "Website maintenance and bug fixes cover broken layouts, plugin conflicts and forms that stopped sending, diagnosed and fixed with a note on what caused it.\n\nSmall fixes can be quoted as a quick fix from US$350."
    },
    {
      keys: ["graphic design", "motion", "animation", "video", "social media design"],
      reply:
        "Graphic design and motion graphics are quoted per project, since scope varies a lot. Send a short description of what you need and you will get a clear quote."
    },
    {
      keys: ["experience", "years", "how many years", "background", "qualification"],
      reply:
        "Christopher Bakare has 4 years of WordPress experience, working with clients through Fiverr, Upwork and direct referrals, plus a portfolio on Behance."
    },
    {
      keys: ["linkedin", "social", "profile", "connect"],
      reply:
        "You can connect on LinkedIn: linkedin.com/in/christopherbakare\nAnd see the portfolio on Behance: behance.net/christopherbakare"
    },
    {
      keys: ["thanks", "thank you", "cheers", "great", "ok", "okay"],
      reply: "You're welcome. If you want a clear next step, the contact page has a free 30-minute discovery call."
    }
  ];

  var FALLBACK =
    "I don't have a set answer for that one. Christopher can answer it directly:\n\n- Email: christopherbakare014@gmail.com\n- WhatsApp: +234 815 921 7021\n- Contact page: contact.html\n\nOr ask me about services, pricing, timelines, WordPress, or remote availability.";

  var QUICK = ["Services", "Pricing", "Remote work", "See the work", "Contact"];

  function normalise(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findAnswer(question) {
    var q = normalise(question);
    if (!q) return FALLBACK;

    var best = null;
    var bestScore = 0;

    for (var i = 0; i < KB.length; i++) {
      var entry = KB[i];
      var score = 0;
      for (var k = 0; k < entry.keys.length; k++) {
        var key = entry.keys[k];
        if (q.indexOf(key) !== -1) {
          // Longer, more specific phrases win over short generic ones.
          score += key.length;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    }

    return best ? best.reply : FALLBACK;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function build() {
    var root = el("div", "cd-chat");
    root.setAttribute("data-cd-chat", "");

    var panel = el("div", "cd-chat__panel");
    panel.id = "cd-chat-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chris Digitals assistant");

    var head = el("div", "cd-chat__head");
    var headText = el("div");
    var title = el("p", "cd-chat__head-title", "Chris Digitals Assistant");
    var sub = el("p", "cd-chat__head-sub", "Quick answers about Christopher Bakare and the studio. For anything else, Christopher replies personally.");
    headText.appendChild(title);
    headText.appendChild(sub);

    var close = el("button", "cd-chat__close", "\u00d7");
    close.type = "button";
    close.setAttribute("aria-label", "Close assistant");
    head.appendChild(headText);
    head.appendChild(close);

    var log = el("div", "cd-chat__log");
    log.setAttribute("aria-live", "polite");

    var quick = el("div", "cd-chat__quick");

    var form = el("form", "cd-chat__form");
    var input = el("input", "cd-chat__input");
    input.type = "text";
    input.placeholder = "Ask about services or pricing";
    input.setAttribute("aria-label", "Ask a question");
    input.autocomplete = "off";
    input.maxLength = 200;

    var send = el("button", "cd-chat__send");
    send.type = "submit";
    send.setAttribute("aria-label", "Send question");
    send.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
      '<path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    form.appendChild(input);
    form.appendChild(send);

    panel.appendChild(head);
    panel.appendChild(log);
    panel.appendChild(quick);
    panel.appendChild(form);

    var launcher = el("button", "cd-chat__launcher");
    launcher.type = "button";
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "cd-chat-panel");
    launcher.innerHTML =
      '<svg class="cd-chat__icon-open" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M21 12a8.5 8.5 0 01-8.5 8.5H7l-4 2.5 1.2-4.2A8.5 8.5 0 1121 12z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M8.5 11h7M8.5 14.5h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>' +
      '<svg class="cd-chat__icon-close" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '<span class="cd-chat__launcher-label">Ask a question</span>';

    root.appendChild(panel);
    root.appendChild(launcher);
    document.body.appendChild(root);

    var greeted = false;

    function addMessage(text, who) {
      var msg = el("div", "cd-chat__msg cd-chat__msg--" + who);
      msg.textContent = text;
      log.appendChild(msg);
      log.scrollTop = log.scrollHeight;
    }

    function answer(question) {
      addMessage(question, "user");
      var reply = findAnswer(question);
      window.setTimeout(function () {
        addMessage(reply, "bot");
      }, 180);
    }

    function open() {
      panel.hidden = false;
      launcher.setAttribute("aria-expanded", "true");
      if (!greeted) {
        greeted = true;
        addMessage(
          "Hi, I'm the Chris Digitals assistant. Ask me about services, pricing, timelines or remote availability.",
          "bot"
        );
      }
      window.setTimeout(function () { input.focus(); }, 60);
    }

    function closePanel() {
      panel.hidden = true;
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
    }

    launcher.addEventListener("click", function () {
      if (panel.hidden) open();
      else closePanel();
    });

    close.addEventListener("click", closePanel);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) closePanel();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = input.value.trim();
      if (!value) return;
      input.value = "";
      answer(value);
    });

    QUICK.forEach(function (label) {
      var btn = el("button", null, label);
      btn.type = "button";
      btn.addEventListener("click", function () { answer(label); });
      quick.appendChild(btn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
