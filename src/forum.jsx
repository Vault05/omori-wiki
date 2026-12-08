import { useState, useEffect } from "react";
import StandartP from "./standartP.jsx";
import "./App.css";
const API_URL = import.meta.env.VITE_API_URL || "https://omori-wiki-backend.onrender.com";  
const CATEGORIES = ["Dicas", "Dúvidas", "Teorias", "Arte", "Discussão"];
const getUser = () => localStorage.getItem("omoriUser");

function timeAgo(ts) {
    const diff = Math.floor(Date.now() / 1000 - ts);
    if (diff < 60) return "agora mesmo";
    if (diff < 3600) return `há ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `há ${Math.floor(diff / 3600)} h`;
    return `há ${Math.floor(diff / 86400)} d`;
}

/* ---------- Janela de criar tópico ---------- */
function PostForm({ user, onClose, onCreated }) {
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [content, setContent] = useState("");
    const [spoiler, setSpoiler] = useState("");
    const [image, setImage] = useState(null);
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSending(true);
        const formData = new FormData();
        formData.append("author", user);
        formData.append("title", title);
        formData.append("category", category);
        formData.append("content", content);
        formData.append("spoiler", spoiler);
        if (image) formData.append("image", image);
        try {
            // Sem header Content-Type: o navegador coloca o correto (com o "boundary")
            const res = await fetch(`${API_URL}/api/posts`, { method: "POST", body: formData });
            const data = await res.json();
            if (data.success) {
                onCreated(data.post);
                onClose();
            } else {
                setError(data.message);
            }
        } catch {
            setError("Erro de conexão com o servidor.");
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="windowBackdrop" onClick={onClose}>
            <div className="authCardWindow forumModal" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="windowCloseBtn" onClick={onClose} title="Fechar">✕</button>
                <div className="itemsWindowHeader">
                    <h2>NOVO TÓPICO</h2>
                    <i>Postando como @{user}</i>
                </div>
                <form className="authForm" onSubmit={handleSubmit}>
                    {error && <p className="authError">{error}</p>}
                    <input className="forumInput" placeholder="Título" value={title} maxLength={120}
                        onChange={(e) => setTitle(e.target.value)} required />
                    <select className="forumInput" value={category} onChange={(e) => setCategory(e.target.value)}>
                        {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                    </select>
                    <textarea className="forumInput" placeholder="Escreva seu tópico..." value={content}
                        onChange={(e) => setContent(e.target.value)} required />
                    <textarea className="forumInput" placeholder="Spoilers (opcional, ficará escondido)" value={spoiler}
                        onChange={(e) => setSpoiler(e.target.value)} />
                    <input type="file" accept="image/png,image/jpeg,image/gif,image/webp"
                        onChange={(e) => setImage(e.target.files[0] ?? null)} />
                    <div className="btnContainer">
                        <button type="submit" className="btn" disabled={sending}>
                            {sending ? "PUBLICANDO..." : "PUBLICAR"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

/* ---------- Um tópico ---------- */
function PostCard({ post, onLike, onReply }) {
    const [showComments, setShowComments] = useState(false);
    const [showSpoiler, setShowSpoiler] = useState(false);
    const [replyText, setReplyText] = useState("");

    const submitReply = async (e) => {
        e.preventDefault();
        if (!replyText.trim()) return;
        const ok = await onReply(post.id, replyText);
        if (ok) setReplyText("");
    };

    return (
        <article className="forumPost" id={post.id}>
            <h2>{post.title}</h2>
            <p className="forumMeta">
                <span className="forumCategory">{post.category}</span>
                @{post.author} · {timeAgo(post.created_at)}
            </p>

            {post.content.split("\n").filter(Boolean).map((p, i) => (<p key={i}>{p}</p>))}

            {post.image && (
                <img className="forumPostImg" src={`${API_URL}/uploads/${post.image}`} alt={post.title} />
            )}

            {post.spoiler && (
                <>
                    {showSpoiler && (
                        <div className="forumSpoiler">
                            {post.spoiler.split("\n").filter(Boolean).map((p, i) => (<p key={i}>{p}</p>))}
                        </div>
                    )}
                    <div className="btnContainer">
                        <button type="button" className="btn" onClick={() => setShowSpoiler((v) => !v)}>
                            {showSpoiler ? "Ocultar Spoilers" : "Revelar Spoilers"}
                        </button>
                    </div>
                </>
            )}

            <div className="forumActions">
                <button type="button" className={`forumActionBtn ${post.liked ? "liked" : ""}`}
                    onClick={() => onLike(post.id)}>
                    {post.liked ? "♥" : "♡"} {post.likes}
                </button>
                <button type="button" className="forumActionBtn" onClick={() => setShowComments((v) => !v)}>
                    💬 {post.replies.length}
                </button>
            </div>

            {showComments && (
                <div className="forumReplies">
                    {post.replies.length === 0 && <p className="forumHint">Nenhum comentário ainda.</p>}
                    {post.replies.map((r) => (
                        <div className="forumReply" key={r.id}>
                            <small>@{r.author} · {timeAgo(r.created_at)}</small>
                            <p>{r.text}</p>
                        </div>
                    ))}
                    <form className="forumReplyForm" onSubmit={submitReply}>
                        <input className="forumInput" placeholder="Escreva um comentário..." value={replyText}
                            maxLength={1000} onChange={(e) => setReplyText(e.target.value)} />
                        <div className="btnContainer"><button type="submit" className="btn">ENVIAR</button></div>
                    </form>
                </div>
            )}
        </article>
    );
}

/* ---------- Página ---------- */
function ForumP() {
    const [user, setUser] = useState(getUser());
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [activeFilter, setActiveFilter] = useState("todos");

    // 1) Reage a login/logout feitos no cabeçalho
    useEffect(() => {
        const sync = () => setUser(getUser());
        window.addEventListener("omori-auth", sync);
        return () => window.removeEventListener("omori-auth", sync);
    }, []);

// 2) Busca os posts no Flask ao abrir a página e a cada 15 s
useEffect(() => {
    let cancelled = false; // evita atualizar estado se a página já foi fechada

    const fetchPosts = async () => {
        try {
            const query = user ? `?user=${encodeURIComponent(user)}` : "";
            const res = await fetch(`${API_URL}/api/posts${query}`);
            if (!res.ok) throw new Error();
            const data = await res.json();
            if (!cancelled) {
                setPosts(data);
                setError("");
            }
        } catch {
            if (!cancelled) setError("Não foi possível carregar o fórum. O servidor Flask está ligado?");
        } finally {
            if (!cancelled) setLoading(false);
        }
    };

    fetchPosts();
    const timer = setInterval(fetchPosts, 15000);
    return () => {
        cancelled = true;
        clearInterval(timer);
    };
}, [user]);
    const handleLike = async (postId) => {
        if (!user) { alert("Entre na sua conta para curtir."); return; }
        try {
            const res = await fetch(`${API_URL}/api/posts/${postId}/like`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user }),
            });
            const data = await res.json();
            if (data.success) {
                setPosts((prev) => prev.map((p) =>
                    p.id === postId ? { ...p, likes: data.likes, liked: data.liked } : p));
            }
        } catch { alert("Erro de conexão com o servidor."); }
    };

    const handleReply = async (postId, text) => {
        if (!user) { alert("Entre na sua conta para comentar."); return false; }
        try {
            const res = await fetch(`${API_URL}/api/posts/${postId}/reply`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ author: user, text }),
            });
            const data = await res.json();
            if (data.success) {
                setPosts((prev) => prev.map((p) =>
                    p.id === postId ? { ...p, replies: data.replies } : p));
                return true;
            }
            alert(data.message);
        } catch { alert("Erro de conexão com o servidor."); }
        return false;
    };

    const availableFilters = [...new Set(posts.map((p) => p.category))]
        .sort((a, b) => a.localeCompare(b, "pt-BR"));
    const filteredPosts = posts.filter((p) => activeFilter === "todos" || p.category === activeFilter);

    return (
        <>
            <StandartP />
            <div className="charactersBody">
                <aside className="sidebar forumSidebar">
                    <h2>Tópicos</h2>
                    <div className="contentLinks">
                        <ul>
                            {filteredPosts.map((p) => (
                                <li key={p.id}><a href={`#${p.id}`}>{p.title}</a></li>
                            ))}
                        </ul>
                    </div>
                </aside>

                <div className="charactersMain">
                    <div className="forumTopBar">
                        <div className="filterButtons" aria-label="Filtrar tópicos">
                            <button type="button" className={`filterButton ${activeFilter === "todos" ? "active" : ""}`}
                                aria-pressed={activeFilter === "todos"} onClick={() => setActiveFilter("todos")}>Todos</button>
                            {availableFilters.map((f) => (
                                <button key={f} type="button" className={`filterButton ${activeFilter === f ? "active" : ""}`}
                                    aria-pressed={activeFilter === f} onClick={() => setActiveFilter(f)}>{f}</button>
                            ))}
                        </div>
                        {user ? (
                            <div className="btnContainer">
                                <button type="button" className="btn" onClick={() => setShowForm(true)}>+ NOVO TÓPICO</button>
                            </div>
                        ) : (
                            <span className="forumHint">Clique em "Entrar" no topo para postar, curtir e comentar.</span>
                        )}
                    </div>

                    {loading && <p className="forumStatus">Carregando...</p>}
                    {error && <p className="forumStatus forumError">{error}</p>}
                    {!loading && !error && filteredPosts.length === 0 && (
                        <p className="forumStatus">Nenhum tópico ainda. Seja o primeiro!</p>
                    )}

                    <div className="forumList">
                        {filteredPosts.map((post) => (
                            <PostCard key={post.id} post={post} onLike={handleLike} onReply={handleReply} />
                        ))}
                    </div>
                </div>
            </div>

            {showForm && (
                <PostForm user={user} onClose={() => setShowForm(false)}
                    onCreated={(post) => setPosts((prev) => [post, ...prev])} />
            )}
        </>
    );
}

export default ForumP;