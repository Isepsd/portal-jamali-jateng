import CardInfo from "@app/components/Card/CardInfo";
import TopBarLoader from "@app/components/Loader/TopBarLoader";
import { getAllByPath } from "@app/services/main.service";
import { API_PATH } from "@app/services/_path.service";
import axios from "axios";
import { get } from "lodash";
import React, { useEffect, useState } from "react";

function StatisticKinerjaScada({
  path,
  filterParams = {},
  variant,
  suffix,
  label,
  height = '6.2rem',
  fieldName
}: IStatisticKinerjaScada) {
  const [data, setData] = useState<any>()
  const [loading, setLoading] = useState<any>()
  const source = axios.CancelToken.source();
  /** GET DATA PAGINATION */
   /** GET DATA PAGINATION */
   const getAllData = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      const req: any = await getAllByPath(get(API_PATH(), path), filterParams, source.token);
      const { results } = req;
      
      // Mendapatkan data berdasarkan fieldName
      const foundData = results.find((item: any) => item.name === fieldName);
      
      // Set data jika ditemukan
      setData(foundData || { name: fieldName, jlh: 0 });
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      console.error("Error fetching data:", err);
    }
  };
  useEffect(() => {
    getAllData()
    return (() => {
      source.cancel()
      setData(null)
    })
  }, [])

  return (
    <>
      <TopBarLoader isLoading={loading} />
      <CardInfo
        variant={variant}
        value={data?.jlh} // Menampilkan jumlah (jlh)
        suffix={suffix || ''}
        label={`${label} (${data?.name})`} // Menampilkan nama dan label
        height={height}
      />
    </>
  )
}

export default React.memo(StatisticKinerjaScada)

interface IStatisticKinerjaScada {
  path: string
  filterParams?: any
  variant: string
  suffix?: string
  height?: string
  label: string
  fieldName: string
}