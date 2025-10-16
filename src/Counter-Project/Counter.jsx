import { useState } from "react"
import CounterUl from "./CounterUl"

const Counter = () => {
    let [number, setNumber]= useState(0)

    function increase(){
        setNumber(++number)
    }
    function decrease(){
        setNumber(--number)
    }
    return (
       <CounterUl number={number} inc={increase} dec={decrease} />
    )
}

export default Counter