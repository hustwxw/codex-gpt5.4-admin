import { Button, Card, Descriptions, List, Space, Tag } from 'antd';
import { useAppIntl } from '@/locales';

const RolePage = () => {
  const { t } = useAppIntl();

  const roleList = [
    {
      id: 'admin',
      name: t('page.users.role.admin'),
      desc: t('page.role.adminDesc'),
      permissions: ['system:view', 'user:view', 'role:view'],
    },
    {
      id: 'editor',
      name: t('page.users.role.editor'),
      desc: t('page.role.editorDesc'),
      permissions: ['user:view'],
    },
    {
      id: 'auditor',
      name: t('page.users.role.auditor'),
      desc: t('page.role.auditorDesc'),
      permissions: ['audit:view'],
    },
  ];

  return (
    <Card
      variant="borderless"
      title={t('menu.system.role')}
      extra={
        <Space>
          <Button>{t('page.role.permissionMatrix')}</Button>
          <Button type="primary">{t('page.role.create')}</Button>
        </Space>
      }
      style={{ borderRadius: 24 }}
    >
      <List
        dataSource={roleList}
        renderItem={(item) => (
          <List.Item key={item.id}>
            <Descriptions title={item.name} column={1} size="small">
              <Descriptions.Item label={t('common.fields.description')}>{item.desc}</Descriptions.Item>
              <Descriptions.Item label={t('common.fields.permissions')}>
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
};

export default RolePage;
