import { apiFetch } from "@/lib/api-client";

export interface PostSummary {
  id: string;
  title: string;
  contentPreview: string;
  commentCount: number;
  authorNickname: string;
  createdAt: string;
}

export interface PostDetail extends PostSummary {
  content: string;
  comments?: CommentItem[];
}

export interface CommentItem {
  id: string;
  content: string;
  authorNickname: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export interface CreatePostPayload {
  title: string;
  content: string;
}

export type UpdatePostPayload = CreatePostPayload;

export interface CreateCommentPayload {
  content: string;
}

export const fetchPosts = (params?: { page?: number; limit?: number }) => {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", params.page.toString());
  if (params?.limit) search.set("limit", params.limit.toString());

  return apiFetch<PaginatedResponse<PostSummary>>(
    `/posts${search.size ? `?${search.toString()}` : ""}`,
    { method: "GET" },
  );
};

export const fetchPostDetail = (postId: string) =>
  apiFetch<PostDetail>(`/posts/${postId}`, { method: "GET" });

export const createPost = (payload: CreatePostPayload) =>
  apiFetch<PostDetail>("/posts", {
    method: "POST",
    json: payload,
  });

export const updatePost = (postId: string, payload: UpdatePostPayload) =>
  apiFetch<PostDetail>(`/posts/${postId}`, {
    method: "PATCH",
    json: payload,
  });

export const deletePost = (postId: string) =>
  apiFetch<void>(`/posts/${postId}`, {
    method: "DELETE",
  });

export const createComment = (postId: string, payload: CreateCommentPayload) =>
  apiFetch<CommentItem>(`/posts/${postId}/comments`, {
    method: "POST",
    json: payload,
  });

export const fetchComments = (postId: string) =>
  apiFetch<CommentItem[]>(`/posts/${postId}/comments`, { method: "GET" });

