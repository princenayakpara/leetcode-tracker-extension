/** Accepts a plain username or a pasted LeetCode profile URL (e.g. https://leetcode.com/u/foo/)
 *  and returns just the username. */
export function extractLeetCodeUsername(input: string): string {
  const trimmed = input.trim()
  const match = trimmed.match(/leetcode\.com\/u\/([^/?#]+)/i)
  return match ? decodeURIComponent(match[1]) : trimmed
}
