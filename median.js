/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function (nums1, nums2) {
	const merged = [...nums1, ...nums2];
	const sorted = merged.sort((a, b) => a - b);
	const len = sorted.length;
	const mid = Math.floor(len / 2);

	if (len % 2 === 1) {
		return sorted[mid];
	} else {
		return (sorted[mid - 1] + sorted[mid]) / 2; // ✅ average, not sum
	}
};
console.log(findMedianSortedArrays([1, 2], [3, 7]));
