import { readFile } from "node:fs/promises";
import path from "node:path";

async function getReferenceSource() {
  "use cache";
  const reference = path.join(process.cwd(), "..", "anahion_boutique_artesanal_de_bolsos_y_carteras_tejidas", "code.html");
  const source = await readFile(reference, "utf8");
  const checkoutBridge = `<script>
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelectorAll('img[alt="ANAHION Logo"]').forEach(function (logo) {
        logo.src = '/logo.jpg';
        logo.className = 'h-10 w-10 rounded-full object-cover';
        var brandName = logo.parentElement && logo.parentElement.querySelector('a[data-path="inicio"]');
        if (brandName) brandName.style.display = 'none';
      });
      document.querySelectorAll('button[aria-label="Carrito de compras"], button[onclick*="sendCartToWhatsApp"]').forEach(function (button) {
        button.addEventListener('click', function (event) {
          event.preventDefault();
          window.top.location.href = '/checkout';
        });
      });
    });
  </script>`;
  return source.replace("</body>", `${checkoutBridge}</body>`);
}

export default async function Home() {
  const source = await getReferenceSource();
  return <iframe title="ANAHION boutique artesanal" srcDoc={source} className="h-screen w-full border-0" />;
}
