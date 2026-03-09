import Error404 from '@app/components/Error/Error404';
import React from 'react'
import { Route, Routes } from 'react-router-dom';

import TopBarLoader from '@app/components/Loader/TopBarLoader';

/** PAGE */

const PengadaanJQ = React.lazy(() => import("@app/pages/SIOPAK/Pengadaan/PengadaanPageNew"))
const PengadaanForm = React.lazy(() => import("@app/pages/SIOPAK/Pengadaan/PengadaanForm"))
const PengadaanFormLanjutSPK = React.lazy(() => import("@app/pages/SIOPAK/Pengadaan/PengadaanFormLanjutSPK"))
const PengadaanFormTambah = React.lazy(() => import("@app/pages/SIOPAK/Pengadaan/PengadaanFormTambah"))


export default function SIOPAKRoute() {
  return (
    <>
      <Routes>
        <Route path="pengadaan">
          <Route path="" element={<React.Suspense fallback={<TopBarLoader />}><PengadaanJQ /></React.Suspense>} />
          <Route path="add" element={<React.Suspense fallback={<TopBarLoader />}><PengadaanFormTambah /></React.Suspense>} />
          <Route path="edit/:id" element={<React.Suspense fallback={<TopBarLoader />}><PengadaanForm /></React.Suspense>} />
        <Route path="approve/:id" element={<React.Suspense fallback={<TopBarLoader />}><PengadaanFormLanjutSPK /></React.Suspense>} />
        </Route>
        {/* <Route path="management-upload" element={<React.Suspense fallback={<TopBarLoader />}><JarManageUploadPage /></React.Suspense>} /> */}

        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  )
}
