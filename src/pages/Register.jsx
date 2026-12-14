import BrandPanel from "../components/auth/BrandPanel";
import RegisterForm from "../components/auth/RegisterForm";

import "../Styles/login.css";
import "../Styles/register.css";

function Register() {
    return (
        <main className="login-page">

            <BrandPanel />

            <RegisterForm />

        </main>
    );
}

export default Register;