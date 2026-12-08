import { Link } from 'react-router-dom';
import { useState } from 'react';
import omoriLogo from './assets/omoriLogo.png';
import './App.css';
import AuthModal from './auth.jsx';
function StandartP() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [user, setUser] = useState(localStorage.getItem("omoriUser"));
    const handleLogin = (name) => {
        localStorage.setItem("omoriUser", name);
        setUser(name);
        window.dispatchEvent(new Event("omori-auth"));
    };
    const handleLogout = () => {
        localStorage.removeItem("omoriUser");
        setUser(null);
        window.dispatchEvent(new Event("omori-auth"));
    };
    return (
        <>
            <header className="geralHeader">
                <div className="headerLogo">
                    <Link to='/'><img src={omoriLogo} height="90px" alt="Omori Logo" /></Link>
                </div>
                <nav className="geralNav">
                    <div className="navLinks">
                        <Link to='/Bestiary'>Bestiário</Link>
                        <Link to='/Achievements'>Conquistas</Link>
                        <Link to='/CommunityForum'>Fórum</Link>
                        <Link to='/Story'>História</Link>
                        <Link to='/Items'>Itens</Link>
                        <Link to='/Locations'>Locais</Link>
                        <Link to='/Map'>Mapa</Link>
                        <Link to='/Mechanics'>Mecânicas</Link>
                        <Link to='/Missions'>Missões</Link>
                        <Link to='/Characters'>Personagens</Link>
                        <Link to='/Paths'>Rotas</Link>
                    </div>
                    <div className="btnContainer">
                        {user ? (
                            <button className="btn loginBtn" onClick={handleLogout}>@{user} (Sair)</button>
                        ) : (
                            <button className="btn loginBtn" onClick={() => setIsAuthOpen(true)}>Entrar</button>
                        )}
                    </div>
                </nav>
            </header>
            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLoginSuccess={handleLogin} />
        </>
    );
}

export default StandartP;