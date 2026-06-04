import React from "react";
import { useEffect, useRef, useState } from "react"
import style from "./NativeProgressBar.module.css"

console.log(style);

// import {parent, percentageText, progress} from "./NativeProgressBar.module.css"
// if you set namedExport: true(which is also default), in webpack.config.js, it will give named export https://chatgpt.com/share/67d55e10-7bb4-8010-a5d5-4e9e021de71d

export const NativeProgressBar = () => {
    const [state, setState] = useState(0);
    const ref = useRef<any>(null)

    useEffect(()=>{
        ref.current = setInterval(() => {
            setState(prev=>prev+1)
        }, 100);

        if(state > 99) {
            clearInterval(ref.current)
        }

        return () => {
            clearInterval(ref.current)
        }
    }, [state])

    return <div className={style.parent}>
        <span className={style.percentageText}>{state}%</span>
        <div className={style.progress} style={{width: `${state}%`}}></div>
    </div>
}