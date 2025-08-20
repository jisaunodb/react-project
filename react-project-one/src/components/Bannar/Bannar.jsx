import React from 'react'
import imgb from "../../assets/bennar-img.png"

import "./Bannar.css"
function Bannar() {
  return (


   <>
              <section className="bennar">
                <div className="container">
                  <div className="bennar-inner">
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="bennar-text">

                          <h3>Building stellar websites for early startups</h3>
                          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                          <div className="bennar-buttom">
                              <div className="bennar-button">
                                <button>View our work</button>
                              </div>
                              <div className="view-pricing">
                                <p>View Pricing</p>
                                <i className="fa-solid fa-arrow-right-long"></i>
                              </div>
                            </div>
                        </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="bennar-thumb">
                              <img src={imgb} alt=""/>
                            </div>
                          </div>
                    </div>





                  </div>
                </div>
              </section>

        </>


  )
}

export default Bannar