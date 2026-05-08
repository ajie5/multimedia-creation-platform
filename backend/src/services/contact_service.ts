import { createContactMessage, listContactMessages, markContactMessageRead, deleteContactMessage, CreateContactInput } from '../repositories/contact_repository';

export async function submitContact(input: CreateContactInput) {
  if (!input.name.trim() || !input.email.trim() || !input.message.trim()) {
    throw new Error('所有字段必填');
  }

  return createContactMessage(input);
}

export async function getContactMessages(page: number, limit: number) {
  return listContactMessages(page, limit);
}

export async function markAsRead(id: number) {
  await markContactMessageRead(id);
}

export async function deleteMessage(id: number) {
  await deleteContactMessage(id);
}
