import { ProductDetail } from "./product-detail";
import { getProduct } from "../../data/products";

export default function AuroraProductPage() { return <ProductDetail product={getProduct("aurora")!}/>; }
