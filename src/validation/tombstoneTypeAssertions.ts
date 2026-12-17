import type { Tombstone } from "../generated/spec/v1/types/Document";

type Assert<T extends true> = T;
type Accepted<T> = T extends Tombstone ? true : false;
type Rejected<T> = T extends Tombstone ? false : true;
type Metadata = { removalDate: string; description?: string };

// Compiled by npm run build:ts; failures indicate drift in the generated contract.
export type TombstoneTypeAssertions = [
  Assert<Accepted<Metadata & { ordId: string }>>,
  Assert<Accepted<Metadata & { groupId: string }>>,
  Assert<Accepted<Metadata & { groupTypeId: string }>>,
  Assert<Accepted<Metadata & { ordId: string; customMetadata: unknown }>>,
  Assert<Rejected<Metadata>>,
  Assert<Rejected<Metadata & { ordId: string; groupId: string }>>,
  Assert<Rejected<Metadata & { ordId: string; groupTypeId: string }>>,
  Assert<Rejected<Metadata & { groupId: string; groupTypeId: string }>>,
  Assert<
    Rejected<Metadata & { ordId: string; groupId: string; groupTypeId: string }>
  >,
  Assert<Rejected<{ ordId: string }>>,
  Assert<Rejected<Metadata & { ordId: string; groupId: undefined }>>,
];
