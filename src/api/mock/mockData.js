// 백엔드 없이 화면을 확인하기 위한 예시 데이터입니다. (실제 데이터 아님)
const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

export const mockArticles = [
  { id: 1, title: '맥북 16인치 16기가 1테라 정도 사양이면 얼마에 팔아야하나요?', content: '원래 프로그래밍 용도로 쓰던 맥북을 팔려고 하는데 시세를 잘 모르겠어요. 2021년식이고 배터리 효율은 90% 정도입니다.', createdAt: daysAgo(12) },
  { id: 2, title: '판다마켓 첫 거래 후기', content: '친절한 판매자분 덕분에 기분 좋게 거래했습니다. 다음에도 이용할게요!', createdAt: daysAgo(10) },
  { id: 3, title: '직거래 장소 추천해 주세요', content: '강남역 근처에서 안전하게 거래할 만한 곳이 있을까요?', createdAt: daysAgo(9) },
  { id: 4, title: '아이패드 액정 수리비 얼마나 나오나요?', content: '떨어뜨려서 액정이 깨졌는데 수리할지 팔지 고민이에요.', createdAt: daysAgo(7) },
  { id: 5, title: '혹시 오늘 도림천 같이 산책할 분 계신가요~?', content: '날씨가 좋아서 산책하고 싶어요. 강아지 데리고 갈 예정입니다.', createdAt: daysAgo(6) },
  { id: 6, title: '중고 자전거 살 때 꼭 확인해야 할 것', content: '브레이크, 체인, 타이어 상태를 꼭 확인하세요. 프레임에 금 간 곳이 없는지도 봐야 해요.', createdAt: daysAgo(5) },
  { id: 7, title: '택배 거래 vs 직거래 뭐가 나을까요?', content: '처음 거래해 보는데 어떤 방식이 더 안전한지 궁금합니다.', createdAt: daysAgo(4) },
  { id: 8, title: '닌텐도 스위치 시세 질문', content: '구매한 지 1년 된 스위치 OLED인데 얼마 정도 받을 수 있을까요?', createdAt: daysAgo(3) },
  { id: 9, title: '이사 가면서 가구 정리합니다', content: '책상, 의자, 책장 등 정리할 예정이에요. 필요하신 분 연락 주세요.', createdAt: daysAgo(2) },
  { id: 10, title: '사기 거래 피하는 방법 공유해요', content: '너무 싼 가격, 선입금 요구, 다른 메신저로 유도하면 의심해 보세요.', createdAt: daysAgo(1) },
  { id: 11, title: '에어팟 한쪽만 잃어버렸어요', content: '한쪽만 따로 구매할 수 있는 곳이 있을까요?', createdAt: hoursAgo(5) },
  { id: 12, title: '판다마켓 앱 기능 건의합니다', content: '찜한 상품 가격이 내려가면 알림이 왔으면 좋겠어요.', createdAt: hoursAgo(2) },
];

export const mockComments = [
  { id: 1, articleId: 1, content: '200만원 정도면 적당할 것 같아요.', createdAt: daysAgo(11) },
  { id: 2, articleId: 1, content: '연식에 따라 다를 것 같아요. 배터리 사이클도 알려주세요.', createdAt: daysAgo(10) },
  { id: 3, articleId: 1, content: '혹시 사용기간이 어떻게 되실까요?', createdAt: hoursAgo(1) },
  { id: 4, articleId: 2, content: '축하드려요!', createdAt: daysAgo(9) },
  { id: 5, articleId: 12, content: '좋은 의견이네요. 저도 필요해요.', createdAt: hoursAgo(1) },
  { id: 6, productId: 1, content: '아직 판매 중인가요?', createdAt: daysAgo(2) },
];

const productNames = [
  ['아이패드 미니', 500000], ['로봇 청소기', 150000], ['원목 책상', 80000], ['무선 키보드', 45000],
  ['게이밍 마우스', 30000], ['전기 자전거', 650000], ['캠핑 의자', 25000], ['커피 머신', 120000],
  ['블루투스 스피커', 55000], ['모니터 27인치', 180000], ['에어프라이어', 60000], ['운동화 270', 70000],
];

export const mockProducts = productNames.map(([name, price], index) => ({
  id: index + 1,
  name,
  description: `${name} 판매합니다. 상태 좋아요.`,
  price,
  tags: ['중고'],
  images: [],
  favoriteCount: (index * 7) % 30,
  createdAt: daysAgo(productNames.length - index),
  updatedAt: daysAgo(productNames.length - index),
}));
