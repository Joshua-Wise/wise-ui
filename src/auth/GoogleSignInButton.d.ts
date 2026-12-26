import type { JSX } from 'react'
import type { CredentialResponse } from '@react-oauth/google'

export interface GoogleSignInButtonProps {
  onSuccess: (response: CredentialResponse) => void
  onError?: () => void
}

export default function GoogleSignInButton(props: GoogleSignInButtonProps): JSX.Element
