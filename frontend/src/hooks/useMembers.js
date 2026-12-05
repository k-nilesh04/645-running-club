import { useState } from "react";

// There is currently no public member-list endpoint. Do not manufacture
// profiles or running totals when the server cannot provide verified records.
export default function useMembers() {
  const [search, setSearch] = useState("");
  return { members: [], search, setSearch, loading: false };
}