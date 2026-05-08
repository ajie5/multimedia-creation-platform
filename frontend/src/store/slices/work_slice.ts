import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchWork, fetchWorks } from '../../api/works';
import { PageData, QueryParams } from '../../types/api';
import { Work } from '../../types/content';

interface WorkState {
  list: PageData<Work> | null;
  detail: Work | null;
  loading: boolean;
  error: string | null;
}

const initialState: WorkState = {
  list: null,
  detail: null,
  loading: false,
  error: null
};

export const fetchWorksThunk = createAsyncThunk<PageData<Work>, QueryParams>('works/list', fetchWorks);
export const fetchWorkThunk = createAsyncThunk<Work, number>('works/detail', fetchWork);

const workSlice = createSlice({
  name: 'works',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorksThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorksThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchWorksThunk.rejected, (state) => {
        state.loading = false;
        state.error = '作品加载失败';
      })
      .addCase(fetchWorkThunk.fulfilled, (state, action) => {
        state.detail = action.payload;
      });
  }
});

export default workSlice.reducer;
