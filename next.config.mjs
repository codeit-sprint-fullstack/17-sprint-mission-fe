/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // styled-components 를 서버 렌더링과 함께 쓰기 위한 설정
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
