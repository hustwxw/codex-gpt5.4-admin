import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Form, Input, Space, Typography } from 'antd';
import { useState } from 'react';
import LocaleSwitch from '@/components/LocaleSwitch';
import { useAppIntl } from '@/locales';
import { login } from '@/services/auth';
import styles from './index.module.less';

interface LoginFormValues {
  username: string;
  password: string;
}

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const { t } = useAppIntl();

  const handleFinish = async (values: LoginFormValues) => {
    setLoading(true);

    try {
      await login(values);
      const params = new URLSearchParams(window.location.search);
      let redirect = params.get('redirect') || '/dashboard';
      // 白名单校验：只允许站内跳转
      if (!redirect.startsWith('/')) {
        redirect = '/dashboard';
      }
      window.location.replace(redirect);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <LocaleSwitch />
      </div>

      <div className={styles.hero}>
        <div className={styles.heroPanel}>
          <Typography.Title className={styles.heroTitle}>Frame Admin</Typography.Title>
          <Typography.Paragraph className={styles.heroDesc}>{t('page.login.heroDesc')}</Typography.Paragraph>
          <Alert type="info" showIcon message={t('page.login.demoTitle')} description={t('page.login.demoDesc')} />
        </div>

        <Card variant="borderless" className={styles.loginCard}>
          <Space direction="vertical" size={20} style={{ display: 'flex' }}>
            <div>
              <Typography.Title level={3}>{t('page.login.formTitle')}</Typography.Title>
              <Typography.Text type="secondary">{t('page.login.formSubtitle')}</Typography.Text>
            </div>

            <Form<LoginFormValues>
              layout="vertical"
              initialValues={{ username: 'admin', password: '123456' }}
              onFinish={handleFinish}
            >
              <Form.Item
                label={t('page.login.username')}
                name="username"
                rules={[{ required: true, message: t('page.login.usernameRequired') }]}
              >
                <Input prefix={<UserOutlined />} placeholder={t('page.login.usernamePlaceholder')} />
              </Form.Item>
              <Form.Item
                label={t('page.login.password')}
                name="password"
                rules={[{ required: true, message: t('page.login.passwordRequired') }]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder={t('page.login.passwordPlaceholder')} />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block size="large">
                {t('page.login.submit')}
              </Button>
            </Form>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
