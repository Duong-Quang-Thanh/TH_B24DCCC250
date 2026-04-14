import { type IColumn } from '@/components/Table/typing';
import TableBase from '@/components/Table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip, Tag, Space, message } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

interface ModelKhoaHoc {
  getModel: () => void;
  page: number;
  limit: number;
  deleteModel: (id: string, cb?: any) => Promise<void>;
  danhSach: Course.IRecord[];
  record?: Course.IRecord;
  formSubmiting: boolean;
  visibleForm: boolean;
  putModel: (id: string, data: any) => Promise<void>;
  postModel: (data: any) => Promise<void>;
  setVisibleForm: (v: boolean) => void;
  setRecord: (r?: Course.IRecord) => void;
  setEdit: (v: boolean) => void;
}

const MauTrangThai: Record<Course.CourseStatus, string> = {
  ACTIVE: 'green',
  INACTIVE: 'red',
  PAUSED: 'orange',
};

const TenTrangThai: Record<Course.CourseStatus, string> = {
  ACTIVE: 'Đang mở',
  INACTIVE: 'Đã kết thúc',
  PAUSED: 'Tạm dừng',
};

export default function TrangKhoaHoc() {
  const model = useModel('tienich.khoahoc' as any) as ModelKhoaHoc;

  const {
    getModel,
    deleteModel,
    setVisibleForm,
    setRecord,
    setEdit,
  } = model;

  const suaKhoaHoc = (duLieu: Course.IRecord) => {
    setRecord(duLieu);
    setEdit(true);
    setVisibleForm(true);
  };

  const xoaKhoaHoc = async (khoaHoc: Course.IRecord) => {
    if (khoaHoc.soLuongHocVien > 0) {
      message.error('Không thể xóa khóa học đã có học viên');
      return;
    }

    await deleteModel(khoaHoc._id, getModel);
    message.success('Xóa thành công');
  };

  const cot: IColumn<Course.IRecord>[] = [
    {
      title: 'Tên khóa học',
      dataIndex: 'ten',
      width: 250,
    },
    {
      title: 'Giảng viên',
      dataIndex: ['giangVien', 'name'],
      width: 200,
    },
    {
      title: 'Số học viên',
      dataIndex: 'soLuongHocVien',
      align: 'center',
      width: 120,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 150,
      render: (trangThai: Course.CourseStatus) => (
        <Tag color={MauTrangThai[trangThai]}>
          {TenTrangThai[trangThai]}
        </Tag>
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      align: 'center',
      width: 180,
      render: (giaTri) =>
        giaTri ? moment(giaTri).format('DD/MM/YYYY HH:mm') : '-',
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      render: (banGhi) => (
        <Space>
          <Tooltip title="Sửa">
            <Button
              icon={<EditOutlined />}
              onClick={() => suaKhoaHoc(banGhi)}
            />
          </Tooltip>

          <Tooltip title="Xóa">
            <Popconfirm
              title="Bạn chắc chắn muốn xóa?"
              onConfirm={() => xoaKhoaHoc(banGhi)}
              disabled={banGhi.soLuongHocVien > 0}
            >
              <Button
                danger
                icon={<DeleteOutlined />}
                disabled={banGhi.soLuongHocVien > 0}
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <TableBase
        modelName="tienich.khoahoc"
        columns={cot}
      />
    </div>
  );
}