import './Login.css'
import ButtonComponent from './ButtonComponent';
import { useState } from 'react'

function LoginBox({user}) {

    const [isActive, setIsActive] = useState(false);
    
    function handleClick(user) {
            alert(user);
            setIsActive(true);
        }

    return (
        

        <div className="login-card mx-auto my-4 p-4 p-sm-5">
            <h1 className="h2 fw-bold text-center text-white mb-4">Login</h1>

            <div>
                <div className="mb-3">
                    <label
                        htmlFor="email"
                        className="form-label small fw-bold text-uppercase text-light opacity-75"
                    >
                        Email
                    </label>
                    <input type="email" id="email" className="form-control" />
                </div>

                <div className="mb-4">
                    <label
                        htmlFor="password"
                        className="form-label small fw-bold text-uppercase text-light opacity-75"
                    >
                        Password
                    </label>
                    <input type="password" id="password" className="form-control" />
                </div>

                <div className="d-flex justify-content-end">
                
                    <ButtonComponent isActive={isActive} functionForClick={() =>handleClick(user)}> Login </ButtonComponent>
                </div>
            </div>
        </div>
    )
}

export default LoginBox