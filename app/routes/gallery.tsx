import { redirect } from "react-router";

export function loader() {
  return redirect("/testimony");
}

export default function GalleryRedirect() {
  return null;
}
