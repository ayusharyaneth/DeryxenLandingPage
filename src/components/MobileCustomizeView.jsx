import { SlidersHorizontal } from 'lucide-react';

export default function MobileCustomizeView() {
  return (
    <div className="ff-section-pad ff-exp-mob-pad">
      <div className="ff-exp-mob-top">
        <span className="ff-exp-mob-badge" aria-hidden="true">
          <SlidersHorizontal size={18} strokeWidth={1.8} />
        </span>
        <span className="ff-eyebrow">Interactive Studio</span>
        <h2 id="customize-heading" className="ff-exp-mob-title">
          Customize your experience on desktop.
        </h2>
        <p className="ff-exp-mob-lead">
          Deryxen&apos;s customization experience is designed for a larger screen. Switch your
          mobile browser to Desktop Site mode or open this page on your laptop or PC to explore
          the customization experience as intended.
        </p>
      </div>

      <ol className="ff-exp-mob-options" aria-label="How to access the desktop customization studio">
        <li className="ff-exp-mob-option">
          <span className="ff-exp-mob-step" aria-hidden="true">
            01
          </span>
          <div className="ff-exp-mob-option-body">
            <strong>Enable Desktop Site mode</strong>
            <span>
              Use <b>Desktop Site</b> or <b>Request Desktop Website</b> in your mobile browser
              menu to reveal live edge, transform, and token controls.
            </span>
          </div>
        </li>

        <li className="ff-exp-mob-option">
          <span className="ff-exp-mob-step" aria-hidden="true">
            02
          </span>
          <div className="ff-exp-mob-option-body">
            <strong>Open on a laptop or desktop PC</strong>
            <span>
              Visit <code>deryxen.ayusharyan.in</code> on a larger display to tune dock placement,
              accent colors, surface opacity, and the 9-tab settings inspector.
            </span>
          </div>
        </li>
      </ol>
    </div>
  );
}
