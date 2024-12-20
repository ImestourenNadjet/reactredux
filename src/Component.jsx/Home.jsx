import React from 'react'
import { userData } from './Data'

import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='container'>
    <h2>Crud app redux toolkit</h2>
    <Link className='btn btn-success my-3'>Ajouter</Link>
    <h3>Liste des utilisateurs</h3>
    <table className='table'>
        <thead>
            <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>email</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {userData.map((user ,  index) => ( 
                <tr key={index}>
                    <td >{user.id}</td>
                    <td >{user.name}</td>
                    <td >{user.email}</td>
                    <td>
                        <Link to={`/edit/${user.id}`} className='btn btn-primary btn-sm'>Modifier</Link>
                        <button className='btn btn-danger btn-sm ms-2'>Supprimer</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
    </div>
  )
}

export default Home