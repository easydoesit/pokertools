import {rankHoleCards} from "./pokerHandRankUtil";

export type CardNumber = "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "T" | "J" | "Q" | "K" | "A";
export type Suit = "h" | "d" | "c" | "s";

export type Numbers = CardNumber[];
export type Suits = Suit[];
export type Card = [CardNumber, Suit];
export type HoleCards = [Card,Card];
export type Flop = [Card, Card, Card];
export type TurnRiver = Card;
export type Deck = Card[];
export type Players = Player[];
export type GameSize = [number,number];

export type Position = 'smallblind' | 'bigblind' | 'utg' | "utg+1" | "utg+2" | "utg+3" | "lj" | 'hj' | 'co' | 'btn';
export type PlayerType = 'Aggressive Folder' | "Aggressive Caller" | "Passive Folder" | "Passive Caller" | "Nit" | "Whale" | "Maniac";

const position:Record<Position, number> = {
    'smallblind':1,
    'bigblind':2,
    'utg':3,
    'utg+1':4,
    'utg+2':5,
    'utg+3':6,
    'lj':7,
    'hj':8,
    'co':9,
    'btn':10
}

const cardRankPriority:Record<CardNumber, number> = {
            "A":14,
            "K":13,
            "Q":12,
            "J":11,
            "T":10,
            "9":9,
            "8":8,
            "7":7,
            "6":6,
            "5":5,
            "4":4,
            "3":3,
            "2":2,
        }

const handPositions = (numberOfPlayers:number):Record<number, Position> => {
    if (numberOfPlayers === 10) {
        return {
            9:'smallblind',
            8:'bigblind',
            7:'utg',
            6:"utg+1",
            5:"utg+2",
            4:"utg+3",
            3:"lj",
            2:'hj',
            1:'co',
            0:'btn'
        }
    }
    if (numberOfPlayers === 9 ){
        return {
            8:'smallblind',
            7:'bigblind',
            6:'utg',
            5:"utg+1",
            4:"utg+2",
            3:"lj",
            2:'hj',
            1:'co',
            0:'btn'
        }
    }
    if (numberOfPlayers === 8 ){
        return {
            7:'smallblind',
            6:'bigblind',
            5:'utg',
            4:"utg+1",
            3:"lj",
            2:'hj',
            1:'co',
            0:'btn'
        }
    }
    if (numberOfPlayers === 7 ){
        return  {
            6:'smallblind',
            5:'bigblind',
            4:'utg',
            3:"lj",
            2:'hj',
            1:'co',
            0:'btn'
        }
    }
    return {
        5:'smallblind',
        4:'bigblind',
        3:"lj",
        2:'hj',
        1:'co',
        0:'btn'
    }


}
const sortCards = (cards:Card[], priority:Record<string, number>):Card[] => {

            cards.sort((a, b) => {
                const rankA = a[0];
                const rankB = b[0];

                const valA = priority[rankA];
                const valB = priority[rankB];

                if (valA !== valB) {
                return valB - valA;
            }
                
            
                return a[1].localeCompare(b[1]);
            });

            return cards;
}

class Player {
    seatNumber: number;
    chips: number;
    type: PlayerType;
    
    constructor(seatNumber:number, startingChips:number, type:PlayerType) {
        this.seatNumber = seatNumber;
        this.chips = startingChips;
        this.type = type;
    }

    holeCards: HoleCards | [] = [];
    startingHandRank:number | undefined;
    position:Position |undefined;
    positionRank: number|undefined;

    riverHandRank:number | undefined;

    setHoleCards(cards:HoleCards) {            
        this.holeCards = sortCards(cards,cardRankPriority) as HoleCards;
    }

    getHoleCards():HoleCards | [] {
        return this.holeCards;
    }

    resetHoleCards() {
        this.holeCards = [];
    }

    setStartingHandRank() {
        this.startingHandRank = rankHoleCards(this.getHoleCards() as HoleCards);
    }

    getStartingHandRank() {
        return this.startingHandRank;
    }

    resetStartingHandRank() {
        this.startingHandRank = 0;
    }

     setRiverHandRank(rank:number) {
        this.riverHandRank = rank;
    }

    getRiverHandRank() {
        return this.riverHandRank;
    }

    resetRiverHandRank() {
        this.riverHandRank = 0;
    }

    getChips() {
        return this.chips;
    }

    removeChips(amount:number){
        this.chips =- amount;
    }   
    
    addChips(amount:number){
        this.chips =+ amount;
    }

    setPosition(buttonPos:number, numberOfPlayers:number, seatPositions:Record<number, Position>) {
        let difference = 0
        if (this.seatNumber > buttonPos) {
            difference = (buttonPos + numberOfPlayers) - this.seatNumber;
        } else if (this.seatNumber <= buttonPos) {
            difference = (buttonPos - this.seatNumber);
        };
        
        this.positionRank = difference;
        this.position = seatPositions[difference];
    }

    getPosition(rankOrName:"rank" | "name") {
        
        switch (rankOrName) {
            case 'rank':
                return this.positionRank;
    
            case 'name': 
                return this.position;

        }
    }


}

const gameSize = (smallBlind:number, bigblind:number):GameSize | undefined => {
    if(smallBlind > bigblind) {
        console.error("Small Blind Can't be bigger than Big Blind");
        return;
    }
    return [smallBlind, bigblind];
}

const createPlayers = (numberOfPlayers:number, blinds:number):Players => {
    const players = [];
    const playerTypes:PlayerType[] =  [
        'Aggressive Folder',
        "Aggressive Caller",
        "Passive Folder",
        "Passive Caller",
        "Nit",
        "Whale",
        "Maniac"
    ]

    function getRandomIntInclusive(min:number, max:number) {
        const minCeiled = Math.ceil(min);
        const maxFloored = Math.floor(max);
        return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
    }

    for (let i = 1; i <= numberOfPlayers; i++) {
        const randomType = getRandomIntInclusive(0, playerTypes.length - 1);
        const playerType = playerTypes[randomType];
        const randomNumber = getRandomIntInclusive(4, 500);
        const chips = randomNumber * blinds;
        players.push(new Player(i, chips, playerType));
    }

    return players
}

const makeNumbers= ():Numbers => {
    const totalNumbers = 13;
    const numbers:CardNumber[] = [];

    for  (let i=0; i<=totalNumbers - 1; i++) {
        if (i === 12) {
            numbers.push('A');
        } else if (i === 11) {
            numbers.push('K');
        } else if (i === 10) {
            numbers.push('Q')
        } else if (i === 9) {
            numbers.push('J');
        } else if (i === 8) {
            numbers.push('T');
        } else {
            const number = i + 2 ;
            numbers.push(number.toString()as CardNumber);
        };

    };
        return numbers;
};

const makeSuits = ():Suits => {
    const suits:Suit[] = ['c', 'd', 'h', 's'];
    return suits;
};

const makeCard = (number:CardNumber, suit:Suit):Card => {
    return [number, suit];
};

const makeDeck = ():Deck => {
    const numbers = makeNumbers();
    const suits = makeSuits();
    const deck:Deck = [];

    for(const suit of suits) {
        for (const number of numbers) {
            const card:[CardNumber, Suit] = [number, suit];
            deck.push(card);
        }
    }
    
    return deck;
};

const shuffleCards = ():Deck => {
    const deck = makeDeck();
    
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
};

const makeHoleCards = (card1:Card, card2:Card):HoleCards => {
    return sortCards([card1, card2],cardRankPriority)as HoleCards;
};

const dealToPlayers = (players:Players, deck:Deck) => {
    const firstCard:Card[] = [];
    const secondCard:Card[] = [];
    
    for (const player of players) {
        firstCard.push(deck.shift() as Card);
    }

    for (const player of players) {
        secondCard.push(deck.shift() as Card);
    }

    for (const [index, player] of players.entries()) { 
        player.setHoleCards([firstCard[index], secondCard[index]]);
        player.setStartingHandRank();
    }   

}

const burnCard = (deck:Deck) => {
    deck.shift();
}

const dealFlop = (deck:Deck):Flop => {
    const flop = []
    for (let i = 0; i <=2; i++) {
        flop.push(deck.shift());
    }
    return flop as Flop;
};

const dealTurnRiver = (deck:Deck):TurnRiver => {
    const turnRiver = deck.shift();
    return turnRiver as TurnRiver;
};

const readAbleCard = (card:Card):string => {
    return `${card[0]}${card[1]}`;
}

const moveButton = (currentSeat:number, numberOfPlayers:number) => {
    let button = currentSeat;
    if(currentSeat < numberOfPlayers ) {
        button = currentSeat + 1
    } else {
        button = 1;
    }
    return button;
}


export {createPlayers, cardRankPriority, gameSize, makeNumbers, makeSuits, makeCard, makeDeck, shuffleCards, dealToPlayers, makeHoleCards, sortCards, burnCard, dealFlop, dealTurnRiver, readAbleCard, Player, moveButton, handPositions, position};

