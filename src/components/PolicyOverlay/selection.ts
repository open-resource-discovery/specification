/** Explicit URL choices, including None, take precedence over a site default. */
export function policyFromSearch(
  search: string,
  defaultSlug?: string,
): string | null {
  return new URLSearchParams(search).get("policy") ?? defaultSlug ?? null;
}

export function policySearch(
  search: string,
  slug: string,
  defaultSlug?: string,
): string {
  const params = new URLSearchParams(search);
  if (slug) params.set("policy", slug);
  else if (defaultSlug) params.set("policy", "none");
  else params.delete("policy");
  return params.toString();
}
