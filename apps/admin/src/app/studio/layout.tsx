import { cookies } from "next/headers";
import StudioSidebar from "@/components/Sidebar";
import { AiDraftBlogModal } from "@/components/ui/common/AiDraftBlogModal";
import ConfirmationModal from "@/components/ui/common/ConfirmationModal";
import { CreateBlogModal } from "@/components/ui/common/CreateBlogModal";

export default async function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sidebarExpanded =
    cookieStore.get("sidebar-expanded")?.value !== "false";

  return (
    <>
      <div className="studio">
        <StudioSidebar defaultExpanded={sidebarExpanded} />
        <main className="studio-page">
          <div className="mx-auto max-w-page">{children}</div>
        </main>
      </div>
      <CreateBlogModal />
      <AiDraftBlogModal />
      <ConfirmationModal />
    </>
  );
}
