"use client";
import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

type Props={children:ReactNode;className?:string;delay?:number;direction?:"up"|"left"|"right"|"scale"};
export default function Reveal({children,className="",delay=0,direction="up"}:Props){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){el.classList.add("is-visible");io.unobserve(el)}},{threshold:.12,rootMargin:"0px 0px -40px 0px"});io.observe(el);return()=>io.disconnect()},[]);
 return <div ref={ref} className={`reveal reveal-${direction} ${className}`} style={{"--delay":`${delay}ms`} as CSSProperties}>{children}</div>;
}
