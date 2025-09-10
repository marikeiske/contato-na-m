import { useState, useEffect } from 'react';
import { ContactList } from '@/components/ContactList';
import { ContactForm } from '@/components/ContactForm';
import { ContactDetail } from '@/components/ContactDetail';
import { FinancialDashboard } from '@/components/FinancialDashboard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Contact } from '@/types';
import { ContactService } from '@/services/contactService';
import { Users, TrendingUp, Plus } from 'lucide-react';

type ViewMode = 'list' | 'form' | 'detail';

const Index = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = () => {
    const loadedContacts = ContactService.getAllContacts();
    setContacts(loadedContacts);
  };

  const handleContactSelect = (contact: Contact) => {
    setSelectedContact(contact);
    setViewMode('detail');
  };

  const handleContactEdit = (contact: Contact) => {
    setEditingContact(contact.id ? contact : null);
    setViewMode('form');
  };

  const handleFormSave = () => {
    loadContacts();
    setViewMode('list');
    setEditingContact(null);
  };

  const handleFormCancel = () => {
    setViewMode('list');
    setEditingContact(null);
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedContact(null);
  };

  const renderContactsTab = () => {
    switch (viewMode) {
      case 'form':
        return (
          <ContactForm
            contact={editingContact || undefined}
            onSave={handleFormSave}
            onCancel={handleFormCancel}
          />
        );
      case 'detail':
        return selectedContact ? (
          <ContactDetail
            contact={selectedContact}
            onBack={handleBackToList}
            onEdit={handleContactEdit}
          />
        ) : null;
      default:
        return (
          <ContactList
            contacts={contacts}
            onContactSelect={handleContactSelect}
            onContactEdit={handleContactEdit}
            onRefresh={loadContacts}
          />
        );
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold gradient-accent bg-gradient-to-r from-primary via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Contact Manager Pro
          </h1>
          <p className="text-xl text-muted-foreground">
            Complete contact management with real-time financial data
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="contacts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 glass-card">
            <TabsTrigger value="contacts" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Contacts
            </TabsTrigger>
            <TabsTrigger value="financial" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Financial Dashboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="contacts" className="space-y-6">
            {renderContactsTab()}
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <FinancialDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
