import React, {useId, useState} from 'react';
import styles from './EarlyAccessForm.module.css';

// Reusable inline Early Access email capture form.
// Follows Modern Web Guidance post-interaction validation: :user-invalid CSS paired with
// synced aria-invalid and conditional aria-describedby so errors only appear after interaction.
export default function EarlyAccessForm({
  variant = 'light',
  align = 'left',
  buttonLabel = 'Join early access',
  placeholder = 'you@example.com',
  note = 'We’ll email you to confirm your address.',
  className = '',
}) {
  const inputId = useId();
  const noteId = `${inputId}-note`;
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
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <form
        className={styles.form}
        action="https://saas.fibe.live/register"
        method="post"
      >
        <input hidden tabIndex={-1} autoComplete="off" name="website" />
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
            aria-describedby={invalid ? errorId : noteId}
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
          Enter an email address like name@example.com.
        </p>
      </form>
      <p id={noteId} className={styles.note}>
        {note} <a href="/privacy/">Privacy</a>
      </p>
    </div>
  );
}
