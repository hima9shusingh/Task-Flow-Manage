import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useTaskContext } from '../context/TaskContext';

export const useSocket = () => {
  const socketRef = useRef();
  const { fetchTasks } = useTaskContext();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    socketRef.current = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: { token },
    });

    socketRef.current.on('connect', () => {
      console.log('Connected to socket server');
    });

    // Listeners
    socketRef.current.on('task:created', () => {
      fetchTasks();
    });

    socketRef.current.on('task:updated', () => {
      fetchTasks();
    });

    socketRef.current.on('task:deleted', () => {
      fetchTasks();
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, [fetchTasks]);

  return socketRef.current;
};
