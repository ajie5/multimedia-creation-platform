import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchPosts, fetchPost } from '../../api/posts';
import { PageData, QueryParams } from '../../types/api';
import { Article } from '../../types/content';

interface ArticleState {
  list: PageData<Article> | null;
  detail: Article | null;
  loading: boolean;
  error: string | null;
}

const initialState: ArticleState = {
  list: null,
  detail: null,
  loading: false,
  error: null
};

export const fetchPostsThunk = createAsyncThunk<PageData<Article>, QueryParams>('articles/list', fetchPosts);
export const fetchPostThunk = createAsyncThunk<Article, number>('articles/detail', fetchPost);

const articleSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPostsThunk.rejected, (state) => {
        state.loading = false;
        state.error = '文章加载失败';
      })
      .addCase(fetchPostThunk.fulfilled, (state, action) => {
        state.detail = action.payload;
      });
  }
});

export default articleSlice.reducer;
