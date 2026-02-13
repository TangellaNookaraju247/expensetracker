import { io } from 'socket.io-client';

let socket = null;

export function initRealtimeSocket(token) {
  if (socket) return socket;
  socket = io('http://localhost:5000', {
    auth: {
      token,
    },
  });
  socket.on('connect', () => console.log('Realtime socket connected'));
  socket.on('disconnect', () => console.log('Realtime socket disconnected'));
  return socket;
}

export function onRealtimeUpdate(handler) {
  if (!socket) return;
  socket.on('dataChanged', handler);
}
