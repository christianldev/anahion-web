import { redirect } from "next/navigation";
import { getLocalProducts } from "../../data/products";

export default function AuroraProductPage() {
  const toteBag = getLocalProducts().find((product) => product.category === "totebags");
  if (toteBag) redirect(`/productos/${toteBag.slug}`);
  redirect("/#coleccion");
}
