class Component extends DCLogic {
state = { w:{}, s:{}, f:'All' };
componentDidMount(){ try { const v = JSON.parse(localStorage.getItem('doomsday-watch')); if (v) this.setState({ w:v.w||{}, s:v.s||{} }); } catch (e) {} }
componentDidUpdate(){ try { localStorage.setItem('doomsday-watch', JSON.stringify({ w:this.state.w, s:this.state.s })); } catch (e) {} }
renderVals(){
const L = [['Iron Man',2008,'O'],['The Incredible Hulk',2008,'O'],['Iron Man 2',2010,'O'],['Thor',2011,'E'],['Captain America: The First Avenger',2011,'E'],['The Avengers',2012,'E'],
['Iron Man 3',2013,'O'],['Thor: The Dark World',2013,'O'],['Captain America: The Winter Soldier',2014,'E'],['Guardians of the Galaxy',2014,'O'],['Avengers: Age of Ultron',2015,'S'],['Ant-Man',2015,'E'],
['Captain America: Civil War',2016,'E'],['Doctor Strange',2016,'O'],['Guardians of the Galaxy Vol. 2',2017,'O'],['Thor: Ragnarok',2017,'E'],['Black Panther',2018,'E'],['Avengers: Infinity War',2018,'E'],['Ant-Man and the Wasp',2018,'E'],['Captain Marvel',2019,'O'],['Avengers: Endgame',2019,'E'],
['Black Widow',2021,'E'],['Loki (S1–S2)','2021–23','E'],['Shang-Chi',2021,'E'],['Eternals',2021,'O'],['Doctor Strange in the Multiverse of Madness',2022,'E'],['Thor: Love and Thunder',2022,'S'],['Black Panther: Wakanda Forever',2022,'E'],
['Ant-Man and the Wasp: Quantumania',2023,'E'],['Guardians of the Galaxy Vol. 3',2023,'O'],['The Marvels',2023,'O'],['Deadpool & Wolverine',2024,'E'],['Captain America: Brave New World',2025,'E'],['Thunderbolts*',2025,'E'],['The Fantastic Four: First Steps',2025,'E']];
const {w,s,f} = this.state;
const done = L.filter(x => w[x[0]]).length;
const flip = (k,t) => () => this.setState({[k]:{...this.state[k], [t]:!this.state[k][t]}});
const rows = L.filter(x => f==='All' || (f==='Essential' && x[2]==='E') || (f==='Saved' && s[x[0]])).map(([t,y,e]) => ({ t, meta:y+' · '+({E:'Essential',S:'Strong',O:'Optional'})[e], watch:flip('w',t), later:flip('s',t), watchLabel:w[t]?'✓ Watched':'Mark watched', laterLabel:s[t]?'★ Saved':'☆ Save for later', bg:w[t]?'#35D07F':'transparent', fg:w[t]?'#06130C':'#EDF1EE' }));
const n = L.find(x => !w[x[0]]);
const tabs = ['All','Essential','Saved'].map(label => ({ label, bg:f===label?'#C9CFD4':'transparent', fg:f===label?'#0A0C0B':'#EDF1EE', pick:() => this.setState({f:label}) }));
return { rows, tabs, pct:Math.round(done/L.length*100)+'%', count:done+' of '+L.length+' watched', next:n?n[0]:'All done. See you on December 18.' };
}
}

start(Component);
