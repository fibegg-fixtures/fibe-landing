import React, {useId, useState} from 'react';
import styles from './EarlyAccessForm.module.css';

// Reusable inline Early Access email capture form (Buttondown).
// Follows Modern Web Guidance post-interaction validation: :user-invalid CSS paired with
// synced aria-invalid and conditional aria-describedby so errors only appear after interaction.
export default function EarlyAccessForm({
  variant = 'light',
  align = 'left',
  compact = false,
  buttonLabel = 'Join early access',
  placeholder = 'name@email.com',
  note = 'Free self-hosted Community · Apple app invites · No spam',
  showPoweredBy = false,
  className = '',
}) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [invalid, setInvalid] = useState(false);

  const syncValidity = (input, forceShow = false) => {
    if (!input) return;
    const isInvalid = forceShow ? !input.validity.valid : input.matches?.(':user-invalid') || false;
    setInvalid(isInvalid);
  };

  return (
    <div
      className={[
        styles.wrap,
        variant === 'dark' ? styles.dark : styles.light,
        align === 'center' ? styles.center : '',
        compact ? styles.compact : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <form
        className={styles.form}
        action="https://buttondown.com/api/emails/embed-subscribe/Fibe"
        method="post"
        target="_blank"
      >
        <label className="fx-sr-only" htmlFor={inputId}>
          Email address
        </label>
        <div className={styles.field}>
          <input
            type="email"
            name="email"
            id={inputId}
            placeholder={placeholder}
            className={styles.input}
            required
            autoComplete="email"
            inputMode="email"
            aria-invalid={invalid ? 'true' : 'false'}
            aria-describedby={invalid ? errorId : undefined}
            onBlur={(e) => syncValidity(e.target)}
            onInput={(e) => {
              if (invalid) syncValidity(e.target);
            }}
            onInvalid={(e) => syncValidity(e.target, true)}
          />
          <button type="submit" className={`button button--primary ${styles.submit}`}>
            {buttonLabel}
          </button>
        </div>
        <p id={errorId} className={styles.error} role="alert" aria-live="polite">
          Error: Enter an email address in the format name@email.com.
        </p>
      </form>
      {(note || showPoweredBy) && (
        <p className={styles.note}>
          {note}
          {note && showPoweredBy ? ' · ' : null}
          {showPoweredBy && (
            <a href="https://buttondown.com/Fibe" target="_blank" rel="noopener noreferrer">
              Powered by Buttondown
            </a>
          )}
        </p>
      )}
    </div>
  );
}
