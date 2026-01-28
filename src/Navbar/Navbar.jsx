import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <div>
      <div className='main'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxoIGCN6-PrDIr_ecPCGdDprIruDpiWADJkw&s" className="code" srcset="" />
        <div className='list'>

        <ol>
            <li >HOME</li>
            <li>MENU</li>
            <li>CONTACT</li>
            <li>PLACE</li>
            <li><button className='b1'>Login</button></li>
            
        </ol>
      </div>
      </div>
          

    </div>
  )
}

export default Navbar
