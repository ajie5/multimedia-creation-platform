import { ReactNode, useEffect } from 'react';
import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { useAppSelector } from '../store/hooks';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const isDark = themeMode === 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? '#8EA2FF' : '#5B7CFF',
          borderRadius: 18,
          colorBgContainer: isDark ? 'rgba(18, 25, 47, 0.86)' : 'rgba(255, 255, 255, 0.86)',
          colorText: isDark ? '#D9E4FF' : '#41516C',
          colorTextHeading: isDark ? '#F4F7FF' : '#14213D'
        }
      }}
    >
      {children}
    </ConfigProvider>
  );
}
