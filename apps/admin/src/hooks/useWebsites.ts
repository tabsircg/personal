import useSWR from "swr";
import { getAnalyticsWebsites } from "@/actions/analyticsActions";

export function useWebsites() {
  return useSWR(
    "analytics-websites",
    async () => {
      const response = await getAnalyticsWebsites();
      if (response.status === "error") throw new Error(response.message);
      return response.data;
    },
    { revalidateOnFocus: false },
  );
}
