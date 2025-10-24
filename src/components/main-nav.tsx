
'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { List, Pill, Settings as SettingsIcon, ChevronDown, LogIn, LogOut } from 'lucide-react';
import SettingsPasswordDialog from '@/components/settings-password-dialog';
import AdminLoginDialog from '@/components/admin-login-dialog';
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
  
  const [isSettingsPasswordDialogOpen, setIsSettingsPasswordDialogOpen] = useState(false);
  const [isAdminLoginDialogOpen, setIsAdminLoginDialogOpen] = useState(false);

  const { 
    isSettingsAuthenticated, 
    setSettingsAuthenticated,
    isAdminView,
    setIsAdminView
  } = useAppContext();

  const handleNavigation = (path: string) => {
    if (path === '/settings' && !isSettingsAuthenticated && isAdminView) {
      setIsSettingsPasswordDialogOpen(true);
    } else {
      router.push(path);
    }
  };

  const handleSettingsPasswordSuccess = () => {
    setSettingsAuthenticated(true);
    setIsSettingsPasswordDialogOpen(false);
    router.push('/settings');
  };
  
  const handleAdminLoginSuccess = () => {
    setIsAdminView(true);
    setIsAdminLoginDialogOpen(false);
  }

  const handleLogout = () => {
    setIsAdminView(false);
    setSettingsAuthenticated(false);
    router.push('/make-prescription');
  }

  const getActiveTab = () => {
    if (pathname.startsWith('/make-prescription')) return 'make-prescription';
    if (isAdminView) {
      if (pathname === '/') return 'product-list';
      if (pathname.startsWith('/opd')) return 'opd-system';
      if (pathname.startsWith('/settings')) return 'settings';
    }
    return '';
  }
  
  const activeTab = getActiveTab();

  return (
    <>
      <header className="mb-8">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-foreground">RMC Pharmacy Database</h1>
            {isAdminView ? (
                 <Button variant="outline" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            ) : (
                <Button variant="outline" onClick={() => setIsAdminLoginDialogOpen(true)}>
                    <LogIn className="mr-2 h-4 w-4" />
                    Admin Login
                </Button>
            )}
        </div>
      </header>
      <div className="grid w-full grid-cols-1 sm:grid-cols-4 sm:w-auto mb-4 bg-blue-900 text-primary-foreground rounded-md">
        {isAdminView && (
            <Button
                variant="ghost"
                onClick={() => handleNavigation('/')}
                className={cn(
                    "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800",
                    activeTab === 'product-list' && 'bg-blue-700'
                )}
                >
                <List className="mr-2 h-4 w-4" />
                Product List
            </Button>
        )}
        <Button
          variant="ghost"
          onClick={() => handleNavigation('/make-prescription')}
          className={cn(
            "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800",
            activeTab === 'make-prescription' && 'bg-blue-700'
          )}
        >
          <Pill className="mr-2 h-4 w-4" />
          Make a Prescription
        </Button>
        
        {isAdminView && (
            <>
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                    variant="ghost"
                    className={cn(
                        "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 data-[state=open]:bg-blue-700",
                        activeTab === 'opd-system' && 'bg-blue-700'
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
                    "flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800",
                    activeTab === 'settings' && 'bg-blue-700'
                )}
                >
                <SettingsIcon className="mr-2 h-4 w-4" />
                Settings
                </Button>
            </>
        )}
      </div>

      <SettingsPasswordDialog
        isOpen={isSettingsPasswordDialogOpen}
        onOpenChange={setIsSettingsPasswordDialogOpen}
        onSuccess={handleSettingsPasswordSuccess}
      />
      <AdminLoginDialog
        isOpen={isAdminLoginDialogOpen}
        onOpenChange={setIsAdminLoginDialogOpen}
        onSuccess={handleAdminLoginSuccess}
      />
    </>
  );
}
