import { Button, Form, Input, message } from "antd";
import "./index.css";
import { login } from "../interfaces/user";
import { useNavigate } from "react-router-dom";

export interface LoginUser {
  username: string;
  password: string;
}

const layout1 = {
  labelCol: { span: 4 },
  wrapperCol: { span: 20 },
};

const layout2 = {
  labelCol: { span: 0 },
  wrapperCol: { span: 24 },
};

export function Login() {
  const navigate = useNavigate();
  
  const onLogin = async (loginUser: LoginUser) => {
    try {
      const res = await login(loginUser)
      if (res.status === 201 || res.status === 200) {
        message.success("登录成功");
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('userInfo', JSON.stringify(res.data.data.user));
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      }
    } catch (e: any) {
      message.error(e.response?.data?.message || "系统繁忙，请稍后再试");
    }
  }

  return (
    <div id="login-container">
      <h1>知枢</h1>
      <Form {...layout1} onFinish={onLogin} colon={false} autoComplete="off">
        <Form.Item
          label="用户名"
          name="username"
          rules={[{ required: true, message: "请输入用户名!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: "请输入密码!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item {...layout2}>
          <div className="links">
            <a href="/register">创建账号</a>
            <a href="/update_password">忘记密码</a>
          </div>
        </Form.Item>

        <Form.Item {...layout2}>
          <Button className="btn" type="primary" htmlType="submit">
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
