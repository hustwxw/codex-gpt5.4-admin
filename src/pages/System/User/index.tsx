import { Button, Card, Input, Space, Table, Tag } from 'antd';
import type { TableProps } from 'antd';

interface UserRecord {
  id: string;
  name: string;
  account: string;
  role: string;
  status: '启用' | '停用';
}

const dataSource: UserRecord[] = [
  { id: '1', name: '系统管理员', account: 'admin', role: 'Admin', status: '启用' },
  { id: '2', name: '内容运营', account: 'editor', role: 'Editor', status: '启用' },
  { id: '3', name: '审计人员', account: 'audit', role: 'Auditor', status: '停用' },
];

const columns: TableProps<UserRecord>['columns'] = [
  {
    title: '姓名',
    dataIndex: 'name',
  },
  {
    title: '账号',
    dataIndex: 'account',
  },
  {
    title: '角色',
    dataIndex: 'role',
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (value: UserRecord['status']) => (
      <Tag color={value === '启用' ? 'success' : 'default'}>{value}</Tag>
    ),
  },
  {
    title: '操作',
    key: 'actions',
    render: () => (
      <Space>
        <Button type="link">编辑</Button>
        <Button type="link" danger>
          删除
        </Button>
      </Space>
    ),
  },
];

const UserPage = () => (
  <Card
    variant="borderless"
    title="用户管理"
    extra={
      <Space>
        <Input.Search allowClear placeholder="搜索用户名/账号" style={{ width: 240 }} />
        <Button type="primary">新增用户</Button>
      </Space>
    }
    style={{ borderRadius: 24 }}
  >
    <Table rowKey="id" columns={columns} dataSource={dataSource} pagination={false} />
  </Card>
);

export default UserPage;