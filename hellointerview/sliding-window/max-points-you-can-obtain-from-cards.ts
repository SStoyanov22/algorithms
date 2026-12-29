class Solution {
    maxScore(cards: number[], k: number): number {
        const total:number = cards.reduce((sum, card) => sum + card, 0);
        if(k === cards.length)
            return total;
        let state:number = 0;
        let maxPoiints:number = 0;
        let start:number = 0;
        for(let end = 0; end < cards.length; end++) {
            state += cards[end];

            if(end - start + 1 === cards.length - k) {
                maxPoiints = Math.max(maxPoiints, total - state);
                state -= cards[start];
                start++;
            }
        }
        return maxPoiints;
    }
}