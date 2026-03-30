import { HOLECARD_RANKINGS, rankHand, rankHoleCards, } from "./pokerHandRankUtil";
import type { HoleCards, PlayerType,  } from "./pokerHandUtils"
import {handPositions, Player, position} from "./pokerHandUtils";

export type Action = "call" | "raise" | "fold" |"check";
export type Amount = number | ((pot:number) => number);

const Range = {
    Premium: 0,
    Strong: 2,
    Value:7,
    Mid: 12,
    Speculative:20,
    Risky:25,
    Trash: 50,
}

export type PlayerDecision = [Action,Amount] | { [key:number]: PlayerDecision} | { [Player in PlayerType]: PlayerDecision};

export const playerActionChartPreFlop: PlayerDecision = {
    "Nit": {
        [Range.Premium]: { //top of range
            [position.smallblind]:['raise', (pot) => pot * 3]//nit raises from any position
        },
        [Range.Strong]: {// 2% of range
            [position.smallblind]:['call', (pot) => pot], //nit calls from all smallblind
            [position.bigblind]:['check', (pot) => pot], //nit calls from Big Blind
            [position.utg]:['call', (pot)=> pot], //nit calls from all other positions
        },
       [Range.Strong + 1]: {//3% of range
            [position.smallblind]:{//smallblind and big blind
                4:['fold', 0],//nit folds to 4x raise
                2.5:['call',0],//nit calls anything 2.5 and under
            },
            [position.utg]:{//utg to lj
                3:['fold', 0],//nit folds to 3X raise 
                1:['call', (pot) => pot],
            },
            [position.hj]: {//hj to button
                4:['fold', 0],//nit folds to 4x raise
                3.5:['call', (pot) => pot],//nit calls 3 and below
            }

        },
        [Range.Strong + 2]:{//4% of range
            [position.smallblind]:{//sb - co
                3:{//3X pot
                    2:['fold', 0],//2 or more players
                    1:['call', (pot) => pot],//1 other player
                },
                2: {//2X pot
                    2:['call', (pot) => pot],
                },
                1: ['call', (pot) => pot],//1Xpot
            },
            [position.co]:{//co - button
                3.5: {//3.5X pot
                    4:['fold', 0], //4 or more players
                    3:['call', (pot) => pot], //3 or less players
                }
            }
        },
        [Range.Strong + 3]:{},
        [Range.Strong + 4]:{},//no low seats
        [Range.Value]:{},//top 3 seats
        [Range.Mid - 1]:{},//co
        [Range.Mid + 2]:{},//button
        [Range.Mid + 4]: ['fold', 0], //any cards 16 over fold
    },
      

}

