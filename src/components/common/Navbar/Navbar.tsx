'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './Navbar.module.css';

const navLinks: { href: string; label: string; disabled?: boolean }[] = [
  { href: '/services', label: '서비스' },
  { href: '/portfolio', label: '포트폴리오' },
  { href: '/column', label: '칼럼' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    // iOS 사파리는 body overflow 만으로 배경 스크롤이 안 막혀서 Lenis 도 같이 멈춘다
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // 로고 클릭 → 이미 홈이면 맨 위로 부드럽게 스크롤
  const handleLogoClick = (e: React.MouseEvent) => {
    setMenuOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
    <nav aria-label="주 메뉴" className={`${styles.nav} ${styles.navHome} ${styles.navLight} ${pathname !== '/' ? styles.navSub : ''} ${scrolled ? styles.navScrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={handleLogoClick} aria-label="픽셀커넥트 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.webp" alt="픽셀커넥트 로고" width={196} height={196} className={styles.logoImage} />
          PIXEL CONNECT
        </Link>

        <ul className={styles.links}>
          {navLinks.map(link => (
            <li key={link.href}>
              {link.disabled ? (
                <span className={`${styles.link} ${styles.linkDisabled}`}>
                  {link.label}
                  <span className={styles.badge}>준비 중</span>
                </span>
              ) : (
                <Link
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                  className={`${styles.link} ${pathname.startsWith(link.href) ? styles.linkActive : ''}`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <Link href="/contact" className={styles.cta}>
          문의하기
        </Link>

        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>

      {/* Mobile Menu — nav 의 backdrop-filter 가 position:fixed 의 기준(containing block)을 nav 로 바꿔
          사파리(iOS)에서 높이가 0으로 접히므로 nav 밖 형제 요소로 둔다 */}
      <div id="mobile-navigation" aria-hidden={!menuOpen} className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navLinks.filter(l => !l.disabled).map(link => (
          <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link href="/contact" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
          문의하기
        </Link>
      </div>
    </>
  );
}
