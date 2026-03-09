interface IJenisSensor {
  id_scd_ref_ews_jenis: string;
  nama: string;
  status: number;
}

export const JenisSensorField = {
  id_scd_ref_ews_jenis: undefined,
  nama: "",
  status: 1,
};

export type { IJenisSensor };
