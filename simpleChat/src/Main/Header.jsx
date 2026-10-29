import "./styles/header.css"

export default function Header (porps) {

    return (
        <div className="container">

            <button className="buttons">
                <a>Profile</a>
            </button>

            <button className="buttons">
                <a>Friends</a>
            </button>

            <button className="buttons">
                <a>Chat</a>
            </button>

            <button className="buttons">
                <a>Settings</a>
            </button>

            {/* my "logo" */}
            <h1 className="myh1">SimpleChat</h1>

        </div>
    )
}