
class Solution {
    trappingWater(height: number[]): number {
        let left = 0;
        let leftMax = height[left];
        let right = height.length - 1;
        let rightMax = height[right];
        let count = 0;
        while(left<right) {
            if(leftMax < rightMax) {
                left++;
                if(height[left] > leftMax) {
                    leftMax = height[left]
                } else {
                    count += leftMax - height[left];
                }
            } else {
                right--;
                if(height[right] > rightMax) {
                    rightMax = height[right];
                } else {
                    count += rightMax - height[right]
                }
            }
        }
        return count;
    }
}