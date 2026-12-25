import { getImageUploadSignedUrl } from "@/actions/mediaActions";

export async function uploadCover(file: File, blogId: string) {
  const signed = await getImageUploadSignedUrl(
    {
      fileName: file.name,
      contentType: file.type,
      contentLength: file.size,
    },
    blogId,
    true,
  );
  if (signed.status !== "success") throw new Error(signed.message);

  const put = await fetch(signed.data.signedUrl, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type },
  });
  if (!put.ok) throw new Error("The image didn’t upload. Try it again.");

  return signed.data.key;
}
