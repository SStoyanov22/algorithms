class Solution {
    moveZeroes(nums: number[]): void {
        let next: number = 0;
        for (let i: number = 0; i < nums.length; i++) {
            if(nums[i] != 0) {
                [nums[i], nums[next] = nums[next], nums[i]];
                next++;
            }
        }
    }
}