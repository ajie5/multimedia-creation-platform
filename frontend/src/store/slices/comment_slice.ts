import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { createComment, deleteComment, fetchComments } from '../../api/comments';
import { Comment } from '../../types/content';

interface CommentState {
  items: Comment[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentState = {
  items: [],
  loading: false,
  error: null
};

export const fetchCommentsThunk = createAsyncThunk(
  'comments/fetch',
  ({ targetType, targetId }: { targetType: 'article' | 'work'; targetId: number }) => fetchComments(targetType, targetId)
);

export const createCommentThunk = createAsyncThunk(
  'comments/create',
  ({ targetType, targetId, content }: { targetType: 'article' | 'work'; targetId: number; content: string }) =>
    createComment(targetType, targetId, content)
);

export const deleteCommentThunk = createAsyncThunk('comments/delete', async (id: number) => {
  await deleteComment(id);
  return id;
});

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommentsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCommentsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? '评论加载失败';
      })
      .addCase(createCommentThunk.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteCommentThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((comment) => comment.id !== action.payload);
      });
  }
});

export default commentSlice.reducer;
