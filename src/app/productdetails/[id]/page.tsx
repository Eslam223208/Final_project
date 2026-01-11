import { handelsingleproduct } from "@/src/apis/products/singleproduct.api";
import ProductButton from "@/src/components/ProductButton";
import ProductDetailscom from "@/src/components/ProductDetailscom";
import { ProductInterface } from "@/src/interfaces/products.interface";
import Loading from "@/src/Loading";
import Image from "next/image";
import { Suspense } from "react";

interface pageProps {
  params: Promise<{ id: string }>;
}

export default async function page({ params }: pageProps) {
  const { id } = await params;
  const data: ProductInterface = await handelsingleproduct(id);

  return (
    <Suspense fallback={<Loading />}>
      <ProductDetailscom data={data} />
    </Suspense>
  );
}
