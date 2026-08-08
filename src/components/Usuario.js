// src/components/Usuario.js
import React, { useState } from 'react';
import Formulario from './Formulario';
import ListaUsuarios from './ListaUsuarios';
import './Usuario.css'; // Opcional para estilos

const Usuario = () => {
    // Estado inicial
    const [usuarios, setUsuarios] = useState([
        { id: 1, nombre: 'Ana María Gómez', correo: 'ana.gomez@email.com', rol: 'Cliente', telefono: '3101234567' },
        { id: 2, nombre: 'Carlos Pérez', correo: 'carlos.perez@email.com', rol: 'Prestador', telefono: '3209876543' }
    ]);

    // Función para agregar un nuevo usuario/prestador
    const agregarUsuario = (nuevoUsuario) => {
        setUsuarios([...usuarios, { id: Date.now(), ...nuevoUsuario }]);
    };

    // Función para eliminar un registro del sistema 
    const eliminarUsuario = (id) => {
        const usuariosActualizados = usuarios.filter(user => user.id !== id);
        setUsuarios(usuariosActualizados);
    };

    return (
        <div className="usuario-container">
            <h2>Módulo de Gestión de Usuarios - Fixhome</h2>
            <p>Conectando clientes y prestadores de servicios en Bogotá[cite: 1].</p>
            
            {/* Componente Formulario para captura de información */}
            <Formulario agregarUsuario={agregarUsuario} />
            
            {/* Componente Lista Dinámica para visualizar y eliminar registros */}
            <ListaUsuarios usuarios={usuarios} eliminarUsuario={eliminarUsuario} />
        </div>
    );
};

export default Usuario;