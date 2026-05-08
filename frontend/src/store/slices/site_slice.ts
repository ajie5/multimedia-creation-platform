import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchSiteOwner } from '../../api/auth';
import { User } from '../../types/auth';

interface SiteState {
  owner: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: SiteState = {
  owner: null,
  loading: false,
  error: null
};

export const siteOwnerThunk = createAsyncThunk<User>('site/owner', fetchSiteOwner);

const siteSlice = createSlice({
  name: 'site',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(siteOwnerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(siteOwnerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.owner = action.payload;
      })
      .addCase(siteOwnerThunk.rejected, (state) => {
        state.loading = false;
        state.error = '站点主人信息加载失败';
      });
  }
});

export default siteSlice.reducer;
