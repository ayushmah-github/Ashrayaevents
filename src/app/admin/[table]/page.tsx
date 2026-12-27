import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import ResourceManager from "@/components/admin/ResourceManager";
import AboutSectionEditor from "@/components/admin/AboutSectionEditor";
import { RESOURCES, isValidTable } from "@/lib/admin/resources";

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ table: string }>;
}) {
  const { table } = await params;
  if (!isValidTable(table)) notFound();
  return (
    <AdminShell active={table}>
      <ResourceManager resource={RESOURCES[table]} />
      {table === "site_settings" && (
        <div className="mt-6 max-w-2xl">
          <AboutSectionEditor
            sectionKey="instagram_strip"
            title="Instagram photos"
            fields={[
              {
                name: "gallery_images",
                label: "Photos in the Instagram row",
                type: "imagelist",
                help: "The first 8 are shown. Leave empty to use the home collage photos. This section has its own Save button.",
              },
            ]}
          />
        </div>
      )}
    </AdminShell>
  );
}
