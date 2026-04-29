import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'
import api from '../../services/api';

function Login() {

    const navigate = useNavigate("");

    const [ formData, setFormData ] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/login", formData);

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            setMessage(res.data.message);

            setTimeout(() => {
                navigate("/");
            }, 1000);
        } catch (error) {
            setMessage("Login Failed");
            console.log(error);
        }
    }

    return (
        <div>
            <h2>Login Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                type="email"
                name="email"
                placeholder='Enter Your Email: '
                value={formData.email}
                onChange={handleChange} 
                />

                <input
                type="password"
                name="password"
                placeholder='Enter Your Password: '
                value={formData.password}
                onChange={handleChange} 
                />

                <button type="submit">Login</button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default Login;