/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import axios from "axios";
import {useRouter} from "next/navigation";

interface LogoutProps {
  className?: string;
  showIcon?:boolean; // Standard React naming convention
}


function Logout({ className, showIcon }: LogoutProps) {

    const router = useRouter();

    const logout = async () => {
        try {
            await axios.get("/api/users/logout");
            console.log("Logout successful");
            router.push("/sign-up");
        } 
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch (error:any) {
            console.log(error.message || "Logout failed");
        }
    }

  return (
    <button
        onClick={logout}
        className={className}

    >
      {showIcon ? <span className="icon icon-logout"></span> : 'logout' }
    </button>
  )
}

export default Logout