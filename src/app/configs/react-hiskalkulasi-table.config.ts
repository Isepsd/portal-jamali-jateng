// import { SliderColumnFilter } from '@app/components/ReactTable/ReactTableFilter';
import { NO,ACTION_COLUMN } from "./react-table/fasop/_more.columns.config";

export const KALKULASI_COLUMN = () => {
  return [
    ...NO(),
    ...ACTION_COLUMN(),
    { Header: 'Datum Kalkulasi', accessor: 'datum', minWidth: '100px', disableFilters: false, show: true },
    { Header: 'Nama Kalkulasi', accessor: 'name', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Jenis', accessor: 'jenis', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Tanggal Mulai', accessor: 'mulai_kalkulasi', minWidth: '130px', disableFilters: false, show: true },
    { Header: 'Tanggal Selesai', accessor: 'selesai_kalkulasi', minWidth: '120px', disableFilters: false, show: true },
    { Header: 'Status', accessor: 'status', minWidth: '120px', disableFilters: false, show: true },
    
  ]
}
