import React, { useState, useEffect } from 'react'
import { Card, Col, Row, Form, Button } from 'react-bootstrap';

/** COMPONENT */
import DynamicBebanAreaTable from '@app/modules/opsisdis/LaporanBeban/DynamicBebanAreaTableStatic';

import { GANGGUAN_PENYULANG_TAHUN_JQX } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';

/** SERVICE */
// import { API_PATH } from '@app/services/_path.service';
import moment from 'moment'; // Import moment

export default function LapPenyulangGangguanTahunJQDummy() {


    const DUMMY_DATA = [
        { id: 1, area: 'BANTEN SELATAN', number: 1, sktm_01: 0, sutm_01: 0, sktm_01_5: 0, sutm_01_5: 2, jlh_bulan01: 2, sktm_02: 1, sutm_02: 2, sktm_02_5: 0, sutm_02_5: 2, jlh_bulan02: 5, sktm_03: 1, sutm_03: 2, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 5, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 2, area: 'BANTEN UTARA', number: 2, sktm_01: 1, sutm_01: 0, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 1, sutm_02: 0, sktm_02_5: 0, sutm_02_5: 1, jlh_bulan02: 2, sktm_03: 1, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 3, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 3, area: 'CIKOKOL', number: 3, sktm_01: 0, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 4, area: 'CIKUPA', number: 4, sktm_01: 0, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 5, area: 'SERPONG', number: 5, sktm_01: 0, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 6, area: 'TELUK NAGA', number: 6, sktm_01: 0, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 7, area: 'UP2D JATENG', number: 7, sktm_01: 0, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2024 },
        { id: 8, area: 'BANTEN SELATAN', number: 1, sktm_01: 1, sutm_01: 1, sktm_01_5: 1, sutm_01_5: 1, jlh_bulan01: 4, sktm_02: 1, sutm_02: 2, sktm_02_5: 0, sutm_02_5: 2, jlh_bulan02: 5, sktm_03: 1, sutm_03: 2, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 5, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 9, area: 'BANTEN UTARA', number: 2, sktm_01: 1, sutm_01: 0, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 1, sktm_02: 1, sutm_02: 0, sktm_02_5: 0, sutm_02_5: 1, jlh_bulan02: 2, sktm_03: 1, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 3, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 10, area: 'CIKOKOL', number: 3, sktm_01: 0, sutm_01: 0, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 0, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 11, area: 'CIKUPA', number: 4, sktm_01: 1, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 2, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 12, area: 'SERPONG', number: 5, sktm_01: 4, sutm_01: 1, sktm_01_5: 0, sutm_01_5: 0, jlh_bulan01: 5, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 13, area: 'TELUK NAGA', number: 6, sktm_01: 0, sutm_01: 0, sktm_01_5: 0, sutm_01_5: 2, jlh_bulan01: 2, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
        { id: 14, area: 'UP2D JATENG', number: 7, sktm_01: 2, sutm_01: 1, sktm_01_5: 1, sutm_01_5: 3, jlh_bulan01: 7, sktm_02: 0, sutm_02: 1, sktm_02_5: 0, sutm_02_5: 5, jlh_bulan02: 6, sktm_03: 0, sutm_03: 0, sktm_03_5: 0, sutm_03_5: 2, jlh_bulan03: 2, sktm_04: 1, sutm_04: 2, sktm_04_5: 0, sutm_04_5: 2, jlh_bulan04: 5, sktm_05: 1, sutm_05: 2, sktm_05_5: 0, sutm_05_5: 2, jlh_bulan05: 5, sktm_06: 1, sutm_06: 2, sktm_06_5: 0, sutm_06_5: 2, jlh_bulan06: 5, sktm_07: 1, sutm_07: 2, sktm_07_5: 0, sutm_07_5: 2, jlh_bulan07: 5, sktm_08: 1, sutm_08: 2, sktm_08_5: 0, sutm_08_5: 2, jlh_bulan08: 5, sktm_09: 1, sutm_09: 2, sktm_09_5: 0, sutm_09_5: 2, jlh_bulan09: 5, sktm_10: 1, sutm_10: 2, sktm_10_5: 0, sutm_10_5: 2, jlh_bulan10: 5, sktm_11: 1, sutm_11: 2, sktm_11_5: 0, sutm_11_5: 2, jlh_bulan11: 5, sktm_12: 1, sutm_12: 2, sktm_12_5: 0, sutm_12_5: 2, jlh_bulan12: 5, years: 2023 },
    ];

    const [searchYear, setSearchYear] = useState<string>(moment().format('YYYY'));
    const [filterYear, setFilterYear] = useState<string>(moment().format('YYYY')); // Tahun default: tahun sekarang
    const [filteredData, setFilteredData] = useState<any[]>([]);

    // const startDate = moment(filterStartDate).format('YYYY-MM-DD');
    // const endDate = moment(filterEndDate).format('YYYY-MM-DD');
    console.log('Filter datanya: ', filteredData);
    useEffect(() => {
        setFilteredData(DUMMY_DATA); // Set data awal
    }, []);

    useEffect(() => {
        // Filter data berdasarkan tahun yang diinput
        if (filterYear) {
            const filtered = DUMMY_DATA.filter(item => item.years.toString() === filterYear);
            setFilteredData(filtered);
        }
    }, [filterYear]);

    const handleFilter = () => {
        setFilterYear(searchYear); // Terapkan tahun dari input ke filter
    };

    const pathexcel = `/static/file/RekapData/report_tahunan_penyulang.xlsx`;

    return (
        <>
            <Row>
                <Col md={12} className='mb-4 mt-4 position-static'>
                    <Card className='card-widget position-static'>
                        <Card.Body>

                            <Form className="d-flex align-items-center mb-3">
                                <Col md={2} className="mb-0 mt-0">
                                    <Form.Group controlId="filterYear" className="me-3">
                                        <Form.Label>Filter Tahun</Form.Label>
                                        <Form.Control
                                            type="number"
                                            min="2000"
                                            max={moment().year()}
                                            value={searchYear}
                                            onChange={(e) => setSearchYear(e.target.value)}
                                        />
                                    </Form.Group>
                                </Col>
                                <Button
                                    variant="primary"
                                    className="mt-auto ms-2"
                                    onClick={handleFilter}>
                                    Filter
                                </Button>
                            </Form>

                            <hr />
                        </Card.Body>
                        {/* {(Object.keys(queryParams).length > 0) && ( */}
                        <Card.Body>
                            {/* {tabActive == "beban_perjam" && */}
                            <DynamicBebanAreaTable
                                // pathService={API_PATH().opsisdis.gangguan_penyulang.daftar_penyulang_padam}
                                pathService={null} // Tidak lagi memanggil API
                                dataDummy={filteredData} // Kirim data dummy
                                // data={DUMMY_DATA} // Kirim dummy data ke komponen
                                columnsConfig={GANGGUAN_PENYULANG_TAHUN_JQX()}
                                // primaryKey={tabActiveConf.primaryKey}
                                dummyExcelFile={pathexcel}
                                tabActive={'beban_perjam'}
                                label="beban_uid" />
                            {/* } */}
                        </Card.Body>
                        {/* )} */}

                    </Card>
                </Col>
            </Row>
        </>
    )
}
