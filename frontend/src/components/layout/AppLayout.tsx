import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';
import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingPet } from '../FloatingPet';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { profileThunk } from '../../store/slices/auth_slice';
import { siteOwnerThunk } from '../../store/slices/site_slice';

export function AppLayout() {
  const dispatch = useAppDispatch();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const user = useAppSelector((state) => state.auth.user);
  const owner = useAppSelector((state) => state.site.owner);

  useEffect(() => {
    if (!owner) {
      dispatch(siteOwnerThunk());
    }
  }, [dispatch, owner]);

  useEffect(() => {
    if (owner?.username) {
      document.title = `${owner.username}个人博客分享平台`;
    }
  }, [owner?.username]);

  useEffect(() => {
    if (accessToken && !user) {
      dispatch(profileThunk());
    }
  }, [accessToken, dispatch, user]);

  return (
    <Layout className="min-h-screen bg-page">
      <Header />
      <Layout.Content className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
        <Outlet />
      </Layout.Content>
      <Footer />
      <FloatingPet />
    </Layout>
  );
}
