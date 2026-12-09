import { getCollection, type CollectionEntry } from "astro:content";

export type Phone = CollectionEntry<"phones">["data"];

export async function getPhonesBySignatures(
  signatures: readonly string[],
): Promise<Phone[]> {
  const entries = await getCollection("phones", ({ data }) =>
    signatures.includes(data.signature),
  );
  return signatures.map((sig) => {
    const found = entries.find((e) => e.data.signature === sig);
    if (!found) {
      throw new Error(`signature ${sig} не найдена`);
    } else {
      return found.data;
    }
  });
}
