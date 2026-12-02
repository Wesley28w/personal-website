(function () {
  var site = SITE_DATA;

  document.title = site.name;
  document.getElementById("site-name").textContent = site.name;
  document.getElementById("site-tagline").textContent = site.tagline;

  var photoEl = document.getElementById("site-photo");
  if (site.photo) {
    photoEl.src = "content/" + site.photo;
  } else {
    photoEl.style.display = "none";
  }

  var socialHTML = "";
  if (site.social && site.social.github) {
    socialHTML += '<a href="' + site.social.github + '" target="_blank" rel="noopener">GitHub</a>';
  }
  if (site.social && site.social.linkedin) {
    socialHTML += '<a href="' + site.social.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>';
  }
  if (site.social && site.social.openreview) {
    socialHTML += '<a href="' + site.social.openreview + '" target="_blank" rel="noopener">OpenReview</a>';
  }
  if (site.resume) {
    socialHTML += '<a href="content/' + site.resume + '">CV</a>';
  }
  document.getElementById("social-links").innerHTML = socialHTML;

  document.getElementById("about-text").innerHTML = site.about;

  var highlightsEl = document.getElementById("highlights");
  if (site.highlights && site.highlights.length) {
    var hlHTML = "";
    site.highlights.forEach(function (item) {
      hlHTML += "<li>" + item + "</li>";
    });
    highlightsEl.innerHTML = hlHTML;
  } else {
    highlightsEl.style.display = "none";
  }

  function renderEntries(items, listId) {
    var list = document.getElementById(listId);
    (items || []).forEach(function (item) {
      var entry = document.createElement("li");
      entry.className = "entry";
      var header = document.createElement("div");
      header.className = "entry-header";
      var heading = document.createElement("h3");
      var title = [item.name || item.title, item.company].filter(Boolean).join(" — ").trim();

      if (item.detailUrl) {
        var link = document.createElement("a");
        link.className = "entry-link";
        link.href = item.detailUrl;
        link.textContent = title;
        heading.appendChild(link);
      } else {
        heading.textContent = title;
      }
      header.appendChild(heading);

      if (item.date) {
        var date = document.createElement("span");
        date.className = "entry-date";
        date.textContent = item.date;
        header.appendChild(date);
      }
      entry.appendChild(header);

      var preview = item.tagline || item.summary || item.description;
      if (preview) {
        var description = document.createElement("p");
        description.textContent = preview;
        entry.appendChild(description);
      }
      list.appendChild(entry);
    });
  }

  renderEntries(site.experience, "experience-list");
  renderEntries(site.projects, "projects-list");


  if (site.email) {
    document.getElementById("contact-info").innerHTML =
      '<a href="mailto:' + site.email + '">' + site.email + "</a>";
  }
})();
