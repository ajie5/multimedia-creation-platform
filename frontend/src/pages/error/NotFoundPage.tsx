import { Link } from 'react-router-dom';
import { Button, Result } from 'antd';

export function NotFoundPage() {
  return (
    <Result
      status="404"
      title="页面未找到"
      subTitle="你访问的页面不存在或已被移动。"
      extra={<Link to="/"><Button type="primary">返回首页</Button></Link>}
    />
  );
}
