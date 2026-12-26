import type { ComponentProps, JSX } from 'react'

export type GoogleSignInLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string }

/** "Sign in with Google" as a link, for apps whose server runs the OAuth redirect. */
export default function GoogleSignInLink(props: GoogleSignInLinkProps): JSX.Element
