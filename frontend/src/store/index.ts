import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/auth_slice';
import articleReducer from './slices/article_slice';
import commentReducer from './slices/comment_slice';
import siteReducer from './slices/site_slice';
import workReducer from './slices/work_slice';
import uiReducer from './slices/ui_slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    articles: articleReducer,
    comments: commentReducer,
    site: siteReducer,
    works: workReducer,
    ui: uiReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
