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
  const source = await readFile(reference, "utf8");
  const logoBridge = `<script>
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelectorAll('img[alt="ANAHION Logo"]').forEach(function (logo) {
        logo.src = '/logo.jpg';
        logo.className = 'h-10 w-10 rounded-full object-cover';
        var brandName = logo.parentElement && logo.parentElement.querySelector('a[data-path="inicio"]');
        if (brandName) brandName.style.display = 'none';
      });
    });
  </script>`;
  return source.replace("</body>", `${logoBridge}</body>`);
}

export default async function CheckoutPage() {
  const source = await getCheckoutSource();
  return <iframe title="Checkout y confirmación por WhatsApp" srcDoc={source} className="h-screen w-full border-0" />;
}
