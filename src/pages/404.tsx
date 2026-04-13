import { Button, Result } from 'antd';
import { history } from '@umijs/max';

const NotFoundPage = () => (
  <Result
    status="404"
    title="404"
    subTitle="页面不存在或路由尚未接入。"
    extra={
      <Button type="primary" onClick={() => history.push('/dashboard')}>
        返回首页
      </Button>
    }
  />
);

export default NotFoundPage;