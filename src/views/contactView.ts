/**
 * ContactView — The Direct Spatial Dispatch Stage (/contact)
 * 
 * Approach 2: Radical Minimalist (Aristide Benoist / Studio Freight standard).
 * Features:
 * - Zero form fields, zero input autofill glitches, zero pop-up modal box
 * - 3D subject sits unoccluded in the center of the viewport
 * - Monumental italic Instrument Serif headline: "Let's build something monumental."
 * - Single magnetic action pill: Direct Email ("johndoe.@example.com") with fixed-width zero-jitter copy feedback
 * - Understated, human editorial colophon (Paris CET time, 2027 commissions)
 * - Robust GSAP lifecycle: fromTo guarantees pristine visibility on every open
 */

import gsap from 'gsap';
import { SpatialView } from './baseView';
import { attachMagneticEffect } from '../engine/cylinder/ui/overlay';

export class ContactView implements SpatialView {
  public readonly id = 'contact';
  private root: HTMLElement | null = null;
  private container: HTMLElement | null = null;
  private visible = false;
  private onCloseCallback?: () => void;
  private previouslyFocusedElement: HTMLElement | null = null;
  private keydownHandler?: (e: KeyboardEvent) => void;
  private cleanupFns: Array<() => void> = [];

  constructor(options: { onClose?: () => void } = {}) {
    this.onCloseCallback = options.onClose;
  }

  public mount(container: HTMLElement): void {
    this.container = container;
    this.root = document.createElement('div');
    this.root.className = 'ma-dispatch-stage-root';
    this.root.id = 'contactStage';
    this.root.setAttribute('aria-hidden', 'true');
    this.root.style.display = 'none';

    this.root.innerHTML = `
      <!-- Ambient Stage Scrim (Radial vignette, tap outside to return) -->
      <div class="ma-dispatch-scrim" id="dispatchScrim" tabindex="-1"></div>

      <div class="ma-dispatch-shell" role="region" aria-label="Direct Atelier Dispatch">
        
        <!-- Top Bar: Monospace Identity & Return Trigger -->
        <header class="ma-dispatch-header">
          <div class="ma-dispatch-badge">
            <span class="ma-dispatch-badge-title">CONTACT US</span>
          </div>
          <button class="ma-dispatch-close-btn ma-contact-close-btn" id="contactCloseBtn" type="button" aria-label="Return to Archive">
            <span class="ma-dispatch-close-text">RETURN</span>
            <span class="ma-dispatch-close-key">[ ESC ]</span>
          </button>
        </header>

        <!-- Centerpiece Split: Left Editorial + Right Project Brief Form -->
        <main class="ma-dispatch-center">
          <div class="ma-dispatch-intro">
            <div class="ma-mask-line">
              <span class="ma-dispatch-kicker">COMMISSIONS &amp; SPATIAL WEB PARTNERSHIPS</span>
            </div>

            <h1 class="ma-dispatch-headline">
              <div class="ma-mask-line"><span>Let’s build something</span></div>
              <div class="ma-mask-line"><span>monumental.</span></div>
            </h1>

            <div class="ma-mask-line">
              <p class="ma-dispatch-subhead">
                Share your project brief. We respond to every inquiry within one business day.
              </p>
            </div>
          </div>

          <div class="ma-dispatch-panel">
            <form class="ma-dispatch-form" id="contactBriefForm" novalidate>
              <!-- Spam Honeypot -->
              <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="ma-dispatch-honeypot" />

              <div class="ma-dispatch-grid">
                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Full Name *</span>
                  <input type="text" name="name" required autocomplete="name" placeholder="Alex Morgan" />
                </label>

                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Work Email *</span>
                  <input type="email" name="email" required autocomplete="email" placeholder="alex@company.com" />
                </label>

                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Company or Brand *</span>
                  <input type="text" name="company" required autocomplete="organization" placeholder="Atelier / Brand Name" />
                </label>

                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Current Website (Optional)</span>
                  <input type="url" name="website" autocomplete="url" placeholder="https://example.com" />
                </label>

                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Project Type</span>
                  <select name="projectType">
                    <option value="New 3D Website">New 3D Website</option>
                    <option value="Interactive Product Showcase">Interactive Product Showcase</option>
                    <option value="Agency Collaboration">Agency Collaboration</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label class="ma-dispatch-field">
                  <span class="ma-field-label">Budget Range</span>
                  <select name="budget">
                    <option value="Under $5,000">Under $5,000</option>
                    <option value="$5,000-$15,000" selected>$5,000-$15,000</option>
                    <option value="$15,000+">$15,000+</option>
                    <option value="Need Advice">Need Advice</option>
                  </select>
                </label>
              </div>

              <label class="ma-dispatch-field ma-dispatch-field--full">
                <span class="ma-field-label">Project Notes *</span>
                <textarea name="notes" rows="2" required placeholder="Timeline, goals, and what you want visitors to feel..."></textarea>
              </label>

              <div class="ma-dispatch-status" id="contactFormStatus" role="status" aria-live="polite"></div>

              <div class="ma-dispatch-actions" id="dispatchActions">
                <button class="ma-dispatch-pill" id="dispatchMainBtn" type="submit" aria-label="Send Project Brief">
                  <span class="ma-pill-label">Send Project Brief</span>
                  <span class="ma-pill-icon">↗</span>
                </button>
              </div>
            </form>

            <div class="ma-dispatch-success" id="contactSuccessState" hidden>
              <div class="ma-dispatch-kicker">BRIEF RECEIVED</div>
              <p class="ma-dispatch-subhead">
                Thank you — your project brief is in our studio inbox. We’ll reply within one business day.
              </p>
              <div class="ma-dispatch-actions">
                <button class="ma-dispatch-pill" id="contactSendAnotherBtn" type="button">
                  <span class="ma-pill-label">Send Another Brief</span>
                </button>
                <button class="ma-dispatch-close-btn" id="contactSuccessReturnBtn" type="button">
                  <span class="ma-dispatch-close-text">RETURN TO WORK</span>
                </button>
              </div>
            </div>
          </div>
        </main>

      </div>
    `;

    this.container.appendChild(this.root);
    this.bindEvents();
  }

  private bindEvents(): void {
    if (!this.root) return;

    // Close button & Scrim tap dismissal
    const closeBtn = this.root.querySelector<HTMLElement>('#contactCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.onCloseCallback?.());
      this.cleanupFns.push(attachMagneticEffect(closeBtn, { maxDistance: 45, pullFactor: 0.28 }));
    }

    const scrim = this.root.querySelector('#dispatchScrim');
    scrim?.addEventListener('click', () => this.onCloseCallback?.());

    const shell = this.root.querySelector('.ma-dispatch-shell');
    const center = this.root.querySelector('.ma-dispatch-center');
    shell?.addEventListener('click', (e) => {
      if (e.target === shell || e.target === center) {
        this.onCloseCallback?.();
      }
    });

    // Project Brief Form Submission -> /api/contact (Nodemailer)
    const form = this.root.querySelector<HTMLFormElement>('#contactBriefForm');
    const submitBtn = this.root.querySelector<HTMLButtonElement>('#dispatchMainBtn');
    const btnLabel = submitBtn?.querySelector<HTMLElement>('.ma-pill-label');
    const statusEl = this.root.querySelector<HTMLElement>('#contactFormStatus');
    const successEl = this.root.querySelector<HTMLElement>('#contactSuccessState');
    const sendAnotherBtn = this.root.querySelector<HTMLButtonElement>('#contactSendAnotherBtn');
    const successReturnBtn = this.root.querySelector<HTMLButtonElement>('#contactSuccessReturnBtn');

    if (submitBtn) {
      this.cleanupFns.push(attachMagneticEffect(submitBtn, { maxDistance: 45, pullFactor: 0.28 }));
    }

    successReturnBtn?.addEventListener('click', () => this.onCloseCallback?.());
    sendAnotherBtn?.addEventListener('click', () => {
      if (!form || !successEl) return;
      form.reset();
      if (statusEl) statusEl.textContent = '';
      successEl.hidden = true;
      form.hidden = false;
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form || !submitBtn) return;

      const data = new FormData(form);
      const payload = {
        _gotcha: String(data.get('_gotcha') || ''),
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        company: String(data.get('company') || '').trim(),
        website: String(data.get('website') || '').trim(),
        projectType: String(data.get('projectType') || 'New 3D Website'),
        budget: String(data.get('budget') || 'Need Advice'),
        notes: String(data.get('notes') || '').trim()
      };

      if (!payload.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || !payload.company || !payload.notes) {
        if (statusEl) {
          statusEl.textContent = 'Please complete your name, valid work email, company, and project notes.';
          statusEl.classList.add('is-error');
        }
        return;
      }

      submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = 'Sending Brief...';
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-error');
      }

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.ok) {
          throw new Error(json.error || 'Unable to send brief right now.');
        }

        form.hidden = true;
        if (successEl) successEl.hidden = false;
        const ariaLive = document.getElementById('maAriaLive');
        if (ariaLive) ariaLive.textContent = 'Project brief sent. We will reply within one business day.';
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = err instanceof Error ? err.message : 'Unable to send brief right now.';
          statusEl.classList.add('is-error');
        }
      } finally {
        submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = 'Send Project Brief';
      }
    });
  }

  public async enter(): Promise<void> {
    if (!this.root) return;
    this.visible = true;
    this.root.style.display = 'block';
    this.root.setAttribute('aria-hidden', 'false');

    this.previouslyFocusedElement = document.activeElement as HTMLElement | null;

    const scrim = this.root.querySelector<HTMLElement>('#dispatchScrim');
    const shell = this.root.querySelector<HTMLElement>('.ma-dispatch-shell');
    const maskLines = this.root.querySelectorAll<HTMLElement>('.ma-mask-line span, .ma-mask-line p');
    const actions = this.root.querySelector<HTMLElement>('#dispatchActions');
    const header = this.root.querySelector<HTMLElement>('.ma-dispatch-header');

    // CRITICAL: Kill any existing/pending tweens on ALL containers to prevent race conditions
    gsap.killTweensOf([this.root, scrim, shell, header, actions, ...Array.from(maskLines)]);

    // 1. Scrim fade in
    if (scrim) {
      gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
    }

    // 2. Shell emergence: CRITICAL FIX — explicitly resets opacity & Y transform so repeated opens are always visible
    if (shell) {
      gsap.fromTo(
        shell,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }

    // 3. Top bar header reveal
    if (header) {
      gsap.fromTo(header, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
    }

    // 4. Masked line reveals for monumental headline
    if (maskLines.length > 0) {
      gsap.fromTo(maskLines, { yPercent: 110 }, {
        yPercent: 0,
        duration: 0.85,
        stagger: 0.04,
        ease: 'power3.out'
      });
    }

    // 5. Staggered emergence of single action pill
    if (actions) {
      gsap.fromTo(actions, { opacity: 0, y: 14 }, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        delay: 0.18,
        ease: 'power2.out'
      });
    }

    // Attach ESC key listener
    this.keydownHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.onCloseCallback?.();
      }
    };
    window.addEventListener('keydown', this.keydownHandler);
  }

  public async exit(): Promise<void> {
    if (!this.root || !this.visible) return;
    this.visible = false;
    this.root.setAttribute('aria-hidden', 'true');

    if (this.keydownHandler) {
      window.removeEventListener('keydown', this.keydownHandler);
      this.keydownHandler = undefined;
    }

    const scrim = this.root.querySelector<HTMLElement>('#dispatchScrim');
    const shell = this.root.querySelector<HTMLElement>('.ma-dispatch-shell');

    gsap.killTweensOf([this.root, scrim, shell]);
    await new Promise<void>((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Guard against race conditions: if enter() was called while exiting, don't hide root
          if (!this.visible && this.root) {
            this.root.style.display = 'none';
          }
          if (this.previouslyFocusedElement && typeof this.previouslyFocusedElement.focus === 'function') {
            this.previouslyFocusedElement.focus();
          }
          resolve();
        }
      });

      if (scrim) {
        tl.to(scrim, { opacity: 0, duration: 0.28, ease: 'power2.in' }, 0);
      }
      if (shell) {
        tl.to(shell, { opacity: 0, y: 12, duration: 0.32, ease: 'power2.in' }, 0);
      }
    });
  }

  public destroy(): void {
    if (this.keydownHandler) {
      window.removeEventListener('keydown', this.keydownHandler);
    }
    this.cleanupFns.forEach(fn => fn());
    this.cleanupFns = [];
    if (this.root && this.root.parentElement) {
      this.root.parentElement.removeChild(this.root);
    }
    this.root = null;
    this.visible = false;
  }

  public getElement(): HTMLElement | null {
    return this.root;
  }

  public isVisible(): boolean {
    return this.visible;
  }
}
