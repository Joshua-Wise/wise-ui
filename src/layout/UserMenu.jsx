import { LogOutIcon, UserIcon } from 'lucide-react'
import { Button } from '../components/ui/button'
import { useSidebar } from '../components/ui/sidebar'
import { Tooltip, TooltipContent, TooltipTrigger } from '../components/ui/tooltip'

// The signed-in user at the foot of the sidebar: avatar, name, email and a
// sign-out button. One click signs out; there is no menu. With the sidebar
// collapsed to icons, only the sign-out button shows. No tooltip in the phone
// drawer: there is no hover there, and it would open when the drawer does.
export default function UserMenu({ name, email, picture, onSignOut }) {
  const { state, isMobile } = useSidebar()
  const collapsed = state === 'collapsed' && !isMobile
  const signOut = (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Sign out"
      className="shrink-0 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      onClick={onSignOut}
    >
      <LogOutIcon />
    </Button>
  )
  return (
    <div className="flex h-12 items-center gap-2 p-2 text-sm group-data-[collapsible=icon]:p-0">
      <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-muted-foreground group-data-[collapsible=icon]:hidden">
        {picture
          ? <img src={picture} alt="" className="size-8" referrerPolicy="no-referrer" />
          : <UserIcon className="size-4" />}
      </span>
      <span className="grid min-w-0 flex-1 leading-tight group-data-[collapsible=icon]:hidden">
        <span className="truncate font-medium">{name || email}</span>
        {name && email && <span className="truncate text-xs text-muted-foreground">{email}</span>}
      </span>
      {isMobile ? signOut : (
        <Tooltip>
          <TooltipTrigger asChild>{signOut}</TooltipTrigger>
          <TooltipContent side={collapsed ? 'right' : 'top'}>Sign out</TooltipContent>
        </Tooltip>
      )}
    </div>
  )
}
