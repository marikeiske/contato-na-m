# Privacy and local storage

Contacts are stored in browser localStorage. This does not provide account-level isolation or encryption at rest. Use synthetic contacts for demonstrations and avoid sensitive data on shared devices. Invalid entries are filtered when reading; this does not automatically clear storage. The clearLocalContacts method requires explicit confirmation and must be connected to a confirmed UI action before use. No automatic deletion is performed. No remote database was inspected or modified.
