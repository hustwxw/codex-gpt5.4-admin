import { history } from '@umijs/max';
import { Button, Result } from 'antd';
import { useAppIntl } from '@/locales';

const NotFoundPage = () => {
  const { t } = useAppIntl();

  return (
    <Result
      status="404"
      title="404"
      subTitle={t('page.notFound.subtitle')}
      extra={
        <Button type="primary" onClick={() => history.push('/dashboard')}>
          {t('common.actions.backHome')}
        </Button>
      }
    />
  );
};

export default NotFoundPage;
