import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Create() {
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const navigate= useNavigate();
const handlesubmit = () => {

}

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
      <div className='w-50 border bg-secondary text-white p-5'>
        <h3>ajouter un nouveau utilisateur</h3>
        <form onSubmit={handlesubmit}>
          <div>
            <label htmlFor="name">Name: </label>
            
            <input type="text" name='name' className='form-cntrol' value={name} onChange={(e)=> setName(e.target.value)} placeholder='entrer votre nom complet' />
          </div>
          <div>
            <label htmlFor="email">Email: </label>
            <input type="email" name='email' className='form-cntrol' value={email} onChange={(e)=> setEmail(e.target.value)} placeholder='entrer votre email' />
          </div><br />
          <button className='btn btn-info'>Envoyer</button>

        </form>
      </div>
    </div>
  )
}

export default Create