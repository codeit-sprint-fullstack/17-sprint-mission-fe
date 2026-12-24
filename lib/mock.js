const LAPTOP_IMAGE = '/images/laptop.svg';

const hoursAgo = (hours) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

export const articlesMockData = [
  {
    id: 1,
    title: '맥북 16인치 16기가 1테라 정도 사양이면 얼마에 팔아야하나요?',
    content: '맥북 16인치 16기가 1테라 정도 사양이면 얼마에 팔아야하나요?',
    image: LAPTOP_IMAGE,
    likeCount: 12840,
    createdAt: '2024-04-16T03:00:00.000Z',
    updatedAt: '2024-04-16T03:00:00.000Z',
    writer: { id: 1, nickname: '총명한판다' },
  },
  {
    id: 2,
    title: '맥북 프로 14인치 M3, 구매한 지 1년 됐는데 시세가 어떻게 되나요?',
    content: '박스와 충전기는 모두 있고 배터리 사이클은 90회입니다.',
    image: LAPTOP_IMAGE,
    likeCount: 10512,
    createdAt: '2024-04-15T03:00:00.000Z',
    updatedAt: '2024-04-15T03:00:00.000Z',
    writer: { id: 2, nickname: '똑똑한판다' },
  },
  {
    id: 3,
    title: 'LG 그램 17인치 중고로 사도 괜찮을까요?',
    content: '2년 된 제품인데 가격이 괜찮아서 고민 중입니다.',
    image: LAPTOP_IMAGE,
    likeCount: 10007,
    createdAt: '2024-04-14T03:00:00.000Z',
    updatedAt: '2024-04-14T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
  {
    id: 4,
    title: '중고 거래할 때 택배비는 보통 누가 부담하나요?',
    content: '판매자 부담인지 구매자 부담인지 매번 헷갈립니다.',
    image: null,
    likeCount: 123,
    createdAt: '2024-04-12T03:00:00.000Z',
    updatedAt: '2024-04-12T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
  {
    id: 5,
    title: '아이패드 에어 5세대 직거래 시세가 궁금합니다',
    content: '64기가 와이파이 모델이고 생활 기스만 조금 있습니다.',
    image: null,
    likeCount: 87,
    createdAt: '2024-04-10T03:00:00.000Z',
    updatedAt: '2024-04-10T03:00:00.000Z',
    writer: { id: 2, nickname: '똑똑한판다' },
  },
  {
    id: 6,
    title: '노트북 살 때 배터리 사이클은 몇 회까지 괜찮을까요?',
    content: '중고 노트북을 처음 사 봐서 기준을 잘 모르겠습니다.',
    image: LAPTOP_IMAGE,
    likeCount: 45,
    createdAt: '2024-04-08T03:00:00.000Z',
    updatedAt: '2024-04-08T03:00:00.000Z',
    writer: { id: 1, nickname: '총명한판다' },
  },
  {
    id: 7,
    title: '직거래 장소는 보통 어디로 잡으시나요?',
    content: '지하철역 개찰구 앞이 제일 무난한 것 같은데 다른 분들은 어떠신가요?',
    image: null,
    likeCount: 9,
    createdAt: '2024-04-05T03:00:00.000Z',
    updatedAt: '2024-04-05T03:00:00.000Z',
    writer: { id: 3, nickname: '느긋한판다' },
  },
];

export const articleCommentsMockData = {
  1: [
    {
      id: 1,
      content: '혹시 사용기간이 어떻게 되실까요?',
      createdAt: hoursAgo(1),
      updatedAt: hoursAgo(1),
      writer: { id: 2, nickname: '똑똑한판다', image: null },
    },
    {
      id: 2,
      content: '배터리 사이클도 알려 주시면 가격 잡기 쉬울 것 같아요.',
      createdAt: hoursAgo(3),
      updatedAt: hoursAgo(3),
      writer: { id: 2, nickname: '똑똑한판다', image: null },
    },
    {
      id: 3,
      content: '박스랑 충전기도 같이 주시나요?',
      createdAt: hoursAgo(26),
      updatedAt: hoursAgo(26),
      writer: { id: 3, nickname: '느긋한판다', image: null },
    },
  ],
};
