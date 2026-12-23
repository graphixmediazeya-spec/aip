(function($) {
    "use strict";
    const $window = $(window);
    const CONFIG = {
        mobileBreakpoint: 1024
    };

    // Preloader
    $window.on("load", () => setTimeout(() => $(".sis-preloader").fadeOut(1000), 700));

    // Sticky Header
    if ($('.sis-active-sticky-header').length) {

        const $window = $(window);
        const $mainHeader = $(".sis-main-header");
        const $stickyHeader = $('header .sis-header-sticky');

        function setHeaderHeight() {
            $mainHeader.css("height", $stickyHeader.outerHeight());
        }

        $window.on('resize', setHeaderHeight);

        $stickyHeader.removeClass("active hide");

        $window.on("scroll", function() {
            var fromTop = $window.scrollTop();
            setHeaderHeight();

            var siteHeaderHeight = $mainHeader.outerHeight();

            if (fromTop > siteHeaderHeight) {
                $stickyHeader.addClass("active").removeClass("hide");
            } else {
                $stickyHeader.removeClass("active hide");
            }
        });
    }

    // Mobile Menu
    const $desktopMenu = $('#menu');
    const $desktopMenuParent = $desktopMenu.parent();
    const desktopMenuClass = $desktopMenu.attr('class');
    const desktopMenuMarkup = $desktopMenu.html();
    const $desktopMenu2 = $('#menu2');
    const desktopMenu2Markup = $desktopMenu2.length ? $desktopMenu2.html() : null;

    const handleMobileMenus = () => {
        const isMobile = $window.width() <= CONFIG.mobileBreakpoint;
        const hasSlickNav = $(".slicknav_nav").length;

        if (isMobile && !hasSlickNav && $.fn.slicknav) {

            $("#menu2").children().appendTo("#menu");

            $("#menu").slicknav({
                label: "",
                prependTo: ".responsive-menu",
                duration: 300,

                beforeOpen: function() {
                    $('body').addClass('mobile-menu-open');
                },

                beforeClose: function() {
                    $('body').removeClass('mobile-menu-open');
                }
            });

        } else if (!isMobile && hasSlickNav) {

            $('body').removeClass('mobile-menu-open');
            $desktopMenu.detach();
            $('.slicknav_menu').remove();
            $('.navbar-toggle .slicknav_btn').remove();
            $desktopMenu
                .removeData('plugin_slicknav')
                .attr('class', desktopMenuClass)
                .removeAttr('style role aria-hidden tabindex')
                .html(desktopMenuMarkup)
                .appendTo($desktopMenuParent);
            if ($desktopMenu2.length) {
                $desktopMenu2.html(desktopMenu2Markup);
            }
        }
    };

    handleMobileMenus();

    let resizeTimer;
    $window.on("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleMobileMenus, 200);
    });


    // submenu scroll fix
    $(document).on('click', '.slicknav_arrow', function() {
        setTimeout(() => {
            const parent = $(this).closest('.slicknav_parent');
            const menu = $('.slicknav_menu');

            menu.animate({
                scrollTop: parent.position().top + menu.scrollTop() - 80
            }, 300);
        }, 200);
    });

    const closeMobileMenu = () => {
        const $toggle = $('.navbar-toggle .slicknav_btn.slicknav_open');
        if ($toggle.length) {
            $toggle.trigger('click');
        }
    };

    $(document).on('click', function(event) {
        if (!$('body').hasClass('mobile-menu-open')) return;
        if ($(event.target).closest('.slicknav_menu, .navbar-toggle').length) return;
        closeMobileMenu();
    });

    $(document).on('keydown', function(event) {
        if (event.key === 'Escape') {
            closeMobileMenu();
        }
    });

    let menuTouchStart = null;
    $(document).on('touchstart', '.slicknav_menu', function(event) {
        const touch = event.originalEvent.touches[0];
        menuTouchStart = { x: touch.clientX, y: touch.clientY };
    });

    $(document).on('touchend touchcancel', '.slicknav_menu', function(event) {
        if (event.type === 'touchend' && menuTouchStart) {
            const touch = event.originalEvent.changedTouches[0];
            const swipeX = touch.clientX - menuTouchStart.x;
            const swipeY = touch.clientY - menuTouchStart.y;

            if (swipeX < -60 && Math.abs(swipeX) > Math.abs(swipeY)) {
                closeMobileMenu();
            }
        }
        menuTouchStart = null;
    });

    // Active Navigation
    $(() => {
        let page = location.pathname.split("/").pop().toLowerCase() || "index.html";
        document.querySelectorAll("#sisf-page-header .nav-link").forEach(link => {
            const href = (link.getAttribute("href") || "").split("/").pop().toLowerCase() || "index.html";
            if (href === page) {
                link.classList.add("active");
                let parent = link.closest("li.submenu");
                while (parent) {
                    parent.querySelector(":scope > .nav-link")?.classList.add("active");
                    parent = parent.parentElement.closest("li.submenu");
                }
            }
        });
    });

    // GSAP Reveal & Text Animations
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll(".sis-reveal").forEach(container => {
            const image = container.querySelector("img");
            if (!image) return;
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, {
                xPercent: -100,
                duration: 1,
                ease: "power2.out"
            });
            tl.from(image, {
                xPercent: 100,
                duration: 1,
                delay: -1,
                scale: 1,
                ease: "power2.out"
            });
        });

        document.querySelectorAll('.sis-text-anime-style-3').forEach(element => {
            const split = new SplitText(element, {
                type: "chars, words"
            });
            gsap.from(split.chars, {
                duration: 1,
                delay: 0.2,
                x: 40,
                autoAlpha: 0,
                stagger: 0.03,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%"
                }
            });
        });
    }

    // Animation On Scroll Js
    if (typeof AOS !== "undefined") {
        AOS.init({
            once: true,
            duration: 1000,
            easing: 'ease-out-cubic'
        });
    }
    // Counter Up
    if ($.fn.counterUp && $('.sis-counter').length) $('.sis-counter').counterUp({
        delay: 6,
        time: 3000
    });

    // Back to Top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        $window.on('scroll', () => backToTop.classList.toggle('show', window.scrollY > 300));
        backToTop.addEventListener('click', e => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Forms
    if ($.fn.validator && $("#enquiryForm").length) {
        $("#enquiryForm").validator({
            focus: false
        }).on("submit", e => {
            if (!e.isDefaultPrevented()) {
                e.preventDefault();
                submitForm($(e.target));
            }
        });
    }
    function submitForm($form) {
        showMsg(false, "Form submission is unavailable until a secure backend is configured.", $form);
    }

    function showMsg(valid, msg, $form) {
        let $status = $form.find(".form-status");
        if (!$status.length) {
            $status = $("<p>", {
                class: "form-status mt-3",
                role: "status",
                "aria-live": "polite"
            }).appendTo($form);
        }
        $status.removeClass("text-success text-danger")
            .addClass(valid ? "text-success" : "text-danger")
            .text(msg);
    }

    /* Initialize Swiper Sliders */
    const initSwiper = (selector, options) => {
        if (typeof Swiper === "undefined") return null;
        if ($(selector).length) {
            return new Swiper(selector, options);
        }
        return null;
    };

    const swiperOptions = {
        slidesPerView: 1,
        speed: 1000,
        loop: true,
        autoplay: {
            delay: 5000
        },
    };
    // Three Slide Per View - Swiper Slider Js
    initSwiper(".sis-comman--swiper-slider .swiper", {
        ...swiperOptions,
        spaceBetween: 20,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false
            },
            1024: {
                slidesPerView: 3
            }
        }
    });

    // Hero Slider Start 
    function animateActiveSlideText() {
        gsap.set(".sis-text-anime-style-2", {
            clearProps: "all"
        });

        const activeSlide = document.querySelector(".swiper-slide-active");
        if (!activeSlide) return;
        const animatedTextElements = activeSlide.querySelectorAll(".sis-text-anime-style-2");

        animatedTextElements.forEach((element) => {
            const animationSplitText = new SplitText(element, {
                type: "chars, words"
            });

            gsap.from(animationSplitText.chars, {
                opacity: 0,
                duration: 0.11,
                delay: 0.14,
                x: 250,
                autoAlpha: 0,
                stagger: 0.09,
                ease: "power5.out",
            });
        });
    }

    initSwiper(".hero-slider--layout .swiper", {
        ...swiperOptions,
        autoplay: {
            delay: 6000
        },
        pagination: {
            el: ".hero-pagination",
            clickable: true
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        on: {
            init: function() {
                animateActiveSlideText();
            },
            slideChangeTransitionStart: function() {
                animateActiveSlideText();
            }
        }
    });
    // Hero Slider End

})(jQuery);