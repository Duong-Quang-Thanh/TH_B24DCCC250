declare namespace Course {
  interface Lecturer {
    _id: string;
    name: string;
    email?: string;
  }

  type CourseStatus = 'ACTIVE' | 'INACTIVE' | 'PAUSED';

  interface IRecord {
    _id: string;
    ten: string;
    maGiangVien: string;
    giangVien?: Lecturer;
    soLuongHocVien: number;
    moTa: string;
    trangThai: CourseStatus;
    createdAt?: Date;
    updatedAt?: Date;
  }
}