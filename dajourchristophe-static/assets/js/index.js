"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/client/dom.ts
  function addListener(target, type, listener, options) {
    const eventListener = listener;
    target.addEventListener(type, eventListener, options);
    return function cleanup() {
      target.removeEventListener(type, eventListener, options);
    };
  }
  function composeCleanups(...cleanups) {
    return function cleanup() {
      cleanups.slice().reverse().forEach((teardown) => {
        teardown();
      });
    };
  }
  function resolveElements() {
    const pageRoot = document.getElementById("body");
    const bannerElement = document.getElementById("banner");
    const footerElement = document.getElementById("footer");
    const leftMenuElement = document.getElementById("left-menu");
    const spacerElement = document.getElementById("spacer");
    const articleTarget = document.getElementById("article");
    const openCtaButton = document.getElementById("open-cta");
    const workWithMeButton = document.getElementById("work-with-me-cta");
    const experienceButton = document.getElementById("experience-cta");
    const servicesButton = document.getElementById("services-cta");
    const aboutMeButton = document.getElementById("about-me-cta");
    const socialMediaButton = document.getElementById("social-media-cta");
    const termsButton = document.getElementById("terms-cta");
    const privacyButton = document.getElementById("privacy-cta");
    if (!pageRoot || !bannerElement || !footerElement || !leftMenuElement || !spacerElement || !articleTarget || !openCtaButton || !workWithMeButton || !experienceButton || !servicesButton || !aboutMeButton || !socialMediaButton || !termsButton || !privacyButton) {
      return null;
    }
    return {
      aboutMeButton,
      articleTarget,
      bannerElement,
      experienceButton,
      footerElement,
      leftMenuElement,
      openCtaButton,
      pageRoot,
      privacyButton,
      servicesButton,
      socialMediaButton,
      spacerElement,
      termsButton,
      workWithMeButton,
      navigationButtons: [experienceButton, servicesButton, aboutMeButton, socialMediaButton]
    };
  }
  function isElementTarget(target) {
    return target instanceof Element;
  }
  function isNodeTarget(target) {
    return target instanceof Node;
  }
  function hitsElement(target, element) {
    return isNodeTarget(target) && element.contains(target);
  }
  var init_dom = __esm({
    "src/client/dom.ts"() {
      "use strict";
    }
  });

  // src/client/types.ts
  function isArticleView(value) {
    return ARTICLE_VIEWS.includes(value);
  }
  var SECTION_HASHES, ARTICLE_VIEWS;
  var init_types = __esm({
    "src/client/types.ts"() {
      "use strict";
      SECTION_HASHES = {
        "about-me": "about",
        contact: "contact",
        experience: "experience",
        privacy: "privacy",
        services: "services",
        "social-media": "social",
        terms: "terms"
      };
      ARTICLE_VIEWS = ["about-me", "contact", "experience", "privacy", "services", "social-media", "terms"];
    }
  });

  // src/client/guard-controller.ts
  var GuardController;
  var init_guard_controller = __esm({
    "src/client/guard-controller.ts"() {
      "use strict";
      GuardController = class {
        /**
         * Cancels context-menu, drag, and drop events.
         *
         * @param appEvent - Context-dispatched browser event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          if (appEvent.type === "contextmenu" || appEvent.type === "dragstart" || appEvent.type === "drop") {
            appEvent.event.preventDefault();
          }
        }
      };
    }
  });

  // src/client/hero-tracker.ts
  var HeroTracker;
  var init_hero_tracker = __esm({
    "src/client/hero-tracker.ts"() {
      "use strict";
      HeroTracker = class {
        article;
        banner;
        hero;
        heroMaxX = 28;
        heroMaxY = 14;
        titleMaxX = 12;
        titleMaxY = 6;
        textMaxX = 8;
        textMaxY = 5;
        aboutHeroMaxX = 12;
        aboutHeroMaxY = 7;
        aboutCounterMaxX = 3;
        aboutCounterMaxY = 1.5;
        imageFrontMaxX = 8;
        imageFrontMaxY = 5;
        imageBackMaxX = 14;
        imageBackMaxY = 8;
        trackSpeed = 0.06;
        imageTrackSpeed = 0.025;
        idleDelay = 120;
        targetReturnSpeed = 0.09;
        position = { x: 0, y: 0 };
        imagePosition = { x: 0, y: 0 };
        target = { x: 0, y: 0 };
        frame = 0;
        lastMoveTime = 0;
        pointerInside = true;
        suspended = false;
        active = false;
        suspendSelector = [
          "button",
          "a",
          "input",
          "textarea",
          "select",
          "label",
          ".navigation",
          ".footer",
          ".banner .hero-copy",
          ".banner .disciplines",
          ".article .title",
          ".article .text",
          ".article p",
          ".article .sub",
          ".article .highlight",
          ".article .button"
        ].join(", ");
        constructor() {
          this.article = document.querySelector(".article");
          this.banner = document.querySelector(".banner");
          this.hero = document.querySelector(".banner .hero");
        }
        /**
         * Activates cursor tracking.
         *
         * @returns Nothing.
         */
        start() {
          this.active = true;
        }
        /**
         * Deactivates cursor tracking and resets visual offsets.
         *
         * @returns Nothing.
         */
        stop() {
          this.active = false;
          this.target.x = 0;
          this.target.y = 0;
          this.pointerInside = false;
          this.lastMoveTime = 0;
          if (this.frame) {
            window.cancelAnimationFrame(this.frame);
            this.frame = 0;
          }
          this.render();
        }
        /**
         * Handles pointer, focus, and keyboard events from the central context.
         *
         * @param appEvent - Context-dispatched event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          if (!this.active || !this.article || !this.banner || !this.hero) {
            return;
          }
          switch (appEvent.type) {
            case "pointermove":
              this.updateFromPointer(appEvent.event);
              return;
            case "pointerleave":
              this.reset();
              return;
            case "pointerdown":
            case "focusin":
            case "keydown":
              this.suspend();
              return;
            case "pointerover":
              if (this.shouldSuspend(appEvent.target)) {
                this.suspend();
              }
              return;
            case "pointerout":
              this.resumeFromPointer(appEvent.event);
              return;
            default:
              return;
          }
        }
        /**
         * Eases the current visual position toward the latest target vector.
         *
         * @param timestamp - Animation timestamp supplied by the browser.
         * @returns Nothing.
         */
        animate = (timestamp) => {
          if (!this.article || !this.banner || !this.hero) {
            this.frame = 0;
            return;
          }
          if (!this.lastMoveTime) {
            this.lastMoveTime = timestamp;
          }
          if (!this.pointerInside || timestamp - this.lastMoveTime >= this.idleDelay) {
            this.target.x += (0 - this.target.x) * this.targetReturnSpeed;
            this.target.y += (0 - this.target.y) * this.targetReturnSpeed;
          }
          this.position.x += (this.target.x - this.position.x) * this.trackSpeed;
          this.position.y += (this.target.y - this.position.y) * this.trackSpeed;
          this.imagePosition.x += (this.target.x - this.imagePosition.x) * this.imageTrackSpeed;
          this.imagePosition.y += (this.target.y - this.imagePosition.y) * this.imageTrackSpeed;
          this.render();
          if (Math.abs(this.target.x - this.position.x) > 1e-3 || Math.abs(this.target.y - this.position.y) > 1e-3 || Math.abs(this.target.x - this.imagePosition.x) > 1e-3 || Math.abs(this.target.y - this.imagePosition.y) > 1e-3) {
            this.frame = window.requestAnimationFrame(this.animate);
          } else {
            this.frame = 0;
          }
        };
        /**
         * Requests an animation frame if none is currently pending.
         *
         * @returns Nothing.
         */
        requestAnimation() {
          if (!this.frame) {
            this.frame = window.requestAnimationFrame(this.animate);
          }
        }
        /**
         * Checks whether the current event target should suspend cursor tracking.
         *
         * @param targetNode - Event target to inspect.
         * @returns `true` when cursor tracking should pause.
         */
        shouldSuspend(targetNode) {
          return !!(targetNode instanceof Element && targetNode.closest(this.suspendSelector));
        }
        /**
         * Converts pointer coordinates into normalized tracking targets.
         *
         * @param event - Pointer event with viewport coordinates.
         * @returns Nothing.
         */
        updateFromPointer(event) {
          if (this.shouldSuspend(event.target)) {
            this.suspended = true;
            this.easeBackToOrigin();
            return;
          }
          this.suspended = false;
          this.pointerInside = true;
          this.lastMoveTime = performance.now();
          this.target.x = (event.clientX / window.innerWidth - 0.5) * 2;
          this.target.y = (event.clientY / window.innerHeight - 0.5) * 2;
          this.requestAnimation();
        }
        /**
         * Marks the pointer as inactive so tracked elements ease back to origin.
         *
         * @returns Nothing.
         */
        reset() {
          if (this.suspended) {
            this.easeBackToOrigin();
            return;
          }
          this.pointerInside = false;
          this.lastMoveTime = 0;
          this.requestAnimation();
        }
        /**
         * Suspends tracking immediately while preserving eased return motion.
         *
         * @returns Nothing.
         */
        suspend() {
          this.suspended = true;
          this.easeBackToOrigin();
        }
        /**
         * Resumes tracking when the pointer leaves a suspended region.
         *
         * @param event - Pointer event that may reactivate tracking.
         * @returns Nothing.
         */
        resumeFromPointer(event) {
          const relatedTarget = event.relatedTarget;
          if (!relatedTarget || this.shouldSuspend(relatedTarget) || this.shouldSuspend(event.target)) {
            return;
          }
          this.suspended = false;
          this.updateFromPointer(event);
        }
        /**
         * Sets the tracking target to the design origin.
         *
         * @returns Nothing.
         */
        easeBackToOrigin() {
          this.target.x = 0;
          this.target.y = 0;
          this.pointerInside = false;
          this.lastMoveTime = 0;
          this.requestAnimation();
        }
        /**
         * Writes current tracking values into CSS custom properties.
         *
         * @returns Nothing.
         */
        render() {
          if (!this.article || !this.banner || !this.hero) {
            return;
          }
          this.hero.style.setProperty("--hero-track-x", `${(this.position.x * this.heroMaxX).toFixed(2)}px`);
          this.hero.style.setProperty("--hero-track-y", `${(this.position.y * this.heroMaxY).toFixed(2)}px`);
          this.banner.style.setProperty("--title-track-x", `${(this.position.x * -this.titleMaxX).toFixed(2)}px`);
          this.banner.style.setProperty("--title-track-y", `${(this.position.y * -this.titleMaxY).toFixed(2)}px`);
          this.banner.style.setProperty("--text-track-x", `${(this.position.x * this.textMaxX).toFixed(2)}px`);
          this.banner.style.setProperty("--text-track-y", `${(this.position.y * this.textMaxY).toFixed(2)}px`);
          this.article.style.setProperty("--about-hero-track-x", `${(this.position.x * this.aboutHeroMaxX).toFixed(2)}px`);
          this.article.style.setProperty("--about-hero-track-y", `${(this.position.y * this.aboutHeroMaxY).toFixed(2)}px`);
          this.article.style.setProperty("--about-hero-counter-x", `${(this.position.x * -this.aboutCounterMaxX).toFixed(2)}px`);
          this.article.style.setProperty("--about-hero-counter-y", `${(this.position.y * -this.aboutCounterMaxY).toFixed(2)}px`);
          this.article.style.setProperty("--about-image-front-x", `${(this.imagePosition.x * this.imageFrontMaxX).toFixed(2)}px`);
          this.article.style.setProperty("--about-image-front-y", `${(this.imagePosition.y * this.imageFrontMaxY).toFixed(2)}px`);
          this.article.style.setProperty("--about-image-back-x", `${(this.imagePosition.x * -this.imageBackMaxX).toFixed(2)}px`);
          this.article.style.setProperty("--about-image-back-y", `${(this.imagePosition.y * -this.imageBackMaxY).toFixed(2)}px`);
        }
      };
    }
  });

  // src/client/splash-canvas-controller.ts
  var SplashCanvasController;
  var init_splash_canvas_controller = __esm({
    "src/client/splash-canvas-controller.ts"() {
      "use strict";
      SplashCanvasController = class {
        canvas;
        clip;
        text;
        context;
        currentProgress = 0;
        startTime = 0;
        delay = 70;
        duration = 700;
        frame = 0;
        frameFallback = 0;
        layout = null;
        started = false;
        textStyle;
        constructor() {
          this.canvas = document.getElementById("splash-canvas");
          this.clip = document.getElementById("splash-signature-clip");
          this.text = document.getElementById("splash-signature-text");
          this.context = this.canvas ? this.canvas.getContext("2d") : null;
          this.textStyle = this.text ? this.text.style : null;
        }
        /**
         * Starts the animation after required font resources are ready or a short fallback delay passes.
         *
         * @returns Nothing.
         */
        start() {
          if (!this.canvas || !this.clip || !this.text || !this.context || this.started) {
            return;
          }
          this.started = true;
          const begin = () => {
            this.resize();
            this.draw(1e-3);
            this.frame = window.requestAnimationFrame(this.animate);
          };
          if (document.fonts && document.fonts.ready) {
            void Promise.race([
              Promise.all([
                document.fonts.ready,
                document.fonts.load('136px "Meow Script"'),
                document.fonts.load('136px "Segoe Script"')
              ]),
              new Promise(function waitForFont(resolve) {
                window.setTimeout(resolve, 350);
              })
            ]).then(begin).catch(begin);
          } else {
            begin();
          }
        }
        /**
         * Stops the animation and cancels all pending frame/timer work.
         *
         * @returns Nothing.
         */
        stop() {
          this.started = false;
          this.startTime = 0;
          if (this.frame) {
            window.cancelAnimationFrame(this.frame);
            this.frame = 0;
          }
          if (this.frameFallback) {
            window.clearTimeout(this.frameFallback);
            this.frameFallback = 0;
          }
        }
        /**
         * Responds to context-dispatched events used by the splash controller.
         *
         * @param appEvent - Captured application event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          if (appEvent.type === "resize") {
            this.resize();
          }
        }
        /**
         * Advances the signature animation on each animation frame.
         *
         * @param timestamp - Animation timestamp supplied by the browser.
         * @returns Nothing.
         */
        animate = (timestamp) => {
          if (!this.started) {
            return;
          }
          if (this.frameFallback) {
            window.clearTimeout(this.frameFallback);
            this.frameFallback = 0;
          }
          if (!this.startTime) {
            this.startTime = timestamp;
          }
          this.currentProgress = Math.max(0, Math.min((timestamp - this.startTime - this.delay) / this.duration, 1));
          this.draw(this.currentProgress);
          if (this.currentProgress < 1) {
            this.frame = window.requestAnimationFrame(this.animate);
            this.frameFallback = window.setTimeout(() => {
              if (this.frame) {
                window.cancelAnimationFrame(this.frame);
                this.frame = 0;
                this.animate(performance.now());
              }
            }, 34);
          } else {
            this.frame = 0;
            this.draw(1);
          }
        };
        /**
         * Applies cubic easing to the signature progress.
         *
         * @param progress - Linear progress from `0` to `1`.
         * @returns Eased progress from `0` to `1`.
         */
        ease(progress) {
          return 1 - Math.pow(1 - progress, 3);
        }
        /**
         * Recomputes canvas dimensions and signature layout geometry.
         *
         * @returns Nothing.
         */
        resize() {
          if (!this.canvas || !this.clip || !this.text) {
            return;
          }
          const splashParent = this.canvas.parentElement;
          if (!splashParent) {
            return;
          }
          const splashRect = splashParent.getBoundingClientRect();
          const textRect = this.text.getBoundingClientRect();
          const textStyles = window.getComputedStyle(this.text);
          this.canvas.width = Math.max(320, Math.round(splashRect.width));
          this.canvas.height = Math.max(120, Math.round(splashRect.height));
          this.clip.style.width = "auto";
          this.clip.style.width = `${textRect.width.toFixed(2)}px`;
          this.layout = {
            left: (this.canvas.width - textRect.width) / 2,
            top: (this.canvas.height - textRect.height) / 2,
            width: textRect.width,
            height: textRect.height,
            inkInsetLeft: parseFloat(textStyles.paddingLeft) || 0,
            inkInsetRight: parseFloat(textStyles.paddingRight) || 0,
            clipPad: Math.max(28, textRect.height * 0.24)
          };
          this.draw(this.currentProgress);
        }
        /**
         * Draws the moving pen cue and updates signature text clipping.
         *
         * @param progress - Current animation progress from `0` to `1`.
         * @returns Nothing.
         */
        draw(progress) {
          if (!this.layout || !this.canvas || !this.clip || !this.textStyle || !this.context) {
            return;
          }
          const eased = this.ease(progress);
          const inkWidth = Math.max(0, this.layout.width - this.layout.inkInsetLeft - this.layout.inkInsetRight);
          const revealWidth = inkWidth * eased;
          const penX = this.layout.left + this.layout.inkInsetLeft + revealWidth;
          const penSwing = Math.sin(eased * Math.PI * 2.8 - 0.4);
          const penY = this.layout.top + this.layout.height * 0.46 + penSwing * this.layout.height * 0.055;
          const visibleWidth = Math.min(
            this.layout.width,
            this.layout.inkInsetLeft + revealWidth + this.layout.inkInsetRight + this.layout.clipPad
          );
          const rightInset = Math.max(0, this.layout.width - visibleWidth);
          this.clip.style.width = `${this.layout.width.toFixed(2)}px`;
          this.textStyle.clipPath = `inset(0px ${rightInset.toFixed(2)}px 0px 0px)`;
          this.textStyle.webkitClipPath = `inset(0px ${rightInset.toFixed(2)}px 0px 0px)`;
          this.textStyle.opacity = progress > 0.78 ? "1" : (0.88 + progress * 0.12).toFixed(3);
          this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this.context.save();
          this.context.globalAlpha = 0.92;
          this.context.fillStyle = "#111";
          this.context.beginPath();
          this.context.arc(penX, penY, Math.max(1.4, this.layout.height * 0.016), 0, Math.PI * 2);
          this.context.fill();
          this.context.restore();
        }
      };
    }
  });

  // src/client/states.ts
  var AppState, InteractiveState, SplashState, LandingState, ToggledState;
  var init_states = __esm({
    "src/client/states.ts"() {
      "use strict";
      init_types();
      init_hero_tracker();
      init_dom();
      init_splash_canvas_controller();
      AppState = class {
        context;
        controller;
        receivers = [];
        /**
         * Creates a state bound to the application context and page controller.
         *
         * @param context - State-machine context that owns transitions.
         * @param controller - Page controller used for DOM rendering/routing.
         */
        constructor(context, controller) {
          this.context = context;
          this.controller = controller;
        }
        /**
         * Dispatches an event to state-owned receivers.
         *
         * @param appEvent - Captured application event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          this.receivers.forEach((receiver) => {
            receiver.handleEvent(appEvent);
          });
        }
      };
      InteractiveState = class extends AppState {
        heroTracker = new HeroTracker();
        /**
         * Starts cursor tracking for interactive states.
         *
         * @returns Nothing.
         */
        enter() {
          this.heroTracker.start();
          this.receivers.push(this.heroTracker);
        }
        /**
         * Stops cursor tracking for interactive states.
         *
         * @returns Nothing.
         */
        exit() {
          this.heroTracker.stop();
          this.receivers.length = 0;
        }
        /**
         * Handles shared landing navigation actions.
         *
         * @param appEvent - Captured application event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          super.handleEvent(appEvent);
          if (appEvent.type === "click" && isElementTarget(appEvent.target) && appEvent.target.closest("#brand-home, #back-to-top")) {
            appEvent.event.preventDefault();
            if (this.kind === "toggled" /* Toggled */) {
              this.context.closeArticle();
              return;
            }
            this.controller.closeMobileMenu();
            const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
            return;
          }
          const scrollLink = appEvent.type === "click" && isElementTarget(appEvent.target) ? appEvent.target.closest("[data-scroll]") : null;
          if (scrollLink && scrollLink.dataset.scroll) {
            appEvent.event.preventDefault();
            this.controller.closeMobileMenu();
            const sectionId = scrollLink.dataset.scroll;
            if (this.kind === "toggled" /* Toggled */) {
              this.context.closeArticle();
              window.setTimeout(() => this.controller.scrollToSection(sectionId), 80);
              return;
            }
            this.controller.scrollToSection(sectionId);
            return;
          }
          this.controller.handleLandingEvent(appEvent, (view) => {
            this.context.showArticle(view);
          });
        }
      };
      SplashState = class extends AppState {
        kind = "splash" /* Splash */;
        splashCanvas = new SplashCanvasController();
        timeoutId = 0;
        /**
         * Starts the splash animation and schedules the landing transition.
         *
         * @returns Nothing.
         */
        enter() {
          this.receivers.push(this.splashCanvas);
          this.splashCanvas.start();
          this.timeoutId = window.setTimeout(() => {
            this.context.finishSplash();
          }, 900);
        }
        /**
         * Cancels pending splash work when leaving the state.
         *
         * @returns Nothing.
         */
        exit() {
          document.body.classList.add("from-splash");
          if (this.timeoutId) {
            window.clearTimeout(this.timeoutId);
            this.timeoutId = 0;
          }
          this.splashCanvas.stop();
          this.receivers.length = 0;
        }
      };
      LandingState = class extends InteractiveState {
        kind = "landing" /* Landing */;
        /**
         * Enters landing mode and closes any open article panel.
         *
         * @returns Nothing.
         */
        enter() {
          super.enter();
          document.body.classList.remove("menu-open");
          document.getElementById("menu-toggle")?.setAttribute("aria-expanded", "false");
          document.getElementById("menu-toggle")?.setAttribute("aria-label", "Open navigation menu");
          document.getElementById("mobile-menu")?.setAttribute("aria-hidden", "true");
          this.controller.markReady();
          this.controller.showBodyBackground();
          this.controller.showBanner();
          this.controller.showFooter();
          this.controller.showLeftMenu();
          this.controller.showSpacer();
          this.controller.closeArticle();
        }
      };
      ToggledState = class extends InteractiveState {
        kind = "toggled" /* Toggled */;
        view;
        /**
         * Creates an article-panel state.
         *
         * @param context - State-machine context that owns transitions.
         * @param controller - Page controller used to render panels.
         * @param view - Article view to render when entering the state.
         */
        constructor(context, controller, view) {
          super(context, controller);
          this.view = view;
        }
        /**
         * Opens the configured article view.
         *
         * @returns Nothing.
         */
        enter() {
          super.enter();
          this.controller.closeMobileMenu();
          this.controller.markReady();
          this.controller.hideBodyBackground();
          this.controller.hideBanner();
          this.controller.hideFooter();
          this.controller.hideLeftMenu();
          this.controller.hideSpacer();
          this.controller.openArticle(this.view);
        }
        /**
         * Handles article-local events and close transitions.
         *
         * @param appEvent - Captured application event.
         * @returns Nothing.
         */
        handleEvent(appEvent) {
          super.handleEvent(appEvent);
          this.controller.handleArticleEvent(appEvent, () => {
            this.context.closeArticle();
          });
        }
      };
    }
  });

  // src/client/app-context.ts
  var PAGE_COLORS, SPLASH_SEEN_KEY, AppContext;
  var init_app_context = __esm({
    "src/client/app-context.ts"() {
      "use strict";
      init_types();
      init_types();
      init_dom();
      init_guard_controller();
      init_states();
      PAGE_COLORS = ["black", "blue", "orange", "red", "white"];
      SPLASH_SEEN_KEY = "dc-splash-seen";
      AppContext = class {
        controller;
        guard = new GuardController();
        bodyRoot;
        pageRoot;
        cleanup;
        state = null;
        lastScrollY = 0;
        reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        /**
         * Creates the context and binds global event capture.
         *
         * @param controller - Page controller used by states.
         * @param pageRoot - Root page element used for global visual effects.
         */
        constructor(controller, pageRoot) {
          this.controller = controller;
          this.bodyRoot = document.body;
          this.pageRoot = pageRoot;
          this.cleanup = this.bindEventSources();
        }
        /**
         * Starts the application in the splash state.
         *
         * @returns Nothing.
         */
        start() {
          this.setupEditorialMotion();
          if (this.shouldSkipSplash()) {
            document.body.classList.add("splash-skipped");
            this.finishSplash();
            return;
          }
          this.transitionTo(new SplashState(this, this.controller));
        }
        /**
         * Leaves the splash and shows whatever the URL asks for (a panel hash or the landing page).
         *
         * @returns Nothing.
         */
        finishSplash() {
          try {
            window.sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
          } catch {
          }
          this.routeFromLocation();
        }
        /**
         * Closes the open panel. Steps back in history when the panel was opened in-app,
         * so the browser Back button and the close button stay in sync.
         *
         * @returns Nothing.
         */
        closeArticle() {
          const state = window.history.state;
          if (state && state.panel) {
            window.history.back();
            return;
          }
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
          this.showLanding();
        }
        /**
         * Stops the current state and removes global event listeners.
         *
         * @returns Nothing.
         */
        stop() {
          this.state?.exit();
          this.cleanup();
        }
        /**
         * Transitions to an article-panel state.
         *
         * @param view - Article view to render.
         * @returns Nothing.
         */
        showArticle(view, updateHistory = true) {
          const sectionHash = SECTION_HASHES[view];
          if (updateHistory && window.location.hash !== `#${sectionHash}`) {
            const state = { panel: view };
            const current = window.history.state;
            if (current && current.panel) {
              window.history.replaceState(state, "", `#${sectionHash}`);
            } else {
              window.history.pushState(state, "", `#${sectionHash}`);
            }
          }
          this.transitionTo(new ToggledState(this, this.controller, view));
        }
        /**
         * Transitions to the landing state.
         *
         * @returns Nothing.
         */
        showLanding() {
          this.transitionTo(new LandingState(this, this.controller));
        }
        /**
         * Binds all global event sources used by the context.
         *
         * @returns Cleanup callback that removes all listeners.
         */
        bindEventSources() {
          return composeCleanups(
            this.bindDocumentEvent("click"),
            this.bindDocumentEvent("contextmenu"),
            this.bindDocumentEvent("dragstart"),
            this.bindDocumentEvent("drop"),
            this.bindDocumentEvent("focusin"),
            this.bindDocumentEvent("keydown"),
            this.bindDocumentEvent("pointerdown"),
            this.bindDocumentEvent("pointerleave"),
            this.bindDocumentEvent("pointermove"),
            this.bindDocumentEvent("pointerout"),
            this.bindDocumentEvent("pointerover"),
            addListener(document, "pointermove", (event) => {
              this.updatePageColor(event.clientX);
            }),
            addListener(window, "popstate", () => {
              this.routeFromLocation();
            }),
            addListener(window, "scroll", () => {
              this.syncScrolledNavigation();
            }, { passive: true }),
            addListener(document, "focusin", (event) => {
              if (event.target instanceof Element && event.target.closest(".navigation")) {
                document.body.classList.remove("nav-hidden");
              }
            }),
            addListener(window, "resize", (event) => {
              this.dispatchEvent({ event, target: event.target, type: "resize" });
            })
          );
        }
        /**
         * Binds one document-level event and normalizes it into an `AppEvent`.
         *
         * @param type - Captured document event type.
         * @returns Cleanup callback for the listener.
         */
        bindDocumentEvent(type) {
          return addListener(document, type, (event) => {
            this.dispatchEvent({ event, target: event.target, type });
          });
        }
        /**
         * Dispatches a captured event to the guard and active state.
         *
         * @param appEvent - Captured application event.
         * @returns Nothing.
         */
        dispatchEvent(appEvent) {
          this.guard.handleEvent(appEvent);
          this.state?.handleEvent(appEvent);
        }
        /**
         * Exits the current state and enters the next state.
         *
         * @param nextState - State instance to activate.
         * @returns Nothing.
         */
        transitionTo(nextState) {
          this.state?.exit();
          this.state = nextState;
          this.state.enter();
        }
        /**
         * Updates the navigation bar for the current scroll position: a surface once
         * the page moves, hidden while scrolling down, back as soon as you scroll up.
         */
        syncScrolledNavigation() {
          const body = document.body;
          const y = Math.max(window.scrollY, 0);
          const delta = y - this.lastScrollY;
          body.classList.toggle("scrolled", y > 24);
          if (y < window.innerHeight * 1.2 && !this.reducedMotion.matches) {
            document.getElementById("banner")?.style.setProperty("--hero-scroll", `${y.toFixed(1)}px`);
          }
          if (y < 160 || delta < -6) {
            body.classList.remove("nav-hidden");
          } else if (delta > 6 && !body.classList.contains("menu-open")) {
            body.classList.add("nav-hidden");
          }
          this.lastScrollY = y;
        }
        /**
         * Underlines the navbar link of the section currently in the middle of the
         * screen, and clears it while the hero is in view.
         */
        setupSectionSpy() {
          const links = Array.from(document.querySelectorAll(".navigation .sections [data-scroll]"));
          const sections = links.map((link) => document.getElementById(link.dataset.scroll ?? "")).filter((section) => Boolean(section)).sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
          if (!sections.length || !("IntersectionObserver" in window)) {
            return;
          }
          const setActive = (id) => {
            links.forEach((link) => {
              const isActive = link.dataset.scroll === id;
              link.parentElement?.classList.toggle("active", isActive);
              if (isActive) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          };
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActive(entry.target.id);
              } else if (entry.target === sections[0] && entry.boundingClientRect.top > 0) {
                setActive(null);
              }
            });
          }, { rootMargin: "-45% 0px -50% 0px" });
          sections.forEach((section) => observer.observe(section));
        }
        /**
         * Docks a small wordmark in the navigation once the hero's last name has
         * scrolled out of view, so the name is always on screen.
         */
        setupNameDocking() {
          const name = document.querySelector(".banner .name-front");
          if (!name || !("IntersectionObserver" in window)) {
            return;
          }
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              document.body.classList.toggle("name-docked", !entry.isIntersecting && entry.boundingClientRect.top < 0);
            });
          }, { rootMargin: "-80px 0px 0px 0px" });
          observer.observe(name);
        }
        /**
         * Adds understated reveal behavior to the editorial landing sections.
         */
        setupEditorialMotion() {
          this.syncScrolledNavigation();
          this.setupNameDocking();
          this.setupSectionSpy();
          document.body.classList.add("js-ready");
          if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.querySelectorAll(".editorial [data-reveal], .editorial section").forEach((element) => {
              element.classList.add("is-revealed");
            });
            return;
          }
          const targets = document.querySelectorAll(".editorial section, .project-feature, .service-preview-row");
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer.unobserve(entry.target);
              }
            });
          }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
          targets.forEach((target) => {
            target.classList.add("reveal-ready");
            observer.observe(target);
          });
        }
        /**
         * Maps the pointer position across the viewport to one of the page color bands.
         *
         * @param clientX - Horizontal pointer coordinate in viewport pixels.
         * @returns Nothing.
         */
        /**
         * Opens the panel named in the URL hash, or the landing page when there is none.
         *
         * @returns Nothing.
         */
        routeFromLocation() {
          const hash = window.location.hash.replace("#", "");
          const view = this.resolveSectionHash(hash);
          if (view) {
            this.showArticle(view, false);
            return;
          }
          this.showLanding();
        }
        /**
         * Skips the splash on repeat visits in the same session, for deep links and
         * for visitors who prefer reduced motion.
         *
         * @returns `true` when the splash should not play.
         */
        shouldSkipSplash() {
          let seen = false;
          try {
            seen = window.sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
          } catch {
            seen = false;
          }
          const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const hasDeepLink = Boolean(this.resolveSectionHash(window.location.hash.replace("#", "")));
          return seen || prefersReducedMotion || hasDeepLink;
        }
        /**
         * Maps public section hashes to internal article views.
         */
        resolveSectionHash(hash) {
          if (isArticleView(hash)) {
            return hash;
          }
          const entries = Object.entries(SECTION_HASHES);
          return entries.find(([, sectionHash]) => sectionHash === hash)?.[0] ?? null;
        }
        updatePageColor(clientX) {
          const windowWidth = Math.max(window.innerWidth, 1);
          const regionWidth = windowWidth / PAGE_COLORS.length;
          const rawIndex = Math.floor(clientX / regionWidth);
          const index = Math.max(0, Math.min(rawIndex, PAGE_COLORS.length - 1));
          const selectedColor = PAGE_COLORS[index];
          PAGE_COLORS.forEach((color) => {
            if (color !== selectedColor && this.pageRoot.classList.contains(color)) {
              this.pageRoot.classList.remove(color);
            }
            if (color !== selectedColor && this.bodyRoot.classList.contains(color)) {
              this.bodyRoot.classList.remove(color);
            }
          });
          this.pageRoot.classList.add(selectedColor);
          this.bodyRoot.classList.add(selectedColor);
        }
      };
    }
  });

  // src/client/local-clock.ts
  var LocalClock;
  var init_local_clock = __esm({
    "src/client/local-clock.ts"() {
      "use strict";
      LocalClock = class {
        element;
        timeZone = "America/Denver";
        timer = 0;
        constructor(elementId = "hero-clock") {
          this.element = document.getElementById(elementId);
        }
        /**
         * Renders the time now and then on every minute boundary.
         *
         * @returns Nothing.
         */
        start() {
          if (!this.element) {
            return;
          }
          this.render();
          const msToNextMinute = 6e4 - Date.now() % 6e4;
          window.setTimeout(() => {
            this.render();
            this.timer = window.setInterval(() => this.render(), 6e4);
          }, msToNextMinute);
        }
        /**
         * Stops the minute ticker.
         *
         * @returns Nothing.
         */
        stop() {
          window.clearInterval(this.timer);
        }
        render() {
          if (!this.element) {
            return;
          }
          const now = /* @__PURE__ */ new Date();
          const time = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            timeZone: this.timeZone,
            timeZoneName: "short"
          }).format(now);
          this.element.textContent = time;
          this.element.dateTime = now.toISOString();
        }
      };
    }
  });

  // src/client/page-controller.ts
  function closeButton(label) {
    return `<button class="button close" id="close" type="button" aria-label="Close ${label} panel">${CLOSE_ICON}</button>`;
  }
  var SOCIAL_PROFILES, CONTACT_EMAIL, CLOSE_ICON, ARROW_ICON, PLUS_ICON, COPY_ICON, PageController;
  var init_page_controller = __esm({
    "src/client/page-controller.ts"() {
      "use strict";
      init_types();
      init_dom();
      SOCIAL_PROFILES = [
        {
          name: "LinkedIn",
          handle: "",
          url: "",
          icon: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/>'
        },
        {
          name: "GitHub",
          handle: "github.com/DaJourJChristophe",
          url: "https://github.com/DaJourJChristophe",
          icon: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>'
        },
        {
          name: "Instagram",
          handle: "",
          url: "",
          icon: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.1c2.6 0 2.9 0 3.9.06 2.6.12 3.8 1.36 3.94 3.94.05 1 .06 1.3.06 3.9s0 2.9-.06 3.9c-.12 2.58-1.33 3.82-3.94 3.94-1 .05-1.3.06-3.9.06s-2.9 0-3.9-.06c-2.62-.12-3.82-1.37-3.94-3.94C4.1 14.9 4.1 14.6 4.1 12s0-2.9.06-3.9C4.28 5.52 5.5 4.28 8.1 4.16c1-.05 1.3-.06 3.9-.06zM12 2.4c-2.6 0-2.93 0-3.96.06-3.5.16-5.42 2.1-5.58 5.58C2.4 9.07 2.4 9.4 2.4 12s0 2.93.06 3.96c.16 3.48 2.1 5.42 5.58 5.58 1.03.05 1.36.06 3.96.06s2.93 0 3.96-.06c3.47-.16 5.43-2.1 5.58-5.58.05-1.03.06-1.36.06-3.96s0-2.93-.06-3.96c-.16-3.47-2.1-5.42-5.58-5.58C14.93 2.4 14.6 2.4 12 2.4z"/>'
        },
        {
          name: "Facebook",
          handle: "",
          url: "",
          icon: '<path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20 20 0 0 0 14.3 4.3c-2.24 0-3.78 1.37-3.78 3.88v2.32H8v3h2.52V21z"/>'
        }
      ];
      CONTACT_EMAIL = "contact@dajourchristophe.com";
      CLOSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      ARROW_ICON = '<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      PLUS_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      COPY_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      PageController = class {
        elements;
        returnFocus = null;
        copyResetId = 0;
        /**
         * Creates a controller for the resolved page shell.
         *
         * @param elements - Required DOM handles for the page shell.
         */
        constructor(elements) {
          this.elements = elements;
        }
        /**
         * Closes the article panel, clears active navigation state and returns focus
         * to the control that opened the panel.
         *
         * @returns Nothing.
         */
        closeArticle() {
          const wasOpen = this.elements.articleTarget.classList.contains("open");
          this.clearActiveButtons();
          this.elements.articleTarget.classList.remove("open");
          if (wasOpen && this.returnFocus && document.contains(this.returnFocus)) {
            this.returnFocus.focus({ preventScroll: true });
          }
          this.returnFocus = null;
        }
        /**
         * Hides the shared body background treatment while a toggled panel is active.
         *
         * @returns Nothing.
         */
        hideBodyBackground() {
          document.body.classList.add("hide");
        }
        /**
         * Hides the landing banner while a toggled panel is active.
         *
         * @returns Nothing.
         */
        hideBanner() {
          this.elements.bannerElement.classList.add("hide");
        }
        /**
         * Hides the left summary rail while a toggled panel is active.
         *
         * @returns Nothing.
         */
        hideLeftMenu() {
          this.elements.leftMenuElement.classList.add("hide");
        }
        /**
         * Hides the landing footer while a toggled panel is active.
         *
         * @returns Nothing.
         */
        hideFooter() {
          this.elements.footerElement.classList.add("hide");
        }
        /**
         * Hides the landing spacer while a toggled panel is active.
         *
         * @returns Nothing.
         */
        hideSpacer() {
          this.elements.spacerElement.classList.add("hide");
        }
        /**
         * Marks the page as ready so the splash overlay fades out and entrance animations run.
         *
         * @returns Nothing.
         */
        markReady() {
          document.body.classList.add("is-ready");
        }
        /**
         * Renders and opens one article panel, then moves focus into it.
         *
         * @param view - Article view to render.
         * @returns Nothing.
         */
        openArticle(view) {
          const active = document.activeElement;
          if (!this.elements.articleTarget.classList.contains("open") && active instanceof HTMLElement && active !== document.body) {
            this.returnFocus = active;
          }
          this.renderView(view);
          this.clearActiveButtons();
          const activeButton = this.getActiveButton(view);
          if (activeButton && activeButton.parentElement && activeButton.closest(".navigation")) {
            activeButton.parentElement.classList.add("active");
            activeButton.setAttribute("aria-current", "page");
          }
          this.elements.articleTarget.scrollTop = 0;
          this.elements.articleTarget.classList.add("open");
          const closeControl = this.elements.articleTarget.querySelector("#close");
          if (closeControl) {
            closeControl.focus({ preventScroll: true });
          }
        }
        /**
         * Restores the landing banner when returning to the base state.
         *
         * @returns Nothing.
         */
        showBanner() {
          this.elements.bannerElement.classList.remove("hide");
        }
        /**
         * Restores the left summary rail on the landing state.
         *
         * @returns Nothing.
         */
        showLeftMenu() {
          this.elements.leftMenuElement.classList.remove("hide");
        }
        /**
         * Restores the landing footer on the base state.
         *
         * @returns Nothing.
         */
        showFooter() {
          this.elements.footerElement.classList.remove("hide");
        }
        /**
         * Restores the landing spacer on the base state.
         *
         * @returns Nothing.
         */
        showSpacer() {
          this.elements.spacerElement.classList.remove("hide");
        }
        /**
         * Restores the shared body background treatment on the landing state.
         *
         * @returns Nothing.
         */
        showBodyBackground() {
          document.body.classList.remove("hide");
        }
        /**
         * Scrolls to a page section, gives it focus for keyboard and screen-reader
         * users, and records it in the address bar so the position can be shared.
         *
         * @param sectionId - Id of the target section (`work`, `expertise`, ...).
         * @returns Nothing.
         */
        scrollToSection(sectionId) {
          const section = document.getElementById(sectionId);
          if (!section) {
            return;
          }
          const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          section.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
          section.focus({ preventScroll: true });
          window.history.replaceState(null, "", `#${sectionId}`);
        }
        /**
         * Closes the phone/tablet menu and resets its toggle.
         *
         * @param restoreFocus - Move focus back to the toggle (used for Escape).
         * @returns Nothing.
         */
        closeMobileMenu(restoreFocus = false) {
          if (!document.body.classList.contains("menu-open")) {
            return;
          }
          document.body.classList.remove("menu-open");
          const toggle = document.getElementById("menu-toggle");
          toggle?.setAttribute("aria-expanded", "false");
          toggle?.setAttribute("aria-label", "Open navigation menu");
          document.getElementById("mobile-menu")?.setAttribute("aria-hidden", "true");
          if (restoreFocus) {
            toggle?.focus();
          }
        }
        /**
         * Routes landing and navigation clicks to the view they open.
         *
         * @param appEvent - Context-dispatched click event.
         * @param onOpen - Callback that opens an article view.
         * @returns Nothing.
         */
        handleLandingEvent(appEvent, onOpen) {
          if (appEvent.type === "keydown") {
            const keyboardEvent = appEvent.event;
            if (keyboardEvent.key === "Escape" && document.body.classList.contains("menu-open")) {
              keyboardEvent.preventDefault();
              this.closeMobileMenu(true);
            }
            return;
          }
          if (appEvent.type !== "click") {
            return;
          }
          if (isElementTarget(appEvent.target)) {
            const menuToggle = appEvent.target.closest("#menu-toggle");
            if (menuToggle) {
              appEvent.event.preventDefault();
              const isOpen = document.body.classList.toggle("menu-open");
              menuToggle.setAttribute("aria-expanded", String(isOpen));
              menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
              document.getElementById("mobile-menu")?.setAttribute("aria-hidden", String(!isOpen));
              if (isOpen) {
                window.setTimeout(() => {
                  document.querySelector(".mobile-menu-list button")?.focus();
                }, 180);
              }
              return;
            }
            if (appEvent.target.closest("#mobile-menu [data-view]")) {
              this.closeMobileMenu();
            }
          }
          const view = this.resolveTriggerView(appEvent.target);
          if (view) {
            appEvent.event.preventDefault();
            onOpen(view);
          }
        }
        /**
         * Handles clicks and keys inside rendered article panels.
         *
         * @param appEvent - Context-dispatched event.
         * @param onClose - Callback invoked when the panel should close.
         * @returns Nothing.
         */
        handleArticleEvent(appEvent, onClose) {
          if (appEvent.type === "keydown") {
            const keyboardEvent = appEvent.event;
            if (keyboardEvent.key === "Escape") {
              keyboardEvent.preventDefault();
              onClose();
              return;
            }
            if (keyboardEvent.key === "Tab") {
              const focusable = Array.from(
                this.elements.articleTarget.querySelectorAll(
                  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
              ).filter((element) => !element.hidden && element.getAttribute("aria-hidden") !== "true");
              if (focusable.length) {
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (keyboardEvent.shiftKey && document.activeElement === first) {
                  keyboardEvent.preventDefault();
                  last.focus();
                } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
                  keyboardEvent.preventDefault();
                  first.focus();
                }
              }
            }
            return;
          }
          if (appEvent.type !== "click" || !isElementTarget(appEvent.target)) {
            return;
          }
          if (appEvent.target.closest("#close")) {
            appEvent.event.preventDefault();
            onClose();
            return;
          }
          const copyButton = appEvent.target.closest("#copy-email");
          if (copyButton) {
            appEvent.event.preventDefault();
            this.copyEmail(copyButton);
            return;
          }
          const serviceToggle = appEvent.target.closest(".service-toggle");
          if (serviceToggle) {
            appEvent.event.preventDefault();
            this.toggleService(serviceToggle);
          }
        }
        /**
         * Resolves which article view a clicked element asks to open.
         * Supports the static navigation buttons and any element with `data-view`.
         *
         * @param target - Click target.
         * @returns The requested view, or `null` when the click is not a trigger.
         */
        resolveTriggerView(target) {
          const { elements } = this;
          if (hitsElement(target, elements.openCtaButton) || hitsElement(target, elements.experienceButton)) {
            return "experience";
          }
          if (hitsElement(target, elements.workWithMeButton)) {
            return "contact";
          }
          if (hitsElement(target, elements.servicesButton)) {
            return "services";
          }
          if (hitsElement(target, elements.aboutMeButton)) {
            return "about-me";
          }
          if (hitsElement(target, elements.socialMediaButton)) {
            return "social-media";
          }
          if (hitsElement(target, elements.termsButton)) {
            return "terms";
          }
          if (hitsElement(target, elements.privacyButton)) {
            return "privacy";
          }
          if (isElementTarget(target)) {
            const trigger = target.closest("[data-view], #get-in-touch-cta, #services-contact-cta");
            if (trigger) {
              const requested = trigger.dataset.view ?? "contact";
              return isArticleView(requested) ? requested : null;
            }
          }
          return null;
        }
        /**
         * Copies the contact email and shows a short confirmation on the button.
         *
         * @param button - Copy button that was activated.
         * @returns Nothing.
         */
        copyEmail(button) {
          const label = button.querySelector(".label");
          const showCopied = () => {
            button.classList.add("copied");
            if (label) {
              label.textContent = "Copied";
            }
            window.clearTimeout(this.copyResetId);
            this.copyResetId = window.setTimeout(() => {
              button.classList.remove("copied");
              if (label) {
                label.textContent = "Copy";
              }
            }, 2e3);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(CONTACT_EMAIL).then(showCopied).catch(() => {
              this.copyEmailFallback(button, showCopied);
            });
            return;
          }
          this.copyEmailFallback(button, showCopied);
        }
        /**
         * Provides a clipboard fallback for browsers that do not expose the async Clipboard API.
         */
        copyEmailFallback(button, showCopied) {
          const input = document.createElement("textarea");
          input.value = CONTACT_EMAIL;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          try {
            if (document.execCommand("copy")) {
              showCopied();
            }
          } finally {
            input.remove();
            button.focus();
          }
        }
        /**
         * Expands or collapses one service row.
         *
         * @param toggle - Service row button.
         * @returns Nothing.
         */
        toggleService(toggle) {
          const expanded = toggle.getAttribute("aria-expanded") === "true";
          const detailId = toggle.getAttribute("aria-controls");
          const detail = detailId ? document.getElementById(detailId) : null;
          toggle.setAttribute("aria-expanded", String(!expanded));
          if (detail) {
            detail.hidden = expanded;
          }
        }
        /**
         * Removes active styling from all navigation buttons.
         *
         * @returns Nothing.
         */
        clearActiveButtons() {
          this.elements.navigationButtons.forEach((button) => {
            button.removeAttribute("aria-current");
            const parent = button.parentElement;
            if (parent && parent.classList.contains("active")) {
              parent.classList.remove("active");
            }
          });
        }
        /**
         * Resolves the navigation button associated with an article view.
         *
         * @param view - Article view to map to navigation.
         * @returns Matching navigation button when one exists; otherwise `null`.
         */
        getActiveButton(view) {
          switch (view) {
            case "about-me":
              return this.elements.aboutMeButton;
            case "experience":
              return this.elements.experienceButton;
            case "services":
              return this.elements.servicesButton;
            case "social-media":
              return this.elements.socialMediaButton;
            default:
              return null;
          }
        }
        /**
         * Dispatches a view name to its specific render function.
         *
         * @param view - Article view to render.
         * @returns Nothing.
         */
        renderView(view) {
          switch (view) {
            case "about-me":
              this.renderAboutMeSection();
              return;
            case "contact":
              this.renderContactSection();
              return;
            case "experience":
              this.renderExperienceSection();
              return;
            case "privacy":
              this.renderLegalSection("privacy");
              return;
            case "services":
              this.renderServicesSection();
              return;
            case "social-media":
              this.renderSocialMediaSection();
              return;
            case "terms":
              this.renderLegalSection("terms");
              return;
          }
        }
        /**
         * Renders the contact article markup.
         *
         * @returns Nothing.
         */
        renderContactSection() {
          this.elements.articleTarget.innerHTML = `
<section class="section contact" role="dialog" aria-modal="true" aria-labelledby="contact-title">
${closeButton("contact")}
<header class="section-head">
  <h2 class="title" id="contact-title">Let's build <em>something</em>.</h2>
  <p class="lede">I'm always open to meaningful projects and technical challenges that create real-world impact.</p>
</header>
<div class="email-card">
  <span class="meta">Email</span>
  <div class="email-line">
    <a class="email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
    <button class="copy-button" id="copy-email" type="button" aria-label="Copy email address">${COPY_ICON}<span class="label" aria-live="polite">Copy</span></button>
  </div>
</div>
<div class="detail-grid">
  <div class="column">
    <span class="meta">What to include</span>
    <ul class="bullet-list">
      <li class="bullet-item">A short overview of what you're working on and the problem you're solving.</li>
      <li class="bullet-item">The project or goal, and what stage you're at.</li>
      <li class="bullet-item">The kind of support you're looking for.</li>
      <li class="bullet-item">Any relevant details, timelines or constraints.</li>
    </ul>
  </div>
  <div class="column">
    <span class="meta">What to expect</span>
    <ul class="expect-list">
      <li class="expect-item">
        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
        <div><strong>Response time</strong><p>I aim to respond within 3\u20135 business days.</p></div>
      </li>
      <li class="expect-item">
        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>
        <div><strong>Project fit</strong><p>I focus on technically ambitious, high-impact work.</p></div>
      </li>
      <li class="expect-item">
        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 11l3 3 7-7M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <div><strong>Collaboration</strong><p>Clear communication, high standards and great execution.</p></div>
      </li>
    </ul>
  </div>
</div>
</section>
`;
        }
        /**
         * Renders the about-me article markup.
         *
         * @returns Nothing.
         */
        renderAboutMeSection() {
          this.elements.articleTarget.innerHTML = `
<section class="section about-me" role="dialog" aria-modal="true" aria-labelledby="about-title">
${closeButton("about me")}
<div class="about-grid">
  <div class="copy">
    <h2 class="title" id="about-title">Hey, I'm Da'Jour.</h2>
    <p class="subtitle">Engineering intelligence from first principles.</p>
    <div class="text">
      <p>I engineer adaptive systems that learn, evolve and perform under real-world constraints. My work combines deep technical rigour with first-principles thinking, building intelligence from the ground up, not from assumptions.</p>
      <p>Before my military service, I worked as a <strong>software engineer at Drexel University</strong> in Philadelphia, designing and building software systems in production. I then enlisted in the <strong>United States Air Force</strong> and served for more than eight years.</p>
      <p>Back in civilian life, I turned that experience into a new chapter, using <strong>more than a decade of software design and engineering</strong> to move into data science. Today my work focuses on <strong>experimental, low-latency, end-to-end meta-learning architectures</strong>: adaptive systems that run efficiently in dynamic environments.</p>
    </div>
    <ul class="facts" aria-label="Background">
      <li><strong>10+</strong><span>Years in software</span></li>
      <li><strong>8+</strong><span>Years US Air Force</span></li>
      <li><strong>C++ / Python</strong><span>Core languages</span></li>
    </ul>
    <button class="btn btn-primary" id="get-in-touch-cta" type="button" data-view="contact"><span>Let's build together</span>${ARROW_ICON}</button>
  </div>
  <div class="media">
    <figure class="photo"><picture><source type="image/webp" srcset="./assets/img/about.webp"><img src="./assets/img/about.jpg" alt="Da'Jour J. Christophe standing outdoors" width="374" height="474" loading="lazy" decoding="async"></picture></figure>
    <blockquote class="quote">
      <p>"I don't follow systems. I design them."</p>
      <cite>Da'Jour J. Christophe</cite>
    </blockquote>
  </div>
</div>
</section>
`;
        }
        /**
         * Renders the services article markup with expandable service rows.
         *
         * @returns Nothing.
         */
        renderServicesSection() {
          const services = [
            {
              id: "system-design",
              name: "System design",
              desc: "Designing scalable distributed systems with a focus on reliability, efficiency and long-term adaptability.",
              points: ["Architecture reviews and technical roadmaps", "Distributed services, queues and schedulers", "Reliability, observability and scaling plans"]
            },
            {
              id: "machine-learning",
              name: "Machine learning",
              desc: "Building and deploying models that extract signals from complex data and improve with real-world feedback.",
              points: ["Model design, training and evaluation", "Production ML pipelines and deployment", "Feedback loops that keep models improving"]
            },
            {
              id: "performance-engineering",
              name: "Performance engineering",
              desc: "Optimising critical paths, reducing latency and pushing systems to their theoretical limits.",
              points: ["Profiling and latency work in C++ and Python", "Vector search and data-intensive workloads", "Benchmarks against clear performance targets"]
            }
          ];
          const rows = services.map((service) => `
    <li class="service">
      <button class="service-toggle" type="button" aria-expanded="false" aria-controls="service-${service.id}" aria-label="Learn more about ${service.name}">
        <span class="name">${service.name}</span>
        <span class="desc">${service.desc}<span class="learn-more">Learn more</span></span>
        <span class="icon">${PLUS_ICON}</span>
      </button>
      <div class="service-detail" id="service-${service.id}" hidden>
        <ul>${service.points.map((point) => `<li>${point}</li>`).join("")}</ul>
        <button class="btn btn-ghost" type="button" data-view="contact"><span>Discuss a project</span>${ARROW_ICON}</button>
      </div>
    </li>`).join("");
          this.elements.articleTarget.innerHTML = `
<section class="section services" role="dialog" aria-modal="true" aria-labelledby="services-title">
${closeButton("services")}
<header class="section-head">
  <div class="head-grid">
    <h2 class="title" id="services-title">Technical disciplines.<br>Real-world <em>impact</em>.</h2>
    <p class="lede">I work at the intersection of data, algorithms and performance to build intelligent, scalable systems designed for the long term.</p>
  </div>
</header>
<ul class="service-list">${rows}
</ul>
<div class="cta-band">
  <p>Clear thinking. Complex systems. Measurable results.</p>
  <button class="btn" id="services-contact-cta" type="button" data-view="contact"><span>Let's build something</span>${ARROW_ICON}</button>
</div>
</section>
`;
        }
        /**
         * Renders the social-media article markup. Only profiles with a URL are shown.
         *
         * @returns Nothing.
         */
        renderSocialMediaSection() {
          const cards = SOCIAL_PROFILES.filter((profile) => profile.url).map((profile) => `
    <li>
      <a class="social-link" href="${profile.url}" target="_blank" rel="noopener noreferrer" aria-label="${profile.name} profile (opens in a new tab)">
        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${profile.icon}</svg></span>
        <span><span class="name">${profile.name}</span><span class="handle">${profile.handle}</span></span>
        <svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </li>`).join("");
          this.elements.articleTarget.innerHTML = `
<section class="section social-media" role="dialog" aria-modal="true" aria-labelledby="social-title">
${closeButton("social media")}
<header class="section-head">
  <h2 class="title" id="social-title">Connect <em>with me</em>.</h2>
  <p class="lede">A few places I share ideas, build in public and connect with the community.</p>
</header>
<ul class="social-grid">${cards}
    <li>
      <a class="social-link" href="mailto:${CONTACT_EMAIL}" aria-label="Email ${CONTACT_EMAIL}">
        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>
        <span><span class="name">Email</span><span class="handle">${CONTACT_EMAIL}</span></span>
        <svg class="arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    </li>
</ul>
</section>
`;
        }
        /**
         * Renders the project spotlight/experience article markup.
         *
         * @returns Nothing.
         */
        renderExperienceSection() {
          this.elements.articleTarget.innerHTML = `
<section class="section experience" role="dialog" aria-modal="true" aria-labelledby="experience-title">
${closeButton("experience")}
<header class="section-head">
  <span class="eyebrow">Case study</span>
</header>
<article class="case">
  <figure class="visual">
    <picture><source type="image/webp" srcset="./assets/img/bikes-640.webp 640w, ./assets/img/bikes.webp 1000w" sizes="(min-width: 62rem) 50vw, 100vw"><img src="./assets/img/bikes.jpg" alt="Rows of docked bicycles in the Philadelphia bike share network" width="1000" height="750" loading="lazy" decoding="async"></picture>
    <figcaption>Philadelphia, 2026</figcaption>
  </figure>
  <div class="copy">
    <h2 class="name" id="experience-title">Cycle Philly</h2>
    <h3 class="subhero">An exploration of Philadelphia's bike share network</h3>
    <p class="text">A data-driven exploration of Philadelphia's bike share ecosystem. I analysed usage patterns, station performance and infrastructure gaps to uncover insights that can drive smarter expansion and improve the rider experience.</p>
    <p class="text">The result is an interactive system that turns complex mobility data into clear, actionable decisions for a more connected city.</p>
    <ul class="tags" aria-label="Focus areas"><li>Data analysis</li><li>Urban mobility</li><li>Visualisation</li></ul>
    <div class="actions">
      <button class="btn btn-primary" type="button" data-view="contact"><span>Discuss a similar project</span>${ARROW_ICON}</button>
    </div>
  </div>
</article>
<section class="experience-timeline" aria-labelledby="career-title">
  <header class="timeline-head">
    <span class="meta">Experience</span>
    <h3 class="title" id="career-title">A decade of systems thinking.</h3>
  </header>
  <ol class="timeline-list">
    <li class="timeline-item">
      <div><strong>United States Air Force</strong><span>Enlisted service, 8+ years</span></div>
      <p>Built discipline, technical judgment and the ability to operate in demanding, real-world environments.</p>
    </li>
    <li class="timeline-item">
      <div><strong>Drexel University</strong><span>Software Engineer</span></div>
      <p>Designed and built software systems in production before moving into advanced machine learning work.</p>
    </li>
  </ol>
</section>
</section>
`;
        }
        /**
         * Renders a legal article panel.
         *
         * @param kind - Legal document to render.
         * @returns Nothing.
         */
        renderLegalSection(kind) {
          const isTerms = kind === "terms";
          const title = isTerms ? "Terms of Service" : "Privacy Policy";
          const updated = "Last updated: April 8, 2026";
          const intro = isTerms ? "These terms govern use of this site, project inquiries, and any collaboration that may follow. They are written to set expectations clearly and keep communication straightforward." : "This policy explains what information may be collected through this site, how it is used, and the principles that guide how contact and inquiry information is handled.";
          const blocks = isTerms ? [
            ["Use of this site", "This site is intended to present professional work, services, and ways to get in touch."],
            ["Project inquiries", "Submitting a message or inquiry does not create a client relationship, partnership, or guarantee of availability."],
            ["Intellectual property", "Unless otherwise noted, the content, writing, visuals, and project materials presented here remain the property of their respective owner."],
            ["No warranty", "This site and its contents are provided as-is for general information."]
          ] : [
            ["Information you provide", "If you choose to make contact, information such as your name, email address, organization, and message details may be received solely for the purpose of reviewing and responding to your inquiry."],
            ["How information is used", "Contact information is used to reply to inquiries, evaluate project fit, and continue relevant conversations."],
            ["Retention and security", "Reasonable care is taken to handle inquiry information responsibly and retain it only as long as needed."],
            ["Third-party services", "External links and embedded services may have their own privacy practices."]
          ];
          this.elements.articleTarget.innerHTML = `
<section class="section legal" role="dialog" aria-modal="true" aria-labelledby="legal-title">
${closeButton(title)}
<header class="section-head">
  <h2 class="title" id="legal-title">${title}</h2>
  <span class="updated">${updated}</span>
  <p class="lede">${intro}</p>
</header>
<div class="content">
  ${blocks.map(([heading, body]) => `<div class="legal-block"><h3>${heading}</h3><p>${body}</p></div>`).join("")}
</div>
<p class="footer-note">For questions about these policies, email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
</section>
`;
        }
      };
    }
  });

  // src/client/index.ts
  var require_index = __commonJS({
    "src/client/index.ts"() {
      init_dom();
      init_app_context();
      init_guard_controller();
      init_local_clock();
      init_page_controller();
      init_splash_canvas_controller();
      function resetScrollPosition() {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      resetScrollPosition();
      addListener(window, "pageshow", () => {
        resetScrollPosition();
      });
      var elements = resolveElements();
      if (!elements) {
        const guard = new GuardController();
        composeCleanups(
          addListener(document, "contextmenu", (event) => {
            guard.handleEvent({ event, target: event.target, type: "contextmenu" });
          }),
          addListener(document, "dragstart", (event) => {
            guard.handleEvent({ event, target: event.target, type: "dragstart" });
          }),
          addListener(document, "drop", (event) => {
            guard.handleEvent({ event, target: event.target, type: "drop" });
          })
        );
        const splashCanvas = new SplashCanvasController();
        splashCanvas.start();
        addListener(window, "resize", (event) => {
          splashCanvas.handleEvent({ event, target: event.target, type: "resize" });
        });
      } else {
        const controller = new PageController(elements);
        const app = new AppContext(controller, elements.pageRoot);
        app.start();
        new LocalClock().start();
      }
    }
  });
  require_index();
})();
