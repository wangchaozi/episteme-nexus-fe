import React, { useEffect, useState } from "react";
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  // TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Avatar, Layout, Menu, theme } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";

const { Header, Content, Footer, Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  path?: string
): MenuItem {
  return {
    key,
    icon,
    label,
    path
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem("我的知识库", "1", <PieChartOutlined />, "/home/knowledge"),
  getItem("最近动态", "2", <DesktopOutlined />, "/home/activity"),
  getItem("收藏内容", "3", <UserOutlined />, "/home/collections"),
  // getItem("考试中心", "4", <TeamOutlined />),
  getItem("设置", "5", <FileOutlined />, "/home/settings"),
];

export function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const userInfoStr = localStorage.getItem("userInfo");
    const userInfo = userInfoStr ? JSON.parse(userInfoStr) : "";
    setUsername(userInfo.username);
  }, []);

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    const selectedItem = items.find((item): item is MenuItem => item?.key === e.key);
    if (selectedItem && 'path' in selectedItem) {
      navigate(selectedItem.path as string);
    }
  };

  const getSelectedKey = (): string => {
    const currentPath = location.pathname;
    const matchedItem = items.find(item => item && 'path' in item && item.path === currentPath);
    return matchedItem?.key?.toString() || items[0]?.key?.toString() || '1';
  };

  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        theme="light"
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div
          style={{
            padding: "20px 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Avatar
            size={collapsed ? 32 : 48}
            style={{
              backgroundColor: "#f5f5f5",
              border: "1px solid #e8e8e8",
            }}
          />
          {!collapsed && (
            <span
              style={{
                marginLeft: 12,
                color: "black",
                fontWeight: 500,
              }}
            >
              {username}
            </span>
          )}
        </div>
        <Menu
          theme="light"
          mode="inline"
          items={items}
          onClick={handleMenuClick}
          selectedKeys={[getSelectedKey()]}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: "0 16px" }}>
          <div
            style={{
              padding: 24,
              minHeight: 720,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet></Outlet>
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}></Footer>
      </Layout>
    </Layout>
  );
}

export default Home;
