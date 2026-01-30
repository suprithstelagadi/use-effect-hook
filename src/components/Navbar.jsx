import React from 'react'
import {useEffect} from "react"

const Navbar =(props)=>{
    useEffect(()=>{
      alert("color changed")
    },[props.color])
    return(
        <div>
            <p>i am {props.color} nave bar </p>
            <ul>
                <li>Home</li>
                <li>about</li>
                <li>privay</li>
            </ul>
        </div>)
}

export default Navbar;