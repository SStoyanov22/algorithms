
class Solution {
    maxSum(nums: number[], k: number): number {
        let maxSum: number = -Infinity;
        let currentSum:number = 0;
        let start:number = 0;
        let state: {[key:number]: number} = {};
        for (let end = 0; end < nums.length; end++) {
            currentSum += nums[end];
            state[nums[end]] = (state[nums[end]] || 0) + 1
            if( end - start + 1 === k) {
                if(Object.keys(state).length === k) {
                    maxSum = Math.max(maxSum, currentSum);
                }
                currentSum -= nums[start];
                state[nums[start]]--;
                if(state[nums[start]] === 0) {
                    delete state[nums[start]];
                }
                start++;
            }
        }
        return maxSum === -Infinity ? 0 : maxSum;
    }
}