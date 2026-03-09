import React, { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
/** CONFIG */
import { ROLE_COLUMNS_JQX,ROLE_ENTRI_BEBAN_COLUMNS_JQX } from "@app/configs/react-table.config";
import CardPage from "@app/components/Card/CardPage";
/** COMPONENTS */
import TableDataJqxGridNew from "@app/modules/Table/TableDataJqxGridNew";
import "jqwidgets-scripts/jqwidgets/jqxtabs";

/** SERVICE */
import { API_PATH } from "@app/services/_path.service";
import { ROLE_ACCESS, ROLE_ACTION } from "@app/helper/auth.helper";
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function RoleJQ() {
  const [roleActions, setRoleActions] = useState<any>({});

  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApi = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        id: item?.id,
        number: item?.number,
        name: item?.name,
        description: item?.description,
        level: item?.level,
      });
    });
    return dataTableValue;
  };
  /** MAP DATA FROM API RESPONSE */
  const handleRespDataApiEntriBeban = (data: any) => {
    let dataTableValue: any = [];
    data?.forEach((item: any) => {
      dataTableValue.push({
        id_trans_roles_beban_akses: item?.id_trans_roles_beban_akses,
        number: item?.number,
        name: item?.nama_gardu_induk.nama_lokasi,
        description: item?.description,
        level: item?.level,
      });
    });
    return dataTableValue;
  };

  const handleCheckedRows = (data: any) => {
    return data;
  };
  // const handleCheckedRows2 = (data: any) => {
  //     return data;
  // }

  // Initialize jqxTabs
  useEffect(() => {
    const tabs = document.getElementById("tabs");
    if (tabs) {
      (window as any).jqwidgets.createInstance(tabs, "jqxTabs", {
        theme: "light",
        reorder: true,
      });
    }

    let roleAccess = ROLE_ACCESS("roles");
    const roleAct = {
      view: ROLE_ACTION(roleAccess, "view"),
      create: ROLE_ACTION(roleAccess, "create"),
      update: ROLE_ACTION(roleAccess, "update"),
      delete: ROLE_ACTION(roleAccess, "delete"),
      settings: ROLE_ACTION(roleAccess, "setting"),
    };
    setRoleActions(roleAct);
    console.log("roleAct", roleAct);
  }, []);

  return (
    <>
      <Row>
        <Col md={7}>
          <CardPage title="Role">
            <TableDataJqxGridNew
              //AKSI
              // addbtn={roleActions?.create}
              // editable={roleActions?.update} // Edit on table
              // addbtn={roleActions.create}
              exportbtn={false}
              addbtn={roleActions.create}
              updatebtn={roleActions.update}
              SetPrivilegesbtn={roleActions.settings}
              // deletebtn={roleActions.delete}

              //TABLE DATA
              path={API_PATH().admin.role}
              filterParams={{}}
              dataFieldsColsConfig={ROLE_COLUMNS_JQX()}
              primaryKey={"id"}
              respDataApi={handleRespDataApi}
              filterable={true}
              ids={'id'}
              onRowSelected={handleCheckedRows}
            />
          </CardPage>
        </Col>

        <Col md={5}>
          <CardPage title="Akses">
            <div id="tabs">
              <ul style={{ marginLeft: 10 }} key="1">
                <li>
                  <i className="fa-solid fa-server"></i> Entri Beban
                </li>
                <li>
                  <i className="fa-solid fa-server"></i> Entri Jadwal Har
                </li>
                {/* <li><i className="fa-solid fa-business-time"></i> Konfigurasi Retency</li> */}
              </ul>
              <div key="1">
                <TableDataJqxGridNew
                  //AKSI
                  // addbtn={roleActions?.create}
                  // editable={roleActions?.update} // Edit on table
                  // addbtn={roleActions.create}
                  exportbtn={false}
                  addbtn={roleActions.create}
                  updatebtn={roleActions.update}
                  SetPrivilegesbtn={roleActions.settings}
                  // deletebtn={roleActions.delete}

                  //TABLE DATA
                  path={API_PATH().admin.role_entri_beban}
                  filterParams={{sort_by:'nama_gardu_induk'}}
                  dataFieldsColsConfig={ROLE_ENTRI_BEBAN_COLUMNS_JQX()}
                  primaryKey={"id_trans_roles_beban_akses"}
                  respDataApi={handleRespDataApiEntriBeban}
                  filterable={true}
                  onRowSelected={handleCheckedRows}
                  // selectionmode={"checkbox"}
                />
              </div>
              <div key="2">
                <TableDataJqxGridNew
                  //AKSI
                  // addbtn={roleActions?.create}
                  // editable={roleActions?.update} // Edit on table
                  // addbtn={roleActions.create}
                  exportbtn={false}
                  addbtn={roleActions.create}
                  updatebtn={roleActions.update}
                  SetPrivilegesbtn={roleActions.settings}
                  // deletebtn={roleActions.delete}

                  //TABLE DATA
                  path={API_PATH().admin.role}
                  filterParams={{}}
                  dataFieldsColsConfig={ROLE_COLUMNS_JQX()}
                  primaryKey={"id"}
                  respDataApi={handleRespDataApi}
                  filterable={true}
                  onRowSelected={handleCheckedRows}
                />
              </div>
            </div>
          </CardPage>
        </Col>
      </Row>
    </>
  );
}
