/**
 * ===================================================================
 * main js
 *
 * -------------------------------------------------------------------
 */

(function ($) {
  "use strict";

  /* Preloader removed — always show content immediately */
  $("#preloader, #loader").remove();

  /*---------------------------------------------------- */
  /* FitText Settings
  	------------------------------------------------------ */
  setTimeout(function () {
    $("#intro h1").fitText(1, { minFontSize: "42px", maxFontSize: "84px" });
  }, 100);

  /*---------------------------------------------------- */
  /* FitVids
	------------------------------------------------------ */
  $(".fluid-video-wrapper").fitVids();

  /*---------------------------------------------------- */
  /* Owl Carousel
	------------------------------------------------------ */
  function updateServicesNav(owl) {
    if (!owl.buttonPrev || !owl.buttonNext) {
      return;
    }

    const isFirst = owl.currentItem === 0;
    const isLast = owl.currentItem >= owl.maximumItem;

    owl.buttonPrev.toggleClass("is-hidden", isFirst);
    owl.buttonNext.toggleClass("is-hidden", isLast);
  }

  $("#owl-slider").owlCarousel({
    navigation: true,
    pagination: true,
    scrollPerPage: true,
    rewindNav: false,
    itemsCustom: [
      [0, 1],
      [700, 2],
      [960, 3],
    ],
    navigationText: ["", ""],
    afterInit: function () {
      updateServicesNav(this);
    },
    afterMove: function () {
      updateServicesNav(this);
    },
    afterUpdate: function () {
      updateServicesNav(this);
    },
  });

  /*----------------------------------------------------- */
  /* Alert Boxes
  	------------------------------------------------------- */
  $(".alert-box").on("click", ".close", function () {
    $(this).parent().fadeOut(500);
  });

  /*----------------------------------------------------- */
  /* Stat Counter
  	------------------------------------------------------- */
  let statSection = $("#stats"),
    stats = $(".stat-count");

  statSection.waypoint({
    handler: function (direction) {
      if (direction === "down") {
        stats.each(function () {
          let $this = $(this);
          let target = parseInt($this.data("count") || $this.text(), 10);
          let suffix = $this.data("suffix") || "";

          $({ Counter: 0 }).animate(
            { Counter: target },
            {
              duration: 4000,
              easing: "swing",
              step: function (curValue) {
                $this.text(Math.ceil(curValue) + suffix);
              },
            }
          );
        });
      }

      // trigger once only
      this.destroy();
    },

    offset: "90%",
  });

  /*---------------------------------------------------- */
  /*	Masonry
	------------------------------------------------------ */
  let containerProjects = $("#folio-wrapper");

  containerProjects.imagesLoaded(function () {
    containerProjects.masonry({
      itemSelector: ".folio-item",
      resize: true,
    });
  });

  /*----------------------------------------------------*/
  /*	Modal Popup
	------------------------------------------------------*/
  $(".item-wrap a").magnificPopup({
    type: "inline",
    fixedContentPos: false,
    removalDelay: 300,
    showCloseBtn: false,
    mainClass: "mfp-fade",
  });

  $(document).on("click", ".popup-modal-dismiss", function (e) {
    e.preventDefault();
    $.magnificPopup.close();
  });

  /*-----------------------------------------------------*/
  /* Navigation Menu
   ------------------------------------------------------ */
  let toggleButton = $(".menu-toggle"),
    nav = $(".main-navigation");

  // toggle button
  toggleButton.on("click", function (e) {
    e.preventDefault();
    toggleButton.toggleClass("is-clicked");
    nav.slideToggle();
  });

  // nav items — close mobile menu only
  nav.find("li a").on("click", function () {
    toggleButton.toggleClass("is-clicked");
    if ($(window).width() <= 900) {
      nav.slideUp();
    }
  });

  /*---------------------------------------------------- */
  /* Highlight the current section in the navigation bar
  	------------------------------------------------------ */
  let sections = $("section"),
    navigation_links = $("#main-nav-wrap li a");

  function updateNavHighlight() {
    const scrollPos = $(window).scrollTop() + ($(window).height() * 0.35);
    let currentSection = sections.first();

    sections.each(function () {
      const $section = $(this);
      if ($section.offset().top <= scrollPos) {
        currentSection = $section;
      }
    });

    const sectionId = currentSection.attr("id");
    navigation_links.parent().removeClass("current");
    $('#main-nav-wrap a[href="#' + sectionId + '"]')
      .parent()
      .addClass("current");
  }

  $(window).on("scroll", updateNavHighlight);
  updateNavHighlight();

  /*---------------------------------------------------- */
  /* Smooth Scrolling
  	------------------------------------------------------ */
  $(".smoothscroll").on("click", function (e) {
    e.preventDefault();

    let target = this.hash,
      $target = $(target);

    $("html, body")
      .stop()
      .animate(
        {
          scrollTop: $target.offset().top,
        },
        800,
        "swing",
        function () {
          window.location.hash = target;
          updateNavHighlight();
        }
      );
  });

  /*---------------------------------------------------- */
  /*  Placeholder Plugin Settings
	------------------------------------------------------ */
  $("input, textarea, select").placeholder();

  /*----------------------------------------------------- */
  /* Back to top
   ------------------------------------------------------- */
  let pxShow = 300; // height on which the button will show
  let fadeInTime = 400; // how slow/fast you want the button to show
  let fadeOutTime = 400; // how slow/fast you want the button to hide
  let scrollSpeed = 300; // how slow/fast you want the button to scroll to top. can be a value, 'slow', 'normal' or 'fast'

  // Show or hide the sticky footer button
  jQuery(window).scroll(function () {
    if (!$("#header-search").hasClass("is-visible")) {
      if (jQuery(window).scrollTop() >= pxShow) {
        jQuery("#go-top").fadeIn(fadeInTime);
      } else {
        jQuery("#go-top").fadeOut(fadeOutTime);
      }
    }
  });
})(jQuery);

