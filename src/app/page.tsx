'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { List, Pill, Settings as SettingsIcon } from 'lucide-react';
import ProductList from '@/components/product-list';
import MakePrescription from '@/components/make-prescription';
import Settings from '@/components/settings';
import SettingsPasswordDialog from '@/components/settings-password-dialog';
import { useAppContext } from '@/context/app-context';

export default function Home() {
  const [activeTab, setActiveTab] = useState('product-list');
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const { isSettingsAuthenticated, setSettingsAuthenticated } = useAppContext();

  const handleTabChange = (value: string) => {
    if (value === 'settings' && !isSettingsAuthenticated) {
      setIsPasswordDialogOpen(true);
    } else {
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
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 sm:w-auto mb-4 bg-primary text-primary-foreground">
            <TabsTrigger value="product-list">
              <List className="mr-2 h-4 w-4" />
              Product List
            </TabsTrigger>
            <TabsTrigger value="make-prescription">
              <Pill className="mr-2 h-4 w-4" />
              Make a Prescription
            </TabsTrigger>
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
