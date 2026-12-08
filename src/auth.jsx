import { useState, useEffect } from "react";
import './App.css';
const API_URL = import.meta.env.VITE_API_URL || "https://omori-wiki-backend.onrender.com";  
function AuthModal({ isOpen, onClose, onLoginSuccess }) {
    const [isSignup, setIsSignup] = useState(false);
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);
    if (!isOpen) return null;
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMsg("");
        const endpoint = isSignup ? `${API_URL}/api/signup` : `${API_URL}/api/login`;
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user, password })
            });
            const data = await res.json();
            if (data.success) {
                if (isSignup) {
                    setSuccessMsg("Conta criada! Faça login.");
                    setIsSignup(false);
                    setPassword("");
                } else {
                    setSuccessMsg("Login realizado!");
                    setTimeout(() => {
                        onLoginSuccess(user);
                        onClose();
                    }, 800);
                }
            } else {
                setError(data.message);
            }
        } catch {
            setError("Erro de conexão com o servidor.");
        }
    };
    return (
        <div className="windowBackdrop" onClick={onClose}>
            <div className="authCardWindow" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="windowCloseBtn" onClick={onClose} title="Fechar">✕</button>
                <div className="itemsWindowHeader">
                    <h2>{isSignup ? "REGISTRAR-SE" : "ENTRAR"}</h2>
                    <i>{isSignup ? "Crie sua conta no Headspace" : "Acesse sua conta"}</i>
                </div>
                <form className="authForm" onSubmit={handleSubmit}>
                    {error && <p className="authError">{error}</p>}
                    {successMsg && <p className="authSuccess">{successMsg}</p>}
                    <input type="text" placeholder="Usuário" value={user} onChange={(e) => setUser(e.target.value)} className="forumInput" required />
                    <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className="forumInput" required />
                    <div className="btnContainer">
                        <button type="submit" className="btn">{isSignup ? "CRIAR CONTA" : "ENTRAR"}</button>
                    </div>
                </form>
                <div className="authSwitch">
                    <button type="button" className="authSwitchBtn" onClick={() => { setIsSignup(!isSignup); setError(""); setSuccessMsg(""); }}>
                        {isSignup ? "Já tem uma conta? Entre aqui" : "Não tem conta? Registre-se"}
                    </button>
                </div>
            </div>
        </div>
    );
}
export default AuthModal;