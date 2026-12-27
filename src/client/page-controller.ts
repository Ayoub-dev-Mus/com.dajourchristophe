import type { AppElements, AppEvent, ArticleView } from './types';
import { isArticleView } from './types';
import { hitsElement, isElementTarget } from './dom';

/**
 * Public profiles shown in the Social panel. A profile is only rendered when it
 * has a URL, so a missing handle never produces a link to a generic homepage.
 */
const SOCIAL_PROFILES: ReadonlyArray<{ name: string; handle: string; url: string; icon: string }> = [
  {
    name: 'LinkedIn',
    handle: '',
    url: '',
    icon: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/>'
  },
  {
    name: 'GitHub',
    handle: 'github.com/DaJourJChristophe',
    url: 'https://github.com/DaJourJChristophe',
    icon: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>'
  },
  {
    name: 'Instagram',
    handle: '',
    url: '',
    icon: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.1c2.6 0 2.9 0 3.9.06 2.6.12 3.8 1.36 3.94 3.94.05 1 .06 1.3.06 3.9s0 2.9-.06 3.9c-.12 2.58-1.33 3.82-3.94 3.94-1 .05-1.3.06-3.9.06s-2.9 0-3.9-.06c-2.62-.12-3.82-1.37-3.94-3.94C4.1 14.9 4.1 14.6 4.1 12s0-2.9.06-3.9C4.28 5.52 5.5 4.28 8.1 4.16c1-.05 1.3-.06 3.9-.06zM12 2.4c-2.6 0-2.93 0-3.96.06-3.5.16-5.42 2.1-5.58 5.58C2.4 9.07 2.4 9.4 2.4 12s0 2.93.06 3.96c.16 3.48 2.1 5.42 5.58 5.58 1.03.05 1.36.06 3.96.06s2.93 0 3.96-.06c3.47-.16 5.43-2.1 5.58-5.58.05-1.03.06-1.36.06-3.96s0-2.93-.06-3.96c-.16-3.47-2.1-5.42-5.58-5.58C14.93 2.4 14.6 2.4 12 2.4z"/>'
  },
  {
    name: 'Facebook',
    handle: '',
    url: '',
    icon: '<path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A20 20 0 0 0 14.3 4.3c-2.24 0-3.78 1.37-3.78 3.88v2.32H8v3h2.52V21z"/>'
  }
];

const CONTACT_EMAIL = 'contact@dajourchristophe.com';

const CLOSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ARROW_ICON = '<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const EXTERNAL_ICON = '<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLUS_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const COPY_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

/**
 * Builds the shared close button rendered at the top of every panel.
 *
 * @param label - Panel name used in the accessible label.
 * @returns Close button markup.
 */
function closeButton(label: string): string {
  return `<button class="button close" id="close" type="button" aria-label="Close ${label} panel">${CLOSE_ICON}</button>`;
}

/**
 * Owns article rendering and high-level click routing for the static page shell.
 */
export class PageController {
  private readonly elements: AppElements;
  private returnFocus: HTMLElement | null = null;
  private copyResetId = 0;

  /**
   * Creates a controller for the resolved page shell.
   *
   * @param elements - Required DOM handles for the page shell.
   */
  constructor(elements: AppElements) {
    this.elements = elements;
  }

  /**
   * Closes the article panel, clears active navigation state and returns focus
   * to the control that opened the panel.
   *
   * @returns Nothing.
   */
  public closeArticle(): void {
    this.clearActiveButtons();
    this.elements.articleTarget.classList.remove('open');
  }

  /**
   * Hides the shared body background treatment while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideBodyBackground(): void {
    document.body.classList.add('hide');
  }

  /**
   * Hides the landing banner while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideBanner(): void {
    this.elements.bannerElement.classList.add('hide');
  }

  /**
   * Hides the left summary rail while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideLeftMenu(): void {
    this.elements.leftMenuElement.classList.add('hide');
  }

  /**
   * Hides the landing footer while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideFooter(): void {
    this.elements.footerElement.classList.add('hide');
  }

  /**
   * Hides the landing spacer while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideSpacer(): void {
    this.elements.spacerElement.classList.add('hide');
  }

  /**
   * Hides the shared body background treatment while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideBodyBackground(): void {
    document.body.classList.add('hide');
  }

  /**
   * Hides the landing banner while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideBanner(): void {
    this.elements.bannerElement.classList.add('hide');
  }

  /**
   * Hides the left summary rail while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideLeftMenu(): void {
    this.elements.leftMenuElement.classList.add('hide');
  }

  /**
   * Hides the landing footer while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideFooter(): void {
    this.elements.footerElement.classList.add('hide');
  }

  /**
   * Hides the landing spacer while a toggled panel is active.
   *
   * @returns Nothing.
   */
  public hideSpacer(): void {
    this.elements.spacerElement.classList.add('hide');
  }

  /**
   * Marks the page as ready so the splash overlay fades out and entrance animations run.
   *
   * @returns Nothing.
   */
  public markReady(): void {
    document.body.classList.add('is-ready');
  }

  /**
   * Renders and opens one article panel, then moves focus into it.
   *
   * @param view - Article view to render.
   * @returns Nothing.
   */
  public openArticle(view: ArticleView): void {
    this.renderView(view);
    this.clearActiveButtons();

    const activeButton = this.getActiveButton(view);

    if (activeButton && activeButton.parentElement) {
      activeButton.parentElement.classList.add('active');
    }

    this.elements.articleTarget.classList.add('open');
  }

  /**
   * Restores the landing banner when returning to the base state.
   *
   * @returns Nothing.
   */
  public showBanner(): void {
    this.elements.bannerElement.classList.remove('hide');
  }

  /**
   * Restores the left summary rail on the landing state.
   *
   * @returns Nothing.
   */
  public showLeftMenu(): void {
    this.elements.leftMenuElement.classList.remove('hide');
  }

  /**
   * Restores the landing footer on the base state.
   *
   * @returns Nothing.
   */
  public showFooter(): void {
    this.elements.footerElement.classList.remove('hide');
  }

  /**
   * Restores the landing spacer on the base state.
   *
   * @returns Nothing.
   */
  public showSpacer(): void {
    this.elements.spacerElement.classList.remove('hide');
  }

  /**
   * Restores the shared body background treatment on the landing state.
   *
   * @returns Nothing.
   */
  public showBodyBackground(): void {
    document.body.classList.remove('hide');
  }

  /**
   * Restores the landing banner when returning to the base state.
   *
   * @returns Nothing.
   */
  public showBanner(): void {
    this.elements.bannerElement.classList.remove('hide');
  }

  /**
   * Restores the left summary rail on the landing state.
   *
   * @returns Nothing.
   */
  public showLeftMenu(): void {
    this.elements.leftMenuElement.classList.remove('hide');
  }

  /**
   * Restores the landing footer on the base state.
   *
   * @returns Nothing.
   */
  public handleLandingEvent(
    appEvent: AppEvent,
    handlers: {
      onAboutMe: () => void;
      onContact: () => void;
      onExperience: () => void;
      onPrivacy: () => void;
      onServices: () => void;
      onSocialMedia: () => void;
      onTerms: () => void;
    }
  ): void {
    if (appEvent.type !== 'click') {
      return;
    }

    if (hitsElement(appEvent.target, this.elements.openCtaButton) || hitsElement(appEvent.target, this.elements.experienceButton)) {
      appEvent.event.preventDefault();
      handlers.onExperience();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.workWithMeButton)) {
      appEvent.event.preventDefault();
      handlers.onContact();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.servicesButton)) {
      appEvent.event.preventDefault();
      handlers.onServices();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.aboutMeButton)) {
      appEvent.event.preventDefault();
      handlers.onAboutMe();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.socialMediaButton)) {
      appEvent.event.preventDefault();
      handlers.onSocialMedia();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.termsButton)) {
      appEvent.event.preventDefault();
      handlers.onTerms();
      return;
    }

    if (hitsElement(appEvent.target, this.elements.privacyButton)) {
      appEvent.event.preventDefault();
      handlers.onPrivacy();
    }
  }

  /**
   * Restores the landing spacer on the base state.
   *
   * @returns Nothing.
   */
  public showSpacer(): void {
    this.elements.spacerElement.classList.remove('hide');
  }

  /**
   * Restores the shared body background treatment on the landing state.
   *
   * @returns Nothing.
   */
  public showBodyBackground(): void {
    document.body.classList.remove('hide');
  }

  /**
   * Scrolls to a page section, gives it focus for keyboard and screen-reader
   * users, and records it in the address bar so the position can be shared.
   *
   * @param sectionId - Id of the target section (`work`, `expertise`, ...).
   * @returns Nothing.
   */
  public scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    section.focus({ preventScroll: true });
    window.history.replaceState(null, '', `#${sectionId}`);
  }

  /**
   * Closes the phone/tablet menu and resets its toggle.
   *
   * @param restoreFocus - Move focus back to the toggle (used for Escape).
   * @returns Nothing.
   */
  public closeMobileMenu(restoreFocus = false): void {
    if (!document.body.classList.contains('menu-open')) {
      return;
    }

    document.body.classList.remove('menu-open');
    const toggle = document.getElementById('menu-toggle');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation menu');
    document.getElementById('mobile-menu')?.setAttribute('aria-hidden', 'true');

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
  public handleLandingEvent(appEvent: AppEvent, onOpen: (view: ArticleView) => void): void {
    if (appEvent.type === 'keydown') {
      const keyboardEvent = appEvent.event as KeyboardEvent;

      if (keyboardEvent.key === 'Escape' && document.body.classList.contains('menu-open')) {
        keyboardEvent.preventDefault();
        this.closeMobileMenu(true);
      }

      return;
    }

    if (appEvent.type !== 'click') {
      return;
    }

    if (isElementTarget(appEvent.target)) {
      const menuToggle = appEvent.target.closest<HTMLButtonElement>('#menu-toggle');

      if (menuToggle) {
        appEvent.event.preventDefault();
        const isOpen = document.body.classList.toggle('menu-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        document.getElementById('mobile-menu')?.setAttribute('aria-hidden', String(!isOpen));
        if (isOpen) {
          window.setTimeout((): void => {
            document.querySelector<HTMLElement>('.mobile-menu-list button')?.focus();
          }, 180);
        }
        return;
      }

      if (appEvent.target.closest('#mobile-menu [data-view]')) {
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
  public handleArticleEvent(appEvent: AppEvent, onClose: () => void): void {
    if (appEvent.type !== 'click' || !isElementTarget(appEvent.target)) {
      return;
    }

    if (appEvent.target.closest('#close')) {
      appEvent.event.preventDefault();
      onClose();
      return;
    }

    if (appEvent.target.closest('#copy-email')) {
      appEvent.event.preventDefault();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        void navigator.clipboard.writeText('contact@dajourchristophe.com');
      }

      return;
    }

    if (appEvent.target.closest('#get-in-touch-cta') || appEvent.target.closest('#services-contact-cta')) {
      appEvent.event.preventDefault();
      this.openArticle('contact');
    }
  }

  /**
   * Removes active styling from all navigation buttons.
   *
   * @returns Nothing.
   */
  private clearActiveButtons(): void {
    this.elements.navigationButtons.forEach((button) => {
      const parent = button.parentElement;

      if (parent && parent.classList.contains('active')) {
        parent.classList.remove('active');
      }
    });
  }

  /**
   * Resolves the navigation button associated with an article view.
   *
   * @param view - Article view to map to navigation.
   * @returns Matching navigation button when one exists; otherwise `null`.
   */
  private getActiveButton(view: ArticleView): HTMLButtonElement | null {
    switch (view) {
      case 'about-me':
        return this.elements.aboutMeButton;
      case 'experience':
        return this.elements.experienceButton;
      case 'services':
        return this.elements.servicesButton;
      case 'social-media':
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
  private renderView(view: ArticleView): void {
    switch (view) {
      case 'about-me':
        this.renderAboutMeSection();
        return;
      case 'contact':
        this.renderContactSection();
        return;
      case 'experience':
        this.renderExperienceSection();
        return;
      case 'privacy':
        this.renderLegalSection('privacy');
        return;
      case 'services':
        this.renderServicesSection();
        return;
      case 'social-media':
        this.renderSocialMediaSection();
        return;
      case 'terms':
        this.renderLegalSection('terms');
        return;
    }
  }

  /**
   * Renders the contact article markup.
   *
   * @returns Nothing.
   */
  private renderContactSection(): void {
    this.elements.articleTarget.innerHTML = `
<section class="section contact" role="dialog" aria-modal="true" aria-labelledby="contact-title">
<button class="button" id="close" type="button" aria-label="Close contact panel">
  x
</button>
<div class="shell">
  <label class="eyebrow"><span class="dot"></span> CONTACT</label>
  <h2 class="hero" id="contact-title">Let's Build<br>Something</h2>
  <p class="lede">I'm always open to meaningful projects and technical challenges that create real-world impact.</p>
  <div class="contact-row">
    <label class="meta">EMAIL</label>
    <div class="email-line">
      <a class="email" href="mailto:contact@dajourchristophe.com">contact@dajourchristophe.com</a>
      <button class="copy-button" id="copy-email" type="button" aria-label="Copy email address">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
          <path d="M288 96C252.7 96 224 124.7 224 160L224 192L192 192C156.7 192 128 220.7 128 256L128 480C128 515.3 156.7 544 192 544L416 544C451.3 544 480 515.3 480 480L480 448L512 448C547.3 448 576 419.3 576 384L576 160C576 124.7 547.3 96 512 96L288 96zM288 160L512 160L512 384L480 384L480 256C480 220.7 451.3 192 416 192L288 192L288 160zM192 256L416 256L416 480L192 480L192 256z"/>
        </svg>
      </button>
    </div>
  </div>
  <div class="detail-grid">
    <div class="column">
      <label class="meta">HOW TO REACH OUT</label>
      <ul class="bullet-list">
        <li class="bullet-item">Send a brief overview of what you're working on, the problem you're trying to solve, and what you're looking for.</li>
        <li class="bullet-item">What's the project or goal?</li>
        <li class="bullet-item">What stage are you in?</li>
        <li class="bullet-item">What kind of support are you looking for?</li>
        <li class="bullet-item">Any relevant details or constraints.</li>
      </ul>
    </div>
    <div class="column expectations">
      <label class="meta">WHAT TO EXPECT</label>
      <ul class="expect-list">
        <li class="expect-item">
          <span class="icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M320 96C196.3 96 96 196.3 96 320C96 443.7 196.3 544 320 544C443.7 544 544 443.7 544 320C544 196.3 443.7 96 320 96zM320 160C408.3 160 480 231.7 480 320C480 408.3 408.3 480 320 480C231.7 480 160 408.3 160 320C160 231.7 231.7 160 320 160zM288 224L288 336L368 384L400 328.6L352 300.6L352 224L288 224z"/>
            </svg>
          </span>
          <div class="copy">
            <strong>RESPONSE TIME</strong>
            <p>I aim to respond within 3-5 business days.</p>
          </div>
        </li>
        <li class="expect-item">
          <span class="icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M320 96L376.6 205.4L496 224L410 308.6L429.7 428L320 370.2L210.3 428L230 308.6L144 224L263.4 205.4L320 96z"/>
            </svg>
          </span>
          <div class="copy">
            <strong>PROJECT FIT</strong>
            <p>I focus on technically ambitious and impactful work.</p>
          </div>
        </li>
        <li class="expect-item">
          <span class="icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M288 128C288 110.3 302.3 96 320 96C337.7 96 352 110.3 352 128L352 192L416 192C433.7 192 448 206.3 448 224C448 241.7 433.7 256 416 256L352 256L352 320L416 320C468.9 320 512 363.1 512 416C512 468.9 468.9 512 416 512L384 512C366.3 512 352 497.7 352 480C352 462.3 366.3 448 384 448L416 448C433.7 448 448 433.7 448 416C448 398.3 433.7 384 416 384L352 384L352 480C352 497.7 337.7 512 320 512C302.3 512 288 497.7 288 480L288 384L224 384C171.1 384 128 340.9 128 288C128 235.1 171.1 192 224 192L256 192C273.7 192 288 206.3 288 224C288 241.7 273.7 256 256 256L224 256C206.3 256 192 270.3 192 288C192 305.7 206.3 320 224 320L288 320L288 256L224 256C206.3 256 192 241.7 192 224C192 206.3 206.3 192 224 192L288 192L288 128z"/>
            </svg>
          </span>
          <div class="copy">
            <strong>COLLABORATION</strong>
            <p>Clear communication, high standards, and great execution.</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
  <label class="footer-note">SERIOUS INQUIRIES. CLEAR COMMUNICATION. REAL IMPACT.</label>
</div>
</section>
`;
  }

  /**
   * Renders the about-me article markup.
   *
   * @returns Nothing.
   */
  private renderAboutMeSection(): void {
    this.elements.articleTarget.innerHTML = `
<section class="section about-me" role="dialog" aria-modal="true" aria-labelledby="about-title">
<button class="button" id="close" type="button" aria-label="Close about me panel">x</button>
<ul class="list">
  <li class="list-item">
    <hr>
    <h1 class="title" id="about-title">
      Hey, I'm<br><span class="highlight">Da'Jour J. Christophe</span>
      <span class="sub">Engineering intelligence from first principles</span>
    </h1>
    <p class="text">
      I engineer adaptive systems that learn, evolve, and perform under real-world constraints. My work combines deep technical rigor with first-principles thinking, building intelligence from the ground up, not from assumptions.
      <br><br>
      Prior to his military service, Christophe worked as a <strong>Software Engineer at Drexel University</strong> in Philadelphia, where he designed and developed software systems in a production environment. Building on this experience, he later enlisted in the United States Air Force and served for over eight years.
      <br><br>
      After his transition back to civilian life, he transformed that experience into a defining inflection point, leveraging <strong>more than a decade of experience in software design and engineering</strong> to pivot into Data Science. Today, his work focuses on <strong style="color: #000; background-color: #efefef;">experimental, low-latency, end-to-end meta-learning architectures</strong>, with an emphasis on building adaptive systems that operate efficiently in dynamic environments.
    </p>
    <button class="link" id="get-in-touch-cta" type="button" aria-label="Open contact panel from about me">Let's Build</button>
  </li>
  <li class="list-item">
    <figure class="fig">
      <img class="img" src="./assets/img/profile2.jpg" alt="Portrait of Da'Jour J. Christophe" />
      <img class="img" src="./assets/img/profile2.jpg" alt="" aria-hidden="true" />
    </figure>
    <span class="quote" style="color: #111"><em>"I don't follow systems. I design them."</em><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #333;">- Da'Jour J. Christophe</span></span>
  </li>
</ul>
<label class="label">UNMATCHED</label>
<label class="label">UNMATCHED</label>
<label class="label">UNMATCHED</label>
<label class="label">UNMATCHED</label>
<label class="label">UNMATCHED</label>
</section>
`;
  }

  /**
   * Renders the services article markup with expandable service rows.
   *
   * @returns Nothing.
   */
  private renderServicesSection(): void {
    this.elements.articleTarget.innerHTML = `
<section class="section services" role="dialog" aria-modal="true" aria-labelledby="services-title">
<button class="button" id="close" type="button" aria-label="Close services panel">
  x
</button>
<div class="header">
  <label>SERIVCES</label>
  <ul class="list">
    <li class="list-item">
      <h2 class="hero" id="services-title">
        Technical disciplines.<br>Real-world <em>impact</em>.
      </h2>
    </li>
    <li class="list-item">
      <p class="text">I work at the intersection of data, algorithms, and performance<br>to build systems that are intelligent, scalable, and built last.</p>
    </li>
  </ul>
</div>
<div class="content">
  <ul class="list">
    <li class="list-item">
      <ul class="list">
        <li class="list-item"><strong>01</strong></li>
        <li class="list-item"></li>
        <li class="list-item"><strong>SYSTEM DESIGN</strong></li>
        <li class="list-item"><p class="text">Designing scalable distributed systems with a focus on reliability, efficiency, and long-term adaptability.</p></li>
        <li class="list-item">
          <button class="button" type="button" aria-label="Learn more about system design">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z" />
            </svg>
          </button>
        </li>
      </ul>
    </li>
    <li class="list-item">
      <ul class="list">
        <li class="list-item"><strong>02</strong></li>
        <li class="list-item"></li>
        <li class="list-item"><strong>MACHINE LEARNING</strong></li>
        <li class="list-item"><p class="text">Building and deploying models that extract signals from complex data and improve with real-world feedback.</p></li>
        <li class="list-item">
          <button class="button" type="button" aria-label="Learn more about machine learning">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z" />
            </svg>
          </button>
        </li>
      </ul>
    </li>
    <li class="list-item">
      <ul class="list">
        <li class="list-item"><strong>03</strong></li>
        <li class="list-item"></li>
        <li class="list-item"><strong>PERFORMANCE ENGINEERING</strong></li>
        <li class="list-item"><p class="text">Optimizing critical paths, reducing latency, and pushing systems to their theoretical limits.</p></li>
        <li class="list-item">
          <button class="button" type="button" aria-label="Learn more about performance engineering">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
              <path d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z" />
            </svg>
          </button>
        </li>
      </ul>
    </li>
  </ul>
</div>
<div class="footer">
  <ul class="list">
    <li class="list-item">
      <span>CLEAR THINKING. COMPLEX SYSTEMS. MEASURABLE RESULTS.</span>
    </li>
    <li class="list-item">
      <button id="services-contact-cta" type="button" aria-label="Open contact panel from services">
        <span>Lets' Build Something</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
          <path d="M416 224C398.3 224 384 209.7 384 192C384 174.3 398.3 160 416 160L576 160C593.7 160 608 174.3 608 192L608 352C608 369.7 593.7 384 576 384C558.3 384 544 369.7 544 352L544 269.3L374.6 438.7C362.1 451.2 341.8 451.2 329.3 438.7L224 333.3L86.6 470.6C74.1 483.1 53.8 483.1 41.3 470.6C28.8 458.1 28.8 437.8 41.3 425.3L201.3 265.3C213.8 252.8 234.1 252.8 246.6 265.3L352 370.7L498.7 224L416 224z" />
        </svg>
      </button>
    </li>
  </ul>
</div>
</section>
`;
  }

  /**
   * Renders the social-media article markup. Only profiles with a URL are shown.
   *
   * @returns Nothing.
   */
  private renderSocialMediaSection(): void {
    this.elements.articleTarget.innerHTML = `
<section class="section social-media" role="dialog" aria-modal="true" aria-labelledby="social-title">
<button class="button" id="close" type="button" aria-label="Close social media panel">
  x
</button>
<div class="shell">
  <label class="eyebrow"><span class="dot"></span> SOCIAL</label>
  <h2 class="hero" id="social-title">Connect<br>With Me</h2>
  <p class="lede">A few places I share ideas, build in public, and connect with the community.</p>
  <ul class="social-list">
    <li class="social-item"><a class="social-link" href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Open Instagram profile in a new tab"><span class="icon-box" aria-hidden="true">IG</span><span class="name">Instagram</span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
    <li class="social-item"><a class="social-link" href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Open Facebook profile in a new tab"><span class="icon-box" aria-hidden="true">f</span><span class="name">Facebook</span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
    <li class="social-item"><a class="social-link" href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile in a new tab"><span class="icon-box" aria-hidden="true">in</span><span class="name">LinkedIn</span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
    <li class="social-item"><a class="social-link" href="https://github.com" target="_blank" rel="noreferrer" aria-label="Open GitHub profile in a new tab"><span class="icon-box" aria-hidden="true">GH</span><span class="name">GitHub</span><span class="arrow" aria-hidden="true">&#8599;</span></a></li>
  </ul>
  <label class="footer-note">BUILDING IN PUBLIC. SHARING THE JOURNEY.</label>
</div>
</section>
`;
  }

  /**
   * Renders the project spotlight/experience article markup.
   *
   * @returns Nothing.
   */
  private renderExperienceSection(): void {
    this.elements.articleTarget.innerHTML = `
<section class="section experience" role="dialog" aria-modal="true" aria-labelledby="experience-title">
<button class="button" id="close" type="button" aria-label="Close experience panel">
  x
</button>
<div class="panel">
  <div class="copy">
    <div class="copy-inner">
      <label class="eyebrow"><span class="dot"></span> PROJECT SPOTLIGHT</label>
      <h2 class="hero" id="experience-title">CYCLE<br>PHILLY</h2>
      <h3 class="subhero">Building a Smarter, More Connected<br>Bike Share System</h3>
      <p class="text">A data-driven exploration of Philadelphia's bike share ecosystem. I analyzed usage patterns, station performance, and infrastructure gaps to uncover insights that can drive smarter expansion and improve rider experience.</p>
      <p class="text">The result is an interactive system that turns complex mobility data into clear, actionable decisions for a more connected city.</p>
      <a class="cta" href="https://www.phillymag.com/best-of-philly-archive/cyclephilly/" aria-label="View Cycle Philly case study" target="_blank"><span>View Case Study</span><span>&#8599;</span></a>
    </div>
    <span class="watermark">CYCLE PHILLY</span>
  </div>
  <div class="visual">
    <span class="meta">DATA &bull; MOBILITY &bull; IMPACT</span>
  </div>
</div>
</section>
`;
  }

  /**
   * Renders a legal article panel.
   *
   * @param kind - Legal document to render.
   * @returns Nothing.
   */
  private renderLegalSection(kind: 'terms' | 'privacy'): void {
    const isTerms = kind === 'terms';
    const title = isTerms ? 'Terms of Service' : 'Privacy Policy';
    const eyebrow = isTerms ? 'TERMS' : 'PRIVACY';
    const updated = 'Last updated: April 8, 2026';
    const intro = isTerms
      ? 'These terms govern use of this site, project inquiries, and any collaboration that may follow. They are written to set expectations clearly and keep communication straightforward.'
      : 'This policy explains what information may be collected through this site, how it is used, and the principles that guide how contact and inquiry information is handled.';

    this.elements.articleTarget.innerHTML = `
<section class="section legal" role="dialog" aria-modal="true" aria-labelledby="legal-title">
<button class="button" id="close" type="button" aria-label="Close ${title} panel">x</button>
<div class="shell">
  <label class="eyebrow"><span class="dot"></span> ${eyebrow}</label>
  <div class="header">
    <h2 class="hero" id="legal-title">${title}</h2>
    <span class="updated">${updated}</span>
  </div>
  <p class="lede">${intro}</p>
  <div class="content">
    <div class="legal-block"><h3>${isTerms ? 'Use of this site' : 'Information you provide'}</h3><p>${isTerms ? 'This site is intended to present professional work, services, and ways to get in touch.' : 'If you choose to make contact, information such as your name, email address, organization, and message details may be received solely for the purpose of reviewing and responding to your inquiry.'}</p></div>
    <div class="legal-block"><h3>${isTerms ? 'Project inquiries' : 'How information is used'}</h3><p>${isTerms ? 'Submitting a message or inquiry does not create a client relationship, partnership, or guarantee of availability.' : 'Contact information is used to reply to inquiries, evaluate project fit, and continue relevant conversations.'}</p></div>
    <div class="legal-block"><h3>${isTerms ? 'Intellectual property' : 'Retention and security'}</h3><p>${isTerms ? 'Unless otherwise noted, the content, writing, visuals, and project materials presented here remain the property of their respective owner.' : 'Reasonable care is taken to handle inquiry information responsibly and retain it only as long as needed.'}</p></div>
    <div class="legal-block"><h3>${isTerms ? 'No warranty' : 'Third-party services'}</h3><p>${isTerms ? 'This site and its contents are provided as-is for general information.' : 'External links and embedded services may have their own privacy practices.'}</p></div>
  </div>
  <div class="footer-note">
    <span>For questions about these policies, email <a href="mailto:contact@dajourchristophe.com">contact@dajourchristophe.com</a>.</span>
  </div>
</div>
</section>
`;
  }
}
