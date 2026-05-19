import { cookies } from "next/dist/server/request/cookies";
import ProfileForm from "./components/ProfileForm";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("user_session")?.value;

  if (!session) return null;

  const user = JSON.parse(session);

  return (
    <div className="cm-container">
      <ProfileForm userSession={user.token} />
    </div>
  );
}
