/** @type {import('next').NextConfig} */
const nextConfig = {
  // styled-components 를 서버 렌더링과 함께 쓰기 위한 설정 (기존 중고마켓·상품등록 페이지)
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
