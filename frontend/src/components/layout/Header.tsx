import { Button } from 'antd';
import { Link, NavLink } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout } from '../../store/slices/auth_slice';
import { toggleThemeMode } from '../../store/slices/ui_slice';

const OWNER_EMAIL = '1759277918@qq.com';

const baseNavItems = [
  { label: '首页', path: '/' },
  { label: '作品集', path: '/portfolio' },
  { label: '技术文章', path: '/blog' }
];

export function Header() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const owner = useAppSelector((state) => state.site.owner);
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const ownerName = owner?.username ?? '个人博主';
  const isOwner = user?.email === OWNER_EMAIL;
  const navItems = [
    ...baseNavItems,
    { label: `关于${ownerName}`, path: '/about' },
    { label: `联系${ownerName}`, path: '/contact' }
  ];

  return (
    <header className="sticky top-4 z-10 mx-auto w-[calc(100%-32px)] max-w-7xl rounded-full border border-white/70 bg-white/70 shadow-[0_18px_50px_rgba(49,87,246,0.13)] backdrop-blur-xl dark-shell">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3 text-lg font-black text-title">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#5B7CFF] to-[#FF7AC8] text-white shadow-lg">{ownerName.slice(0, 1).toUpperCase()}</span>
          <span>{ownerName}个人博客分享平台</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `rounded-full px-4 py-2 transition hover:bg-white hover:text-primary hover:shadow-md ${isActive ? 'bg-white text-primary shadow-md' : 'text-body'}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Button className="theme-toggle" onClick={() => dispatch(toggleThemeMode())}>
            {themeMode === 'light' ? '夜晚模式' : '白天模式'}
          </Button>
          {accessToken ? (
            <>
              {isOwner && <NavLink to="/dashboard" className="rounded-full px-4 py-2 text-body transition hover:bg-white hover:text-primary hover:shadow-md">Dashboard</NavLink>}
              <span className="interactive-chip text-xs">{user?.username ?? '已登录'}</span>
              <Button size="small" onClick={() => dispatch(logout())}>退出</Button>
            </>
          ) : (
            <Link to="/login"><Button type="primary" size="small">登录</Button></Link>
          )}
        </nav>
      </div>
    </header>
  );
}
