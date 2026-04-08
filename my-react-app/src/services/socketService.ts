import { io, Socket } from 'socket.io-client';
import { useEffect, useRef } from 'react';

let socket: Socket | null = null;

const connectSocket = (token: string) => {
    socket = io('YOUR_SOCKET_SERVER_URL', {
        auth: {
            token,
        },
    });

    socket.on('connect', () => {
        console.log('Socket connected:', socket?.id);
    });

    socket.on('disconnect', () => {
        console.log('Socket disconnected');
    });
};

const disconnectSocket = () => {
    if (socket) {
        socket.disconnect();
        socket = null;
    }
};

const emitEvent = (event: string, data: any) => {
    if (socket) {
        socket.emit(event, data);
    }
};

const useSocket = (token: string) => {
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        connectSocket(token);
        socketRef.current = socket;

        return () => {
            disconnectSocket();
        };
    }, [token]);

    return { emitEvent };
};

export { useSocket, connectSocket, disconnectSocket, emitEvent };