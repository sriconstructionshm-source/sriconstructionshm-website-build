(function () {
  "use strict";

  var DATA_URL = "/data/projects.json";

  var featured = document.getElementById("featured-projects");
  var related = document.getElementById("related-projects");
  var listing = document.getElementById("projects-listing");
  var detail = document.getElementById("project-detail");

  if (!featured && !related && !listing && !detail) return;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tagClass(category) {
    return "tag tag--" + category;
  }

  function renderCard(project) {
    var url = "/projects/project.html?id=" + encodeURIComponent(project.id);
    return (
      '<article class="card project-card">' +
      '<a href="' + url + '" class="project-thumb">' +
      '<img src="' + project.image + '" alt="" loading="lazy">' +
      "</a>" +
      '<div class="project-body">' +
      '<div class="project-meta"><span class="' + tagClass(project.category) + '">' + escapeHtml(project.categoryLabel) + "</span></div>" +
      "<h3><a href=\"" + url + "\">" + escapeHtml(project.title) + "</a></h3>" +
      '<div class="project-location">' + escapeHtml(project.location) + " &middot; " + escapeHtml(project.year) + "</div>" +
      "<p>" + escapeHtml(project.excerpt) + "</p>" +
      "</div>" +
      "</article>"
    );
  }

  function renderEmpty(container, message) {
    container.innerHTML = '<p class="empty-state">' + message + "</p>";
  }

  function initFeatured(projects) {
    var limit = parseInt(featured.getAttribute("data-limit"), 10) || 3;
    var items = projects.slice(0, limit);
    if (!items.length) return renderEmpty(featured, "Projects will be listed here soon.");
    featured.innerHTML = items.map(renderCard).join("");
  }

  function initCategory(projects) {
    var category = related.getAttribute("data-category");
    var limit = parseInt(related.getAttribute("data-limit"), 10) || 3;
    var items = projects.filter(function (p) { return p.category === category; }).slice(0, limit);
    if (!items.length) return renderEmpty(related, "Projects in this category will be listed here soon.");
    related.innerHTML = items.map(renderCard).join("");
  }

  function initListing(projects) {
    var params = new URLSearchParams(window.location.search);
    var activeCategory = params.get("category") || "all";
    var filterBar = document.getElementById("projects-filter-bar");

    function renderListing(category) {
      var items = category && category !== "all"
        ? projects.filter(function (p) { return p.category === category; })
        : projects;
      if (!items.length) {
        renderEmpty(listing, "No projects found in this category yet.");
      } else {
        listing.innerHTML = items.map(renderCard).join("");
      }
    }

    if (filterBar) {
      var categories = [{ slug: "all", label: "All Projects" }];
      var seen = {};
      projects.forEach(function (p) {
        if (!seen[p.category]) {
          seen[p.category] = true;
          categories.push({ slug: p.category, label: p.categoryLabel });
        }
      });

      filterBar.innerHTML = categories
        .map(function (c) {
          var href = c.slug === "all" ? "/projects/index.html" : "/projects/index.html?category=" + encodeURIComponent(c.slug);
          var current = c.slug === activeCategory ? ' aria-current="true"' : "";
          return '<a href="' + href + '" data-category="' + c.slug + '"' + current + ">" + escapeHtml(c.label) + "</a>";
        })
        .join("");

      filterBar.addEventListener("click", function (event) {
        var link = event.target.closest ? event.target.closest("a[data-category]") : null;
        if (!link) return;
        event.preventDefault();
        var slug = link.getAttribute("data-category");
        var newUrl = slug === "all" ? "/projects/index.html" : "/projects/index.html?category=" + encodeURIComponent(slug);
        window.history.pushState({}, "", newUrl);

        var links = filterBar.querySelectorAll("a");
        for (var i = 0; i < links.length; i++) {
          if (links[i].getAttribute("data-category") === slug) {
            links[i].setAttribute("aria-current", "true");
          } else {
            links[i].removeAttribute("aria-current");
          }
        }

        renderListing(slug);
      });
    }

    renderListing(activeCategory);
  }

  function initDetail(projects) {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var project = null;
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === id) {
        project = projects[i];
        break;
      }
    }

    if (!project) {
      detail.innerHTML =
        '<div class="empty-state">' +
        "<p>We couldn't find that project. It may have been moved or removed.</p>" +
        '<a class="btn btn--outline" href="/projects/index.html">Back to Projects</a>' +
        "</div>";
      return;
    }

    document.title = project.title + " | Sri Constructions Projects";

    detail.innerHTML =
      '<div class="breadcrumb"><a href="/index.html">Home</a> / <a href="/projects/index.html">Projects</a> / ' +
      escapeHtml(project.title) +
      "</div>" +
      '<span class="' + tagClass(project.category) + '">' + escapeHtml(project.categoryLabel) + "</span>" +
      "<h1>" + escapeHtml(project.title) + "</h1>" +
      '<div class="project-location">' + escapeHtml(project.location) + " &middot; " + escapeHtml(project.year) + "</div>";

    var mediaEl = document.getElementById("project-detail-media");
    if (mediaEl) {
      mediaEl.innerHTML = '<img src="' + project.image + '" alt="">';
    }

    var bodyEl = document.getElementById("project-detail-body");
    if (bodyEl) {
      bodyEl.innerHTML =
        "<p>" + escapeHtml(project.description) + "</p>" +
        '<dl class="project-facts">' +
        "<dt>Client</dt><dd>" + escapeHtml(project.client) + "</dd>" +
        "<dt>Location</dt><dd>" + escapeHtml(project.location) + "</dd>" +
        "<dt>Year</dt><dd>" + escapeHtml(project.year) + "</dd>" +
        "<dt>Category</dt><dd>" + escapeHtml(project.categoryLabel) + "</dd>" +
        "</dl>";
    }
  }

  fetch(DATA_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to load projects data");
      return res.json();
    })
    .then(function (projects) {
      if (featured) initFeatured(projects);
      if (related) initCategory(projects);
      if (listing) initListing(projects);
      if (detail) initDetail(projects);
    })
    .catch(function () {
      if (featured) renderEmpty(featured, "Projects could not be loaded right now. Please try again later.");
      if (related) renderEmpty(related, "Projects could not be loaded right now. Please try again later.");
      if (listing) renderEmpty(listing, "Projects could not be loaded right now. Please try again later.");
      if (detail) renderEmpty(detail, "Project details could not be loaded right now. Please try again later.");
    });
})();
