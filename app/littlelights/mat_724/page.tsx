import { redirect } from "next/navigation";

// The video for Little Lights 001: Two Houses was removed from Supabase to free up space.
export default function TwoHousesPilotIntroPage() {
  redirect("/littlelights/coming-soon");
}
