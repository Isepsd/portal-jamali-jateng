export const CONFIG_BOX_KAFKA = [
  {
    label: "SUDAH DIKIRIM",
    value: "1", // sesuai kafka_kirim = 1
    variant: "success",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-check-circle"
  },
  {
    label: "GAGAL KIRIM",
    value: "2", // sesuai kafka_kirim = 2
    variant: "danger",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-x-circle"
  },
  {
    label: "BELUM DIKIRIM",
    value: "0", // sesuai kafka_kirim = 0
    variant: "primary",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-hourglass-split"
    
  },
];
export const CONFIG_BOX_KAFKA_PORNAS = [
  {
    label: "SUKSES DIKIRIM",
    value: "1", // sesuai kafka_kirim = 1
    variant: "success",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
      fieldName2: "lebih_5_menit",
    iconClass: "bi-check-circle"
  },
    {
    label: "BELUM DIKIRIM",
    value: "0", // sesuai kafka_kirim = 0
    variant: "primary",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
  
    iconClass: "bi-hourglass-split"
    
  },
    {
    label: "TIDAK KIRIM",
    value: "3", // sesuai kafka_kirim = 2
    variant: "warning",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-exclamation-circle"
  },
  {
    label: "GAGAL KIRIM",
    value: "2", // sesuai kafka_kirim = 2
    variant: "danger",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-x-circle"
  },

];
export const CONFIG_BOX_FLISR = [
  {
    label: "Total Aktif",
    value: "1", // sesuai kafka_kirim = 1
    variant: "success",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi bi-database"
  },
  {
    label: "On",
    value: "0", // sesuai kafka_kirim = 0
    variant: "primary",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-check-circle"
    
  },
  {
    label: "Off",
    value: "2", // sesuai kafka_kirim = 2
    variant: "danger",
    path: "apkt.apkt_rekap_kafka",
    fieldName: "jumlah",
    iconClass: "bi-x-circle"
  },
];