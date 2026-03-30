<script lang="ts">
  import { rankHand } from "$lib/pokerUtils/pokerHandRankUtil";
    import {burnCard, createPlayers, dealFlop, dealToPlayers, dealTurnRiver, shuffleCards, readAbleCard, type HoleCards, moveButton, handPositions } from "$lib/pokerUtils/pokerHandUtils";
    import Player from "./player.svelte";
    //setup hand
    let numberOfPlayers = $state(10);
    let blinds = $state([1,3]);
    let mySeat = $state(1);
    let button = $state(0);
    const postionsList = handPositions(numberOfPlayers);
    const players = createPlayers(numberOfPlayers, blinds[1]);

    const deck = shuffleCards();
    button = moveButton(button);
    console.log("button is at:", button);
    dealToPlayers(players, deck);
    for (let player of players) {
        player.setPosition(button,numberOfPlayers,postionsList)
        console.log(`player: ${player.seatNumber}
    cards: ${player.getHoleCards()}
    Stack: ${player.getChips()}.
    Position: ${player.getPosition('name')}
    PlayerType: ${player.type}`);
    }
    //console.log(players);
    //console.log(deck);
    //flop
    burnCard(deck);
    //console.log(deck);
    const flop = dealFlop(deck);
    console.log("flop:", flop);
    
    for (let player of players) {
        const handValue = rankHand(player.getHoleCards() as HoleCards, flop, null, null);
        console.log(`Player ${player.seatNumber} handValue: ${handValue}`);
    }
    
    //console.log(deck);
    //turn
    burnCard(deck);
    //console.log(deck);
    const turn = dealTurnRiver(deck);
    for (let player of players) {
        const handValue = rankHand(player.getHoleCards() as HoleCards, flop, turn, null);
        //console.log(`Player ${player.seatNumber} handValue: ${handValue}`);
    }
    //river
    burnCard(deck);
    //console.log(deck);
    const river = dealTurnRiver(deck);
    //console.log(`river: ${river}`);
    const flopDisplay1 = readAbleCard(flop[0]);
    const flopDisplay2 = readAbleCard(flop[1]);
    const flopDisplay3 = readAbleCard(flop[2]);
    const turnDisplay = readAbleCard(turn);
    const riverDisplay = readAbleCard(river);
    //console.log(`${flopDisplay1}, ${flopDisplay2}, ${flopDisplay3}, ${turnDisplay}, ${riverDisplay}`);

    for (let player of players) {
        const handValue = rankHand(player.getHoleCards() as HoleCards, flop, turn, river);
        player.setRiverHandRank(handValue[0]);
        ///console.log(`Player ${player.seatNumber} handValue: ${player.getRiverHandRank()}`);
    }




</script>
<div class='tableSetup flex'>
    <div>Number of Players: {numberOfPlayers}</div>
    <div> blinds: {blinds}</div> 
    <div>My Seat: {mySeat}</div>
</div>
<section>
    <div id="table" class=table>
    <Player id={1}/>

    </div>



</section>

<style>
section {
    display: flex;
    width: 100%;
    height: 96vh;
    background-color: darkred;
}
 .table {
    width: 90%;
    height: 90%;
    margin: auto;
    background-image: url("/src/lib/assets/images/PokerTable.png");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
 }
</style>