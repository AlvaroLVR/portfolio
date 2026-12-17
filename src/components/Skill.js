import React from 'react'
import logoReact from '../img/react.svg'
import logoJs from '../img/square-js.svg'
import logoBs from '../img/bootstrap.svg'
import logoSass from '../img/sass.svg'
import logoHtml from '../img/html5.svg'
import logoCss from '../img/css3-alt.svg'
import logoFirebase from '../img/firebase.svg'
import logoC from '../img/lenguajeC.svg'
import logoAssem from '../img/assembler.svg'

import logoJava from '../img/java-logo.svg'
import logoSQL from '../img/mysql-logo.svg'
import logoSpringBoot from '../img/spring-boot-logo.svg'

import backgound from '../img/circle-scatter-haikei-2.svg'


export default function Skill() {
    //escribir sobre los proyectos que hice, las tecnologias que manejo, mis intereses y mis aspiraciones. 

    return (
        <div className='col-md-9 bg-dark container-fluid ' style={{ backgroundImage: `url(${backgound})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }} >
            <div className='rows'>
                <div className='row mt-4'>
                    <h4 className='text-white'>Frontend</h4>
                    <div className='d-flex flex-row justify-content-around my-4 align-items-center'>
                        <img className='' src={logoHtml} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoCss} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoSass} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoBs} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoReact} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoJs} style={{ height: '70px' }} alt='' />
                    </div>
                    <h4 className='text-white'>Backend y Bases de Datos</h4>
                    <div className='d-flex flex-row justify-content-around my-4 align-items-center'>
                        <img className='' src={logoJava} style={{ height: '100px' }} alt='' />
                        <img className='' src={logoSpringBoot} style={{ height: '50px' }} alt='' />
                        <img className='' src={logoSQL} style={{ height: '70px' }} alt='' />
                        <img className='' src={logoFirebase} style={{ height: '60px' }} alt='' />
                    </div>
                    <h4 className='text-white'>Otros Lenguajes</h4>
                    <div className='d-flex flex-row justify-content-around my-4 align-items-center'>
                        <img className='' src={logoC} style={{ height: '70px' }} alt='' />
                        <img className='' src={logoAssem} style={{ height: '67px' }} alt='' />
                    </div>
                </div>
                <div className='row mt-4'>
                    <h4 className='text-white'>Proyects</h4>
                    <div className='col-md-9 container'>
                        <p className='text-white fs-6 lh-lg fw-semibold'></p>
                    </div>
                </div>
            </div>
        </div>
    )
}