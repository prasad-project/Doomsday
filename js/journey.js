class Component extends DCLogic {
state = { i: 0, safe: true };
renderVals(){
const g='#35D07F', m='#B79CF0', b='#6FB7F0', E='Essential Watch', M='Multiverse Connection', S='Story connection (released MCU content)';
const data = [
['Iron Man','2008','Optional Watch',g,'Tony Stark builds his first armour and becomes Iron Man.','Starts the MCU story that the Avengers grow from.','Robert Downey Jr. now returns as a different character, Victor von Doom.',S,'#5A1E1A'],
['The Avengers','2012',E,g,'Earth’s first hero team forms to stop Loki’s invasion.','Brings together Steve Rogers, Thor and Loki.','Shows how the original team began.',S,'#1D3A55'],
['Avengers: Infinity War','2018',E,g,'The heroes fight Thanos for the Infinity Stones.','Thanos’s victory reshapes almost every hero’s life.','The last full-scale crisis of this size.',S,'#3A1F52'],
['Avengers: Endgame','2019',E,g,'The survivors try to undo Thanos’s snap.','Ends arcs for the original team and opens new ones for Steve and Sam.','Sets up where Steve Rogers and Sam Wilson stand.',S,'#1D2F55'],
['Loki (S1–S2)','2021–23',M,m,'A variant of Loki is pulled into the Time Variance Authority.','Introduces the multiverse, variants and branching timelines.','Loki is confirmed for Doomsday.',S,'#14402A'],
['Doctor Strange in the Multiverse of Madness','2022',E,m,'Strange travels across realities to protect America Chavez.','Introduces incursions and a variant of Professor X.','Incursions explain how universes can collide.',S,'#3F1746'],
['Black Panther: Wakanda Forever','2022',E,g,'Shuri leads Wakanda through loss and conflict with Talokan.','Introduces Namor and Namora; establishes Shuri as Black Panther.','Shuri, M’Baku, Namor and Namora are all confirmed.',S,'#33224F'],
['Deadpool & Wolverine','2024',E,m,'Deadpool teams with Wolverine after a run-in with the TVA.','Brings legacy Fox characters, including Gambit, into Marvel’s multiverse.','Channing Tatum’s Gambit returns in Doomsday.',S,'#57201C'],
['Thunderbolts*','2025',E,g,'Yelena and a group of outcasts are forced to work together.','Forms the team now called the New Avengers.','Introduces the New Avengers line-up, including Sentry.',S,'#4A2A17'],
['The Fantastic Four: First Steps','2025',E,b,'The Fantastic Four defend their retro-futuristic Earth.','Brings Reed, Sue, Johnny and Ben; Doom appears briefly in the credits.','First direct link between the Four and Doom.',S,'#123F5C'],
['Avengers: Doomsday','2026','Destination',g,'Heroes from different universes face Doctor Doom.','Avengers, New Avengers, Wakanda, Fantastic Four and X-Men.','This is the destination. Releases December 18, 2026.','Official (Disney / Marvel)','#14523A']];
const W='#FFFFFF', N='#0B0B0B';
const art = [
['#E0A81E','M86 92 L140 123 V185 L86 216 L32 185 V123 Z','#C4161C','M86 122 L114 138 V170 L86 186 L58 170 V138 Z',N,N],
['#1D67D2','M86 82 L102 126 L146 118 L116 152 L146 186 L102 178 L86 222 L70 178 L26 186 L56 152 L26 118 L70 126 Z',W,'M86 130 L108 152 L86 174 L64 152 Z','#D80F0A',W],
['#FF7F0E','M86 92 a62 62 0 1 1 -0.1 0 Z','#6D3BD1','M78 108h16v16h-16Z M118 130h16v16h-16Z M118 170h16v16h-16Z M78 192h16v16h-16Z M38 170h16v16h-16Z M38 130h16v16h-16Z',W,W],
['#6D3BD1','M36 88 H136 L96 154 L136 220 H36 L76 154 Z','#FF7F0E','M62 104 H110 L86 142 Z M86 168 L110 206 H62 Z',N,W],
['#1F8A4C','M80 230 V160 L34 114 V80 H46 V109 L80 143 V74 H92 V143 L126 109 V80 H138 V114 L92 160 V230 Z','#F8C80F','M40 70a10 10 0 1 1 -0.1 0Z M86 62a10 10 0 1 1 -0.1 0Z M132 70a10 10 0 1 1 -0.1 0Z',W,W],
['#D80F0A','M86 150 L20 92 L64 108 Z M86 150 L134 80 L120 130 Z M86 150 L162 180 L116 184 Z M86 150 L84 240 L62 196 Z M86 150 L12 186 L40 152 Z',W,'M86 112 L124 150 L86 188 L48 150 Z',N,W],
['#DFAA1F','M0 214 L52 128 L80 170 L112 110 L172 214 Z',W,'M86 74a24 24 0 1 1 -0.1 0Z',N,N],
['#D80F0A','M118 66 L152 84 L54 236 L20 218 Z','#F8C80F','M22 92 L54 74 L152 210 L120 230 Z',N,N],
['#F8C80F','M108 66 L40 160 H78 L58 236 L138 128 H96 L130 66 Z',N,'M40 92h14v14h-14Z M130 182h14v14h-14Z',N,N],
['#2AA7C9','M58 92a30 30 0 1 1 -0.1 0Z M114 92a30 30 0 1 1 -0.1 0Z M58 154a30 30 0 1 1 -0.1 0Z M114 154a30 30 0 1 1 -0.1 0Z',W,'M58 112a10 10 0 1 1 -0.1 0Z M114 112a10 10 0 1 1 -0.1 0Z M58 174a10 10 0 1 1 -0.1 0Z M114 174a10 10 0 1 1 -0.1 0Z','#FF7F0E',W],
['#0F5132','M62 92a42 42 0 1 1 -0.1 0Z M110 92a42 42 0 1 1 -0.1 0Z M86 134a42 42 0 1 1 -0.1 0Z','#35D07F','M86 118 L104 150 L86 182 L68 150 Z',N,W]];
const posters = ['iron-man.jpg','the-avengers.jpg','avengers-infinity-war.jpg','avengers-endgame.jpg','loki.jpg','doctor-strange-multiverse-of-madness.jpg','black-panther.jpg','deadpool-and-wolverine.jpg','thunderbolts.jpg','fantastic-four-first-steps.jpg','avengers-doomsday.jpg'];
const films = data.map((d,i) => ({ img:'assets/posters/'+posters[i], a:art[i][0], p:art[i][1], c:art[i][2], q:art[i][3], d:art[i][4], tx:art[i][5], n:String(i+1).padStart(2,'0'), t:d[0], y:d[1], label:d[2], col:d[3], bg:'linear-gradient(170deg,'+d[8]+',#0B0D0C 90%)', glow: i===this.state.i ? '0 0 0 3px '+d[3]+', 0 18px 40px rgba(0,0,0,0.6)' : 'none', pick:() => this.setState({i}) }));
const d = data[this.state.i];
const K={r:['#D80F0A','#FFFFFF'],k:['#000000','#FFFFFF'],y:['#F8C80F','#111111'],o:['#FF7F0E','#FFFFFF'],u:['#1D67D2','#FFFFFF'],t:['#1C8F8C','#FFFFFF'],w:['#FFFFFF','#0B6E8F'],gold:['#DFAA1F','#FFFFFF']};
const P={E:['Essential','#35D07F'],S:['Strong','#F0A35E'],O:['Optional','#AAB3AD']};
const none='No direct confirmed character connection.';
const phase=(name,watch,list)=>({ name, watch, movies:list.map(([t,p,c,k])=>({ t, c, pr:P[p][0], pc:P[p][1], bg:K[k][0], fg:K[k][1] })) });
const p1=phase('PHASE 1','Thor, Captain America: The First Avenger, The Avengers.',[
['Iron Man','O','Tony Stark history; RDJ returns as a different character, Doctor Doom.','r'],
['The Incredible Hulk','O','General MCU background.','k'],
['Iron Man 2','O','Tony Stark background.','gold'],
['Thor','E','Introduces Thor.','k'],
['Captain America: The First Avenger','E','Steve Rogers’ origin.','k'],
['The Avengers','E','Original Avengers team history.','u']]);
const p2=phase('PHASE 2','The Winter Soldier, Ant-Man.',[
['Iron Man 3','O','Tony Stark background.','u'],
['Thor: The Dark World','O','Thor’s character history.','t'],
['Captain America: The Winter Soldier','E','Bucky Barnes and Sam Wilson.','w'],
['Guardians of the Galaxy','O',none,'k'],
['Avengers: Age of Ultron','S','Avengers team history and Thor.','r'],
['Ant-Man','E','Introduces Scott Lang / Ant-Man.','r']]);
const p3=phase('PHASE 3','Civil War, Ragnarok, Black Panther, Infinity War, Ant-Man and the Wasp, Endgame.',[
['Captain America: Civil War','E','Steve, Sam, Bucky, Ant-Man and the Avengers conflict.','k'],
['Doctor Strange','O','Background to Marvel’s magic and multiverse concepts.','k'],
['Guardians of the Galaxy Vol. 2','O',none,'k'],
['Thor: Ragnarok','E','Thor’s journey and Asgardian background.','o'],
['Black Panther','E','Shuri and M’Baku.','k'],
['Avengers: Infinity War','E','Major Avengers history, Thor and Loki.','k'],
['Ant-Man and the Wasp','E','Scott Lang and Ghost.','y'],
['Captain Marvel','O',none,'r'],
['Avengers: Endgame','E','Major history of Steve, Thor, Sam, Bucky and Scott.','k']]);
const p4=phase('PHASE 4','Black Widow, Shang-Chi, Multiverse of Madness, Wakanda Forever.',[
['Black Widow','E','Yelena and Red Guardian.','r'],
['Shang-Chi','E','Introduces Shang-Chi.','k'],
['Eternals','O',none,'k'],
['Doctor Strange in the Multiverse of Madness','E','Multiverse context and Professor X appearance.','k'],
['Thor: Love and Thunder','S','Thor’s continued character journey.','k'],
['Black Panther: Wakanda Forever','E','Shuri, M’Baku, Namor and Namora.','k']]);
const p5=phase('PHASE 5','Quantumania, Deadpool & Wolverine, Brave New World, Thunderbolts*.',[
['Ant-Man and the Wasp: Quantumania','E','Scott Lang and Cassie Lang.','k'],
['Guardians of the Galaxy Vol. 3','O',none,'k'],
['The Marvels','O',none,'u'],
['Deadpool & Wolverine','E','Introduces the Gambit version played by Channing Tatum.','y'],
['Captain America: Brave New World','E','Sam Wilson and Joaquin Torres.','w'],
['Thunderbolts*','E','Introduces the New Avengers team.','k']]);
const p6=phase('PHASE 6','',[
['The Fantastic Four: First Steps','E','Introduces Reed Richards, Sue Storm, Johnny Storm and Ben Grimm.','w']]);
const columns=[[p1],[p2],[p3],[p4],[p5,p6]].map(phases=>({ phases }));
return { columns, films,sel:{t:d[0],link:d[5],why:d[6],src:d[7]}, what: this.state.safe ? 'Hidden in spoiler-free mode.' : d[4], spoilerLabel: this.state.safe ? 'Spoiler-free: ON' : 'Spoiler-free: OFF', toggle:() => this.setState({safe:!this.state.safe}) };
}
}

start(Component);
