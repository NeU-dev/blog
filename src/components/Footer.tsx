import React from 'react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__intro">
            <a href="/" className="brand">NeU</a>
            <p>Yuka Kamikawa — AI Research &amp; Product Development</p>
          </div>
          <nav className="site-footer__nav" aria-label="フッターメニュー">
            <a href="/#works">取り組み</a>
            <a href="/#skills">技術領域</a>
            <a href="/#career">経歴</a>
            <a href="/#future">今後取り組みたいこと</a>
            <a href="mailto:yukak367@gmail.com">メールを送る</a>
            <button type="button" data-open-game>ブロック崩しで遊ぶ</button>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} NeU</p>
          <a href="#top">ページの先頭へ</a>
        </div>
      </div>
    </footer>
  );
}
