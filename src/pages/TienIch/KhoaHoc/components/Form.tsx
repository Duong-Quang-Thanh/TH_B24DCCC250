import { Form, Input, Select, InputNumber, Modal, Spin } from 'antd';
import { useEffect } from 'react';
import TinyEditor from '@/components/TinyEditor';

interface Props {
  visible: boolean;
  record?: Course.IRecord;
  loading?: boolean;
  onClose?: () => void;
  onSubmit?: (values: Partial<Course.IRecord>, isEdit?: boolean) => void;
  lecturers?: Course.Lecturer[];
  loadingLecturers?: boolean;
  courses?: Course.IRecord[];
}

const FormKhoaHoc: React.FC<Props> = ({
  visible,
  record,
  loading,
  onClose,
  onSubmit,
  lecturers = [],
  loadingLecturers,
  courses = [],
}) => {
  const [form] = Form.useForm();
  const laChinhSua = !!record?._id;

  useEffect(() => {
    if (visible) {
      if (laChinhSua && record) {
        form.setFieldsValue({
          ten: record.ten,
          maGiangVien: record.maGiangVien,
          soLuongHocVien: record.soLuongHocVien,
          moTa: record.moTa,
          trangThai: record.trangThai,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, record, form, laChinhSua]);

  const xuLySubmit = async () => {
    try {
      const values = await form.validateFields();
      onSubmit?.(values, laChinhSua);
    } catch {}
  };

  return (
    <Modal
      title={laChinhSua ? 'Chỉnh sửa khóa học' : 'Thêm mới khóa học'}
      visible={visible}
      onCancel={onClose}
      onOk={xuLySubmit}
      width={800}
      confirmLoading={loading}
    >
      <Spin spinning={loading || loadingLecturers}>
        <Form form={form} layout="vertical" autoComplete="off" requiredMark="optional">
          <Form.Item
            label="Tên khóa học"
            name="ten"
            rules={[
              { required: true, message: 'Vui lòng nhập tên khóa học' },
              { max: 100, message: 'Tên khóa học không vượt quá 100 ký tự' },
              {
                validator: async (_, value) => {
                  if (!value) return;
                  const trung = courses?.some(
                    (item) =>
                      item.ten === value &&
                      (!laChinhSua || item._id !== record?._id),
                  );
                  if (trung) {
                    return Promise.reject(new Error('Tên khóa học đã tồn tại'));
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <Input placeholder="Nhập tên khóa học" maxLength={100} />
          </Form.Item>

          <Form.Item
            label="Giảng viên"
            name="maGiangVien"
            rules={[{ required: true, message: 'Vui lòng chọn giảng viên' }]}
          >
            <Select
              placeholder="Chọn giảng viên"
              loading={loadingLecturers}
              filterOption={(input, option) =>
                (option?.title as string)
                  ?.toLowerCase()
                  .includes(input.toLowerCase()) ?? false
              }
              showSearch
            >
              {lecturers.map((giangVien) => (
                <Select.Option key={giangVien._id} value={giangVien._id}>
                  {giangVien.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Số lượng học viên"
            name="soLuongHocVien"
            rules={[
              { required: true, message: 'Vui lòng nhập số lượng học viên' },
              { type: 'number', min: 0, message: 'Phải >= 0' },
            ]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Trạng thái"
            name="trangThai"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <Select placeholder="Chọn trạng thái">
              <Select.Option value="ACTIVE">Đang mở</Select.Option>
              <Select.Option value="INACTIVE">Đã kết thúc</Select.Option>
              <Select.Option value="PAUSED">Tạm dừng</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Mô tả khóa học"
            name="moTa"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả khóa học' }]}
          >
            <TinyEditor />
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};

export default FormKhoaHoc;