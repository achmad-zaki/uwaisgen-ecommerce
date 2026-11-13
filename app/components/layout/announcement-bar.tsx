import { siteConfig } from "~/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-primary-900 text-primary-50 py-2 px-4 text-center text-xs tracking-wider uppercase font-medium">
      <div className="container-uwais flex items-center justify-center">
        <span>{siteConfig.announcement}</span>
      </div>
    </div>
  );
}

