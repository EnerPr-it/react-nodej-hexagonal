import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../hooks/useSocket";
import "./Home.css";
const Home = () => {
    const { user, logout } = useAuth();
    const { socket, isConnected } = useSocket('http://localhost:4000');
    const [nuevoComentario, setNuevoComentario] = useState({});
    const [publicacionesActualizadas, setPublicacionesActualizadas] = useState([]);

}