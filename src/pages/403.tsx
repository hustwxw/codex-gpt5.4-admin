import { history } from '@umijs/max';
import { Button, Result } from 'antd';
import { useAppIntl } from '@/locales';

const ForbiddenPage = () => {
  const { t } = useAppIntl();

  return (
    <Result
      status="403"
      title="403"
      subTitle={t('page.forbidden.subtitle')}
      extra={
        <Button type="primary" onClick={() => history.push('/dashboard')}>
          {t('common.actions.backHome')}
        </Button>
      }
    />
  );
};

export default ForbiddenPage;
