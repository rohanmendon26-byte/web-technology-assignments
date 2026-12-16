$(function () {
  // Theme (remembered across pages)
  function applyIcon() {
    $("#themeBtn i").attr("class", $("body").hasClass("dark") ? "fa-solid fa-sun" : "fa-solid fa-moon");
  }
  try { if (localStorage.getItem("theme") === "dark") $("body").addClass("dark"); } catch (e) {}
  applyIcon();
  $("#themeBtn").on("click", function () {
    $("body").toggleClass("dark");
    try { localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light"); } catch (e) {}
    applyIcon();
  });

  // Active nav link
  var page = location.pathname.split("/").pop() || "index.html";
  $("#links a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  // Reveal on scroll
  var items = $(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { $(en.target).addClass("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    items.each(function () { io.observe(this); });
  } else { items.addClass("in"); }

  // Typing effect (home)
  var $typed = $("#typed");
  if ($typed.length) {
    var roles = ["Software Developer", "Full-Stack Web Developer", "Android Developer"];
    var r = 0, c = 0, del = false;
    (function tick() {
      var w = roles[r];
      c += del ? -1 : 1;
      $typed.text(w.substring(0, c));
      var d = del ? 40 : 90;
      if (!del && c === w.length) { del = true; d = 1300; }
      else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 300; }
      setTimeout(tick, d);
    })();
  }

  // Count-up numbers
  $("[data-count]").each(function () {
    var $el = $(this), target = parseFloat($el.data("count")), dec = ($el.data("dec") || 0);
    $({ n: 0 }).animate({ n: target }, {
      duration: 1200,
      step: function (v) { $el.text(v.toFixed(dec)); },
      complete: function () { $el.text(target.toFixed(dec)); }
    });
  });

  // Print
  $("#printBtn").on("click", function () { window.print(); });
  $("#year").text(new Date().getFullYear());
});
