import React from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

type Props = WrapperProps<typeof ContentType>;

const iconProps: React.SVGProps<SVGSVGElement> = {
  width: 15,
  height: 15,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  style: {display: 'block', flex: '0 0 auto', opacity: 0.75},
};

const barStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.3rem 1.05rem',
  margin: '0 0 0.85rem',
  fontSize: '0.85rem',
  lineHeight: 1.4,
  color: 'var(--ifm-color-emphasis-600)',
};

const itemStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  whiteSpace: 'nowrap',
};

const numStyle: React.CSSProperties = {
  fontVariantNumeric: 'tabular-nums',
};

function IconBook() {
  return (
    <svg {...iconProps}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export default function ContentWrapper(props: Props) {
  const {frontMatter, metadata} = useDoc();

  const fm = frontMatter as Record<string, unknown>;
  const wordCount = typeof fm.wordCount === 'number' ? fm.wordCount : undefined;
  const readingTime = typeof fm.readingTime === 'string' ? fm.readingTime : undefined;
  const lastUpdatedAt = metadata.lastUpdatedAt;

  const hasMeta =
    wordCount !== undefined ||
    readingTime !== undefined ||
    lastUpdatedAt !== undefined;

  return (
    <>
      {hasMeta && (
        <div style={barStyle} aria-label="文档统计信息">
          {wordCount !== undefined && (
            <span style={itemStyle}>
              <IconBook />
              <span style={numStyle}>{wordCount.toLocaleString('zh-CN')}</span> 字
            </span>
          )}
          {readingTime !== undefined && (
            <span style={itemStyle}>
              <IconClock />
              {readingTime}
            </span>
          )}
          {lastUpdatedAt !== undefined && (
            <span style={itemStyle}>
              <IconCalendar />
              更新于{' '}
              <span style={numStyle}>
                {new Date(lastUpdatedAt).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                })}
              </span>
            </span>
          )}
        </div>
      )}
      <Content {...props} />
    </>
  );
}
