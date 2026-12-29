class Solution {
    sortColors(nums: number[]): void {
        let left = 0;
        let right = nums.length - 1;
        let i = 0;

        while(true) {
            if(nums[i] === 2) {
                [nums[i], nums[right]] = [nums[right], nums[i]]
                right--;
            } else if (nums[i] === 0 ) {
                [nums[i], nums[left]] = [nums[left], nums[i]]
                i++;
                left++;
            } else {
                i++;
            }
        }
    }
}   