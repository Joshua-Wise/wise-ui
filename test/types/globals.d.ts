// @react-oauth/google's types use the global JSX namespace, which React 19
// no longer declares. Declared here so the check can run without skipLibCheck,
// which would also hide mistakes in wise-ui's own declarations.
declare namespace JSX {
  type Element = import('react').JSX.Element
}
