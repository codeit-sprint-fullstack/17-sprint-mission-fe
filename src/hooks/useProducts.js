'use client';

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { deleteComment, updateComment } from '@/lib/comments';
import {
  addProductFavorite,
  createProduct,
  createProductComment,
  deleteProduct,
  getProduct,
  getProductComments,
  getProducts,
  removeProductFavorite,
  updateProduct,
  uploadProductImage,
} from '@/lib/products';
import { queryKeys } from '@/lib/queryKeys';
import {
  PRODUCT_LIST_REFETCH_INTERVAL,
  STALE_TIME,
} from '@/lib/queryClient';

export const PRODUCT_PAGE_SIZE = 10;
export const BEST_PRODUCT_PAGE_SIZE = 4;
export const PRODUCT_COMMENT_PAGE_SIZE = 10;

function invalidateProductLists(queryClient) {
  queryClient.invalidateQueries({ queryKey: ['products', 'list'] });
  queryClient.invalidateQueries({ queryKey: queryKeys.products.best });
}

export function useBestProducts() {
  return useQuery({
    queryKey: queryKeys.products.best,
    queryFn: () =>
      getProducts({ page: 1, pageSize: BEST_PRODUCT_PAGE_SIZE, orderBy: 'favorite' }),
    staleTime: STALE_TIME.short,
    refetchInterval: PRODUCT_LIST_REFETCH_INTERVAL,
  });
}

export function useProducts({ page, pageSize = PRODUCT_PAGE_SIZE, orderBy = 'recent', keyword = '' }) {
  const params = { page, pageSize, orderBy, keyword };
  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => getProducts(params),
    placeholderData: keepPreviousData,
    staleTime: STALE_TIME.short,
    refetchInterval: PRODUCT_LIST_REFETCH_INTERVAL,
  });
}

export function useProduct(productId, { enabled = true } = {}) {
  return useQuery({
    queryKey: queryKeys.products.detail(productId),
    queryFn: () => getProduct(productId),
    enabled: Boolean(productId) && enabled,
    staleTime: STALE_TIME.short,
  });
}

export function useProductComments(productId, { enabled = true } = {}) {
  return useInfiniteQuery({
    queryKey: queryKeys.products.comments(productId),
    queryFn: ({ pageParam }) =>
      getProductComments(productId, { limit: PRODUCT_COMMENT_PAGE_SIZE, cursor: pageParam }),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage?.nextCursor ?? undefined,
    enabled: Boolean(productId) && enabled,
    staleTime: STALE_TIME.short,
  });
}

function useFavoriteMutation(productId, favorite) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => (favorite ? addProductFavorite(productId) : removeProductFavorite(productId)),
    onSuccess: (data) => {
      if (data && typeof data === 'object') {
        queryClient.setQueryData(queryKeys.products.detail(productId), data);
      }
      invalidateProductLists(queryClient);
    },
  });
}

export function useAddFavorite(productId) {
  return useFavoriteMutation(productId, true);
}

export function useRemoveFavorite(productId) {
  return useFavoriteMutation(productId, false);
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

export function useUpdateProduct(productId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateProduct(productId, payload),
    onSuccess: (data) => {
      if (data && typeof data === 'object') {
        queryClient.setQueryData(queryKeys.products.detail(productId), data);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (productId) => deleteProduct(productId),
    onSuccess: (_, productId) => {
      queryClient.removeQueries({ queryKey: queryKeys.products.detail(productId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
    },
  });
}

export function useUploadImage() {
  return useMutation({
    mutationFn: (file) => uploadProductImage(file),
  });
}

export function useCreateProductComment(productId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (content) => createProductComment(productId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.comments(productId) });
    },
  });
}

export function useUpdateProductComment(productId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ commentId, content }) => updateComment(commentId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.comments(productId) });
    },
  });
}

export function useDeleteProductComment(productId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId) => deleteComment(commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products.comments(productId) });
    },
  });
}
