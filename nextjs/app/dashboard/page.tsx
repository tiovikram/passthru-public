import { redirect } from "next/navigation";

import { createClient } from "@/utils/supabase/server";

export default function DashboardPage({}) {
  redirect('/dashboard/links');
}