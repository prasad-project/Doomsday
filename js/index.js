class Component extends DCLogic {
componentDidMount(){ this.t = setInterval(() => this.forceUpdate(), 1000); }
componentWillUnmount(){ clearInterval(this.t); }
renderVals(){
const s = Math.max(0, Math.floor((new Date(2026,11,18) - new Date())/1000));
const p = n => String(n).padStart(2,'0');
const clock = [['DAYS',Math.floor(s/86400)],['HOURS',Math.floor(s/3600)%24],['MINS',Math.floor(s/60)%60],['SECS',s%60]].map(([l,v]) => ({l, v:p(v)}));
const films = [['Avengers: Infinity War','2018','ESSENTIAL','#3A1F52','avengers-infinity-war.jpg'],['Avengers: Endgame','2019','ESSENTIAL','#1D2F55','avengers-endgame.jpg'],['Thunderbolts*','2025','ESSENTIAL','#4A2A17','thunderbolts.jpg'],['The Fantastic Four: First Steps','2025','ESSENTIAL','#123F5C','fantastic-four-first-steps.jpg']].map(([t,y,tag,c,img]) => ({t,y,tag,img:'assets/posters/'+img,bg:'linear-gradient(170deg,'+c+',#0B0D0C 85%)'}));
return { clock, left:Math.floor(s/86400)+' DAY '+Math.floor(s/3600)%24+'H '+Math.floor(s/60)%60+' MIN LEFT', films };
}
}

start(Component);
