
import { redirect } from 'next/navigation';
import { startNewChat } from '../../features/home/action/start-new-chat';

const Home = async () => {
 const conversationId = await startNewChat();
  redirect(`/c/${conversationId}`);
}

export default Home;
