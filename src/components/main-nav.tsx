
'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { List, Pill, Settings as SettingsIcon, ChevronDown } from 'lucide-react';
import SettingsPasswordDialog from '@/components/settings-password-dialog';
import { useAppContext } from '@/context/app-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';


export default function MainNav() {
  const pathname = usePathname();
  const router = useRouter();
  
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const { isSettingsAuthenticated, setSettingsAuthenticated } = useAppContext();

  const handleNavigation = (path: string) => {
    if (path === '/settings' && !isSettingsAuthenticated) {
      setIsPasswordDialogOpen(true);
    } else {
      router.push(path);
    }
  };

  const handlePasswordSuccess = () => {
    setSettingsAuthenticated(true);
    setIsPasswordDialogOpen(false);
    router.push('/settings');
  };

  const getActiveTab = () => {
    if (pathname === '/') return 'product-list';
    if (pathname.startsWith('/make-prescription')) return 'make-prescription';
    if (pathname.startsWith('/opd')) return 'opd-system';
    if (pathname.startsWith('/settings')) return 'settings';
    return '';
  }
  
  const activeTab = getActiveTab();

  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">RMC Pharmacy Database</h1>
      </header>
      <div className="grid w-full grid-cols-1 sm:grid-cols-4 sm:w-auto mb-4 bg-blue-900 text-primary-foreground rounded-md">
        <Button
          variant="ghost"
          onClick={() => handleNavigation('/')}
          className={cn(
            "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 hover:text-primary-foreground",
            activeTab === 'product-list' && 'bg-blue-800'
          )}
        >
          <List className="mr-2 h-4 w-4" />
          Product List
        </Button>
        <Button
          variant="ghost"
          onClick={() => handleNavigation('/make-prescription')}
          className={cn(
            "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 hover:text-primary-foreground",
            activeTab === 'make-prescription' && 'bg-blue-800'
          )}
        >
          <Pill className="mr-2 h-4 w-4" />
          Make a Prescription
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 hover:text-primary-foreground data-[state=open]:bg-blue-800",
                activeTab === 'opd-system' && 'bg-blue-800'
              )}
            >
              OPD System
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/opd/dashboard">Dashboard OPD</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/opd/add-patient">Add New Patient</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/opd/add-token">Add Token</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
                <Link href="/opd/reports">Reports</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/opd/settings">Settings</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          onClick={() => handleNavigation('/settings')}
          className={cn(
            "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 hover:text-primary-foreground",
            activeTab === 'settings' && 'bg-blue-800'
          )}
        >
          <SettingsIcon className="mr-2 h-4 w-4" />
          Settings
        </Button>
      </div>

      <SettingsPasswordDialog
        isOpen={isPasswordDialogOpen}
        onOpenChange={setIsPasswordDialogOpen}
        onSuccess={handlePasswordSuccess}
      />
    </>
  );
}
