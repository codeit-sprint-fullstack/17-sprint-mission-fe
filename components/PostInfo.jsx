import Image from 'next/image';

const calendar = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Seoul',
});

export function DateLabel({ value, readAt }) {
  const date = new Date(value);
  let text = calendar.format(date).replace(/\.$/, '');
  if (readAt) {
    const minutes = Math.floor((readAt - date.getTime()) / 60000);
    if (minutes < 1) text = '방금 전';
    else if (minutes < 60) text = minutes + '분 전';
    else if (minutes < 1440) text = Math.floor(minutes / 60) + '시간 전';
    else if (minutes < 10080) text = Math.floor(minutes / 1440) + '일 전';
  }
  return <time dateTime={value}>{text}</time>;
}

export function Likes({ count, small = false }) {
  return (
    <span className="likes" aria-label={'좋아요 ' + count + '개'}>
      <Image src={small ? '/images/ic_heart.svg' : '/images/ic_heart.png'} alt=""
        width={small ? 16 : 24} height={small ? 16 : 24} unoptimized />
      {count > 9999 ? '9999+' : count}
    </span>
  );
}

export function Author({ item, comment = false, size = comment ? 32 : 24 }) {
  return (
    <div className="author">
      <Image className="avatar" loading="eager" src={'/images/profile_' + size + '.png'} alt=""
        width={size} height={size} unoptimized />
      <div>
        <span>{item.writer.nickname}</span>
        <DateLabel value={item.createdAt} readAt={comment && item.readAt} />
      </div>
    </div>
  );
}
