import React from 'react'
import logoOtto from '../img/otto-krause-logo.svg'
//import logoUtn from '../img/logoutn.png'
import logoAccedia from '../img/logoaccedia.svg'
import logoCoderhouse from '../img/coderhouse.svg'
import logoCodoACodo from '../img/codo-a-codo.webp'
//import logoUser from '../img/user-solid.svg'
import logoUser from '../img/fotoCV.png'
//import backgound from '../img/blurry-gradient-haikei.svg'
import css from '../scss/style.css'
import logoEmail from '../img/envelope-regular.svg'
import logoEarth from '../img/earth-americas-solid.svg'

export default function AboutMeContainer() {
    return (
        <div className='col-md-9 bg-dark text-white container-fluid' style={{ overflowY: 'scroll' }} >
            <div className='rows'>
                <div className='row d-flex align-items-center pt-4 border-bottom border-1'>
                    <div className='col-md-10 my-3'>
                        <h2>Alvaro Leandro Valencia Rojas</h2>
                        <div className='fs-5 d-flex justify-content-start'>
                            <a href="mailto:alvaroleandro74@gmail.com?Subject=PROPUESTA%20LABORAL" className='nav-link text-muted'> <img className='pe-2' src={logoEmail} alt='' style={{ height: '20px' }} /> alvaroleandro74@gmail.com</a>
                            <p className='nav-link text-muted ms-4' ><img className='pe-2' src={logoEarth} alt='' style={{ height: '20px' }} />Madrid, España.</p>
                        </div>
                        <a className='btn btn-outline-light p-2' target={'_blank'} href='https://firebasestorage.googleapis.com/v0/b/portfolio-af80d.appspot.com/o/CurriculumAlvaro.pdf?alt=media&token=e3f859cf-9f84-40b5-97ae-dc133eaf2ac3' download={'https://firebasestorage.googleapis.com/v0/b/portfolio-af80d.appspot.com/o/CurriculumAlvaro.pdf?alt=media&token=e3f859cf-9f84-40b5-97ae-dc133eaf2ac3'}>Download CV</a>
                    </div>
                    <div className='col-md-2 my-3 d-flex align-items-center justify-content-center' >
                        <img src={logoUser} className='justify-content-end m-4' alt='' style={{ height: '140px', borderRadius: '50%' }} />
                    </div>
                </div>

                <div className='row mt-4'>
                    <h4 className='text-white'>Formación</h4>
                    <div
                        className='scroll-formacion d-flex justify-content-start my-4 align-items-stretch flex-nowrap gap-3 pb-2'
                        style={{ overflowX: 'auto', minWidth: 0 }}
                    >
                        <div className='card-formacion flex-shrink-0 d-flex flex-column p-3 border rounded-2 border-white item-hover'>
                            <a target='_blank' rel='noreferrer' href='https://www.ottokrause.edu.ar/'>
                                <img src={logoOtto} alt='' style={{ height: '60px' }} />
                            </a>
                            <p className='text-muted fw-semibold pt-4'>Tecnico Electronico</p>
                            <p className='text-muted fw-semibold'>Programacion de Microcontroladores</p>
                        </div>

                        <div className='card-formacion flex-shrink-0 d-flex flex-column p-3 border rounded-2 border-success item-hover'>
                            <a target='_blank' rel='noreferrer' href='https://www.accediafp.es/'>
                                <img src={logoAccedia} alt='' style={{ height: '60px', width: '210px' }} />
                            </a>
                            <p className='text-muted fw-semibold pt-4'>Estudiante 1° DAM</p>
                            <p className='fw-semibold text-success'>Actualmente</p>
                        </div>

                        <div className='card-formacion flex-shrink-0 d-flex flex-column p-3 border rounded-2 border-white item-hover'>
                            <a target='_blank' rel='noreferrer' href='https://www.coderhouse.com/'>
                                <img src={logoCoderhouse} alt='' style={{ height: '50px' }} />
                            </a>
                            <p className='text-muted fw-semibold pt-4'>Desarrollo Web</p>
                            <p className='text-muted fw-semibold'>Javascript</p>
                            <p className='text-muted fw-semibold'>React Js</p>
                        </div>

                        <div className='card-formacion flex-shrink-0 d-flex flex-column p-3 border rounded-2 border-white item-hover'>
                            <a target='_blank' rel='noreferrer' href='https://www.buenosaires.gob.ar/educacion/codocodo/el-programa'>
                                <img src={logoCodoACodo} alt='' style={{ height: '60px' }} />
                            </a>
                            <p className='text-muted fw-semibold pt-4'>Desarrollo Web - Front-end</p>
                        </div>
                    </div>
                </div>
                <div className='row mt-4'>
                    <div className='col-md-9'>
                        <h4 className='text-white mb-3'>Sobre mí</h4>
                        <p className='text-white fs-6 lh-lg mb-4'>
                            Soy argentino y actualmente vivo en Madrid, España.
                        </p>

                        <section className='mb-4'>
                            <h5 className='text-white fw-semibold fs-6 mb-2'>Primeros pasos</h5>
                            <p className='text-white fs-6 lh-lg mb-0'>
                                Comencé a programar a los 15 años en la secundaria, dando mis primeros
                                pasos con Pascal. En la especialidad de Electrónica me enfoqué en la
                                programación de microcontroladores de 8 bits de Motorola (SH8) en
                                lenguaje C; en el último año pasé a Assembler con pequeños proyectos
                                sobre memorias flash y microcontroladores.
                            </p>
                        </section>

                        <section className='mb-4'>
                            <h5 className='text-white fw-semibold fs-6 mb-2'>Desarrollo web</h5>
                            <p className='text-white fs-6 lh-lg mb-0'>
                                Al terminar la secundaria me centré en el desarrollo web y construí
                                varias páginas de prueba y práctica, dándoles estilo con Bootstrap y
                                Sass. Más adelante aprendí ReactJS y PWA, desarrollando tiendas y
                                aplicaciones para teléfonos.
                            </p>
                        </section>

                        <section className='mb-4'>
                            <h5 className='text-white fw-semibold fs-6 mb-2'>Experiencia laboral</h5>
                            <p className='text-white fs-6 lh-lg mb-0'>
                                Desde 2023 trabajé durante 3 años en Fk-tech como Analista de Soporte
                                de Aplicaciones (Tier III) para el software NP6. Esta etapa me dio una
                                visión más analítica de los problemas, la documentación y las
                                soluciones, sumando mucho aprendizaje y experiencia real en el mercado
                                laboral.
                            </p>
                        </section>

                        <section>
                            <h5 className='text-white fw-semibold fs-6 mb-2'>Actualidad</h5>
                            <p className='text-white fs-6 lh-lg mb-0'>
                                Necesitaba un cambio de panorama, así que di un giro de 180° y me mudé
                                a Madrid para estudiar DAM, donde me encuentro actualmente. Es una
                                experiencia increíble junto a gente muy calificada, con grandes
                                expectativas de desarrollo tanto técnico como personal.
                            </p>
                        </section>
                    </div>
                </div>
                {/* <div className='row my-4' >
                    <h4 className='text-white'>Trabajos</h4>
                    <ul className='list-group list-group-flush ps-3'>
                        <li className='list-group-item bg-dark fs-5 text-white'>FK Tech - Support Application/Tier III. Argentina <br></br> 3 Años  </li>

                    </ul>
                </div> */}
                <div className='row my-4'>
                    <div className='col-md-9'>
                        <h4 className='text-white mb-3'>Trabajos</h4>
                        <ul className='list-group list-group-flush'>
                            <li className='list-group-item bg-transparent border-secondary px-0 py-3 d-flex flex-column flex-sm-row justify-content-between gap-1'>
                                <div>
                                    <a
                                        href='https://www.fktech.net/'
                                        target='_blank'
                                        rel='noreferrer'
                                        className='text-white fw-semibold fs-5 link-light link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover'
                                    >
                                        FK Tech
                                    </a>
                                    <p className='text-white-50 mb-0'>
                                        Analista de Soporte de Aplicaciones (Tier III)
                                    </p>
                                </div>
                                <span className='text-white-50 small text-sm-end'>
                                    Argentina · 3 años
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}