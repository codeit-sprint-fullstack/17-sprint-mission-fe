import api, { cleanParams } from './api';

export function getProducts({ page = 1, pageSize = 10, orderBy = 'recent', keyword } = {}) {
  return api.get('/products', {
    params: cleanParams({
      page,
      pageSize,
      orderBy,
      keyword: keyword && keyword.trim() ? keyword.trim() : undefined,
    }),
  });
}

export function getProduct(productId) {
  return api.get(`/products/${productId}`);
}

export function createProduct({ name, description, price, tags, images }) {
  return api.post('/products', { name, description, price, tags, images });
}

export function updateProduct(productId, { name, description, price, tags, images }) {
  return api.patch(`/products/${productId}`, { name, description, price, tags, images });
}

export function deleteProduct(productId) {
  return api.delete(`/products/${productId}`);
}

export function addProductFavorite(productId) {
  return api.post(`/products/${productId}/favorite`);
}

export function removeProductFavorite(productId) {
  return api.delete(`/products/${productId}/favorite`);
}

export function getProductComments(productId, { limit = 10, cursor } = {}) {
  return api.get(`/products/${productId}/comments`, {
    params: cleanParams({ limit, cursor }),
  });
}

export function createProductComment(productId, content) {
  return api.post(`/products/${productId}/comments`, { content });
}

export function uploadProductImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  return api.post('/images/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
}
