import React from 'react';
import Header from '@theme-original/BlogPostItem/Header';
import type HeaderType from '@theme/BlogPostItem/Header';
import type {WrapperProps} from '@docusaurus/types';
// 【新增】引入 useBlogPost hook
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import ReadingTimeStats from '../../ReadingTimeStats';

type Props = WrapperProps<typeof HeaderType>;

export default function HeaderWrapper(props: Props): JSX.Element {
  // 【修正】通过 hook 获取 metadata，而不是从 props 中解构
  const {metadata, isBlogPostPage} = useBlogPost();
  const fm = metadata.frontMatter as Record<string, unknown>;

  // 可选：如果你只想在“文章详情页”显示统计，不想在“博客列表页”显示，可以加上 isBlogPostPage 判断
  // if (!isBlogPostPage) return <Header {...props} />;

  return (
    <>
      {/* 渲染原始的博客 Header（包含标题、作者、标签、默认日期） */}
      <Header {...props} />
      
      {/* 在 Header 下方追加字数、阅读时间和发布时间 */}
      <ReadingTimeStats
        wordCount={typeof fm.wordCount === 'number' ? fm.wordCount : undefined}
        readingTime={typeof fm.readingTime === 'string' ? fm.readingTime : undefined}
        date={metadata.date} // 博客的发布时间对象
      />
    </>
  );
}