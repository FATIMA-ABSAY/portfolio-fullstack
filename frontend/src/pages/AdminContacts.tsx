/**
 * Admin Contacts Page
 *
 * Lists contact form submissions sent by portfolio visitors.
 * Allows opening a message to read its full content and marking it as read.
 * Data is fetched through the protected contact API endpoints.
 */

import { useCallback, useEffect, useState } from 'react';
import { contactService, type ContactMessage } from '@/services/contactService';
import type { ApiResponse } from '@/types';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function AdminContacts() {
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await contactService.getAll();
      const payload = response as ApiResponse<ContactMessage[]> | undefined;
      setContacts(payload?.data ?? []);
    } catch {
      setError('Unable to load messages. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchContacts();
  }, [fetchContacts]);

  const unreadCount = contacts.filter((contact) => !contact.read).length;

  const handleMarkAsRead = async (id: string) => {
    try {
      const response = await contactService.markAsRead(id);
      const payload = response as ApiResponse<ContactMessage> | undefined;
      const updated = payload?.data;

      setContacts((current) =>
        current.map((contact) =>
          contact.id === id ? { ...contact, ...(updated ?? {}), read: true } : contact,
        ),
      );
      setError(null);
    } catch {
      setError('Unable to mark the message as read. Please try again later.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await contactService.delete(id);
      const payload = response as ApiResponse<ContactMessage> | undefined;

      if (!payload?.success) {
        throw new Error('Delete failed');
      }

      setContacts((current) => current.filter((contact) => contact.id !== id));
      setError(null);
    } catch {
      setError('Unable to delete the message. Please try again later.');
    }
  };

  const formatDate = (value: string): string =>
    new Date(value).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  if (loading) {
    return (
      <section>
        <h1 className="text-3xl font-bold mb-8">Messages</h1>
        <LoadingSpinner />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Messages</h1>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-soft px-3 py-1 text-sm font-semibold text-primary">
            {contacts.length} total
          </span>
          {unreadCount > 0 && (
            <span className="inline-flex items-center rounded-full bg-soft px-3 py-1 text-sm font-semibold text-primary">
              {unreadCount} unread
            </span>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => void fetchContacts()}
            className="mt-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {contacts.length === 0 ? (
        <div className="rounded-xl bg-card p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-dark">No messages yet</h2>
          <p className="mt-2 text-text-muted">Contact form submissions will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className={`cursor-pointer rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md ${
                contact.read ? 'border-border' : 'border-accent bg-soft'
              }`}
              onClick={() => setExpandedId(expandedId === contact.id ? null : contact.id)}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-dark">{contact.name}</h3>
                  <p className="text-sm text-text">{contact.subject}</p>
                </div>

                <div className="flex items-center gap-2">
                  {!contact.read && (
                    <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-semibold text-primary">
                      New
                    </span>
                  )}
                  <span className="text-xs text-text-muted">{formatDate(contact.createdAt)}</span>
                </div>
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-text">{contact.message}</p>

              {expandedId === contact.id && (
                <div
                  className="mt-4 border-t border-border pt-4"
                  onClick={(event) => event.stopPropagation()}
                >
                  <p className="text-sm text-text">
                    <span className="font-medium">Email:</span> {contact.email}
                  </p>

                  <p className="mt-3 text-sm whitespace-pre-line text-dark">{contact.message}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {!contact.read && (
                      <button
                        type="button"
                        onClick={() => void handleMarkAsRead(contact.id)}
                        className="rounded-lg bg-dark px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/10"
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleDelete(contact.id)}
                      className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
