// src/app/solutions/future/app/page.tsx
import { redirect } from "next/navigation";
import { ROUTES } from "../../../../constants/routes";

export default function Home() {
  redirect(ROUTES.DASHBOARD);
}
