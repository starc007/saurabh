import { Intro } from "@/components/home/Intro";
import { ProductList } from "@/components/home/ProductList";
import { WorkList } from "@/components/home/WorkList";
import { Experience } from "@/components/home/Experience";

export default function Home() {
  return (
    <>
      <Intro />
      <ProductList />
      <WorkList />
      <Experience />
    </>
  );
}
