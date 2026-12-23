import Image from 'next/image'
import Link from 'next/link'
import logo from '@/assets/logo.png'
import logoMobile from '@/assets/logo-mobile.png'

function Logo({ className }) {
  return (
    <Link href="/" className={className}>
      <picture>
        <source media="(max-width: 743px)" srcSet={logoMobile.src} />
        <Image src={logo} alt="판다마켓" />
      </picture>
    </Link>
  )
}

export default Logo
