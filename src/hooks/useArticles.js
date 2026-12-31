'use client';

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  createArticle,
  createArticleComment,
  deleteArticle,
  getArticle,
  getArticleComments,
  getArticles,
  updateArticle,
} from '@/lib/articles';
import { deleteComment, updateComment } from '@/lib/comments';
import { queryKeys } from '@/lib/queryKeys';
import { STALE_TIME } from '@/lib/queryClient';

export const ARTICLE_PAGE_SIZE = 10;
export const BEST_ARTICLE_PAGE_SIZE = 3;
export const COMMENT_PAGE_SIZE = 10;

export function useBestArticles() {
  return useQuery({
    queryKey: queryKeys.articles.best,
    queryFn: () => getArticles({ page: 1, pageSize: BEST_ARTICLE_PAGE_SIZE, orderBy: 'recent' }),
    staleTime: STALE_TIME.default,
  });
}

export function useArticles({ page, pageSize = ARTICLE_PAGE_SIZE, orderBy = 'recent', keyword = '' }) {
  const params = { page, pageSize, orderBy, keyword };
  return useQuery({
    queryKey: queryKeys.articles.list(params),
    queryFn: () => getArticles(params),
    placeholderData: keepPreviousData,
    staleTime: STALE_TIME.short,
  });
}

export function useArticle(articleId) {
  return useQuery({
    queryKey: queryKeys.articles.detail(articleId),
    queryFn: () => getArticle(articleId),
    enabled: Boolean(articleId),
    staleTime: STALE_TIME.short,
  });
}

export function useArticleComments(articleId) {
  return useInfiniteQuery({
    queryKey: queryKeys.articles.comments(articleId),
    queryFn: ({ pageParam }) =>
      getArticleComments(articleId, { limit: COMMENT_PAGE_SIZE, cursor: pageParam }),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage?.nextCursor ?? undefined,
    enabled: Boolean(articleId),
    staleTime: STALE_TIME.short,
  });
}

export function useCreateArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createArticle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all });
    },
  });
}

export function useUpdateArticle(articleId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateArticle(articleId, payload),
    onSuccess: (data) => {
      if (data && data.id !== undefined) {
        queryClient.setQueryData(queryKeys.articles.detail(articleId), data);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all });
    },
  });
}

export function useDeleteArticle(articleId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteArticle(articleId),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.articles.detail(articleId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.all });
    },
  });
}

export function useCreateArticleComment(articleId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (content) => createArticleComment(articleId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.comments(articleId) });
    },
  });
}

export function useUpdateArticleComment(articleId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ commentId, content }) => updateComment(commentId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.comments(articleId) });
    },
  });
}

export function useDeleteArticleComment(articleId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId) => deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.articles.comments(articleId) });
    },
  });
}
