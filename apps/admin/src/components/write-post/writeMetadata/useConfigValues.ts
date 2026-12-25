import {
  addConfigValue,
  type BlogConfig,
  type ConfigField,
} from "@/actions/configActions";
import { useCustomSWR } from "@/hooks/useCustomSwr";
import { callWithToast } from "@/lib/utils";

export function useConfigValues(field: ConfigField) {
  const { data, isLoading, mutate } = useCustomSWR<BlogConfig>("/api/config");

  const create = async (name: string) => {
    const result = await callWithToast(() => addConfigValue(field, name), {
      loading: `Adding ${name}`,
      success: `${name} added`,
      err: `${name} wasn’t added to the list`,
    });
    if (result?.status !== "success") return name;
    mutate(
      (current) => current && { ...current, [field]: result.data.values },
      false,
    );
    return result.data.value;
  };

  return { values: data?.[field] ?? [], isLoading, create };
}
