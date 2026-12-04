import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,Pause,Play,Repeat2,Volume2} from "lucide-react";

type Props={term:string;explanation:string;termSide:boolean;revealed:boolean;index:number;total:number;move:(delta:number)=>void;flip:()=>void};
export function CardPlayer({term,explanation,termSide,revealed,index,total,move,flip}:Props){
  const [playing,setPlaying]=useState(false);
  const touch=useRef<{x:number;y:number}|null>(null);
  const suppressClick=useRef(false);
  const commands=useRef({move,flip});commands.current={move,flip};
  useEffect(()=>{
    function key(event:KeyboardEvent){
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target instanceof HTMLElement&&event.target.closest("input,select,textarea,[contenteditable=true]"))return;
      if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
        event.preventDefault();setPlaying(false);commands.current.move(event.key==="ArrowLeft"?-1:1);
      }else if(event.code==="Space"&&!event.repeat&&!(event.target instanceof HTMLElement&&event.target.closest("button,a,summary"))){
        event.preventDefault();setPlaying(false);commands.current.flip();
      }
    }
    window.addEventListener("keydown",key);return ()=>window.removeEventListener("keydown",key);
  },[]);
  useEffect(()=>{
    if(!playing)return;
    const timer=window.setTimeout(()=>revealed?commands.current.move(1):commands.current.flip(),revealed?6500:3500);
    return ()=>window.clearTimeout(timer);
  },[playing,index,revealed]);
  useEffect(()=>()=>window.speechSynthesis?.cancel(),[index,termSide]);
  const steps=!termSide&&explanation.includes("; ")&&explanation.split("; ").every(line=>line.includes(" — "))?explanation.split("; "):null;
  return <div className="card-player">
    <button className="en-flip" aria-label={revealed?"Show front":"Reveal answer"}
      onTouchStart={e=>{suppressClick.current=false;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
      onTouchCancel={()=>{touch.current=null}}
      onTouchEnd={e=>{const from=touch.current;touch.current=null;if(!from)return;
        const dx=e.changedTouches[0].clientX-from.x,dy=e.changedTouches[0].clientY-from.y;
        if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick.current=true;setPlaying(false);move(dx<0?1:-1)}
      }}
      onClick={()=>{if(suppressClick.current){suppressClick.current=false;return}setPlaying(false);flip()}}>
      <small>{termSide?"TERM":"DEFINITION"}</small>
      <span key={index+":"+revealed} className={"card-face"+(termSide?" term-face":"")}>
        {steps?steps.map((s,i)=>{const [name,detail]=s.split(" — ");return <span className="phase" key={name}><b>{i+1}</b><span><strong>{name}</strong>{detail}</span></span>}):termSide?term:explanation}
      </span>
      <span className="flip-hint"><Repeat2 size={15}/>Tap to flip</span>
    </button>
    <div className="player-controls">
      <button aria-label={playing?"Pause autoplay":"Start autoplay"} aria-pressed={playing} onClick={()=>setPlaying(!playing)}>{playing?<Pause/>:<Play/>}</button>
      <div className="card-pager"><button aria-label="Previous card" disabled={!index} onClick={()=>{setPlaying(false);move(-1)}}><ArrowLeft/></button>
      <b aria-live="polite">{index+1} / {total}</b>
      <button aria-label="Next card" onClick={()=>{setPlaying(false);move(1)}}><ArrowRight/></button></div>
      {"speechSynthesis" in window&&<button aria-label="Read this side aloud" onClick={()=>{setPlaying(false);const utterance=new SpeechSynthesisUtterance(termSide?term:explanation);utterance.lang="en-US";speechSynthesis.cancel();speechSynthesis.speak(utterance)}}><Volume2/></button>}
    </div>
  </div>;
}
