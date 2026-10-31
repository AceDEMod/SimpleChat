import "./styles/header.css"

export default function Header ({setPage}) {

    const handleNavigation = (e) => {
        const buttonText = e.target.innerText.toLowerCase();
        setPage(buttonText);
    };

    return (
        <div className="container">

            <button 
            className="buttons"
            onClick={handleNavigation}
            >
                Profile
            </button>

            <button 
            className="buttons"
            onClick={handleNavigation}
            >
                Friends
            </button>

            <button 
            className="buttons"
            onClick={handleNavigation}
            >
                Chat
            </button>

            <button 
            className="buttons"
            onClick={handleNavigation}
            >
                Settings
            </button>

            {/* my "logo" */}
            <h1 className="myh1">SimpleChat</h1>

        </div>
    )
}