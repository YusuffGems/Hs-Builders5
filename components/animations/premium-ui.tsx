"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({x:0,y:0});
  const rPos = useRef({x:0,y:0});
  const raf = useRef<number>(0);
  useEffect(() => {
    const move = (e: MouseEvent) => { pos.current = {x:e.clientX, y:e.clientY}; };
    const over = (e: MouseEvent) => {
      const h = !!(e.target as HTMLElement).closest("a,button,[data-cursor]");
      dot.current?.classList.toggle("hov", h);
      ring.current?.classList.toggle("hov", h);
    };
    const tick = () => {
      if (dot.current) { dot.current.style.left=pos.current.x+"px"; dot.current.style.top=pos.current.y+"px"; }
      if (ring.current) {
        rPos.current.x += (pos.current.x-rPos.current.x)*.12;
        rPos.current.y += (pos.current.y-rPos.current.y)*.12;
        ring.current.style.left=rPos.current.x+"px"; ring.current.style.top=rPos.current.y+"px";
      }
      raf.current = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    raf.current = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove",move); window.removeEventListener("mouseover",over); cancelAnimationFrame(raf.current); };
  }, []);
  return (<><div id="cursor-dot" ref={dot}/><div id="cursor-ring" ref={ring}/></>);
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fn = () => {
      const t = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.width = (t>0?(window.scrollY/t)*100:0)+"%";
    };
    window.addEventListener("scroll", fn, {passive:true});
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return <div id="scroll-progress" ref={ref}/>;
}

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    let v = 0;
    const iv = setInterval(() => {
      v += Math.random()*18+5;
      if (v>=100) { v=100; clearInterval(iv); setTimeout(()=>setDone(true),300); }
      setP(Math.min(v,100));
    }, 80);
    return () => clearInterval(iv);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div id="loading-screen" exit={{opacity:0}} transition={{duration:.6}}>
          {/* Dot grid */}
          <div className="absolute inset-0"
            style={{backgroundImage:"radial-gradient(circle,var(--border) 1px,transparent 1px)", backgroundSize:"24px 24px"}} />
          <div className="relative z-10 flex flex-col items-center gap-8">
            <motion.div initial={{scale:0,rotate:-45}} animate={{scale:1,rotate:0}}
              transition={{type:"spring",duration:.8}}
              className="flex h-16 w-16 items-center justify-center text-white font-bold text-xl display"
              style={{background:"var(--gold)"}}>HS</motion.div>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}} className="text-center">
              <p className="text-xs uppercase tracking-[.35em]" style={{color:"var(--ink-3)"}}>HS Builders & Interior</p>
            </motion.div>
            <div className="h-px w-48" style={{background:"var(--border)"}}>
              <motion.div className="h-full" style={{width:`${p}%`, background:"var(--gold)"}} transition={{ease:"linear"}} />
            </div>
            <p className="text-xs" style={{color:"var(--ink-3)"}}>{Math.round(p)}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
