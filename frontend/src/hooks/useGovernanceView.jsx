import { useEffect, useState } from "react";

import { getGovernanceView } from "../services/api";

export default function useGovernanceView(role, view) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await getGovernanceView(role, view);
        if (active) {
          setData(result);
        }
      } catch (requestError) {
        if (active) {
          const backendDetail =
            requestError?.response?.data?.detail ||
            requestError?.response?.data?.message ||
            requestError?.message;
          setError(backendDetail || "Unable to load workspace data.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [role, view]);

  return { data, loading, error };
}
