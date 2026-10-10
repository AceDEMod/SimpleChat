import "./sizings.css"

export default function LoginForm (props) {
    return (
        <form className="form">
            <h2>Log In</h2>
            <input className="input" type="user" placeholder="Username"/>
            <input className="input" type="pass" placeholder="Password"/>
            <button className="form-button">Submit</button>
        </form>
    )
}