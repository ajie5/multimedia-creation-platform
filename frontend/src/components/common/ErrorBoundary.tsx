import { Component, ErrorInfo, ReactNode } from 'react';
import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center p-8">
          <Result
            status="error"
            title="页面出现错误"
            subTitle={this.state.error?.message ?? '未知错误'}
            extra={[
              <Button key="home">
                <Link to="/">返回首页</Link>
              </Button>,
              <Button key="retry" type="primary" onClick={() => this.setState({ hasError: false, error: null })}>
                重试
              </Button>
            ]}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
