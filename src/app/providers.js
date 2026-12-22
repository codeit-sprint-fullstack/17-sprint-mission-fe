'use client';

// styled-components 에서 props.theme 으로 색상/미디어쿼리를 쓰기 위한 ThemeProvider
import { ThemeProvider } from 'styled-components';
import theme from '@/styles/theme';

export default function Providers({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
