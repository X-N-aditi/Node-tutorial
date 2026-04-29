import { useNavigate } from 'react-router-dom';
import { useState, useeffect } from 'react';
import api from '../../services/api';

function Register() {

    const navigate = useNavigate();

    const [ formData, setFormData ] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/register", formData);

            setMessage(res.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1000);
        }catch (error) {
            setMessage("Registration failed");
            console.log(error);
        }
    }

    return (
        <div>
            <h2>Register Form</h2>
            
            <form onSubmit={handleSubmit}>

                <input
                type="text"
                name="name"
                placeholder='Enter Your Name: '
                value={formData.name}
                onChange={handleChange}
                />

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

                <button type="submit">Submit</button>
            </form>

            <p>{message}</p>
        </div>
    )
}

export default Register;