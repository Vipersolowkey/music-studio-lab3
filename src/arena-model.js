export const squads = [
 {id:'te',name:'The Expendables',wwcd:3,placement:56,kills:42},
 {id:'ces',name:'Cerberus Esports',wwcd:2,placement:51,kills:49},
 {id:'roy',name:'Roy Esports',wwcd:1,placement:47,kills:38},
 {id:'agg',name:'AGG',wwcd:2,placement:44,kills:35},
];
export const feed=Array.from({length:500},(_,i)=>({id:i,team:squads[i%4].id,opponent:squads[(i+1)%4].name,text:`${squads[i%4].name} hạ ${squads[(i+1)%4].name}`,minute:Math.floor(i/4)+1}));
export const phase=(drop,now)=>now<drop.opensAt?'WARMUP':now>=drop.expiresAt?'EXPIRED':drop.stock<=0?'LOOTED_OUT':'AIRDROP_LIVE';
export function filterSortSquads(items,query,sort){const needle=query.toLocaleLowerCase('vi');return items.filter(s=>s.name.toLocaleLowerCase('vi').includes(needle)).slice().sort((a,b)=>b[sort]-a[sort]||a.name.localeCompare(b.name));}
export function createMockApi(initial,delay=450){const inventory=new Map(initial.map(x=>[x.id,x.stock])),definitions=new Map(initial.map(x=>[x.id,x])),claimed=new Set();return {
 async list(){await new Promise(r=>setTimeout(r,delay));return Object.fromEntries(inventory)},
 async claim(id){await new Promise(r=>setTimeout(r,delay));const drop=definitions.get(id);const current=drop?phase({...drop,stock:inventory.get(id)},Date.now()):'EXPIRED';if(claimed.has(id)||current!=='AIRDROP_LIVE'){const error=new Error(claimed.has(id)?'Bạn đã nhận vật phẩm này.':current==='LOOTED_OUT'?'Vật phẩm đã hết trên máy chủ.':'Airdrop chưa mở hoặc đã kết thúc trên máy chủ.');error.status=409;throw error}inventory.set(id,inventory.get(id)-1);claimed.add(id);return {stock:inventory.get(id)}},
 simulateSellout(id){inventory.set(id,0)}
}}
