import { useEffect, useState } from "react";
import { getAdminOverview } from "@/services/adminApi";
import type { Translator } from "@/i18n/translation";

export function useAdminOverview(t: Translator) {
  const [data, setData] = useState<Awaited<ReturnType<typeof getAdminOverview>> | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getAdminOverview()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return {
    data,
    loading,
    error: failed ? t("Could not load store statistics. Check JSON Server.") : "",
  };
}
