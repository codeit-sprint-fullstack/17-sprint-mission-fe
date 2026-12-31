export const queryKeys = {
  me: ['user', 'me'],
  articles: {
    all: ['articles'],
    best: ['articles', 'best'],
    list: (params) => ['articles', 'list', params],
    detail: (articleId) => ['articles', 'detail', String(articleId)],
    comments: (articleId) => ['articles', String(articleId), 'comments'],
  },
  products: {
    all: ['products'],
    best: ['products', 'best'],
    list: (params) => ['products', 'list', params],
    detail: (productId) => ['products', 'detail', String(productId)],
    comments: (productId) => ['products', String(productId), 'comments'],
  },
};
