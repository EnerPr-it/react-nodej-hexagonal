import { useEffect, useState } from 'react';
import io from 'socket.io-client';

export const useSocket = (url = 'http://localhost:3000') => {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // Conectar al servidor de Socket.io
        const newSocket = io(url, {
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
            reconnectionAttempts: 5
        });

        // Listeners de conexión
        newSocket.on('connect', () => {
            console.log('Conectado al servidor Socket.io');
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            console.log('Desconectado del servidor Socket.io');
            setIsConnected(false);
        });

        newSocket.on('connect_error', (error) => {
            console.error('Error de conexión Socket.io:', error);
        });

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };
    }, [url]);

    return { socket, isConnected };
};
