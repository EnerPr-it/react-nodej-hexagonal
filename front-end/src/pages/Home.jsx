import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../hooks/useSocket";
import "./Home.css";

function Home() {
    const { user, logout } = useAuth();
    const { socket, isConnected } = useSocket('http://localhost:4000');
    const [nuevoComentario, setNuevoComentario] = useState({});
    const [publicacionesActualizadas, setPublicacionesActualizadas] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showModalPerfil, setShowModalPerfil] = useState(false);
    const [newPublication, setNewPublication] = useState("");
    const [loadingPublication, setLoadingPublication] = useState(false);

    useEffect(() => {
        if (user?.publicaciones) {
            setPublicacionesActualizadas(user.publicaciones);
        }
    }, [user?.publicaciones]);

    // Escuchar eventos de nuevos comentarios desde el servidor
    useEffect(() => {
        if (!socket) return;

        socket.on('comment-added', (data) => {
            console.log('Nuevo comentario recibido:', data);
            setPublicacionesActualizadas((prev) =>
                prev.map((pub) => {
                    if (pub.publicacion_id === data.publicacion_id) {
                        return {
                            ...pub,
                            comentarios: [
                                ...pub.comentarios,
                                {
                                    comentario_id: data.comentario_id,
                                    comentario: data.comentario,
                                    user_id: data.user_id
                                }
                            ]
                        };
                    }
                    return pub;
                })
            );
        });

        return () => {
            socket.off('nuevoComentario');
        };
    }, [socket]);

    const handleAgregarComentario = (publicacion_id) => {
        const texto = nuevoComentario[publicacion_id]?.trim();
        
        if (texto) {
            const nuevoComentarioData = {
                comentario_id: Date.now(),
                comentario: texto,
                user_id: user.id,
                publicacion_id
            };

            // Emitir evento de Socket.io
            if (socket && isConnected) {
                socket.emit('nuevoComentario', nuevoComentarioData);
            } else {
                // Fallback: actualizar localmente si no hay conexión
                setPublicacionesActualizadas((prev) =>
                    prev.map((pub) => {
                        if (pub.publicacion_id === publicacion_id) {
                            return {
                                ...pub,
                                comentarios: [
                                    ...pub.comentarios,
                                    nuevoComentarioData
                                ]
                            };
                        }
                        return pub;
                    })
                );
            }

            setNuevoComentario((prev) => ({
                ...prev,
                [publicacion_id]: ""
            }));
        }
    };

    const handleCrearPublicacion = async () => {
        if (!newPublication.trim()) return;

        setLoadingPublication(true);
        try {
            const response = await fetch("http://localhost:4000/api/publicacion", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ detalle: newPublication })
            });

            if (!response.ok) throw new Error("Error al crear publicación");

            const data = await response.json();
            
            // Agregar nueva publicación a la lista
            const nuevaPub = {
                publicacion_id: data.publicacion_id || data.id || Date.now(),
                user_id: user.id,
                detalle: newPublication,
                comentarios: []
            };

            setPublicacionesActualizadas([nuevaPub, ...publicacionesActualizadas]);
            setNewPublication("");
            setShowModal(false);
        } catch (error) {
            console.error("Error:", error);
            alert("Error al crear la publicación");
        } finally {
            setLoadingPublication(false);
        }
    };

    return (
        <div className="home-container">
            <div className="home-header">
                <h1>🔐 Bienvenido</h1>

                <div className="user-info">
                    <div className="info-item">
                        <p><strong>ID</strong></p>
                        <p>{user.id}</p>
                    </div>
                    <div className="info-item">
                        <p><strong>Email</strong></p>
                        <p>{user.email}</p>
                    </div>
                </div>

                <div className={`status-box ${isConnected ? 'status-connected' : 'status-disconnected'}`}>
                    <span>{isConnected ? '🟢 Conectado' : '🔴 Desconectado'}</span>
                    <span>Estado de conexión</span>
                </div>

                <div className="home-buttons">
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>✏️ Nueva Publicación</button>
                    <button className="btn btn-secondary" onClick={() => setShowModalPerfil(true)}>👤 Perfil</button>
                    <button className="btn btn-danger" onClick={logout}>Cerrar Sesión</button>
                </div>
            </div>

            <div className="publications-section">
                {publicacionesActualizadas.length > 0 ? (
                    publicacionesActualizadas.map((publicacion) => (
                        <div key={publicacion.publicacion_id} className="publication">
                            <h3>Publicación #{publicacion.publicacion_id}</h3>
                            <div className="publication-content">
                                <p><strong>Autor:</strong> Usuario {publicacion.user_id}</p>
                                <p>{publicacion.detalle}</p>
                            </div>

                            {publicacion.comentarios && publicacion.comentarios.length > 0 && (
                                <div className="comments-section">
                                    <div className="comments-title">💬 Comentarios ({publicacion.comentarios.length})</div>
                                    {publicacion.comentarios.map((comentario) => (
                                        <div key={comentario.comentario_id} className="comment">
                                            <div className="comment-text">"{comentario.comentario}"</div>
                                            <div className="comment-user">Por: Usuario {comentario.user_id}</div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="comment-input-group">
                                <input
                                    type="text"
                                    value={nuevoComentario[publicacion.publicacion_id] || ""}
                                    onChange={(e) => setNuevoComentario((prev) => ({
                                        ...prev,
                                        [publicacion.publicacion_id]: e.target.value
                                    }))}
                                    placeholder="Escribe tu comentario..."
                                />
                                <button onClick={() => handleAgregarComentario(publicacion.publicacion_id)}>
                                    Enviar
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>📭 No hay publicaciones disponibles</p>
                    </div>
                )}
            </div>

            {/* Modal para crear publicación */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Nueva Publicación</h2>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>

                        <div className="modal-body">
                            <textarea
                                value={newPublication}
                                onChange={(e) => setNewPublication(e.target.value)}
                                placeholder="¿Qué estás pensando?"
                                maxLength={500}
                                className="modal-textarea"
                            />
                            <div className="char-count">
                                {newPublication.length}/500
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button 
                                className="btn btn-secondary" 
                                onClick={() => setShowModal(false)}
                            >
                                Cancelar
                            </button>
                            <button 
                                className="btn btn-primary" 
                                onClick={handleCrearPublicacion}
                                disabled={loadingPublication || !newPublication.trim()}
                            >
                                {loadingPublication ? "Publicando..." : "Publicar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showModalPerfil && (
                <div className="modal-overlay" onClick={() => setShowModalPerfil(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Perfil de Usuario</h2>
                            <button className="modal-close" onClick={() => setShowModalPerfil(false)}>✕</button>
                        </div>

                        <div className="modal-body">
                            <p><strong>Nombre:</strong> {user.nombre}</p>
                            <p><strong>Apellido:</strong> {user.apellido}</p>
                            <p><strong>Alias:</strong> {user.alias}</p>
                            <p><strong>correo:</strong> {user.email}</p>
                        </div>

                        <div className="modal-footer">
                            <button 
                                className="btn btn-secondary" 
                                onClick={() => setShowModalPerfil(false)}
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;
