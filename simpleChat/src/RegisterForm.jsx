import "./sizings.css"

export default function RegisterForm (props) {
    return (
        <form className="form">
            <h2>Register</h2>
            <input className="input" type="user" placeholder="Username"/>
            <input className="input" type="pass" placeholder="Password"/>
            <input className="input" type="email" placeholder="Email"/>
            <button className="form-button">Submit</button>
        </form>
    )
}