'use client';

import { useRef } from 'react';

export default function MarketLink({ path, className, children }) {
  const dialog = useRef(null);
  const market = process.env.NEXT_PUBLIC_MARKET_URL;
  if (market) return <a className={className} href={market + path}>{children}</a>;

  return (
    <>
      <button className={className} onClick={() => dialog.current.showModal()}>{children}</button>
      <dialog ref={dialog} aria-label={children}>
        <p>{children} 페이지는 이전 미션의 판다마켓을 연결하면 이용할 수 있어요.</p>
        <form method="dialog"><button className="button">확인</button></form>
      </dialog>
    </>
  );
}
