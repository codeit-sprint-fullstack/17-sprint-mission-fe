import { redirect } from 'next/navigation';

// 스프린트 미션 7의 /login 경로는 /signin으로 이동한다.
export default function LoginRedirectPage() {
  redirect('/signin');
}
