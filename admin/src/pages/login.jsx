import { useEffect } from "react";
import { useLogin } from "../hooks/useAuth"
import { login } from "../../../server/src/controllers/userContollers";

export const Login = () => {

    const { mutate, isPending, isSuccess, isError, error, data } = useLogin();

    const [loginDetails, setLoginDetails] = useState({ email: "", password: "" })


    const handleChange = (event) => {
        event.preventDefault();
        setLoginDetails(previos => ({ ...previos, [event.target.name]: event.target.value }))
    }

    useEffect(() => {
        console.log("login Details: ", loginDetails)
    }, [loginDetails])

    
    return (
        <main className="admin-login">
            <section className="login-visual" aria-label="MovieHub administration">
                <div className="visual-topline">
                    <a className="brand" href="/" aria-label="MovieHub home">
                        <span className="brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 32 32" fill="none">
                                <path d="M5 10.5h22v16H5z" />
                                <path d="m5 10.5 3-6h22l-3 6M12 4.5l-3 6m11-6-3 6m11-6-3 6" />
                                <path d="M14 15v7l6-3.5-6-3.5Z" />
                            </svg>
                        </span>
                        <span>movie<span className="brand-highlight">hub</span></span>
                    </a>
                    <span className="admin-label">ADMIN CONSOLE</span>
                </div>

                <div className="visual-content">
                    <span className="eyebrow"><span /> YOUR CONTROL ROOM</span>
                    <h1>Every great story starts behind the scenes.</h1>
                    <p>Manage your movie universe from one place.</p>
                </div>

                <div className="visual-footer">
                    <div className="film-strip" aria-hidden="true">
                        <span /><span /><span /><span /><span /><span /><span /><span />
                    </div>
                    <p>CURATE. MANAGE. INSPIRE.</p>
                </div>
            </section>

            <section className="login-panel">
                <div className="login-card">
                    <div className="mobile-brand brand" aria-label="MovieHub">
                        <span className="brand-mark" aria-hidden="true">
                            <svg viewBox="0 0 32 32" fill="none">
                                <path d="M5 10.5h22v16H5z" />
                                <path d="m5 10.5 3-6h22l-3 6M12 4.5l-3 6m11-6-3 6m11-6-3 6" />
                                <path d="M14 15v7l6-3.5-6-3.5Z" />
                            </svg>
                        </span>
                        <span>movie<span className="brand-highlight">hub</span></span>
                    </div>

                    <div className="login-heading">
                        <span className="eyebrow">WELCOME BACK</span>
                        <h2>Sign in to your account</h2>
                        <p>Enter your administrator credentials to continue.</p>
                    </div>

                    <div className="login-form">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            onChange={(event) => handleChange(event)}
                            type="email"
                            autoComplete="username"
                            placeholder="admin@moviehub.com"
                        />

                        <div className="password-label">
                            <label htmlFor="password">Password</label>
                        </div>
                        <div className="password-input">
                            <input
                                id="password"
                                name="password"
                                type="password" autoComplete="current-password"
                                onChange={(event) => handleChange(event)}
                                placeholder="Enter your password"
                            />
                            <span className="show-password" aria-hidden="true">SHOW</span>
                        </div>

                        <button className="submit-button" type="button">
                            Sign in
                            <span aria-hidden="true">&rarr;</span>
                        </button>
                    </div>

                    <p className="secure-note">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <rect x="3" y="7" width="10" height="7" rx="1.5" />
                            <path d="M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7M8 9.5v2" />
                        </svg>
                        Secure administrator access
                    </p>
                </div>
                <footer className="panel-footer">
                    <span>© 2026 MovieHub</span>
                    <span>ADMIN PORTAL</span>
                </footer>
            </section>
        </main>
    )
}
