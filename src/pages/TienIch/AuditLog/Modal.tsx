import TableBase from '@/components/Table';
import { EOperatorType } from '@/components/Table/constant';
import type { IColumn } from '@/components/Table/typing';
import type { AuditLog } from '@/services/TienIch/AuditLog/typing';
import { Button, Card, Descriptions, Modal } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import SplitPane from 'react-split-pane';
import Pane from 'react-split-pane/lib/Pane';
import { useModel } from 'umi';

const hienThiPhan = (nhan: string, duLieu: any) => (
  <>
    <div className='fw500' style={{ marginTop: 8 }}>
      {nhan}:
    </div>
    {duLieu ? <pre>{JSON.stringify(duLieu ?? {}, undefined, 2)}</pre> : null}
  </>
);

const ModalNhatKy = (props: {
  visible: boolean;
  setVisible: (val: boolean) => void;
  title: string;
  actions?: Record<any, string>;
  modelName?: string;
}) => {
  const {
    visible,
    setVisible,
    actions = {},
    title = 'Lịch sử thao tác',
    modelName = 'tienich.auditlog',
  } = props;

  const { page, limit, getModel, setRecord, record } = useModel(modelName as any);
  const laMobile = useMediaQuery({ query: '(max-width: 767px)' });
  const [kichThuocPane, setKichThuocPane] = useState('50%');

  const thayDoiKichThuoc = (size: any) => {
    setKichThuocPane(size[0]);
  };

  const layDuLieu = () =>
    getModel(undefined, [
      { field: 'action', values: Object.keys(actions), operator: EOperatorType.INCLUDE },
    ]).then((res: any) => setRecord(res?.[0]));

  const suKienClick = (banGhi: AuditLog.IRecord) => ({
    onClick: () => setRecord(banGhi),
    style: {
      cursor: 'pointer',
      fontWeight: banGhi._id === record?._id ? 600 : undefined,
      backgroundColor: banGhi._id === record?._id ? 'var(--primary-1)' : undefined,
    },
  });

  const cot: IColumn<AuditLog.IRecord>[] = [
    { title: 'TT', dataIndex: 'index', align: 'center', width: 60, onCell: suKienClick },
    {
      title: 'Mã người dùng',
      dataIndex: 'uCode',
      align: 'center',
      width: 120,
      filterType: 'string',
      sortable: true,
      onCell: suKienClick,
    },
    {
      title: 'Họ tên',
      dataIndex: 'uName',
      width: 160,
      filterType: 'string',
      onCell: suKienClick,
    },
    {
      title: 'Hành động',
      dataIndex: 'action',
      width: 180,
      filterType: 'select',
      filterData: Object.keys(actions).map((i) => ({
        label: actions[i],
        value: i,
      })),
      render: (val) => val && actions[val],
      onCell: suKienClick,
    },
    {
      title: 'Thời gian',
      dataIndex: 'createdAt',
      align: 'center',
      width: 150,
      filterType: 'datetime',
      sortable: true,
      render: (val) => val && moment(val).format('HH:mm:ss, DD/MM/YYYY'),
      onCell: suKienClick,
    },
  ];

  return (
    <Modal title={title} visible={visible} onCancel={() => setVisible(false)} footer={null} width={1200}>
      <SplitPane split={laMobile ? 'horizontal' : 'vertical'} onChange={thayDoiKichThuoc}>
        <Pane initialSize={kichThuocPane} minSize='30%'>
          <Card title='Danh sách thao tác' bordered={false} bodyStyle={{ padding: '8px 0 0' }} headStyle={{ padding: 0 }}>
            <TableBase
              columns={cot}
              dependencies={[page, limit]}
              modelName={modelName}
              getData={layDuLieu}
              widthDrawer={1000}
              hideCard
              buttons={{ create: false }}
              otherProps={{ size: 'small' }}
              addStt={false}
            />
          </Card>
        </Pane>

        <Pane minSize='30%'>
          <Card
            title='Chi tiết thao tác'
            bordered={false}
            bodyStyle={{ padding: '8px 0 0', maxHeight: 630, overflowY: 'auto' }}
            headStyle={{ padding: 0 }}
          >
            <Descriptions column={1}>
              <Descriptions.Item label='Mã người dùng'>{record?.uCode ?? '--'}</Descriptions.Item>
              <Descriptions.Item label='Họ và tên'>{record?.uName ?? '--'}</Descriptions.Item>
              <Descriptions.Item label='Email'>{record?.uEmail ?? '--'}</Descriptions.Item>
              <Descriptions.Item label='Loại hành động'>
                {record?.action ? actions[record?.action] : '--'}
              </Descriptions.Item>
              <Descriptions.Item label='Địa chỉ IP'>{record?.ip ?? '--'}</Descriptions.Item>
              <Descriptions.Item label='Thiết bị'>{record?.userAgent ?? '--'}</Descriptions.Item>
              <Descriptions.Item label='Phương thức'>{record?.requestType ?? '--'}</Descriptions.Item>
            </Descriptions>

            {hienThiPhan('Dữ liệu', record?.data)}
            {hienThiPhan('Tham số', record?.param)}
            {hienThiPhan('Truy vấn', record?.query)}
            {hienThiPhan('Phản hồi', record?.response)}
          </Card>
        </Pane>
      </SplitPane>

      <div className='form-footer'>
        <Button onClick={() => setVisible(false)}>Đóng</Button>
      </div>
    </Modal>
  );
};

export default ModalNhatKy;