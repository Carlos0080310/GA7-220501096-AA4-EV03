// src/components/Formulario.js
import React, { useState } from 'react';

const Formulario = ({ agregarUsuario }) => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [rol, setRol] = useState('Cliente');
    const [telefono, Telefono] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validaciones básicas de campos obligatorios
        if (nombre.trim() === '' || correo.trim() === '' || telefono.trim() === '') {
            setError(true);
            return;
        }

        setError(false);

        // Envía el nuevo registro al componente principal
        agregarUsuario({ nombre, correo, rol, telefono });

        // Limpia el formulario
        setNombre('');
        setCorreo('');
        setRol('Cliente');
        Telefono('');
    };

    return (
        <div className="formulario-seccion">
            <h3>Registro de Nuevo Usuario / Prestador</h3>
            {error && <p className="error-msg">⚠️ Todos los campos son obligatorios.</p>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nombre Completo:</label>
                    <input 
                        type="text" 
                        placeholder="Ej. Juan Pérez" 
                        value={nombre} 
                        onChange={(e) => setNombre(e.target.value)} 
                    />
                </div>

                <div className="form-group">
                    <label>Correo Electrónico:</label>
                    <input 
                        type="email" 
                        placeholder="correo@fixhome.com" 
                        value={correo} 
                        onChange={(e) => setCorreo(e.target.value)} 
                    />
                </div>

                <div className="form-group">
                    <label>Teléfono / Celular:</label>
                    <input 
                        type="text" 
                        placeholder="3000000000" 
                        value={telefono} 
                        onChange={(e) => Telefono(e.target.value)} 
                    />
                </div>

                <div className="form-group">
                    <label>Rol en la plataforma:</label>
                    <select value={rol} onChange={(e) => setRol(e.target.value)}>
                        <option value="Cliente">Cliente</option>
                        <option value="Prestador">Prestador de Servicio</option>
                    </select>
                </div>

                <button type="submit" className="btn-submit">Registrar en Fixhome</button>
            </form>
        </div>
    );
};

export default Formulario;