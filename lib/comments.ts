import { apiFetch } from "@/lib/api-client";
import type { CommentItem } from "@/lib/posts";

export interface UpdateCommentPayload {
  content: string;
}

export const updateComment = (
  commentId: string,
  payload: UpdateCommentPayload,
) =>
  apiFetch<CommentItem>(`/comments/${commentId}`, {
    method: "PATCH",
    json: payload,
  });

export const deleteComment = (commentId: string) =>
  apiFetch<void>(`/comments/${commentId}`, {
    method: "DELETE",
  });

