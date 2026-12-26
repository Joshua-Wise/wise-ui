// Type check only (npm run typecheck): every public export is imported and
// used once, so a missing or wrong declaration fails the build. Never run.
import { useState } from 'react'
import { ServerIcon } from 'lucide-react'
import type { ColumnDef } from '@tanstack/react-table'

import { defineAppConfig, type AppConfig, type IconComponent, type Status, type Theme } from 'wise-ui/config'
import { useIsMobile } from 'wise-ui/hooks/use-mobile'

import AuthLayout from 'wise-ui/auth/AuthLayout'
import GoogleSignInButton from 'wise-ui/auth/GoogleSignInButton'
import GoogleSignInLink from 'wise-ui/auth/GoogleSignInLink'

import Alert from 'wise-ui/layout/Alert'
import AppShell, { type NavGroup, type NavItem } from 'wise-ui/layout/AppShell'
import AppSidebar from 'wise-ui/layout/AppSidebar'
import BrandMark from 'wise-ui/layout/BrandMark'
import CommandMenu, { SearchButton } from 'wise-ui/layout/CommandMenu'
import ConfirmDialog from 'wise-ui/layout/ConfirmDialog'
import DataTable from 'wise-ui/layout/DataTable'
import Header from 'wise-ui/layout/Header'
import PageHeader, { Page } from 'wise-ui/layout/PageHeader'
import SearchInput from 'wise-ui/layout/SearchInput'
import SectionCard from 'wise-ui/layout/SectionCard'
import StatTile from 'wise-ui/layout/StatTile'
import StatusBadge, { type Status as BadgeStatus } from 'wise-ui/layout/StatusBadge'
import { ThemeProvider, useAppConfig, useTheme } from 'wise-ui/layout/ThemeProvider'
import ThemeToggle from 'wise-ui/layout/ThemeToggle'
import UserMenu from 'wise-ui/layout/UserMenu'

import { Badge, badgeVariants } from 'wise-ui/components/ui/badge'
import { Button, buttonVariants } from 'wise-ui/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'wise-ui/components/ui/card'
import { Checkbox } from 'wise-ui/components/ui/checkbox'
import {
  Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
} from 'wise-ui/components/ui/command'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger,
} from 'wise-ui/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent,
  DropdownMenuSubTrigger, DropdownMenuTrigger,
} from 'wise-ui/components/ui/dropdown-menu'
import { Input } from 'wise-ui/components/ui/input'
import { Label } from 'wise-ui/components/ui/label'
import { NativeSelect } from 'wise-ui/components/ui/native-select'
import { Popover, PopoverContent, PopoverTrigger } from 'wise-ui/components/ui/popover'
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger,
  SelectValue,
} from 'wise-ui/components/ui/select'
import { Separator } from 'wise-ui/components/ui/separator'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from 'wise-ui/components/ui/sheet'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton,
  SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar,
} from 'wise-ui/components/ui/sidebar'
import { Skeleton } from 'wise-ui/components/ui/skeleton'
import { Toaster } from 'wise-ui/components/ui/sonner'
import { Switch } from 'wise-ui/components/ui/switch'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from 'wise-ui/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from 'wise-ui/components/ui/tabs'
import { Textarea } from 'wise-ui/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from 'wise-ui/components/ui/tooltip'

type Server = { name: string; role: string }

const config: AppConfig = defineAppConfig({
  name: 'Example App',
  themeStorageKey: 'example-theme',
  icon: ServerIcon,
  accent: { light: 'oklch(0.52 0.12 195)', dark: 'oklch(0.7 0.12 195)' },
  defaultTheme: 'system',
})
const icon: IconComponent = ServerIcon
const status: Status = 'warning'
const badgeStatus: BadgeStatus = 'neutral'
const item: NavItem = { to: '/', label: 'Home', icon, end: true }
const navGroups: NavGroup[] = [{ label: 'Main', items: [item] }]
const columns: ColumnDef<Server>[] = [{ accessorKey: 'name', header: 'Name' }]
const servers: Server[] = [{ name: 'app-01', role: 'Web' }]

// @ts-expect-error a name is required
defineAppConfig({ themeStorageKey: 'x' })

function Hooks() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const { state, isMobile, toggleSidebar, setOpen } = useSidebar()
  const app = useAppConfig()
  const mobile: boolean = useIsMobile()
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button onClick={() => { setTheme(next); toggleSidebar(); setOpen((open) => !open) }}>
      {app.name} {resolvedTheme} {state} {String(isMobile || mobile)}
    </button>
  )
}

export function Everything() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  return (
    <ThemeProvider config={config}>
      <AppShell
        navGroups={navGroups}
        sidebarFooter={<UserMenu name="Alex" email="alex@example.com" onSignOut={() => {}} />}
        search={<SearchButton label="Search" onClick={() => setOpen(true)} />}
        headerActions={<ThemeToggle />}
        banner={<Alert status={status} icon={icon} title="Heads up">Body</Alert>}
      >
        <Page className="p-6">
          <PageHeader title="Home" description="All servers" actions={<Button size="sm">Add</Button>} />
          <StatTile label="Servers" value={5} hint="2 new" icon={ServerIcon} status="primary" />
          <SectionCard title="Servers" padCells={false} actions={<StatusBadge status={badgeStatus}>Idle</StatusBadge>}>
            <DataTable columns={columns} data={servers} pageSize={10} filterPlaceholder="Filter" />
            <Table>
              <TableCaption>Servers</TableCaption>
              <TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader>
              <TableBody><TableRow><TableCell colSpan={2}>app-01</TableCell></TableRow></TableBody>
              <TableFooter><TableRow><TableCell>1</TableCell></TableRow></TableFooter>
            </Table>
          </SectionCard>
          <SearchInput value={query} onChange={setQuery} placeholder="Search" />
          <Hooks />
        </Page>
      </AppShell>

      <AppSidebar navGroups={navGroups} top={null} footer={null} />
      <Header title="Example" search={null} actions={null} />
      <BrandMark icon={ServerIcon} className="size-8" iconClassName="size-5" />
      <BrandMark icon="/logo.svg" />
      <CommandMenu open={open} onOpenChange={setOpen} title="Search" placeholder="Type" query={query} onQueryChange={setQuery} loading>
        <CommandGroup heading="Servers"><CommandItem onSelect={() => {}}>app-01<CommandShortcut>⌘1</CommandShortcut></CommandItem></CommandGroup>
      </CommandMenu>
      <ConfirmDialog open={open} onOpenChange={setOpen} title="Delete?" confirmLabel="Delete" pending={false} error={null} onConfirm={() => {}} />

      <AuthLayout tagline="Admin" footer={<span>v1</span>}>
        <GoogleSignInButton onSuccess={(response) => response.credential} onError={() => {}} />
        <GoogleSignInLink href="/auth/google" className="mt-2" />
      </AuthLayout>

      <Badge variant="outline" className={badgeVariants({ variant: 'secondary' })}>New</Badge>
      <Button variant="ghost" size="icon-sm" asChild className={buttonVariants({ variant: 'link', size: 'sm' })}><a href="/">Home</a></Button>
      {/* @ts-expect-error not a button variant */}
      <Button variant="primary">No</Button>
      <Card><CardHeader><CardTitle>T</CardTitle><CardDescription>D</CardDescription><CardAction>A</CardAction></CardHeader><CardContent>C</CardContent><CardFooter>F</CardFooter></Card>
      <Label htmlFor="c">Check</Label>
      <Checkbox id="c" checked onCheckedChange={(checked) => checked === true} />
      <Switch checked onCheckedChange={(checked: boolean) => checked} />
      <Input type="email" value={query} onChange={(e) => setQuery(e.target.value)} />
      <Textarea rows={3} />
      <NativeSelect className="w-full" value="a" onChange={(e) => e.target.value}><option value="a">A</option></NativeSelect>
      <Separator orientation="vertical" />
      <Skeleton className="h-4" />
      <Toaster theme="dark" position="bottom-right" />

      <Command shouldFilter={false}>
        <CommandInput placeholder="Type" value={query} onValueChange={setQuery} />
        <CommandList><CommandEmpty>None</CommandEmpty><CommandSeparator /></CommandList>
      </Command>
      <CommandDialog open={open} onOpenChange={setOpen} title="Palette" showCloseButton={false}>x</CommandDialog>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
        <DialogPortal><DialogOverlay /></DialogPortal>
        <DialogContent showCloseButton={false}>
          <DialogHeader><DialogTitle>T</DialogTitle><DialogDescription>D</DialogDescription></DialogHeader>
          <DialogFooter showCloseButton><DialogClose>Close</DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>

      <DropdownMenu>
        <DropdownMenuTrigger>Menu</DropdownMenuTrigger>
        <DropdownMenuPortal>
          <DropdownMenuContent side="top" align="end">
            <DropdownMenuLabel inset>Label</DropdownMenuLabel>
            <DropdownMenuGroup><DropdownMenuItem variant="destructive" inset onSelect={() => {}}>Delete<DropdownMenuShortcut>⌫</DropdownMenuShortcut></DropdownMenuItem></DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked>On</DropdownMenuCheckboxItem>
            <DropdownMenuRadioGroup value="a"><DropdownMenuRadioItem value="a">A</DropdownMenuRadioItem></DropdownMenuRadioGroup>
            <DropdownMenuSub><DropdownMenuSubTrigger inset>More</DropdownMenuSubTrigger><DropdownMenuSubContent>x</DropdownMenuSubContent></DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenuPortal>
      </DropdownMenu>

      <Popover><PopoverTrigger>Open</PopoverTrigger><PopoverContent align="start" sideOffset={8}>x</PopoverContent></Popover>

      <Select value="a" onValueChange={(value: string) => value}>
        <SelectTrigger size="sm"><SelectValue placeholder="Pick" /></SelectTrigger>
        <SelectContent position="popper">
          <SelectScrollUpButton />
          <SelectGroup><SelectLabel>Group</SelectLabel><SelectItem value="a">A</SelectItem></SelectGroup>
          <SelectSeparator />
          <SelectScrollDownButton />
        </SelectContent>
      </Select>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent side="left" showCloseButton={false}>
          <SheetHeader><SheetTitle>T</SheetTitle><SheetDescription>D</SheetDescription></SheetHeader>
          <SheetFooter><SheetClose>Close</SheetClose></SheetFooter>
        </SheetContent>
      </Sheet>

      <SidebarProvider defaultOpen={false} onOpenChange={(value: boolean) => value}>
        <Sidebar side="left" variant="inset" collapsible="icon">
          <SidebarHeader><SidebarInput placeholder="Find" /></SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel asChild><span>Main</span></SidebarGroupLabel>
              <SidebarGroupAction title="Add">+</SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive size="lg" variant="outline" tooltip="Home">Home</SidebarMenuButton>
                    <SidebarMenuButton tooltip={{ children: 'Home', side: 'right' }}>Home</SidebarMenuButton>
                    <SidebarMenuAction showOnHover>…</SidebarMenuAction>
                    <SidebarMenuBadge>3</SidebarMenuBadge>
                    <SidebarMenuSub><SidebarMenuSubItem><SidebarMenuSubButton href="/a" size="sm" isActive>A</SidebarMenuSubButton></SidebarMenuSubItem></SidebarMenuSub>
                  </SidebarMenuItem>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
          </SidebarContent>
          <SidebarFooter />
          <SidebarRail />
        </Sidebar>
        <SidebarInset><SidebarTrigger /></SidebarInset>
      </SidebarProvider>

      <Tabs defaultValue="a" onValueChange={(value: string) => value}>
        <TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList>
        <TabsContent value="a">A</TabsContent>
      </Tabs>

      <TooltipProvider delayDuration={0}>
        <Tooltip><TooltipTrigger asChild><span>?</span></TooltipTrigger><TooltipContent side="right">Tip</TooltipContent></Tooltip>
      </TooltipProvider>
    </ThemeProvider>
  )
}
