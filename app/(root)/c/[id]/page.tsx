import React from 'react';
import { getConversationById } from '../../../../features/conversation/actions/conversation-action';
import { notFound } from 'next/navigation';
import { loadChatMessages } from '../../../../features/ai/actions/chat-store';
import { ConversationView } from '../../../../features/conversation/components/conversation-view';
type ConversationPageProps = {
  params: Promise<{ id: string}>
};

const page = async ({ params }: ConversationPageProps) => {
  const { id } = await params;
  try {
    await getConversationById(id);
  }catch (e) {
    notFound();
  }

  const initialMessage = await loadChatMessages(id)

  return (
    <ConversationView
      key={id}
      conversationId={id}
      initialMessages={initialMessage}
    />
  )
}
export default page;
