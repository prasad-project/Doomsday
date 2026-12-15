class Component extends DCLogic {
state = { sel: null };
renderVals(){
const T = [
['The Avengers','#35D07F','#14402A',[
['Steve Rogers','Captain America','Chris Evans','Captain America: The First Avenger (2011)','Super-soldier strength, shield combat','Friend of Bucky; passed the shield to Sam'],
['Thor','God of Thunder','Chris Hemsworth','Thor (2011)','Lightning, super strength, Asgardian weapons','Founding Avenger; Loki’s brother'],
['Sam Wilson','Captain America','Anthony Mackie','Captain America: The Winter Soldier (2014)','Winged flight suit, shield','Took up the shield after Steve'],
['Scott Lang','Ant-Man','Paul Rudd','Ant-Man (2015)','Size changing, ant control','Cassie Lang’s father'],
['Shang-Chi','Master martial artist','Simu Liu','Shang-Chi and the Legend of the Ten Rings (2021)','Martial arts, the Ten Rings','Broke from his father Wenwu']]],
['The New Avengers','#F0A35E','#4A2A17',[
['Yelena Belova','Black Widow','Florence Pugh','Black Widow (2021)','Elite spy and fighter','Natasha’s sister'],
['Bucky Barnes','Winter Soldier','Sebastian Stan','Captain America: The First Avenger (2011)','Vibranium arm, combat','Steve’s oldest friend'],
['John Walker','U.S. Agent','Wyatt Russell','The Falcon and the Winter Soldier (2021)','Enhanced strength, shield','Briefly Captain America'],
['Alexei Shostakov','Red Guardian','David Harbour','Black Widow (2021)','Super-soldier strength','Father figure to Yelena'],
['Ava Starr','Ghost','Hannah John-Kamen','Ant-Man and the Wasp (2018)','Phasing through matter','Once opposed Ant-Man'],
['Bob Reynolds','Sentry','Lewis Pullman','Thunderbolts* (2025)','Immense power, with a dark side called the Void','Anchored by his new teammates']]],
['The Fantastic Four','#6FB7F0','#123F5C',[
['Reed Richards','Mister Fantastic','Pedro Pascal','The Fantastic Four: First Steps (2025)','Elasticity, genius intellect','Married to Sue'],
['Sue Storm','Invisible Woman','Vanessa Kirby','The Fantastic Four: First Steps (2025)','Invisibility, force fields','Johnny’s sister'],
['Johnny Storm','Human Torch','Joseph Quinn','The Fantastic Four: First Steps (2025)','Flame and flight','Sue’s brother'],
['Ben Grimm','The Thing','Ebon Moss-Bachrach','The Fantastic Four: First Steps (2025)','Rock body, super strength','Reed’s close friend']]],
['The X-Men','#E5C94D','#40380F',[
['Charles Xavier','Professor X','Patrick Stewart','X-Men (2000)','Telepathy','Founder of the X-Men'],
['Erik Lehnsherr','Magneto','Ian McKellen','X-Men (2000)','Magnetism','Friend and rival of Xavier'],
['Scott Summers','Cyclops','James Marsden','X-Men (2000)','Optic blasts','Field leader of the X-Men'],
['Hank McCoy','Beast','Kelsey Grammer','X-Men: The Last Stand (2006)','Agility, strength, science','Longtime ally of Xavier'],
['Kurt Wagner','Nightcrawler','Alan Cumming','X2 (2003)','Teleportation','Joins the X-Men in X2'],
['Raven Darkholme','Mystique','Rebecca Romijn','X-Men (2000)','Shapeshifting','Magneto’s ally'],
['Remy LeBeau','Gambit','Channing Tatum','Deadpool & Wolverine (2024)','Kinetically charged cards','Fought alongside Deadpool']]],
['Wakanda','#B79CF0','#33224F',[
['Shuri','Black Panther','Letitia Wright','Black Panther (2018)','Genius inventor, Panther suit','T’Challa’s sister'],
['M’Baku','Wakandan leader','Winston Duke','Black Panther (2018)','Warrior strength','Ally of Shuri']]],
['Other returning characters','#C9CFD4','#252B2E',[
['Loki','God of Stories','Tom Hiddleston','Thor (2011)','Illusion and magic','Thor’s brother'],
['Peggy Carter','Agent','Hayley Atwell','Captain America: The First Avenger (2011)','Espionage and combat','Steve’s love'],
['Joaquin Torres','Falcon','Danny Ramirez','The Falcon and the Winter Soldier (2021)','Winged flight suit','Sam’s partner'],
['Cassie Lang','Young hero','Kathryn Newton','Ant-Man (2015)','Size changing','Scott’s daughter'],
['Namor','King of Talokan','Tenoch Huerta Mejía','Black Panther: Wakanda Forever (2022)','Flight, strength, aquatic','Leads Talokan'],
['Namora','Talokan warrior','Mabel Cadena','Black Panther: Wakanda Forever (2022)','Aquatic warrior','Namor’s cousin']]]];
const teams = T.map(([name,col,bg,list]) => ({ name, col, bg:'linear-gradient(175deg,'+bg+',#0B0D0C 90%)', people:list.map(([n,alias,actor,first,power,story]) => ({ name:n, alias, ini:n.split(' ').map(w => w[0]).join('').slice(0,2), pick:() => this.setState({ sel:{ name:n, sub:alias+' · played by '+actor, first, power, story, team:name } }) })) }));
return { teams, open:!!this.state.sel, p:this.state.sel || {}, close:() => this.setState({sel:null}) };
}
}

start(Component);
