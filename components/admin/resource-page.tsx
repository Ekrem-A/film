import { RESOURCES, type ResourceKey } from "@/lib/admin-resources";
import { requireAdmin } from "@/lib/auth";
import { ResourceManager } from "./resource-manager";
import { AdminHeading, DatabaseError } from "./ui";

export async function ResourcePage({ resource }: { resource: ResourceKey }) {
  const { supabase } = await requireAdmin();
  const { table, title } = RESOURCES[resource];
  const query = supabase.from(table).select("*");
  const { data, error } = await (resource === "services"
    ? query.order("sort_order").order("name")
    : query.order("created_at", { ascending: false }));

  return (
    <>
      <AdminHeading title={title} />
      {error ? <DatabaseError message={error.message} /> : <ResourceManager resourceKey={resource} items={data} />}
    </>
  );
}
