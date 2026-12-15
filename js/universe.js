class Component extends DCLogic {
state = { i:0 };
renderVals(){
const U = [
['MCU Universe','#35D07F','#10281D','Avengers, New Avengers, Wakanda, Loki','Endgame, Loki, Wakanda Forever, Thunderbolts*','Loki and Doctor Strange stories introduce variants and incursions.'],
['X-Men Universe','#E5C94D','#272310','Professor X, Magneto, Cyclops, Beast, Nightcrawler, Mystique, Gambit','X-Men, X2, X-Men: Days of Future Past, Deadpool & Wolverine','Legacy film characters cross into the Doomsday story.'],
['Fantastic Four','#6FB7F0','#10202E','Reed, Sue, Johnny, Ben','The Fantastic Four: First Steps','Their world has already had a first glimpse of Doom.']];
const nodes = U.map((u,i) => ({ name:u[0], bg:u[2], border:(i===this.state.i?'4px solid ':'1px solid ')+u[1], pick:() => this.setState({i}) }));
const s = U[this.state.i];
return { nodes, u:{ who:s[3], watch:s[4], link:s[5] } };
}
}

start(Component);
