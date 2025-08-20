// import React from 'react'
import logo from "../../assets/react.svg"
import "./Navbar.css"

const Navbar = () => {
  return (

    <>
        <nav className="navbar navbar-expand-lg align-items-center bg-body-tertiary">
                <div className="container">
                    <a className="navbar-brand" href="#"><img src={logo} alt="#logo"/></a>
                      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span an className="navbar-toggler-icon"></span>
                      </button>

                    <div className="collapse text-end navbar-collapse" id="navbarSupportedContent">
                      <ul className="navbar-nav mb-2 mb-lg-0">
                        <li className="nav-item mx-auto">
                          <a className="nav-link active frist" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item mx-auto">
                          <a className="nav-link active" aria-current="page" href="#">About us</a>
                        </li>
                        <li className="nav-item mx-auto">
                          <a className="nav-link active" aria-current="page" href="#">Features</a>
                        </li>
                        <li className="nav-item mx-auto">
                          <a className="nav-link active" aria-current="page" href="#">Pricing</a>
                        </li>
                        <li className="nav-item mx-auto">
                          <a className="nav-link active" aria-current="page" href="#">FAQ</a>
                        </li>
                        <li className="nav-item mx-auto">
                          <a className="nav-link active last" aria-current="page" href="#">Blog</a>
                        </li>
                      </ul>
                        <div className="navbar-botton">
                            <button>Contact Us</button>
                        </div>
                    </div>
                </div>
            </nav>




    </>

)
}

export default Navbar