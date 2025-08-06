'use client'; // Mark as client component for Ant Design

import React from 'react';
import { Layout, Menu, Card, Typography, Button, Space, Avatar, message } from 'antd';
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  HomeOutlined,
  LogoutOutlined,
  DashboardOutlined
} from '@ant-design/icons';
import Link from 'next/link';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function DashboardPage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          style={{ flex: 1, minWidth: 0 }}
        >
          <Menu.Item key="1" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="2" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
        </Menu>
      </Header>
      <Content style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Card
          title={
            <Space>
              <Avatar size={64} icon={<UserOutlined />} src="https://placehold.co/64x64/007bff/ffffff?text=JD" /> {/* Placeholder Avatar */}
              <Title level={3} style={{ margin: 0 }}>Student Dashboard</Title>
            </Space>
          }
          style={{ width: '100%', maxWidth: 600, borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
          headStyle={{ borderBottom: '1px solid #f0f0f0', padding: '16px 24px' }}
          bodyStyle={{ padding: 24 }}
        >
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Text>
              <UserOutlined style={{ marginRight: 8 }} />
              <strong>Full Name:</strong> Felix Tjong
            </Text>
            <Text>
              <IdcardOutlined style={{ marginRight: 8 }} />
              <strong>Student ID:</strong> -
            </Text>
            <Text>
              <BookOutlined style={{ marginRight: 8 }} />
              <strong>Current Semester:</strong> 11 Grade Second Semester
            </Text>
            <Text>
              <BarChartOutlined style={{ marginRight: 8 }} />
              <strong>GPA:</strong> -
            </Text>
            <Text>
              <CheckCircleOutlined style={{ marginRight: 8 }} />
              <strong>Active Status:</strong> Active Student
            </Text>
          </Space>

          <Space style={{ marginTop: 30, width: '100%', justifyContent: 'center' }}>
            <Button type="primary" size="large">
              View Profile
            </Button>
            <Button type="default" size="large" icon={<LogoutOutlined />} >
              Log Out
            </Button>
          </Space>
        </Card>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Student Portal ©2025 Created by Gemini
      </Footer>
    </Layout>
  );
}