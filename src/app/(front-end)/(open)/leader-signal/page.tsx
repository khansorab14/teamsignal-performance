// LeaderSignalPage.tsx
import LeaderSignalPageHeader from './components/leaderSignalPageHeader/LeaderSignalPageHeader';
import { Question } from './components/questions/Questions';
import { fetchData } from "@/app/helpers/fetchData";

export default async function LeaderSignalPage() {
    // Define the endpoint
    const questionsEndpoint = 'leader-signal/questions';
    const questionsData = await fetchData<Question[]>(questionsEndpoint);

    return (
      <div className='lyt-team-signal'>
        <div className='cm-container'>
          <LeaderSignalPageHeader data={questionsData}/>
        </div>
      </div>
    );
}