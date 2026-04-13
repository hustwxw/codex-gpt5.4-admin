import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Form, Input, Space, Typography } from 'antd';
import { useState } from 'react';
import { login } from '@/services/auth';
import styles from './index.module.less';

interface LoginFormValues {
  username: string;
  password: string;
}

const LoginPage = () => {
  const [loading, setLoading] = useState(false);

  const handleFinish = async (values: LoginFormValues) => {
    setLoading(true);

    try {
      await login(values);
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect') || '/dashboard';
      window.location.replace(redirect);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroPanel}>
          <Typography.Title className={styles.heroTitle}>Frame Admin</Typography.Title>
          <Typography.Paragraph className={styles.heroDesc}>
            一个直接面向业务接入的后台管理骨架，默认支持多标签页、菜单权限、请求拦截和 dva 状态层。
          </Typography.Paragraph>
          <Alert type="info" showIcon title="演示账号" description="admin / 任意密码，editor / 任意密码" />
        </div>

        <Card variant="borderless" className={styles.loginCard}>
          <Space orientation="vertical" size={20} style={{ display: 'flex' }}>
            <div>
              <Typography.Title level={3}>登录系统</Typography.Title>
              <Typography.Text type="secondary">输入演示账号后进入后台首页。</Typography.Text>
            </div>

            <Form<LoginFormValues>
              layout="vertical"
              initialValues={{ username: 'admin', password: '123456' }}
              onFinish={handleFinish}
            >
              <Form.Item label="账号" name="username" rules={[{ required: true, message: '请输入账号' }]}>
                <Input prefix={<UserOutlined />} placeholder="请输入账号" />
              </Form.Item>
              <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入密码' }]}>
                <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block size="large">
                登录
              </Button>
            </Form>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;