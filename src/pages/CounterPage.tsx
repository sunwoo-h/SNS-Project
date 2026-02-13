import React from "react";
import { Button } from "@/components/ui/button";
import { useCount, useDecreaseCount, useIncreaseCount } from "@/store/count";

export default function CounterPage() {
  const count = useCount();
  const increase = useIncreaseCount();
  const decrease = useDecreaseCount();

  return (
    <div>
      <div className="text-2xl font-bold"></div>
      <div>{count}</div>
      <div>
        <Button onClick={increase}>+</Button>
        <Button onClick={decrease}>-</Button>
      </div>
    </div>
  );
}
