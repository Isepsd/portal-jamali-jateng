import Error404 from '@app/components/Error/Error404';
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */

// const OpsPenyebabGangguanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PenyebabGangguan/OpsPenyebabGangguanJQ"))
const OpsPenyebabGangguanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PenyebabGangguan/OpsPenyebabGangguanPageNew"))
const OpsPenyebabGangguanForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PenyebabGangguan/OpsPenyebabGangguanForm"))
const OpsRekananVendorPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/RekananVendor/OpsRekananVendorPage"))
// const FrequensiMeterJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FrequensiMeter/FrequensiMeterJQ"))
// const FrequensiMeterPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FrequensiMeter/FrequensiMeterPage"))
const FrequensiMeterJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FrequensiMeter/FrequensiMeterPageNew"))
const FrequensiMeterForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FrequensiMeter/FrequensiMeterForm"))
const AmrCustomerJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/AmrCustomer/AmrCustomerJQ"))
const AmrCustomerForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/AmrCustomer/AmrCustomerForm"))
const FormChecklistPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FormChecklist/FormChecklistPage"))
// const IndikasiJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Indikasi/IndikasiJQ"))
const IndikasiJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Indikasi/IndikasiPageNew"))
const IndikasiForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Indikasi/IndikasiForm"))
// const FDIRJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FDIR/FDIRJQ"))
const FDIRJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FDIR/FDIRPageNew"))
const FDIRForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FDIR/FDIRForm"))
// const FAIMTRZHMIIJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIMTRZHMII/FAIMTRZHMIIJQ"))
const FAIMTRZHMIIJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIMTRZHMII/FAIMTRZHMIIPageNew"))
const FAIMTRZHMIIForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIMTRZHMII/FAIMTRZHMIIForm"))
// const FAIFIOHLHMIIJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIFIOHLHMII/FAIFIOHLHMIIJQ"))
const FAIFIOHLHMIIJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIFIOHLHMII/FAIFIOHLHMIIPageNew"))
const FAIFIOHLHMIIForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/FAIFIOHLHMII/FAIFIOHLHMIIForm"))
// const CuacaJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Cuaca/CuacaJQ"))
const CuacaJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Cuaca/CuacaPageNew"))
const CuacaForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Cuaca/CuacaForm"))
const PemeliharaanSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PemeliharaanSPK/PemeliharaanSPKPageNew"))
const PemeliharaanSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PemeliharaanSPK/PemeliharaanSPKForm"))
const MetodeSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MetodeSPK/MetodeSPKPageNew"))
const MetodeSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MetodeSPK/MetodeSPKForm"))
const SumberAnggaranSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/SumberAnggaranSPK/SumberAnggaranSPKPageNew"))
const SumberAnggaranSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/SumberAnggaranSPK/SumberAnggaranSPKForm"))
const JenisSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/JenisSPK/JenisSPKPageNew"))
const JenisSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/JenisSPK/JenisSPKForm"))
const CaraBayarSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/CaraBayarSPK/CaraBayarSPKPageNew"))
const CaraBayarSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/CaraBayarSPK/CaraBayarSPKForm"))
const MasterVendorSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterVendorSPK/MasterVendorSPKPageNew"))
const MasterVendorSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterVendorSPK/MasterVendorSPKForm"))
const MasterBankSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterBankSPK/MasterBankSPKPageNew"))
const MasterBankSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterBankSPK/MasterBankSPKForm"))
// const CategoryGangguanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/CategoryGangguan/CategoryGangguanJQ"))
const CategoryGangguanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/CategoryGangguan/CategoryGangguanPageNew"))
const CategoryGangguanForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/CategoryGangguan/CategoryGangguanForm"))
// const DispatcherJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Dispatcher/DispatcherJQ"))
const DispatcherJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Dispatcher/DispatcherPageNew"))
const DispatcherForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Dispatcher/DispatcherForm"))
// const StatusProteksiJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/StatusProteksi/StatusProteksiJQ"))
const StatusProteksiJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/StatusProteksi/StatusProteksiPageNew"))
const StatusProteksiForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/StatusProteksi/StatusProteksiForm"))
// const JarManageUploadPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/ManageUpload/JarManageUploadPage"))

const KelompokGangguanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/KelompokGangguan/KelompokGangguanPageNew"))
const KelompokGangguanForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/KelompokGangguan/KelompokGangguanForm"))
const FasilitasJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Fasilitas/FasilitasPageNew"))
const FasilitasForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Fasilitas/FasilitasForm"))
const SubFasilitasJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/SubFasilitas/SubFasilitasPageNew"))
const SubFasilitasForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/SubFasilitas/SubFasilitasForm"))
const DampakKerusakanJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/DampakKerusakan/DampakKerusakanPageNew"))
const DampakKerusakanForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/DampakKerusakan/DampakKerusakanForm"))
const EquipmentJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Equipment/EquipmentPageNew"))
const EquipmentForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/Equipment/EquipmentForm"))
const JenisPekerjaanPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/JenisPekerjaan/JenisPekerjaanPage"))
const JenisPekerjaanForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/JenisPekerjaan/JenisPekerjaanForm"))
const PelangganVIPJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PelangganVIP/PelangganVIPPageNew"))
const PelangganVIPForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/PelangganVIP/PelangganVIPForm"))
const MasterPoskoSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterPosko/MasterPoskoSPKPageNew"))
const MasterPoskoSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterPosko/MasterPoskoSPKForm"))
const MasterPemilikPekerjaanSPKJQ = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterPemilikPekerjaan/MasterPemilikPekerjaanSPKPageNew"))
const MasterPemilikPekerjaanSPKForm = React.lazy(() => import("@app/pages/MasterData/Opsisdis/MasterPemilikPekerjaan/MasterPemilikPekerjaanSPKForm"))
const SoeHarianPage = React.lazy(() => import("@app/pages/MasterData/Opsisdis/SoeHarian/SoeHarianPageNew"))



export default function MasterOpsisdisRoute() {
  return (
    <>
      <Routes>
        <Route path="penyebab-gangguan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><OpsPenyebabGangguanJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><OpsPenyebabGangguanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><OpsPenyebabGangguanForm /></React.Suspense>} />
        </Route>
        <Route path="frequensi-meter">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><FrequensiMeterJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><FrequensiMeterForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><FrequensiMeterForm /></React.Suspense>} />
        </Route>
        <Route path="amr-customer">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><AmrCustomerJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><AmrCustomerForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><AmrCustomerForm /></React.Suspense>} />
        </Route>
        <Route path="indikasi">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><IndikasiJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><IndikasiForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><IndikasiForm /></React.Suspense>} />
        </Route>
        <Route path="fdir">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><FDIRJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><FDIRForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><FDIRForm /></React.Suspense>} />
        </Route>
        <Route path="fai-mtrz-hmi">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><FAIMTRZHMIIJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><FAIMTRZHMIIForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><FAIMTRZHMIIForm /></React.Suspense>} />
        </Route>
        <Route path="fiohl-hmi">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><FAIFIOHLHMIIJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><FAIFIOHLHMIIForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><FAIFIOHLHMIIForm /></React.Suspense>} />
        </Route>
        <Route path="dispatcher">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><DispatcherJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><DispatcherForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><DispatcherForm /></React.Suspense>} />
        </Route>
        <Route path="kategori-gangguan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><CategoryGangguanJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><CategoryGangguanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><CategoryGangguanForm /></React.Suspense>} />
        </Route>
        <Route path="cuaca">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><CuacaJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><CuacaForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><CuacaForm /></React.Suspense>} />
        </Route>
        <Route path="pemeliharaan-spk">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><PemeliharaanSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><PemeliharaanSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><PemeliharaanSPKForm /></React.Suspense>} />
        </Route>
        <Route path="metode-spk">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MetodeSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><MetodeSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><MetodeSPKForm /></React.Suspense>} />
        </Route>
        <Route path="sumber-anggaran">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><SumberAnggaranSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><SumberAnggaranSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><SumberAnggaranSPKForm /></React.Suspense>} />
        </Route>
        <Route path="jenis-spk">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><JenisSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><JenisSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><JenisSPKForm /></React.Suspense>} />
        </Route>
        <Route path="cara-bayar">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><CaraBayarSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><CaraBayarSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><CaraBayarSPKForm /></React.Suspense>} />
        </Route>
        <Route path="master-vendor">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MasterVendorSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><MasterVendorSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><MasterVendorSPKForm /></React.Suspense>} />
        </Route>
        <Route path="master-bank">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MasterBankSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><MasterBankSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><MasterBankSPKForm /></React.Suspense>} />
        </Route>
        <Route path="master-posko">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MasterPoskoSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><MasterPoskoSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><MasterPoskoSPKForm /></React.Suspense>} />
        </Route>
        <Route path="master-pemilik-pekerjaan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><MasterPemilikPekerjaanSPKJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><MasterPemilikPekerjaanSPKForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><MasterPemilikPekerjaanSPKForm /></React.Suspense>} />
        </Route>
        <Route path="status-proteksi">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><StatusProteksiJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><StatusProteksiForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><StatusProteksiForm /></React.Suspense>} />
        </Route>
        <Route path="kelompok-gangguan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><KelompokGangguanJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><KelompokGangguanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><KelompokGangguanForm /></React.Suspense>} />
        </Route>
        <Route path="fasilitas">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><FasilitasJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><FasilitasForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><FasilitasForm /></React.Suspense>} />
        </Route>
        <Route path="sub-fasilitas">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><SubFasilitasJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><SubFasilitasForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><SubFasilitasForm /></React.Suspense>} />
        </Route>
        <Route path="dampak-kerusakan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><DampakKerusakanJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><DampakKerusakanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><DampakKerusakanForm /></React.Suspense>} />
        </Route>
        <Route path="equipment">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><EquipmentJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><EquipmentForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><EquipmentForm /></React.Suspense>} />
        </Route>
        <Route path="jenis-pekerjaan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><JenisPekerjaanPage /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><JenisPekerjaanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><JenisPekerjaanForm /></React.Suspense>} />
        </Route>
        <Route path="pelanggan-vip">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><PelangganVIPJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><PelangganVIPForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><PelangganVIPForm /></React.Suspense>} />
        </Route>
        <Route path="vendor" element={<React.Suspense fallback={<TopBarLoader />}><OpsRekananVendorPage /></React.Suspense>} />
        <Route path="ceklis" element={<React.Suspense fallback={<TopBarLoader />}><FormChecklistPage /></React.Suspense>} />
        {/* <Route path="management-upload" element={<React.Suspense fallback={<TopBarLoader />}><JarManageUploadPage /></React.Suspense>} /> */}
        <Route path="soe-harian">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><SoeHarianPage /></React.Suspense>} />
          {/* <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><JenisPekerjaanForm /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><JenisPekerjaanForm /></React.Suspense>} /> */}
        </Route>
        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  )
}
