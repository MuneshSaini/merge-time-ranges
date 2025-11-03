/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - List of [start, end) time ranges
 * @param {number} threshold - Maximum gap (in ms) allowed between two ranges to merge them
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // If input is empty or not an array, return empty array
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  // Step 1: Sort all ranges by their start time
  const sortedRanges = ranges.sort((a, b) => a[0] - b[0]);

  // Step 2: Create an array to store merged results
  const mergedRanges = [];

  // Start with the first range
  let currentStart = sortedRanges[0][0];
  let currentEnd = sortedRanges[0][1];

  // Step 3: Loop through remaining ranges
  for (let i = 1; i < sortedRanges.length; i++) {
    const nextStart = sortedRanges[i][0];
    const nextEnd = sortedRanges[i][1];

    // Check if the next range overlaps or is close enough (within threshold)
    if (nextStart <= currentEnd + threshold) {
      // Extend the current range to cover the next one
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // If there's a bigger gap, push the current range and start a new one
      mergedRanges.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  // Step 4: Add the last range
  mergedRanges.push([currentStart, currentEnd]);

  // Step 5: Return final merged list
  return mergedRanges;
};

// Export the function so it can be used in other files
module.exports = {
  mergeTimeRanges
};
