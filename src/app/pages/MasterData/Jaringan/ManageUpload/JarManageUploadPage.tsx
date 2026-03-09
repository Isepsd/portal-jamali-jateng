import React from 'react';
import { useSelector } from 'react-redux';
// import FormUpload from '@app/modules/MasterData/FormUpload';
import FormUpload from './FormUpload';
import { JENIS_LOKASI } from '@app/configs/jenis-lokasi.config';

export default function JarManageUploadPage() {
  const { currentUser } = useSelector((state: any) => state.auth);

  const menu = [
    {
      name: 'Master Unit Pembangkit',
      id_ref_jenis_lokasi: JENIS_LOKASI().unit_pembangkit,
      name_ref_jenis_lokasi: 'unit-pembangkit',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().unit_pembangkit }
    },
    {
      name: 'Master Pembangkit',
      id_ref_jenis_lokasi: JENIS_LOKASI().pembangkit,
      name_ref_jenis_lokasi: 'pembangkit',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().pembangkit }
    },
    {
      name: 'Master Gardu Induk',
      id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk,
      name_ref_jenis_lokasi: 'gardu-induk',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().gardu_induk }
    },
    {
      name: 'Master Trafo GI',
      id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi,
      name_ref_jenis_lokasi: 'trafo-gi',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gi }
    },
    {
      name: 'Master Penyulang',
      id_ref_jenis_lokasi: JENIS_LOKASI().penyulang,
      name_ref_jenis_lokasi: 'penyulang',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().penyulang }
    },
    {
      name: 'Master Gardu Hubung',
      id_ref_jenis_lokasi: JENIS_LOKASI().gardu_hubung,
      name_ref_jenis_lokasi: 'gardu-hubung',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().gardu_hubung, fungsi_lokasi: 'GH' }
    },
    {
      name: 'Master Key Point',
      id_ref_jenis_lokasi: JENIS_LOKASI().keypoint,
      name_ref_jenis_lokasi: 'keypoint',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().keypoint }
    },
    {
      name: 'Master Zone',
      id_ref_jenis_lokasi: JENIS_LOKASI().zone,
      name_ref_jenis_lokasi: 'zona',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().zone, fungsi_lokasi: 'ZONE' }
    },
    {
      name: 'Master Section',
      id_ref_jenis_lokasi: JENIS_LOKASI().section,
      name_ref_jenis_lokasi: 'section',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().section, fungsi_lokasi: 'SECTION' }
    },
    {
      name: 'Master Segment',
      id_ref_jenis_lokasi: JENIS_LOKASI().segment,
      name_ref_jenis_lokasi: 'segment',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().segment, fungsi_lokasi: 'SEGMENT' }
    },
    // { name: 'Master Lateral', id_ref_jenis_lokasi: 0 },
    {
      name: 'Master Gardu Distribusi',
      id_ref_jenis_lokasi: JENIS_LOKASI().gardu_distribusi,
      name_ref_jenis_lokasi: 'gardu-distribusi',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().gardu_distribusi }
    },
    {
      name: 'Master Trafo GD',
      id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gd,
      name_ref_jenis_lokasi: 'trafo-gardu-distribusi',
      filterParams: { id_user_created: currentUser.id_user, id_ref_jenis_lokasi: JENIS_LOKASI().trafo_gd }
    },
  ];

  return (
    <>
      {menu.map((item: any, index: number) => (
        <FormUpload
          key={index}
          name={item.name}
          idRefJenisLokasi={item.id_ref_jenis_lokasi}
          nameRefJenisLokasi={item.name_ref_jenis_lokasi}
          filterParams={item.filterParams}
        />
      ))}
    </>
  );
}
