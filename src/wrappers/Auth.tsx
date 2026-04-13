import { history, useModel } from '@umijs/max';
import { Spin } from 'antd';
import { useEffect } from 'react';
import type { PropsWithChildren } from 'react';

const Auth = ({ children }: PropsWithChildren) => {
  const { initialState, loading } = useModel('@@initialState');

  useEffect(() => {
    if (!loading && !initialState?.currentUser) {
      const redirect = encodeURIComponent(window.location.pathname);
      history.replace(`/login?redirect=${redirect}`);
    }
  }, [initialState?.currentUser, loading]);

  if (loading) {
    return (
      <div
        style={{
          display: 'grid',
          placeItems: 'center',
          minHeight: '100vh',
          background: '#f3f6fb',
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!initialState?.currentUser) {
    return null;
  }

  return <>{children}</>;
};

export default Auth;