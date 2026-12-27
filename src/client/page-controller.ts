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
    handle: 'https://github.com',
    url: 'https://github.com',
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

const CLOSE_ICON = '<svg xmlns="http://w3.org" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ARROW_ICON = '<svg class="icon" xmlns="http://w3.org" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const EXTERNAL_ICON = '<svg class="icon" xmlns="http://w3.org" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLUS_ICON = '<svg xmlns="http://w3.org" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const COPY_ICON = '<svg xmlns="http://w3.org" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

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
   * Closes the article panel, clears active navigation state, and returns focus
   * to the control that opened the panel.
   *
   * @returns Nothing.
   */
  public closeArticle(): void {
    this.clearActiveButtons();
    this.elements.articleTarget.classList.remove('open');

    if (this.returnFocus) {
      this.returnFocus.focus();
      this.returnFocus = null;
    }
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
    if (document.activeElement instanceof HTMLElement && !this.elements.articleTarget.contains(document.activeElement)) {
      this.returnFocus = document.activeElement;
    }

    this.renderView(view);
    this.clearActiveButtons();

    const activeButton = this.getActiveButton(view);

    if (activeButton && activeButton.parentElement) {
      activeButton.parentElement.classList.add('active');
    }

    this.elements.articleTarget.classList.add('open');
    this.elements.articleTarget.querySelector<HTMLElement>('#close')?.focus();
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
   * @param appEvent - Context-dispatched click or keydown event.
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
Use code with caution.
const menuToggle = appEvent.target.closest('#menu-toggle');
if (menuToggle) {
appEvent.event.preventDefault();
const isOpen = document.body.classList.toggle('menu-open');
menuToggle.setAttribute('aria-expanded', String(isOpen));
menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
document.getElementById('mobile-menu')?.setAttribute('aria-hidden', String(!isOpen));
if (isOpen) {
window.setTimeout((): void => {
document.querySelector('.mobile-menu-list button')?.focus();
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

    const copyButton = appEvent.target.closest<HTMLElement>('#copy-email');

    if (copyButton) {
      appEvent.event.preventDefault();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        void navigator.clipboard.writeText(CONTACT_EMAIL);
      }

      copyButton.classList.add('copied');
      window.clearTimeout(this.copyResetId);
      this.copyResetId = window.setTimeout((): void => {
        copyButton.classList.remove('copied');
      }, 1800);

      return;
    }

    if (appEvent.target.closest('#get-in-touch-cta') || appEvent.target.closest('#services-contact-cta')) {
      appEvent.event.preventDefault();
      this.openArticle('contact');
    }
  }

  /**
   * Resolves the target ArticleView from a clicked navigation or CTA trigger.
   *
   * @param target - Event target to inspect.
   * @returns Matching ArticleView when triggered; otherwise null.
   */
  private resolveTriggerView(target: EventTarget | null): ArticleView | null {
    if (isElementTarget(target)) {
      const dataTrigger = target.closest<HTMLElement>('[data-view]');
      const dataView = dataTrigger?.dataset.view;

      if (dataView && isArticleView(dataView)) {
        return dataView;
      }
    }

    if (hitsElement(target, this.elements.openCtaButton) || hitsElement(target, this.elements.experienceButton)) {
      return 'experience';
    }

    if (hitsElement(target, this.elements.workWithMeButton)) {
      return 'contact';
    }

    if (hitsElement(target, this.elements.servicesButton)) {
      return 'services';
    }

    if (hitsElement(target, this.elements.aboutMeButton)) {
      return 'about-me';
    }

    if (hitsElement(target, this.elements.socialMediaButton)) {
      return 'social-media';
    }

    if (hitsElement(target, this.elements.termsButton)) {
      return 'terms';
    }

    if (hitsElement(target, this.elements.privacyButton)) {
      return 'privacy';
    }

    return null;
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
   * @returns Matching navigation button when one exists; otherwise null.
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
  ${closeButton('contact')}
  <div class="shell">
    <label class="eyebrow"><span class="dot"></span> CONTACT</label>
    <h2 class="hero" id="contact-title">Let's Build<br>Something</h2>
    <p class="lede">I'm always open to meaningful projects and technical challenges that create real-world impact.</p>
    <div class="contact-row">
      <label class="meta">EMAIL</label>
      <div class="email-line">
        <a class="email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
        <button class="copy-button" id="copy-email" type="button" aria-label="Copy email address">
          ${COPY_ICON}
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
            <span class="icon" aria-hidden="true">${PLUS_ICON}</span>
            <div class="copy">
              <strong>RESPONSE TIME</strong>
              <p>I aim to respond within 3-5 business days.</p>
            </div>
          </li>
          <li class="expect-item">
            <span class="icon" aria-hidden="true">${PLUS_ICON}</span>
            <div class="copy">
              <strong>PROJECT FIT</strong>
              <p>I focus on technically ambitious and impactful work.</p>
            </div>
          </li>
          <li class="expect-item">
            <span class="icon" aria-hidden="true">${PLUS_ICON}</span>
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
  ${closeButton('about me')}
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
        After his transition back to civilian life, he transformed that experience into a defining inflection point, leveraging <strong>more than a decade of experience in software design and engineering</strong> to pivot into Data Science. Today, his work focuses on <strong>experimental, low-latency, end-to-end meta-learning architectures</strong>, with an emphasis on building adaptive systems that operate efficiently in dynamic environments.
      </p>
      <button class="link" id="get-in-touch-cta" type="button" aria-label="Open contact panel from about me">Let's Build</button>
    </li>
    <li class="list-item">
      <figure class="fig">
        <img class="img" src="./assets/img/profile2.jpg" alt="Portrait of Da'Jour J. Christophe" />
        <img class="img" src="./assets/img/profile2.jpg" alt="" aria-hidden="true" />
      </figure>
      <span class="quote"><em>"I don't follow systems. I design them."</em><br><span>- Da'Jour J. Christophe</span></span>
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
  ${closeButton('services')}
  <div class="header">
    <label>SERVICES</label>
    <ul class="list">
      <li class="list-item">
        <h2 class="hero" id="services-title">
          Technical disciplines.<br>Real-world <em>impact</em>.
        </h2>
      </li>
      <li class="list-item">
I work at the intersection of data, algorithms, and performance
to build systems that are intelligent, scalable, and built last.
• 
	• 01
	• SYSTEM DESIGN
	• Designing scalable distributed systems with a focus on reliability, efficiency, and long-term adaptability.
• 
	• 02
	• MACHINE LEARNING
	• Building and deploying models that extract signals from complex data and improve with real-world feedback.
• 
	• 03
	• PERFORMANCE ENGINEERING
	• Optimizing critical paths, reducing latency, and pushing systems to their theoretical limits.
`;
}
/**
• Renders the social-media article markup. Only profiles with a URL are shown.
• @returns Nothing.
*/
private renderSocialMediaSection(): void {
const items = SOCIAL_PROFILES.filter((profile) => Boolean(profile.url))
.map(
(profile) => `
`
)
.join('');
this.elements.articleTarget.innerHTML = `
${closeButton('social media')}
 SOCIAL
Connect
With Me
A few places I share ideas, build in public, and connect with the community.
${items}
`;
}
/**
• Renders the experience article markup.
• @returns Nothing.
*/
private renderExperienceSection(): void {
this.elements.articleTarget.innerHTML = `
${closeButton('experience')}



 EXPERIENCE
Domineon
Adaptive Intelligence & Systems Architecture
Designing low-latency meta-learning architectures, sparse cortical meshes, and bare-metal execution engines built from first principles.
Explore Domineon
${ARROW_ICON}


DOMINEON
01 / FEATURED WORK


`;
}
/**
• Renders the privacy or terms legal article markup.
• @param kind - Legal document variant (privacy or terms).
• @returns Nothing.
*/
private renderLegalSection(kind: 'privacy' | 'terms'): void {
const isPrivacy = kind === 'privacy';
const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
this.elements.articleTarget.innerHTML = `
${closeButton(title.toLowerCase())}
 LEGAL
${title}
${
isPrivacy
? 'This site collects no personal tracking data beyond essential session storage needed to remember whether the intro splash screen has been viewed.'
: "All software architectures, designs, and content presented on this site are the intellectual property of Da'Jour J. Christophe. All rights reserved."
}
`;
}
}
