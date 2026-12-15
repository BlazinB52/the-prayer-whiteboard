import { redirect } from "next/navigation";

// The video for Little Lights 002: Do Unto Others was removed from Supabase to free up space.
export default function DoUntoOthersPage() {
  redirect("/littlelights/coming-soon");
}
