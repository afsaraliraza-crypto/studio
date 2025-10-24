'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { List, Pill, Settings as SettingsIcon, ChevronDown } from 'lucide-react';
import ProductList from '@/components/product-list';
import MakePrescription from '@/components/make-prescription';
import Settings from '@/components/settings';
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


export default function Home() {
  const [activeTab, setActiveTab] = useState('product-list');
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const { isSettingsAuthenticated, setSettingsAuthenticated } = useAppContext();

  const handleTabChange = (value: string) => {
    if (value === 'settings' && !isSettingsAuthenticated) {
      setIsPasswordDialogOpen(true);
    } else if (value) {
      setActiveTab(value);
    }
  };

  const handlePasswordSuccess = () => {
    setSettingsAuthenticated(true);
    setActiveTab('settings');
    setIsPasswordDialogOpen(false);
  };

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">RMC Pharmacy Database</h1>
        </header>
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-4 sm:w-auto mb-4 bg-blue-900 text-primary-foreground">
            <TabsTrigger value="product-list">
              <List className="mr-2 h-4 w-4" />
              Product List
            </TabsTrigger>
            <TabsTrigger value="make-prescription">
              <Pill className="mr-2 h-4 w-4" />
              Make a Prescription
            </TabsTrigger>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center justify-center w-full h-full text-sm font-medium text-primary-foreground hover:bg-blue-800 hover:text-primary-foreground data-[state=open]:bg-blue-800">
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
                <DropdownMenuItem>Reports</DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/opd/settings">Settings</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <TabsTrigger value="settings">
              <SettingsIcon className="mr-2 h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="product-list">
            <Card className="shadow-lg rounded-xl">
              <CardHeader>
                <CardTitle>Medicine Stock</CardTitle>
              </CardHeader>
              <CardContent>
                <ProductList />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="make-prescription">
            <Card className="shadow-lg rounded-xl">
              <CardHeader>
                <CardTitle>New Prescription</CardTitle>
              </CardHeader>
              <CardContent>
                <MakePrescription />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="shadow-lg rounded-xl">
              <CardHeader>
                <CardTitle>Application Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <Settings />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <SettingsPasswordDialog
          isOpen={isPasswordDialogOpen}
          onOpenChange={setIsPasswordDialogOpen}
          onSuccess={handlePasswordSuccess}
        />
        
      </div>
    </main>
  );
}
