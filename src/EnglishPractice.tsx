import {useLayoutEffect,useState} from "react";
import {ArrowLeft} from "lucide-react";
import {deck,englishById} from "./englishDeck";
import {topics,shuffle} from "./model";

export type StudyMode = "cards"|"choice"|"match";
type Direction = "meaning"|"name";
type Round = {
  topic:string; direction:Direction; ids:string[]; seed:number; pos:number;
  answer:string|null; selected:string|null; matched:string[]; missed:string[];
};
const card=(id:string)=>englishById.get(id)!;
const pool=(topic:string)=>deck.filter(c=>topic==="all"?c.topic!=="extra":c.topic===topic);
function restore(key:string):Round|null{
  try{
    const r=JSON.parse(localStorage.getItem(key)??"null") as Round|null;
    if(r?.ids.length && r.ids.every(id=>englishById.has(id)) && Array.isArray(r.matched) && Array.isArray(r.missed) && Number.isInteger(r.pos)&&r.pos>=0&&r.pos<=r.ids.length)return r;
  }catch{}
  return null;
}
export function EnglishPractice({mode,initialTopic,initialDirection,onMiss}:{
  mode:Exclude<StudyMode,"cards">;initialTopic:string;initialDirection:Direction;onMiss:(id:string,d:Direction)=>void;
}){
  const key="kviss.english."+mode+".v1";
  const [round,setRound]=useState<Round|null>(()=>restore(key));
  const [topic,setTopic]=useState(round?.topic??initialTopic);
  const [direction,setDirection]=useState(round?.direction??initialDirection);
  const [setup,setSetup]=useState(false),[error,setError]=useState(false);
  const choice=mode==="choice";
  useLayoutEffect(()=>{
    try{if(round)localStorage.setItem(key,JSON.stringify(round));setError(false)}catch{setError(true)}
  },[round,key]);
  function start(){
    const seed=crypto.getRandomValues(new Uint32Array(1))[0];
    const ids=shuffle(pool(topic),seed).slice(0,choice?10:3).map(c=>c.id);
    setRound({topic,direction:choice?direction:"meaning",ids,seed,pos:0,answer:null,selected:null,matched:[],missed:[]});
    setSetup(false);
  }
  const done=round && (choice?round.pos===round.ids.length:round.matched.length===round.ids.length);
  function pick(id:string){
    if(!round||done)return;
    const target=choice?round.ids[round.pos]:round.selected;
    if(!target||(choice && round.answer!==null))return;
    const wrong=id!==target;
    if(wrong)onMiss(target,round.direction);
    const missed=wrong&&!round.missed.includes(target)?[...round.missed,target]:round.missed;
    setRound({...round,answer:id,missed,matched:!choice&&!wrong?[...round.matched,target]:round.matched,selected:!choice&&!wrong?null:round.selected});
  }
  function choices(r:Round){
    const target=card(r.ids[r.pos]);
    const candidates=shuffle(pool(r.topic),r.seed+r.pos).filter(c=>c.topic===target.topic && c.id!==target.id);
    const seen=new Set([target.term.toLowerCase(),target.explanation.toLowerCase()]);
    const ids=[target.id];
    for(const c of candidates){
      if(seen.has(c.term.toLowerCase())||seen.has(c.explanation.toLowerCase()))continue;
      ids.push(c.id);seen.add(c.term.toLowerCase());seen.add(c.explanation.toLowerCase());
      if(ids.length===4)break;
    }
    return shuffle(ids,r.seed+137*r.pos+71);
  }
  const topicLabel=(t:string)=>topics.find(x=>x.id===t)?.english??(t==="extra"?"Optional supplement · Chapter 25":"All core topics");
  return <section className="en-practice">
    <a href="#/english-flashcards" className="back"><ArrowLeft size={16}/>Back to flashcards</a>
    {error&&<p role="alert">This browser could not save this round.</p>}
    {!round||setup?<div className="white-box setup en-settings">
      <h2>{choice?"Multiple choice":"Match pairs"}</h2>
      <p>{choice?"Choose the matching term or explanation. Play up to ten questions per round.":"Select a term, then tap its explanation. Match every pair to finish."}</p>
      <label htmlFor="practice-topic">Topic</label><select id="practice-topic" value={topic} onChange={e=>setTopic(e.target.value)}>
        {["all",...topics.map(t=>t.id),"extra"].map(t=><option key={t} value={t}>{topicLabel(t)}</option>)}
      </select>
      {choice&&<><label htmlFor="practice-direction">Study direction</label><select id="practice-direction" value={direction} onChange={e=>setDirection(e.target.value as Direction)}><option value="meaning">Term → Explanation</option><option value="name">Explanation → Term</option></select></>}
      <div className="en-actions"><button className="primary" onClick={start}>Start round</button>{round&&!done&&<button className="secondary" onClick={()=>setSetup(false)}>Resume round</button>}</div>
    </div>:done?<div className="white-box"><h2>Round complete</h2>
      <p>{round.ids.length-round.missed.length} of {round.ids.length} {choice?"correct":"pairs matched"} on the first try.</p>
      {round.missed.length>0&&<p>{round.missed.length} marked for your flashcard review queue.</p>}
      <div className="en-actions"><button className="primary" onClick={start}>Play again</button><button className="secondary" onClick={()=>setSetup(true)}>Change settings</button></div>
    </div>:<div className="white-box">
      <p className="eyebrow">{topicLabel(choice?card(round.ids[round.pos]).topic:round.topic)}</p>
      <div className="section-head en-status"><strong>{choice?"Question "+(round.pos+1)+" of "+round.ids.length:round.matched.length+" of "+round.ids.length+" pairs matched"}</strong><button className="secondary" onClick={()=>setSetup(true)}>Settings</button></div>
      {choice?<><h2>{card(round.ids[round.pos])[round.direction==="meaning"?"term":"explanation"]}</h2>
        <p>Choose the matching {round.direction==="meaning"?"explanation":"term"}.</p><div className="options">{choices(round).map(id=><button className={"option "+(round.answer!==null?(id===round.ids[round.pos]?"correct":id===round.answer?"incorrect":""):"")} disabled={round.answer!==null} key={id} onClick={()=>pick(id)}>{card(id)[round.direction==="meaning"?"explanation":"term"]}</button>)}</div>
        {round.answer!==null&&<><p role="status">{round.answer===round.ids[round.pos]?"Correct.":"Added to review. Correct answer: "+card(round.ids[round.pos])[round.direction==="meaning"?"explanation":"term"]}</p><button className="primary" onClick={()=>setRound({...round,pos:round.pos+1,answer:null})}>{round.pos+1===round.ids.length?"Finish round":"Next question"}</button></>}
      </>:<><h2>Match each term to its explanation</h2><div className="en-pairs"><div><h3>Terms</h3>{round.ids.map(id=><button key={id} className="option" aria-pressed={round.selected===id} disabled={round.matched.includes(id)} onClick={()=>setRound({...round,selected:id,answer:null})}>{card(id).term}</button>)}</div>
        <div><h3>Explanations</h3>{shuffle(round.ids,round.seed+31).map(id=><button key={id} className="option" disabled={!round.selected||round.matched.includes(id)} onClick={()=>pick(id)}>{card(id).explanation}</button>)}</div></div>
        <p role="status">{round.answer!==null?(round.selected?"Try another explanation. This term was added to review.":"Pair matched."):(round.selected?"Choose its explanation.":"Choose a term to begin.")}</p>
      </>}
    </div>}
  </section>;
}
