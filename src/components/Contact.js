import React from 'react'
import background from '../img/wave-haikei.svg'



export default function Contact() {


  
  return (
    <div className='col-md-9 bg-dark text-white container-fluid d-flex flex-column' style={{ height: '100vh', backgroundImage: `url(${background})`, backgroundSize: 'cover' }}>

      <div className='row d-flex justify-content-center' >
        <div className='col-md-8 d-flex flex-column justify-content-center' style={{ height: '100vh' }}>
          
          <form   >
            <div className='border rounded-2 p-3'>
              <div class="row g-3">
                <div class="col mb-3">

                  <input type="text" id='name' class="form-control text-white bg-dark"  placeholder="Nombre"  required />
                  
                </div>
                <div class="col mb-3">

                  <input type="email" id='email' class="form-control text-white bg-dark"  placeholder="name@example.com" required  />

                </div>
              </div>
              <div class="row g-3">
                <div class="col mb-3">

                  <input type="text" id='subject' class="form-control text-white bg-dark "  placeholder="Asunto"  required />

                </div>
              </div>
              <div class="row g-3">
                <div class="col mb-3">

                  <textarea id='message' type='text' class="form-control text-white bg-dark" placeholder="Deja tu mensaje"  style={{ height: '100px' }}></textarea>

                </div>
              </div>
              <div className='row g-3 mt-1'>
                <div className='col-md-2 '>
                  <button type="submit" class="btn btn-outline-light">Enviar</button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

    </div>
  )
}
