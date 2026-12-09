(function ()
{
  var KEY = "inspecore-lang";

  function preferred()
  {
    var saved = null;

    try
    {
      saved = localStorage.getItem(KEY);
    }
    catch (err)
    {
      saved = null;
    }

    if (saved === "ua" || saved === "en")
    {
      return saved;
    }

    return "en";
  }

  function apply(lang, announce)
  {
    var textAttr = lang === "ua" ? "data-ua" : "data-en";
    var ariaAttr = lang === "ua" ? "data-aria-ua" : "data-aria-en";
    var nodes;
    var i;
    var el;
    var value;
    var status;

    nodes = document.querySelectorAll("[data-en]");

    for (i = 0; i < nodes.length; i++)
    {
      el = nodes[i];
      value = el.getAttribute(textAttr) || el.getAttribute("data-en");

      if (el.tagName === "META")
      {
        el.setAttribute("content", value);
      }
      else if (el.tagName === "IMG")
      {
        el.setAttribute("alt", value);
      }
      else
      {
        el.textContent = value;
      }
    }

    nodes = document.querySelectorAll("[data-aria-en]");

    for (i = 0; i < nodes.length; i++)
    {
      el = nodes[i];
      value = el.getAttribute(ariaAttr) || el.getAttribute("data-aria-en");
      el.setAttribute("aria-label", value);
    }

    document.documentElement.lang = lang === "ua" ? "uk" : "en";
    document.documentElement.setAttribute("data-lang", lang);

    nodes = document.querySelectorAll("[data-set-lang]");

    for (i = 0; i < nodes.length; i++)
    {
      el = nodes[i];
      el.setAttribute(
        "aria-pressed",
        el.getAttribute("data-set-lang") === lang ? "true" : "false"
      );
    }

    if (announce)
    {
      status = document.getElementById("lang-status");

      if (status)
      {
        status.textContent = lang === "ua" ? "Українська" : "English";
      }
    }

    try
    {
      localStorage.setItem(KEY, lang);
    }
    catch (err)
    {
      status = null;
    }
  }

  document.addEventListener("click", function (event)
  {
    var btn = event.target.closest("[data-set-lang]");

    if (!btn)
    {
      return;
    }

    apply(btn.getAttribute("data-set-lang"), true);
  });

  try
  {
    apply(preferred(), false);
  }
  finally
  {
    document.documentElement.classList.remove("lang-pending");
  }
})();

(function ()
{
  var dialog = document.getElementById("lightbox");

  if (!dialog || typeof dialog.showModal !== "function")
  {
    return;
  }

  var big = dialog.querySelector("img");
  var caption = dialog.querySelector(".lightbox-caption");
  var closeBtn = dialog.querySelector(".lightbox-close");

  document.addEventListener("click", function (event)
  {
    var btn = event.target.closest(".gallery-open");

    if (!btn)
    {
      return;
    }

    var thumb = btn.querySelector("img");
    big.src = btn.getAttribute("data-full");
    big.alt = thumb ? thumb.getAttribute("alt") : "";

    var figure = btn.closest("figure");
    var cap = figure ? figure.querySelector("figcaption") : null;
    caption.textContent = cap ? cap.textContent : "";

    dialog.showModal();
  });

  closeBtn.addEventListener("click", function ()
  {
    dialog.close();
  });

  dialog.addEventListener("click", function (event)
  {
    if (event.target === dialog)
    {
      dialog.close();
    }
  });
})();
