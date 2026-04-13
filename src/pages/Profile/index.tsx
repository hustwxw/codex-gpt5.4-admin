import { Avatar, Card, Descriptions, Space, Tag, Typography } from 'antd';
import { useModel } from '@umijs/max';

const ProfilePage = () => {
  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;

  return (
    <Card variant="borderless" style={{ borderRadius: 24 }}>
      <Space align="start" size={20}>
        <Avatar src={currentUser?.avatar} size={88}>
          {currentUser?.name?.slice(0, 1)}
        </Avatar>
        <div>
          <Typography.Title level={3} style={{ marginTop: 0 }}>
            {currentUser?.name}
          </Typography.Title>
          <Typography.Paragraph style={{ color: 'rgba(15, 23, 42, 0.64)' }}>
            这里是个人中心占位页，适合接入账号设置、偏好设置、密码修改等业务模块。
          </Typography.Paragraph>
          <Descriptions column={1} size="small">
            <Descriptions.Item label="角色">
              <Space wrap>
                {currentUser?.roles?.map((role) => (
                  <Tag key={role} color="gold">
                    {role}
                  </Tag>
                ))}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label="权限点">
              <Space wrap>
                {currentUser?.permissions?.map((permission) => (
                  <Tag key={permission} color="blue">
                    {permission}
                  </Tag>
                ))}
              </Space>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Space>
    </Card>
  );
};

export default ProfilePage;