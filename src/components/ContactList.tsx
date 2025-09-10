import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Contact } from '@/types';
import { ContactService } from '@/services/contactService';
import { ApiService } from '@/services/api';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  Building, 
  User,
  Plus,
  DollarSign
} from 'lucide-react';

interface ContactListProps {
  contacts: Contact[];
  onContactSelect: (contact: Contact) => void;
  onContactEdit: (contact: Contact) => void;
  onRefresh: () => void;
}

export function ContactList({ contacts, onContactSelect, onContactEdit, onRefresh }: ContactListProps) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [usdRate, setUsdRate] = useState(5.25);

  useEffect(() => {
    const fetchUsdRate = async () => {
      const rate = await ApiService.getUsdRate();
      setUsdRate(rate);
    };
    fetchUsdRate();
  }, []);

  const filteredContacts = searchQuery
    ? ContactService.searchContacts(searchQuery)
    : contacts;

  const handleDeleteContact = async (contact: Contact, e: React.MouseEvent) => {
    e.stopPropagation();
    
    const success = ContactService.deleteContact(contact.id);
    
    if (success) {
      toast({
        title: "Contact Deleted",
        description: `${contact.name} has been removed from your contacts.`,
      });
      onRefresh();
    } else {
      toast({
        title: "Error",
        description: "Failed to delete contact. Please try again.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  if (contacts.length === 0) {
    return (
      <Card className="glass-card">
        <CardContent className="text-center py-12">
          <User className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No contacts yet</h3>
          <p className="text-muted-foreground mb-4">Start building your contact list</p>
          <Button variant="gradient" onClick={() => onContactEdit({} as Contact)}>
            <Plus className="h-4 w-4 mr-2" />
            Add First Contact
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <Card className="glass-card">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contacts Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Contacts ({filteredContacts.length})
        </h2>
        <Button variant="gradient" onClick={() => onContactEdit({} as Contact)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Contact
        </Button>
      </div>

      {/* Contact List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredContacts.map((contact) => (
          <Card 
            key={contact.id} 
            className="glass-card cursor-pointer transition-smooth hover:shadow-lg hover:scale-[1.02] animate-fade-in"
            onClick={() => onContactSelect(contact)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg line-clamp-1">{contact.name}</CardTitle>
                  {contact.company && (
                    <Badge variant="secondary" className="mt-1">
                      <Building className="h-3 w-3 mr-1" />
                      {contact.company}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      onContactEdit(contact);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={(e) => handleDeleteContact(contact, e)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2" />
                <span className="line-clamp-1">{contact.email}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mr-2" />
                <span>{contact.phone}</span>
              </div>
              {contact.position && (
                <div className="text-sm font-medium text-primary">
                  {contact.position}
                </div>
              )}
              {contact.usdValue && contact.usdValue > 0 && (
                <div className="flex items-center text-sm text-green-600 bg-green-50 dark:bg-green-950 rounded-md px-2 py-1 mt-2">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span>${contact.usdValue.toFixed(2)} USD → R$ {(contact.usdValue * usdRate).toFixed(2)}</span>
                </div>
              )}
              <div className="pt-2 text-xs text-muted-foreground">
                Created: {formatDate(contact.createdAt)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredContacts.length === 0 && searchQuery && (
        <Card className="glass-card">
          <CardContent className="text-center py-8">
            <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No contacts found</h3>
            <p className="text-muted-foreground">
              Try searching with different keywords
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}