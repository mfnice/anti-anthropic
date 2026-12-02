import { countPetitionSignatures, listPetitionSignatures } from "./memory-store";
import { getSupabase } from "./supabase";
import type { PetitionSignature } from "./types";

export interface PetitionSnapshot {
  count: number;
  recent: PetitionSignature[];
  asOf: string;
}

export async function getPetitionData(): Promise<PetitionSnapshot> {
  const supabase = getSupabase();
  const asOf = new Date().toISOString();

  if (supabase) {
    const { data, error, count } = await supabase.from("petition_signatures")
      .select("id, nickname, created_at", { count: "exact" })
      .order("created_at", { ascending: false }).limit(12);
    if (error || count === null) throw new Error("Petition count unavailable");
    return { count, recent: data ?? [], asOf };
  }

  if (process.env.NODE_ENV === "production") throw new Error("Petition storage unavailable");
  return { count: countPetitionSignatures(), recent: listPetitionSignatures(), asOf };
}
