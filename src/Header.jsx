import reactLogo from './assets/react.svg'
function Header() {
    return (
        <>
    <header>
        <nav>
            <img src={reactLogo}  alt="React Logo"/>
           <span>
            ReactFacts
           </span>
        </nav>
        </header>
    </>
    )
};
export default Header;