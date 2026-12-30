export { default } from 'preact/compat'
export * from 'preact/compat'

// React Router checks this optional export before using its non-optimistic
// fallback. Preact 11 supports use(), but doesn't implement useOptimistic.
export const useOptimistic = undefined
