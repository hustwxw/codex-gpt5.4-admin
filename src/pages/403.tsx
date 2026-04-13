import { Button, Result } from 'antd';
import { history } from '@umijs/max';

const ForbiddenPage = () => (
  <Result
    status="403"
    title="403"
    subTitle="当前账号没有访问该页面的权限。"
    extra={
      <Button type="primary" onClick={() => history.push('/dashboard')}>
        返回首页
      </Button>
    }
  />
);

export default ForbiddenPage;