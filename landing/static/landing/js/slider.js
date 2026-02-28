(function () {
    function initMobileNav() {
        var toggler = document.querySelector(".nasa-nav__toggler");
        var collapse = document.getElementById("nasaNavbar");

        if (!toggler || !collapse) {
            return;
        }

        if (window.bootstrap && window.bootstrap.Collapse) {
            return;
        }

        function closeMenu() {
            collapse.classList.remove("show");
            toggler.setAttribute("aria-expanded", "false");
        }

        toggler.addEventListener("click", function () {
            var isOpen = collapse.classList.toggle("show");
            toggler.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        collapse.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });
    }

    initMobileNav();

    var hasJQuery = !!window.jQuery;
    var $ = hasJQuery ? window.jQuery : null;
    var mainEl = document.querySelector(".js-photos-main");
    var modalEl = document.getElementById("galleryModal");

    if (!mainEl || !modalEl) {
        return;
    }

    var $main = hasJQuery ? $(mainEl) : null;
    var $thumbs = hasJQuery ? $(".js-photos-thumbs") : null;
    var hasSlick = !!(hasJQuery && $.fn && $.fn.slick);

    if (hasSlick && $main.length && $thumbs.length) {
        $main.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            fade: true,
            asNavFor: ".js-photos-thumbs",
            infinite: true
        });

        $thumbs.slick({
            slidesToShow: 5,
            slidesToScroll: 1,
            asNavFor: ".js-photos-main",
            focusOnSelect: true,
            arrows: false,
            infinite: true,
            responsive: [
                { breakpoint: 992, settings: { slidesToShow: 4 } },
                { breakpoint: 768, settings: { slidesToShow: 3 } },
                { breakpoint: 576, settings: { slidesToShow: 2 } }
            ]
        });

        $(".photos-nav-btn--prev").on("click", function () {
            $main.slick("slickPrev");
        });

        $(".photos-nav-btn--next").on("click", function () {
            $main.slick("slickNext");
        });
    }

    if (!hasSlick && mainEl) {
        var fallbackSlides = Array.prototype.slice.call(mainEl.children);
        var fallbackIndex = 0;
        var prevBtn = document.querySelector(".photos-nav-btn--prev");
        var nextBtn = document.querySelector(".photos-nav-btn--next");

        function renderFallback(index) {
            if (!fallbackSlides.length) {
                return;
            }
            fallbackIndex = (index + fallbackSlides.length) % fallbackSlides.length;
            fallbackSlides.forEach(function (slide, idx) {
                slide.style.display = idx === fallbackIndex ? "" : "none";
            });
        }

        renderFallback(0);

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                renderFallback(fallbackIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                renderFallback(fallbackIndex + 1);
            });
        }
    }

    var galleryImageEl = modalEl.querySelector(".gallery-image");
    if (!galleryImageEl) {
        return;
    }

    function getModalInstance() {
        if (window.bootstrap && window.bootstrap.Modal) {
            return window.bootstrap.Modal.getOrCreateInstance(modalEl);
        }
        return null;
    }

    function getMainImages() {
        if (hasSlick) {
            return Array.prototype.slice.call(
                mainEl.querySelectorAll(".slick-slide:not(.slick-cloned) img")
            );
        }
        return Array.prototype.slice.call(mainEl.querySelectorAll("img"));
    }

    function buildImages() {
        var list = [];
        var mainImages = getMainImages();
        if (mainImages.length) {
            mainImages.forEach(function (img) {
                list.push({
                    src: img.getAttribute("data-full") || img.getAttribute("src"),
                    alt: img.getAttribute("alt") || "Фото"
                });
            });
        }
        return list;
    }

    var images = buildImages();
    var currentIndex = 0;

    function renderImage(index) {
        if (!images.length) {
            return;
        }
        currentIndex = (index + images.length) % images.length;
        galleryImageEl.setAttribute("src", images[currentIndex].src);
        galleryImageEl.setAttribute("alt", images[currentIndex].alt);
    }

    function showModal() {
        var modal = getModalInstance();
        if (modal) {
            modal.show();
        }
    }

    function getClickedIndex(img) {
        if (!img) {
            return 0;
        }
        var slide = img.closest(".slick-slide");
        var slickIndex = slide ? Number(slide.getAttribute("data-slick-index")) : NaN;
        if (!Number.isNaN(slickIndex)) {
            return slickIndex;
        }
        var mainImages = getMainImages();
        var index = mainImages.indexOf(img);
        return index >= 0 ? index : 0;
    }

    function handleImageClick(img) {
        if (!images.length) {
            images = buildImages();
        }
        if (!images.length) {
            return;
        }
        renderImage(getClickedIndex(img));
        showModal();
    }

    if (hasJQuery) {
        $main.on("click", "img", function () {
            handleImageClick(this);
        });
    } else {
        mainEl.addEventListener("click", function (event) {
            var target = event.target.closest("img");
            if (!target) {
                return;
            }
            handleImageClick(target);
        });
    }

    modalEl.addEventListener("click", function (event) {
        if (event.target.closest(".gallery-nav-btn--prev")) {
            renderImage(currentIndex - 1);
            return;
        }
        if (event.target.closest(".gallery-nav-btn--next")) {
            renderImage(currentIndex + 1);
        }
    });
})();
