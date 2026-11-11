import { readFile } from "node:fs/promises";
import path from "node:path";

async function getCheckoutSource() {
  "use cache";
  const reference = path.join(
    process.cwd(),
    "..",
    "checkout_y_confirmaci_n_de_pedido_por_whatsapp_anahion",
    "code.html",
  );
  return readFile(reference, "utf8");
}

export default async function CheckoutPage() {
  const source = await getCheckoutSource();
  return <iframe title="Checkout y confirmación por WhatsApp" srcDoc={source} className="h-screen w-full border-0" />;
}
