import React from 'react';
import { getConversationById } from '../../../../features/conversation/actions/conversation-action';
import { notFound } from 'next/navigation';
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

  return (
    <div>ConversationID: {id}</div>
  )
}
export default page;
