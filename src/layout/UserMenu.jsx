import { cn } from 'cn'
import { LogOutIcon, UserIcon } from 'lucide-react'
import { Button } from '../components/ui/button'
import { useSidebar } from '../components/ui/sidebar'
import { Tooltip, TooltipContent, TooltipTrigger } from '../components/ui/tooltip'

function Avatar({ picture, className }) {
  return (
    <span className={cn('flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground', className)}>
      {picture
        ? <img src={picture} alt="" className="size-8" referrerPolicy="no-referrer" />
        : <UserIcon className="size-4" />}
    </span>
  )
}

const signOutColors = 'shrink-0 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'

// The signed-in user at the foot of the sidebar: avatar, name, email and a
// sign-out button. One click signs out; there is no menu. No tooltip in the
// phone drawer: there is no hover there, and it would open when the drawer does.
//
// With the sidebar collapsed to icons there is room for one thing, so the
// button is the avatar, and it turns into the sign-out icon on hover and on
// keyboard focus. A touch screen has no hover: there it shows the sign-out
// icon all the time, so a tap never signs out from behind the avatar.
export default function UserMenu({ name, email, picture, onSignOut }) {
  const { state, isMobile } = useSidebar()
  const collapsed = state === 'collapsed' && !isMobile
  const who = name || email

  if (collapsed) {
    const swap = 'transition duration-200 motion-reduce:transition-none'
    return (
      <div className="flex h-12 items-center">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={who ? `Sign out (${who})` : 'Sign out'}
              className={cn('group/sign-out relative rounded-full', signOutColors)}
              onClick={onSignOut}
            >
              <Avatar
                picture={picture}
                className={cn(
                  swap,
                  'group-hover/sign-out:scale-75 group-hover/sign-out:opacity-0',
                  'group-focus-visible/sign-out:scale-75 group-focus-visible/sign-out:opacity-0',
                  '[@media(hover:none)]:opacity-0',
                )}
              />
              <LogOutIcon
                className={cn(
                  swap,
                  'absolute scale-75 -rotate-45 opacity-0',
                  'group-hover/sign-out:scale-100 group-hover/sign-out:rotate-0 group-hover/sign-out:opacity-100',
                  'group-focus-visible/sign-out:scale-100 group-focus-visible/sign-out:rotate-0 group-focus-visible/sign-out:opacity-100',
                  '[@media(hover:none)]:scale-100 [@media(hover:none)]:rotate-0 [@media(hover:none)]:opacity-100',
                )}
              />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            {who && <p className="font-medium">{who}</p>}
            <p>Sign out</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  }

  const signOut = (
    <Button variant="ghost" size="icon-sm" aria-label="Sign out" className={signOutColors} onClick={onSignOut}>
      <LogOutIcon />
    </Button>
  )
  return (
    <div className="flex h-12 items-center gap-2 p-2 text-sm">
      <Avatar picture={picture} />
      <span className="grid min-w-0 flex-1 leading-tight">
        <span className="truncate font-medium">{who}</span>
        {name && email && <span className="truncate text-xs text-muted-foreground">{email}</span>}
      </span>
      {isMobile ? signOut : (
        <Tooltip>
          <TooltipTrigger asChild>{signOut}</TooltipTrigger>
          <TooltipContent side="top">Sign out</TooltipContent>
        </Tooltip>
      )}
    </div>
  )
}
