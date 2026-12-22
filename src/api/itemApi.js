// 중고마켓(상품) API
// USE_MOCK 이면 목데이터(mockDb), 아니면 실제 백엔드에 요청합니다.
import { USE_MOCK, request, toQuery } from './client';
import * as mock from './mock/mockDb';

// 상품 목록: { count, data }. 파라미터 이름은 백엔드와 같은 skip / take / orderBy / word 입니다.
export function getProducts({ skip = 0, take = 10, orderBy, word } = {}) {
  if (USE_MOCK) return mock.listProducts({ skip, take, orderBy, word });
  return request(`/products?${toQuery({ skip, take, orderBy, word })}`);
}

export function addProduct(productData) {
  if (USE_MOCK) return mock.createProduct(productData);
  return request('/products', { method: 'POST', body: productData });
}
