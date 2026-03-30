import { cardRankPriority, makeCard, makeDeck, makeNumbers, makeSuits, sortCards, } from "./pokerHandUtils";
import type { Card, CardNumber, Flop, HoleCards, TurnRiver, Suit } from "./pokerHandUtils";

export type HandName = "RoyalFlush" | 
    "StraightFlush" |
    "Quads" |
    "FullHouse" |
    "Flush" | 
    "Straight" | 
    "3ofKind" | 
    "2Pair" |
    "1Pair" |
    "HighCard";

const HOLECARD_RANKINGS:Record<string, number> = {
    ///pairs
    "AA":0,
    "KK":1,
    "QQ":1,
    "JJ":2,
    "1010":4,
    "99":7,
    "88":8,
    "77":12,
    "66":16,
    "55":20,
    "44":23,
    "33":23,
    "22":24,
    //SuitedFaces
    "AKs":2,
    "AQs":2,
    "AJs":3,
    "ATs":5,
    "A9s":8,
    "A8s":10,
    "A7s":13,
    "A6s":14,
    "A5s":12,
    "A4s":14,
    "A3s":14,
    "A2s":17,
    "KQs":3,
    "KJs":3,
    "KTs":6,
    "K9s":10,
    "K8s":16,
    "K7s":19,
    "K6s":24,
    "K5s":25,
    "K4s":25,
    "K3s":26,
    "K2s":26,
    "QJs":5,
    "QTs":6,
    "Q9s":10,
    "Q8s":19,
    "Q7s":26,
    "Q6s":28,
    "Q5s":29,
    "Q4s":29,
    "Q3s":30,
    "Q2s":31,
    "JTs":6,
    "J9s":11,
    "J8s":17,
    "J7s":27,
    "J6s":33,
    "J5s":35,
    "J4s":37,
    "J3s":37,
    "J2s":38,
    //SuitedMids
    "T9s":10,
    "T8s":16,
    "T7s":25,
    "T6s":31,
    "T5s":40,
    "T4s":40,
    "T3s":41,
    "T2s":41,
    "98s":17,
    "97s":24,
    "96s":29,
    "95s":38,
    "94s":47,
    "93s":47,
    "92s":49,
    "87s":21,
    "86s":27,
    "85s":33,
    "84s":40,
    "83s":53,
    "82s":54,
    "76s":25,
    "75s":28,
    "74s":37,
    "73s":45,
    "72s":56,
    "65s":27,
    "64s":29,
    "63s":38,
    "62s":49,
    //SuitedSmalls
    "54s":28,
    "53s":32,
    "52s":39,
    "43s":36,
    "42s":41,
    "32s":46,
    //OffSuitedFaces
    "AKo":5,
    "AQo":8,
    "AJo":12,
    "ATo":18,
    "A9o":32,
    "A8o":39,
    "A7o":45,
    "A6o":51,
    "A5o":44,
    "A4o":46,
    "A3o":49,
    "A2o":54,
    "KQo":9,
    "KJo":14,
    "KTo":20,
    "K9o":35,
    "K8o":50,
    "K7o":57,
    "K6o":60,
    "K5o":63,
    "K4o":67,
    "K3o":67,
    "K2o":69,
    "QJo":15,
    "QTo":22,
    "Q9o":36,
    "Q8o":53,
    "Q7o":66,
    "Q6o":71,
    "Q5o":75,
    "Q4o":76,
    "Q3o":77,
    "Q2o":79,
    "JTo":21,
    "J9o":34,
    "J8o":48,
    "J7o":64,
    "J6o":80,
    "J5o":82,
    "J4o":85,
    "J3o":86,
    "J2o":87,
    //OffSuitedMids
    "T9o":31,
    "T8o":43,
    "T7o":59,
    "T6o":74,
    "T5o":89,
    "T4o":90,
    "T3o":92,
    "T2o":94,
    "98o":42,
    "97o":55,
    "96o":68,
    "95o":83,
    "94o":95,
    "93o":96,
    "92o":97,
    "87o":52,
    "86o":61,
    "85o":73,
    "84o":88,
    "83o":98,
    "82o":99,
    "76o":57,
    "75o":65,
    "74o":78,
    "73o":93,
    "72o":100,
    "65o":58,
    "64o":70,
    "63o":81,
    "62o":95,
    //OffSuitedSmalls
    "54o":62,
    "53o":72,
    "52o":84,
    "43o":76,
    "42o":86,
    "32o":91,
}


const rankHoleCards = (cards:HoleCards):number | undefined => {
    
    if (cards.length < 2 ) {
        console.error("Not enough Cards");
        return;
    }

    const sortedCards = sortCards(cards, cardRankPriority);

    const rank1 = sortedCards[0][0];
    const rank2 = sortedCards[1][0];
    const isSuited = sortedCards[0][1] === sortedCards [1][1];

    let key:string;
    if (rank1 === rank2) {
        key = rank1 + rank2;
    } else {
        key = rank1 + rank2 + (isSuited ? "s" : "o");
    }

    return HOLECARD_RANKINGS[key] || 999;
}

const COMPLETED_RANKINGS = {
    "RoyalFlush":10,
    "StraightFlush":9,
    "Quads":8,
    "FullHouse":7,
    "Flush":6,
    "Straight":5,
    "3ofKind":4,
    "2Pair":3,
    "1Pair":2,
    "HighCard":1,
};

const rankHand = (holeCards:HoleCards, flop:Flop, turn:TurnRiver | null, river:TurnRiver | null):[number, Number[]] => {
    const finalHand: Card[] = [];
    const suits = makeSuits();
    let hand:HandName;

    for (let card of holeCards) {
        finalHand.push(card);
    }
    for (let card of flop) {
        finalHand.push(card);
    }
    if (turn) {
        finalHand.push(turn);
    }
    if (river) {
        finalHand.push(river);
    }
    console.log("finalHand:",finalHand);
    //check for flush

    function checkFlush():Suit | undefined {
        const firstCompare = finalHand[0][1];
        const secondCompare = finalHand[1][1];
        const thirdCompare = finalHand[2][1];

        let flushCount1 = 1;
        let flushCount2 = 1;
        let flushCount3 = 1;
        
        for (let i = 1; i < finalHand.length; i++) {
            if(finalHand[i][1] === firstCompare) {
                flushCount1 +=1;
            }
        }
    
        if (flushCount1 >= 5) {
            return firstCompare;
        }

        if(firstCompare !== secondCompare) {
            for (let i = 2; i < finalHand.length; i++) {
                if (finalHand[i][1] === secondCompare) {
                    flushCount2 += 1;
                } 
        }
        
        if (flushCount2 >= 5) {
            return secondCompare;
        }

    }
        if(firstCompare !== thirdCompare && secondCompare !== thirdCompare) {
            for (let i = 3; i < finalHand.length; i++) {
                if (finalHand[i][1] === thirdCompare) {
                    flushCount3 += 1;
                } 
            }

            if (flushCount3 >= 5) {
                return thirdCompare;
            }
        }
        return;
    }

    const getUniqueSortedRanks = (cards:Card[]) => {
        
            const ranks = [...new Set(cards.map(card => cardRankPriority[card[0]]))];
            ranks.sort((a, b) => b - a); // Sort descending
        
            // Special case: If there is an Ace (14), it can also be a 1
            if (ranks.includes(14)) ranks.push(1);
            return ranks;
        };

    const findHighestStraight = (cards:Card[]) => {
        
            const ranks = getUniqueSortedRanks(cards);
            // Check every group of 5 cards
            for (let i = 0; i <= ranks.length - 5; i++) {
                const window = ranks.slice(i, i + 5);
                // Because it's sorted and unique, we just check the range
                if (window[0] - window[4] === 4) {
                return window; // Returns the first (highest) straight found
                }
            }

            return; // No straight found
            }

    function checkStraight():number[] | undefined {
        const cardsToSort = [...finalHand];
        //sort the cards
        const sortedCards = sortCards(cardsToSort, cardRankPriority);

        return findHighestStraight(sortedCards);

    }

    function checkStraightFlush():"RoyalFlush" | "StraightFlush" | undefined {
        for (const suit of suits) {

            const suitedCards = finalHand.filter(card => card[1] === suit);

            if (suitedCards.length >= 5) {
                const straightRanks = findHighestStraight(suitedCards);
                
                if (straightRanks) {
                    // If the highest card in the straight is an Ace (14), it's Royal
                    return straightRanks[0] === 14 ? "RoyalFlush" : "StraightFlush";
                }
            }
        }
    return;
    }

    //console.log("straightFlush: ", straightFlush);

    function checkSameNumber():HandName {
        const counts = finalHand.reduce((accumulator, [val]) => {
            accumulator[val] = (accumulator[val] || 0) + 1;
            return accumulator;

        }, {} as Record<string, number>);
        console.log("counts: ", counts);
        const sortedGroups = Object.entries(counts).sort((a, b) => {
            if (b[1] !== a[1]) return b[1] - a[1];
            return cardRankPriority[b[0] as CardNumber] - cardRankPriority[a[0] as CardNumber];
        });

        const [firstEntry, secondEntry] = sortedGroups;
        console.log(`sorted Groups: ${firstEntry},  ${secondEntry}`);
        const firstCount = firstEntry[1];
        console.log("first Count: ", firstCount);
        const secondCount = secondEntry ? secondEntry[1] : 0;
        console.log("Second Count: ", secondCount);
        
        if (firstCount === 4) return "Quads";
        if (firstCount === 3 && (secondCount) >= 2) return "FullHouse";
        if (firstCount === 3) return "3ofKind";
        if (firstCount === 2 && (secondCount ) === 2) return "2Pair";
        if (firstCount === 2) return "1Pair";

        return "HighCard";

    }
    
    const sameNumbers = checkSameNumber();
    const straight = checkStraight();
    const flush = checkFlush();
    const straightFlush = checkStraightFlush();

    const handName = ():HandName => {
        if (straightFlush) return straightFlush;
        if (sameNumbers  === "Quads" || sameNumbers === "FullHouse") return sameNumbers;
        if (flush) return 'Flush';
        if (straight) return "Straight";
        return sameNumbers; 
    }

    const name:HandName = handName();
    const value = COMPLETED_RANKINGS[name];
    
    return [value, getUniqueSortedRanks(finalHand),];
}

export {rankHoleCards, rankHand, HOLECARD_RANKINGS};