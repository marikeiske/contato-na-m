import { Contact } from '@/types';

export class ContactService {
  private static readonly STORAGE_KEY = 'contacts_app_data';

  static getAllContacts(): Contact[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading contacts:', error);
      return [];
    }
  }

  static saveContacts(contacts: Contact[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(contacts));
    } catch (error) {
      console.error('Error saving contacts:', error);
    }
  }

  static createContact(contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Contact {
    const contact: Contact = {
      ...contactData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const contacts = this.getAllContacts();
    contacts.push(contact);
    this.saveContacts(contacts);
    
    return contact;
  }

  static updateContact(id: string, updates: Partial<Omit<Contact, 'id' | 'createdAt'>>): Contact | null {
    const contacts = this.getAllContacts();
    const index = contacts.findIndex(c => c.id === id);
    
    if (index === -1) return null;

    contacts[index] = {
      ...contacts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.saveContacts(contacts);
    return contacts[index];
  }

  static deleteContact(id: string): boolean {
    const contacts = this.getAllContacts();
    const filteredContacts = contacts.filter(c => c.id !== id);
    
    if (filteredContacts.length === contacts.length) return false;

    this.saveContacts(filteredContacts);
    return true;
  }

  static searchContacts(query: string): Contact[] {
    const contacts = this.getAllContacts();
    const lowercaseQuery = query.toLowerCase();
    
    return contacts.filter(contact => 
      contact.name.toLowerCase().includes(lowercaseQuery) ||
      contact.email.toLowerCase().includes(lowercaseQuery) ||
      contact.phone.includes(lowercaseQuery) ||
      (contact.company && contact.company.toLowerCase().includes(lowercaseQuery))
    );
  }
}