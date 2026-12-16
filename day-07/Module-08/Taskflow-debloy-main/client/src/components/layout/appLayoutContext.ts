import { useOutletContext } from "react-router-dom";
import type { StatusFilter } from "../../types";

// What AppLayout hands down to the pages rendered inside it (via <Outlet />).
export type AppLayoutContext = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  openTaskForm: () => void;
};

export function useAppLayout(): AppLayoutContext {
  return useOutletContext<AppLayoutContext>();
}
