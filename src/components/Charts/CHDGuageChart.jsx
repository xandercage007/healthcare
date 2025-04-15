import React from "react";
import GaugeComponent from "react-gauge-component";

export default function CHDGuageChart({ value = "25" }) {
  return (
    <div className="w-full shadow-[0px_0px_10px_rgba(0,0,0,.2)]">
      <GaugeComponent
        value={value}
        type="radial"
        style={{ margin: "10px" }}
        pointer={{ elastic: true }}
        labels={{
          tickLabels: {
            type: "inner",
            ticks: [{ value: 10 }, { value: 20 }],
          },
        }}
        arc={{
          padding: 0.02,
          width: 0.3,
          subArcs: [
            {
              limit: 10,
              color: "#5BE12C",
              showTick: false,
            },
            {
              limit: 11,
              color: "#F5CD19",
              showTick: false,
            },
            {
              limit: 20,
              color: "#F58B19",
              showTick: false,
            },
            {
              limit: 100,
              color: "#EA4228",
              showTick: false,
            },
          ],
        }}
      />
    </div>
  );
}
