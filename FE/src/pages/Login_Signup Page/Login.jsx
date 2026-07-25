import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../../components/utils';
import { loginUser } from "../../services/login_services"
import "./login.css"
import gymImage from "../../assets/gym-login.jpeg"

function login() {
    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: ""
    })

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value)
        const copyLoginInfo = { ...loginInfo }
        copyLoginInfo[name] = value;
        setLoginInfo(copyLoginInfo)
    }
    console.log(loginInfo)

    const handleLogin = async (e) => {
        e.preventDefault();

        const { email, password } = loginInfo;

        if (!email || !password) {
            return handleError("Email and password are required!");
        }

        try {
            const result = await loginUser(loginInfo);

            const {
                message,
                success,
                error,
                jwtToken,
                name
            } = result;

            if (success) {
                handleSuccess(message);

                localStorage.setItem("token", jwtToken);
                localStorage.setItem("loggedInUser", name);

                setTimeout(() => {
                    navigate("/home");
                }, 1000);
            } else if (error) {
                handleError(error?.details?.[0]?.message);
            }

        } catch (err) {
            handleError(err.message);
        }
    };

    return (
        <div
            className="login_page"
            style={{
                backgroundImage: `linear-gradient(rgba(17, 24, 39, 0), rgba(17, 24, 39, 0.57)), url(${gymImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }}
        >
            <div className='container'>
                <h1>Welcome Back 💪</h1>
                <p>Login to continue your fitness journey.</p>
                <form onSubmit={handleLogin}>

                    <div>
                        <label htmlFor="email">Email</label>
                        <input onChange={handleChange} type="email" name="email" placeholder="Enter Your email..." value={loginInfo.email} />
                    </div>
                    <div>
                        <label htmlFor="password">Password</label>
                        <input onChange={handleChange} type="password" name="password" placeholder="Enter Your Password..." />
                    </div>

                    <button type='submit'>Login</button>
                    <span>
                        does't have an account ?
                        <Link to="/Signup"> Signup</Link>
                    </span>
                </form>
                <ToastContainer />
            </div>
        </div>
    )
}

export default login;