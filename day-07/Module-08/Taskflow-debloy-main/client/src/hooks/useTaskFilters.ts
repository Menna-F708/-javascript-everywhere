import type { StatusFilter } from "../types";
import useLocalStorage from "./useLocalStorage";

// Search text and status filter are remembered between visits.
export default function useTaskFilters() {
  const [searchTerm, setSearchTerm] = useLocalStorage<string>(
    "task-search",
    "",
  );
  const [statusFilter, setStatusFilter] = useLocalStorage<StatusFilter>(
    "task-status",
    "all",
  );

  return { searchTerm, setSearchTerm, statusFilter, setStatusFilter };
}
