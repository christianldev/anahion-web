import { redirect } from "next/navigation";
import { getProducts } from "../../data/products";

export default function AuroraProductPage() {
  const toteBag = getProducts().find((product) => product.category === "totebags");
  if (toteBag) redirect(`/productos/${toteBag.slug}`);
  redirect("/#coleccion");
}
