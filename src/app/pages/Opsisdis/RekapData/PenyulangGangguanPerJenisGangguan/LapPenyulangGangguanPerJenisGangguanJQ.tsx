import React, { useEffect, useState } from 'react';
import JqxTabs from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxtabs';

/** CONFIG */
import { GANGGUAN_PENYULANG_JENIS_GANGGUAN_JQX, } from '@app/configs/react-table/opsisdis/rekap-data/laporan-penyulang.column';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';
/** COMPONENTS */
import TableDataJqxGridNew from '@app/modules/Table/TableDataJqxGridNew';

/** SERVICE */
import { API_PATH } from '@app/services/_path.service';
import { ROLE_ACCESS, ROLE_ACTION } from '@app/helper/auth.helper';
// import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function LapPenyulangGangguanPerJenisGangguanJQ() {
    const [roleActions, setRoleActions] = useState<any>({});

    /** MAP DATA FROM API RESPONSE */
    const handleRespDataApi = (data: any) => {
        let dataTableValue: any = [];
        data?.forEach((item: any) => {
            dataTableValue.push({
                number: item?.number,
                no_ggn: item?.no_ggn,
                area_jaringan: item?.area_jaringan,
                id_gi: item?.id_gi,
                gi: item?.gi,
                id_feeder: item?.id_feeder,
                feeder: item?.feeder,
                jam_padam: item?.jam_padam,
                amper_keluar: item?.amper_keluar,
                oc: item?.oc,
                ocm: item?.ocm,
                gf: item?.gf,
                gfm: item?.gfm,
                r: item?.r,
                s: item?.s,
                t: item?.t,
                ufr: item?.ufr,
                bc: item?.bc,
                no_indication: item?.no_indication,
                tgl_nyala_jaringan: item?.tgl_nyala_jaringan,
                tgl_ketemu_ggn: item?.tgl_ketemu_ggn,
                lama_pengusutan: item?.lama_pengusutan,
                lama_perbaikan: item?.lama_perbaikan,
                lama_padam: item?.lama_padam,
                daerah_padam: item?.daerah_padam,
                penyebab_ggn: item?.penyebab_ggn,
                keterangan_ggn: item?.keterangan_ggn,
                keterangan: item?.keterangan,
                tindakan_perbaikan: item?.tindakan_perbaikan,
                no_laporan: item?.no_laporan,
                lanjutan_ggn: item?.lanjutan_ggn,
                bagian: item?.bagian,
                id_group: item?.id_group,
                ggn_trafo_gi: item?.ggn_trafo_gi,
                id_trafo: item?.id_trafo,
                no_trafo: item?.no_trafo,
                relay_trafo_gi: item?.relay_trafo_gi,
                jenis_manuver: item?.jenis_manuver,
                jenis_ggn: item?.jenis_ggn,
                sisi_ggn: item?.sisi_ggn,
                gardu_padam: item?.gardu_padam,
                jml_gardu_padam: item?.jml_gardu_padam,
                nama_gardu_padam: item?.nama_gardu_padam,
                kva_padam: item?.kva_padam,
                kwh_padam: item?.kwh_padam,
                cb_out_status: item?.cb_out_status,
                cb_in_status: item?.cb_in_status,
                cbo_status: item?.cbo_status,
                recloser_status: item?.recloser_status,
                tegangan_jaringan: item?.tegangan_jaringan,
                id_area: item?.id_area,
                segmen_atas: item?.segmen_atas,
                segmen_bawah: item?.segmen_bawah,
                titik_ggn: item?.titik_ggn,
                merk: item?.merk,
                hasil_ukur_deteksi: item?.hasil_ukur_deteksi,
                panjang_kbl: item?.panjang_kbl,
                lok_ggn_sktm: item?.lok_ggn_sktm,
                koordinat_lok_ggn: item?.koordinat_lok_ggn,
                lokasi_ggn: item?.lokasi_ggn,
                pot_antar_gardu: item?.pot_antar_gardu,
                kom_penyulangtm: item?.kom_penyulangtm,
                komponen_ggn: item?.komponen_ggn,
                titik_ggn_sktm: item?.titik_ggn_sktm,
                jml_titik_ggn: item?.jml_titik_ggn,
                type_kbl_tm: item?.type_kbl_tm,
                hd_kbl: item?.hd_kbl,
                jenis_isolasi_kbl: item?.jenis_isolasi_kbl,
                merk_jointing: item?.merk_jointing,
                merk_indoor_outdoor: item?.merk_indoor_outdoor,
                jml_indoor: item?.jml_indoor,
                mvcell_arah: item?.mvcell_arah,
                mvcell_merk: item?.mvcell_merk,
                mvcell_jenis: item?.mvcell_jenis,
                mvcell_type: item?.mvcell_type,
                mvcell_rusak: item?.mvcell_rusak,
                mvcell_corona: item?.mvcell_corona,
                mvcell_pelihara_terakhir: item?.mvcell_pelihara_terakhir,
                trip_bersamaan: item?.trip_bersamaan,
                menyebabkan_penyulang_trip: item?.menyebabkan_penyulang_trip,
                ikut_trip: item?.ikut_trip,
                status_kerusakan: item?.status_kerusakan,
                kva_trf: item?.kva_trf,
                merk_trf: item?.merk_trf,
                no_seri_trf: item?.no_seri_trf,
                tahun_buat_trf: item?.tahun_buat_trf,
                bushing_trf: item?.bushing_trf,
                jarak: item?.jarak,
                status_siaga1: item?.status_siaga1,
                tgl_siaga1: item?.tgl_siaga1,
                ket_siaga1: item?.ket_siaga1,
                tgl_selesai_perbaikan: item?.tgl_selesai_perbaikan,
                tgl_bertegangan: item?.tgl_bertegangan,
                arus_ggnl1: item?.arus_ggnl1,
                arus_ggnl2: item?.arus_ggnl2,
                arus_ggnl3: item?.arus_ggnl3,
                arus_ggnl0: item?.arus_ggnl0,
                sumber_lain: item?.sumber_lain,
                amper_masuk: item?.amper_masuk,
                kode_ggn: item?.kode_ggn,
                nama_ggn: item?.nama_ggn,
                reclose: item?.reclose,
                petugas_piket1: item?.petugas_piket1,
                petugas_piket2: item?.petugas_piket2,
                dispatcher1: item?.dispatcher1,
                dispatcher2: item?.dispatcher2,
                pengawas: item?.pengawas,
                input_time: item?.input_time,
                inputer: item?.inputer,
                update_time: item?.update_time,
                updater: item?.updater,
                valid: item?.valid,
                cheker: item?.cheker,
                validator: item?.validator,
                pgdb_status: item?.pgdb_status,
                pgdb_keterangan: item?.pgdb_keterangan,
                jenis_jaringan: item?.jenis_jaringan,
                group_apd: item?.group_apd,
                kawasan_wcs: item?.kawasan_wcs,
                jam_ketemu_ggn: item?.jam_ketemu_ggn,
                statuslistrik: item?.statuslistrik
            });
        });
        return dataTableValue;
    }

    const handleCheckedRows = (data: any) => {
        return data;
    }

    useEffect(() => {
        let roleAccess = ROLE_ACCESS("penyulang/hari");
        const roleAct = {
            view: ROLE_ACTION(roleAccess, 'view'),

        };
        setRoleActions(roleAct);
        console.log('roleAct', roleAct);

    }, []);


    return (
        <>
            {roleActions.view &&
                <JqxTabs theme="light">
                    <ul style={{ marginLeft: 10 }} key="1">
                        <li><i className="fa-solid fa-server"></i> LAPORAN GANGGUAN PENYULANG - PER JENIS GANGGUAN </li>
                    </ul>
                    <div key="2">
                        <TableDataJqxGridNew
                            //AKSI 
                            // addbtn={roleActions?.create}
                            // editable={roleActions?.update} // Edit on table
                            // addbtn={roleActions.create}
                            // updatebtn={roleActions.update}
                            // deletebtn={roleActions.delete}



                            //TABLE DATA
                            path={API_PATH().fasop.kinerja.analog_hari}
                            filterParams={{}}
                            dataFieldsColsConfig={GANGGUAN_PENYULANG_JENIS_GANGGUAN_JQX()}
                            primaryKey={'id_kin_analog_harian'}
                            respDataApi={handleRespDataApi}
                            filterable={true}
                            onRowSelected={handleCheckedRows}
                            exportbtn={true}
                        />
                    </div>

                </JqxTabs>
            }
        </>
    );
}
