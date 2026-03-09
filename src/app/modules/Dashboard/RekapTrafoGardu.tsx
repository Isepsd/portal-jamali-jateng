import React from "react";
import CardInfo from "@app/components/Card/CardInfoMontor";
import { get } from "lodash";

interface IRekapTrafoGardu {
  variant: string;
  label: string;
  iconClass: string;
  suffix?: string;
  height?: string;
  fieldName: string;
  value: string; // nilai kafka_kirim yang dicari: "0", "1", atau "2"
  data: any[]; // data hasil fetch dari parent (MonitoringGarduPage)
}

function RekapTrafoGardu({
  variant,
  label,
  iconClass, // ✅ ditambahkan di sini
  suffix,
  height = "6.2rem",
  fieldName,
  value,
  data,
}: IRekapTrafoGardu) {
  const foundItem = data?.find(
    (item: any) => item?.kafka_kirim?.toString() === value
  );

  const displayValue = get(foundItem, fieldName, 0);

  return (
    <CardInfo
      variant={variant}
      value={displayValue}
      suffix={suffix || ""}
      label={label}
      height={height}
      iconClass={iconClass}
    />
  );
}

export default RekapTrafoGardu;
