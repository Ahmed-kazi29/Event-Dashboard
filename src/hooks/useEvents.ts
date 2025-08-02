import { useEventContext } from "@/components/providers/EventProvider";

export const useEvents = () => {
  return useEventContext();
};
