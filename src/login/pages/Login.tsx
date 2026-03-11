import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import styles from "./Login.module.css";

type Props = PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>;

export default function Login(props: Props) {
  const { kcContext } = props;

  const { url, realm, usernameHidden, login, auth, messagesPerField } =
    kcContext;

  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Логотип */}
        <div className={styles.logo}>
          <svg
            className={styles.logoIcon}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
          <span className={styles.logoName}>АРМТЕЛ</span>
          <span className={styles.logoBadge}>БЕЗОПАСНОСТЬ</span>
        </div>

        {/* Форма */}
        <form
          action={url.loginAction}
          method="post"
          onSubmit={() => setIsSubmitting(true)}
        >
          {/* Логин */}
          {!usernameHidden && (
            <div className={styles.field}>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Логин"
                defaultValue={login.username ?? ""}
                autoFocus
                autoComplete="username"
                className={`${styles.input} ${
                  messagesPerField.existsError("username", "password")
                    ? styles.inputError
                    : ""
                }`}
              />
              {messagesPerField.existsError("username") && (
                <span
                  className={styles.errorText}
                  dangerouslySetInnerHTML={{
                    __html: messagesPerField.getFirstError("username"),
                  }}
                />
              )}
            </div>
          )}

          {/* Пароль */}
          <div className={styles.field}>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Пароль"
              autoComplete="current-password"
              className={`${styles.input} ${
                messagesPerField.existsError("password")
                  ? styles.inputError
                  : ""
              }`}
            />
          </div>

          {/* Сменить пароль */}
          {realm.resetPasswordAllowed && (
            <div className={styles.forgotRow}>
              <a
                href={url.loginResetCredentialsUrl}
                className={styles.forgotLink}
              >
                Сменить пароль
              </a>
            </div>
          )}

          <input
            type="hidden"
            name="credentialId"
            value={auth.selectedCredential}
          />

          {/* Кнопка */}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
}
