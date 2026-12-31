import React from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import ReadingTimeStats from '../../ReadingTimeStats'; // 引入新组件

type Props = WrapperProps<typeof ContentType>;

export default function ContentWrapper(props: Props) {
  const {frontMatter, metadata} = useDoc();
  const fm = frontMatter as Record<string, unknown>;

  return (
    <>
      <ReadingTimeStats
        wordCount={typeof fm.wordCount === 'number' ? fm.wordCount : undefined}
        readingTime={typeof fm.readingTime === 'string' ? fm.readingTime : undefined}
        lastUpdatedAt={metadata.lastUpdatedAt}
      />
      <Content {...props} />
    </>
  );
}