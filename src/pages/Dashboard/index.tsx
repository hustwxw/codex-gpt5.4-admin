import { ArrowUpOutlined, TeamOutlined } from '@ant-design/icons';
import { Card, Col, List, Progress, Row, Space, Statistic, Tag, Typography } from 'antd';

const todoList = [
  '补齐用户管理与角色管理 API',
  '接入真实登录与菜单权限',
  '根据业务页面启用 keep-alive 策略',
];

const DashboardPage = () => (
  <Space direction="vertical" size={20} style={{ display: 'flex' }}>
    <Card variant="borderless" style={{ borderRadius: 24 }}>
      <Typography.Title level={3} style={{ marginTop: 0 }}>
        多标签页后台框架已就绪
      </Typography.Title>
      <Typography.Paragraph style={{ marginBottom: 0, color: 'rgba(15, 23, 42, 0.64)' }}>
        当前骨架已接入菜单、标签页、权限、dva、请求拦截和示例页面。下一步直接替换为你的业务模块即可。
      </Typography.Paragraph>
    </Card>

    <Row gutter={[20, 20]}>
      <Col xs={24} md={8}>
        <Card variant="borderless" style={{ borderRadius: 24 }}>
          <Statistic title="在线用户" value={128} prefix={<TeamOutlined />} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card variant="borderless" style={{ borderRadius: 24 }}>
          <Statistic title="转化率" value={24.6} precision={1} suffix="%" prefix={<ArrowUpOutlined />} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card variant="borderless" style={{ borderRadius: 24 }}>
          <Statistic title="系统健康度" value={99.2} precision={1} suffix="%" />
        </Card>
      </Col>
    </Row>

    <Row gutter={[20, 20]}>
      <Col xs={24} lg={16}>
        <Card
          variant="borderless"
          title="实施清单"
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
        <Card variant="borderless" title="交付进度" style={{ borderRadius: 24 }}>
          <Space orientation="vertical" size={18} style={{ display: 'flex' }}>
            <div>
              <Typography.Text>框架搭建</Typography.Text>
              <Progress percent={100} />
            </div>
            <div>
              <Typography.Text>权限接入</Typography.Text>
              <Progress percent={80} strokeColor="#2563eb" />
            </div>
            <div>
              <Typography.Text>业务模块接入</Typography.Text>
              <Progress percent={35} strokeColor="#0ea5e9" />
            </div>
          </Space>
        </Card>
      </Col>
    </Row>
  </Space>
);

export default DashboardPage;