import Error404 from "@app/components/Error/Error404";
import React from "react";
import { Route, Routes } from "react-router-dom";

import TopBarLoader from "@app/components/Loader/TopBarLoader";

/** PAGE */

const JenisSensorFormPage = React.lazy(
  () => import("@app/pages/MasterData/Ews/JenisSensor/JenisSensorFormPage")
);
const JenisSensorPage = React.lazy(
  () => import("@app/pages/MasterData/Ews/JenisSensor/JenisSensorPage")
);

// const TemplateFormPage = React.lazy(
//   () => import("@app/pages/MasterData/Ews/Template/TemplateFormPage")
// );
const TemplatePage = React.lazy(
  () => import("@app/pages/MasterData/Ews/Template/TemplatePage")
);

export default function FasopRoute() {
  return (
    <>
      <Routes>
        <Route path="jenis-sensor">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <JenisSensorPage />
              </React.Suspense>
            }
          />
          <Route
            path="add"
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <JenisSensorFormPage />
              </React.Suspense>
            }
          />
          <Route
            path="edit/:id"
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <JenisSensorFormPage />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="template">
          <Route
            path=""
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <TemplatePage />
              </React.Suspense>
            }
          />
          <Route
            path="add"
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <JenisSensorFormPage />
              </React.Suspense>
            }
          />
          <Route
            path="edit/:id"
            element={
              <React.Suspense fallback={<TopBarLoader />}>
                <JenisSensorFormPage />
              </React.Suspense>
            }
          />
        </Route>

        <Route path="*" element={<Error404 type="admin" />}></Route>
      </Routes>
    </>
  );
}
