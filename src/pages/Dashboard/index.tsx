import { ArrowUpOutlined, TeamOutlined } from '@ant-design/icons';
import { Card, Col, List, Progress, Row, Space, Statistic, Tag, Typography } from 'antd';
import { useAppIntl } from '@/locales';

const DashboardPage = () => {
  const { t } = useAppIntl();

  const todoList = [
    t('page.dashboard.todo1'),
    t('page.dashboard.todo2'),
    t('page.dashboard.todo3'),
  ];

  return (
    <Space direction="vertical" size={20} style={{ display: 'flex' }}>
      <Card variant="borderless" style={{ borderRadius: 24 }}>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          {t('page.dashboard.heroTitle')}
        </Typography.Title>
        <Typography.Paragraph style={{ marginBottom: 0, color: 'rgba(15, 23, 42, 0.64)' }}>
          {t('page.dashboard.heroDesc')}
        </Typography.Paragraph>
      </Card>

      <Row gutter={[20, 20]}>
        <Col xs={24} md={8}>
          <Card variant="borderless" style={{ borderRadius: 24 }}>
            <Statistic title={t('page.dashboard.onlineUsers')} value={128} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card variant="borderless" style={{ borderRadius: 24 }}>
            <Statistic
              title={t('page.dashboard.conversionRate')}
              value={24.6}
              precision={1}
              suffix="%"
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card variant="borderless" style={{ borderRadius: 24 }}>
            <Statistic title={t('page.dashboard.systemHealth')} value={99.2} precision={1} suffix="%" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={16}>
          <Card
            variant="borderless"
            title={t('page.dashboard.todoTitle')}
            extra={<Tag color="blue">Starter</Tag>}
            style={{ borderRadius: 24 }}
          >
            <List
              dataSource={todoList}
              renderItem={(item, index) => (
                <List.Item>
                  <Space>
                    <Tag color={index === 0 ? 'processing' : 'default'}>0{index + 1}</Tag>
                    <span>{item}</span>
                  </Space>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card variant="borderless" title={t('page.dashboard.progressTitle')} style={{ borderRadius: 24 }}>
            <Space direction="vertical" size={18} style={{ display: 'flex' }}>
              <div>
                <Typography.Text>{t('page.dashboard.progressFramework')}</Typography.Text>
                <Progress percent={100} />
              </div>
              <div>
                <Typography.Text>{t('page.dashboard.progressPermission')}</Typography.Text>
                <Progress percent={80} strokeColor="#2563eb" />
              </div>
              <div>
                <Typography.Text>{t('page.dashboard.progressBusiness')}</Typography.Text>
                <Progress percent={35} strokeColor="#0ea5e9" />
              </div>
            </Space>
          </Card>
        </Col>
      </Row>
    </Space>
  );
};

export default DashboardPage;
