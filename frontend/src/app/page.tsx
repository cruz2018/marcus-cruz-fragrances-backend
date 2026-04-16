

import HeroBanner from "../components/HeroBanner";
import SampleComponent from "../components/SampleComponent";

export default function Home() {
  return (
    <>
      <HeroBanner />
      {/* SampleComponent below demonstrates that you can import and use components from src/components.
          In a real integration, you would fetch data from the backend (e.g., product list) and pass it to components like ProductCard.
          The frontend (this page) requests data from the backend API, receives it, and displays it using React components. */}
      <div className="my-8 flex justify-center">
        <SampleComponent />
      </div>
      <section className="container mx-auto py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Välkommen till Marcus Cruz Fragrances</h2>
        <p className="text-lg text-gray-600 mb-8">Din destination för exklusiva dofter och inspiration.</p>
        {/* Placeholder for product/category sections */}
      </section>
    </>
  );
}
