// src/components/ListaUsuarios.js
import React from 'react';

const ListaUsuarios = ({ usuarios, eliminarUsuario }) => {
    return (
        <div className="lista-usuarios-seccion">
            <h3>Lista de Usuarios Activos (Fixhome)</h3>
            {usuarios.length === 0 ? (
                <p>No hay usuarios registrados en este momento.</p>
            ) : (
                <table className="tabla-usuarios">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((user) => (
                            <tr key={user.id}>
                                <td>{user.nombre}</td>
                                <td>{user.correo}</td>
                                <td>{user.telefono}</td>
                                <td><span className={`badge ${user.rol.toLowerCase()}`}>{user.rol}</span></td>
                                <td>
                                    <button 
                                        className="btn-eliminar" 
                                        onClick={() => eliminarUsuario(user.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ListaUsuarios;