"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDemoData } from "@/components/common/DemoDataProvider";

export default function AdminIndexPage() {
  const router = useRouter();
  const { hydrated, isAdminAuthenticated } = useDemoData();

  useEffect(() => {
    if (!hydrated) return;
    router.replace(isAdminAuthenticated ? "/admin/dashboard" : "/admin/login");
  }, [hydrated, isAdminAuthenticated, router]);

  return null;
}
