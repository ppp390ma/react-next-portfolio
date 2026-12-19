import Link from "next/link";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { WorkCard } from "@/components/WorkCard";
import { profile } from "@/data/profile";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const works = (await getWorks()).slice(0, 2);
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      <section className={styles.introductionSection}>
        <Container>
          <div className={styles.introductionGrid}>
            <div className={styles.introductionCopy}>
              <p className={styles.eyebrow}>PORTFOLIO / {profile.location}</p>
              <h1>{profile.name}</h1>
              <p className={styles.role}>{profile.role}</p>
              <p className={styles.introduction}>{profile.introduction}</p>
              <nav className={styles.pageLinks} aria-label="主要ページ">
                <Link className={styles.primaryLink} href="/works">
                  作品を見る
                </Link>
                <Link className={styles.secondaryLink} href="/profile">
                  プロフィールを見る
                </Link>
              </nav>
            </div>
            <div className={styles.heroVisual} aria-hidden="true">
              <div className={styles.heroFrame}>
                <span className={styles.heroIndex}>01</span>
                <span className={styles.playTag}>HELLO!</span>
                <div className={styles.heroArtwork}>
                  <div className={styles.heroWindow}>
                    <div className={styles.windowBar}>
                      <span />
                      <span />
                      <span />
                      <small>my-portfolio</small>
                    </div>
                    <div className={styles.windowContent}>
                      <span className={styles.windowEyebrow}>A LITTLE IDEA</span>
                      <span className={styles.windowTitle}>
                        MAKE
                        <br />
                        IT <em>REAL.</em>
                      </span>
                      <span className={styles.windowRule} />
                      <span className={styles.windowNote}>DESIGN IN PROGRESS</span>
                    </div>
                  </div>
                  <span className={styles.ideaSticker}>
                    IDEA
                    <br />→ WEB
                  </span>
                  <span className={styles.artworkSpark} />
                  <span className={styles.artworkOrbit} />
                </div>
                <span className={styles.heroCaption}>DESIGN / CODE</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.learningSection}>
        <Container>
          <header className={styles.learningHeader}>
            <p className={styles.sectionLabel}>WHAT I AM WORKING TOWARD</p>
            <h2>伝わるWeb制作を目指して</h2>
          </header>
          <ol className={styles.goalList}>
            {profile.learningGoals.map((goal, index) => (
              <li key={goal}>
                <span className={styles.goalIndex}>0{index + 1}</span>
                <p>{goal}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.worksSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionLabel}>SELECTED WORKS</p>
              <h2>制作したもの</h2>
            </div>
            <Link href="/works">すべての作品を見る</Link>
          </header>
          <div className={styles.contentList}>
            {works.map((work) => (
              <WorkCard key={work.id} work={work} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.postsSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionLabel}>NOTES</p>
              <h2>最近の記事</h2>
            </div>
            <Link href="/blog">すべての記事を見る</Link>
          </header>
          <div className={styles.contentList}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
