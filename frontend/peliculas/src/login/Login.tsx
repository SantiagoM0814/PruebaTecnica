import styles from "./login.module.css";
import {
  AccountSection,
  Divider,
  ForgotPasswordSection,
  LoginForm,
} from "./LoginComponent";
import { useState } from "react";

const Login = () => {
  const [loading, setLoading] = useState<boolean>(false);

  return (
    <main className={styles.containerLogin}>
      <section className={styles.sectionRegister}>
        <AccountSection loading={loading} />
      </section>
      <section className={styles.sectionForm}>
        <aside className={styles.containerForm}>
          <picture>
            <img
              className={styles.logoLogin}
              alt="Pelis favoritas"
            />
          </picture>
          <p className={styles.titleLogin}>Inicio de Sesión</p>
          <LoginForm loading={loading} setLoading={setLoading} />
          <ForgotPasswordSection />
          <Divider />
        </aside>
      </section>
    </main>
  );
};

export default Login;
