import moment from 'moment';
interface ICuaca {
  id: string;
  desc: string;
  time: string;
  pid: string;
  // created_user: string;
  // updated_user: string;
  // status:boolean
}

export const CuacaField = {
  id: null, // id field primary key harus ada ini perlu untuk update
  desc: '',
  pid: null,
  time: moment().format("YYYY-MM-DD HH:mm:ss"),
  // created_user: '',
  // updated_user: '',
  // status: true
}

export type { ICuaca };
