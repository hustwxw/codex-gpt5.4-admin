import { useModel } from '@umijs/max';
import { Avatar, Card, Descriptions, Space, Tag, Typography } from 'antd';
import { useAppIntl } from '@/locales';

const ProfilePage = () => {
  const { initialState } = useModel('@@initialState');
  const { t } = useAppIntl();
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
            {t('page.profile.desc')}
          </Typography.Paragraph>
          <Descriptions column={1} size="small">
            <Descriptions.Item label={t('common.fields.role')}>
              <Space wrap>
                {currentUser?.roles?.map((role) => (
                  <Tag key={role} color="gold">
                    {t(`page.users.role.${role}`)}
                  </Tag>
                ))}
              </Space>
            </Descriptions.Item>
            <Descriptions.Item label={t('common.fields.permissions')}>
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
