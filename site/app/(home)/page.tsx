import { Suspense } from "react";
import { OrdersDemo } from "../../components/demos/orders-demo";

export default function Home() {
  // The first element of the segment is where Next scrolls on a list change;
  // the margin keeps the list header clear of the sticky header and palette bar.
  return (
    <div className="scroll-mt-32">
      <Suspense fallback={<div className="h-[640px]" />}>
        <OrdersDemo />
      </Suspense>
    </div>
  );
}
