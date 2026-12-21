export const notes = Array.from({length:88},(_,i)=>{const midi=i+21, names=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B']; return {midi,name:names[midi%12]+(Math.floor(midi/12)-1),black:[1,3,6,8,10].includes(midi%12),freq:440*2**((midi-69)/12)}});
export class Synth {
 constructor(max=8, factory=()=>new AudioContext()){this.max=max;this.factory=factory;this.voices=new Map();this.ctx=null}
 context(){if(!this.ctx)this.ctx=this.factory(); if(this.ctx.state==='suspended')this.ctx.resume(); return this.ctx}
 on(midi,freq){if(this.voices.has(midi))return; if(this.voices.size>=this.max)this.off(this.voices.keys().next().value); const c=this.context(),osc=c.createOscillator(),gain=c.createGain();osc.type='triangle';osc.frequency.setValueAtTime(freq,c.currentTime);gain.gain.setValueAtTime(0.0001,c.currentTime);gain.gain.exponentialRampToValueAtTime(0.18,c.currentTime+0.015);osc.connect(gain);gain.connect(c.destination);osc.start();const voice={osc,gain};this.voices.set(midi,voice);return voice}
 off(midi,expectedVoice){const v=this.voices.get(midi);if(!v || (expectedVoice && expectedVoice!==v))return;this.voices.delete(midi);const t=this.ctx.currentTime;v.gain.gain.cancelScheduledValues(t);v.gain.gain.setValueAtTime(Math.max(v.gain.gain.value,0.0001),t);v.gain.gain.exponentialRampToValueAtTime(0.0001,t+0.04);v.osc.stop(t+0.045);v.osc.onended=()=>{v.osc.disconnect();v.gain.disconnect()}}
 stop(){for(const midi of [...this.voices.keys()])this.off(midi)}
 close(){this.stop();if(this.ctx && this.ctx.state!=='closed')this.ctx.close();this.ctx=null}
}
export function drum(ctx,index){const t=ctx.currentTime, osc=ctx.createOscillator(),gain=ctx.createGain();const freqs=[140,210,360,500,680,810,980];osc.type=index<2?'sine':index<4?'triangle':'square';osc.frequency.setValueAtTime(freqs[index],t);osc.frequency.exponentialRampToValueAtTime(Math.max(50,freqs[index]*0.5),t+0.12);gain.gain.setValueAtTime(0.22,t);gain.gain.exponentialRampToValueAtTime(0.0001,t+0.18);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(t+0.19);osc.onended=()=>{osc.disconnect();gain.disconnect()}}
export function wait(ms,signal){return new Promise((resolve,reject)=>{if(signal.aborted){reject(new DOMException('Aborted','AbortError'));return}const id=setTimeout(()=>{signal.removeEventListener('abort',cancel);resolve()},ms);function cancel(){clearTimeout(id);reject(new DOMException('Aborted','AbortError'))}signal.addEventListener('abort',cancel,{once:true})})}
export async function replay(events,speed,signal,on,off){
 const active=new Set(),endings=[];
 try{
  for(const e of events){
   await wait(e.deltaMs/speed,signal);
   const token=on(e.midi,e.freq);
   const entry={midi:e.midi,token};active.add(entry);
   endings.push(wait(e.durationMs/speed,signal).then(()=>{active.delete(entry);off(e.midi,token)}).catch(err=>{if(err.name!=='AbortError')throw err}));
  }
  await Promise.all(endings);
 }finally{for(const entry of active)off(entry.midi,entry.token)}
}
