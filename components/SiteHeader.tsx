"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteHeader.module.css";

const navigation = [
  { href: "/", label: "ホーム" },
  { href: "/profile", label: "プロフィール" },
  { href: "/works", label: "作品" },
  { href: "/blog", label: "ブログ" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          {profile.name}
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul className={styles.navigation}>
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    className={`${styles.navigationLink} ${
                      isActive ? styles.activeNavigationLink : ""
                    }`}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
