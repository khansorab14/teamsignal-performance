"use client";

import { useEffect, useState } from "react";
import AssessmentList from "./components/AssessmentList";

interface AssessmentListWrapperProps {
  data: any;
  userToken: string;
}

export default function AssessmentListWrapper({
  data,
  userToken,
}: AssessmentListWrapperProps) {
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    // Now we can safely use localStorage on the client
    const storedUserName = localStorage.getItem("user_name");
    setUserName(storedUserName);
  }, []);

  return (
    <AssessmentList userName={userName} data={data} userToken={userToken} />
  );
}
