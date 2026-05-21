import { io, Socket } from 'socket.io-client';

// Change this to your server's IP when deploying
const SERVER_URL = 'http://localhost:3000';

let socket: Socket | null = null;

export const connect = (userId: string, room: string): Socket => {
  socket = io(SERVER_URL);
  socket.on('connect', () => {
    console.log('Connected to signaling server');
    socket?.emit('join', { userId, room });
  });
  return socket;
};

export const disconnect = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = (): Socket | null => socket;
