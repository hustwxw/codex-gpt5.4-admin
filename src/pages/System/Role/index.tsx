import { Button, Card, Descriptions, List, Space, Tag } from 'antd';

const roleList = [
  {
    id: 'admin',
    name: 'Admin',
    desc: '具备系统所有资源访问权限',
    permissions: ['system:view', 'user:view', 'role:view'],
  },
  {
    id: 'editor',
    name: 'Editor',
    desc: '负责基础内容维护与部分用户信息查看',
    permissions: ['user:view'],
  },
];

const RolePage = () => (
  <Card
    variant="borderless"
    title="角色管理"
    extra={
      <Space>
        <Button>权限矩阵</Button>
        <Button type="primary">新增角色</Button>
      </Space>
    }
    style={{ borderRadius: 24 }}
  >
    <List
      dataSource={roleList}
      renderItem={(item) => (
        <List.Item key={item.id}>
          <Descriptions title={item.name} column={1} size="small">
            <Descriptions.Item label="说明">{item.desc}</Descriptions.Item>
            <Descriptions.Item label="权限点">
              <Space wrap>
                {item.permissions.map((permission) => (
                  <Tag key={permission} color="blue">
                    {permission}
                  </Tag>
                ))}
              </Space>
            </Descriptions.Item>
          </Descriptions>
        </List.Item>
      )}
    />
  </Card>
);

export default RolePage;