import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import ResourceManager from "@/components/admin/ResourceManager";
import AboutSectionEditor from "@/components/admin/AboutSectionEditor";
import { RESOURCES, isValidTable } from "@/lib/admin/resources";
import { uploadableVenues, venuePhotoKey } from "@/lib/venue-photos";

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
          <h2 className="mt-10 font-serif text-2xl text-maroon">Venue card photos</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Upload only photos you have permission to use. Each box has its own Save button.
          </p>
          <div className="mt-4 space-y-4">
            {uploadableVenues.map((v) => (
              <AboutSectionEditor
                key={v.key}
                sectionKey={venuePhotoKey(v.key)}
                title={v.label}
                fields={[{ name: "media_url", label: "Card photo", type: "image" }]}
              />
            ))}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
