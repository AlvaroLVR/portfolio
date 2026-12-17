import React from 'react'
import logoProyect from '../img/proyects.svg'
import logoContact from '../img/contact.svg'
import logoStudies from '../img/studies.svg'
import logoSkill from '../img/skill.svg'
import logoAbout from '../img/about.svg'

import { Link } from 'react-router-dom'

export default function NavBar() {
    return (
        <aside className='col-md-3 bg-dark text-white d-flex flex-column justify-content-center px-4 py-4'>
            <div className='mb-4'>
                <h5 className='fw-semibold mb-2'>Desarrollador Full-Stack Jr</h5>
                <p className='fs-6 text-white-50 lh-base mb-0'>
                    ¡Hola! Soy Alvaro Valencia Rojas, desarrollador argentino viviendo en
                    Madrid y estudiante de DAM.
                </p>
            </div>

            <nav aria-label='Navegación principal'>
                <ul className='navbar-nav mb-3'>
                    <li className='nav-item'>
                        <Link
                            to='/portfolio'
                            className='nav-link text-white d-inline-flex align-items-center px-0 py-2'
                        >
                            <img
                                className='me-2 flex-shrink-0'
                                src={logoStudies}
                                alt=''
                                aria-hidden='true'
                            />
                            Sobre mí
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link
                            to='/Proyects'
                            className='nav-link text-white d-inline-flex align-items-center px-0 py-2'
                        >
                            <img
                                className='me-2 flex-shrink-0'
                                src={logoProyect}
                                alt=''
                                aria-hidden='true'
                            />
                            Proyectos
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link
                            to='/Skill'
                            className='nav-link text-white d-inline-flex align-items-center px-0 py-2'
                        >
                            <img
                                className='me-2 flex-shrink-0'
                                src={logoSkill}
                                alt=''
                                aria-hidden='true'
                            />
                            Skills
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <Link
                            to='/Contact'
                            className='nav-link text-white d-inline-flex align-items-center px-0 py-2'
                        >
                            <img
                                className='me-2 flex-shrink-0'
                                src={logoContact}
                                alt=''
                                aria-hidden='true'
                            />
                            Contáctame
                        </Link>
                    </li>
                </ul>
            </nav>

            <ul
                className='navbar-nav border-top border-secondary pt-3'
                id='list-social-media'
            >
                <li className='nav-item'>
                    <a
                        href='https://github.com/AlvaroLVR'
                        target='_blank'
                        rel='noreferrer'
                        className='nav-link text-white-50 px-0 py-1 small'
                    >
                        GitHub
                    </a>
                </li>
                <li className='nav-item'>
                    <a
                        href='https://www.linkedin.com/in/alvarolvr/'
                        target='_blank'
                        rel='noreferrer'
                        className='nav-link text-white-50 px-0 py-1 small'
                    >
                        LinkedIn
                    </a>
                </li>
            </ul>
        </aside>
        
    )
}