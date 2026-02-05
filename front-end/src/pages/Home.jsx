import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../hooks/useSocket";

function Home() {
    const { user, logout } = useAuth();
    const { socket, isConnected } = useSocket('http://localhost:4000');
    const [nuevoComentario, setNuevoComentario] = useState({});
    const [publicacionesActualizadas, setPublicacionesActualizadas] = useState([]);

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

    return (
        <div>
            <h1>Bienvenido 🔐</h1>
            <p>ID: {user.id}</p>
            <p>Email: {user.email}</p>

            <div style={{ 
                padding: '10px', 
                marginBottom: '15px',
                backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
                border: `1px solid ${isConnected ? '#c3e6cb' : '#f5c6cb'}`,
                borderRadius: '4px'
            }}>
                <p><strong>Estado de conexión:</strong> {isConnected ? '🟢 Conectado' : '🔴 Desconectado'}</p>
            </div>

            <button onClick={logout}>Logout</button>
            
            {publicacionesActualizadas.map((publicacion) => (
                <div key={publicacion.publicacion_id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                    <h3>Publicación #{publicacion.publicacion_id}</h3>
                    <p><strong>Autor:</strong> Usuario {publicacion.user_id}</p>
                    <p><strong>Contenido:</strong> {publicacion.detalle}</p>
                    
                    {publicacion.comentarios && publicacion.comentarios.length > 0 && (
                        <div style={{ marginLeft: '20px', marginTop: '10px' }}>
                            <h4>Comentarios:</h4>
                            {publicacion.comentarios.map((comentario) => (
                                <div key={comentario.comentario_id} style={{ backgroundColor: '#f5f5f5', padding: '8px', margin: '5px 0' }}>
                                    <p><strong>Usuario {comentario.user_id}:</strong> {comentario.comentario}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    <div style={{ marginLeft: '20px', marginTop: '15px', backgroundColor: '#f9f9f9', padding: '10px', borderRadius: '5px' }}>
                        <h5>Agregar comentario:</h5>
                        <textarea
                            value={nuevoComentario[publicacion.publicacion_id] || ""}
                            onChange={(e) => setNuevoComentario((prev) => ({
                                ...prev,
                                [publicacion.publicacion_id]: e.target.value
                            }))}
                            placeholder="Escribe tu comentario aquí..."
                            style={{
                                width: '100%',
                                padding: '8px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                fontFamily: 'Arial',
                                minHeight: '60px',
                                boxSizing: 'border-box'
                            }}
                        />
                        <button
                            onClick={() => handleAgregarComentario(publicacion.publicacion_id)}
                            style={{
                                marginTop: '8px',
                                padding: '8px 16px',
                                backgroundColor: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Enviar comentario
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Home;
