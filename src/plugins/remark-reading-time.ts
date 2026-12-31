import type {Plugin} from 'unified';
import type {Root} from 'mdast';
import {visit} from 'unist-util-visit';

export interface ReadingTimeOptions {
  /** 计入代码块与行内代码，默认 true */
  includeCode?: boolean;
  /** 计入块级与行内公式，默认 true */
  includeMath?: boolean;
  /** 中文阅读速度（字/分钟），默认 300 */
  cjkPerMinute?: number;
  /** 英文阅读速度（词/分钟），默认 200 */
  wordsPerMinute?: number;
  /** 代码阅读速度（标识符/分钟），默认 120 */
  codePerMinute?: number;
  /** 公式阅读速度（符号/分钟），默认 80 */
  mathPerMinute?: number;
}

const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/g;
const HAS_ALNUM = /[A-Za-z0-9]/;
const TOKEN = /[A-Za-z0-9_]+/g;

/** 散文：中文按字，其余按空格分词 */
function countProse(text: string) {
  const cjk = (text.match(CJK) ?? []).length;
  const words = text
    .replace(CJK, ' ')
    .split(/\s+/)
    .filter((w) => HAS_ALNUM.test(w)).length;
  return {cjk, words};
}

/** 代码 / LaTeX：按标识符与数字切分，忽略标点与运算符 */
function countTokens(text: string) {
  const cjk = (text.match(CJK) ?? []).length; // 中文注释同样计入
  const words = (text.replace(CJK, ' ').match(TOKEN) ?? []).length;
  return {cjk, words};
}

const rate = (n: number) => Math.max(1, n);

const remarkReadingTime: Plugin<[ReadingTimeOptions?], Root> =
  (options = {}) =>
  (tree, file) => {
    const {
      includeCode = false,
      includeMath = true,
      cjkPerMinute = 300,
      wordsPerMinute = 200,
      codePerMinute = 120,
      mathPerMinute = 80,
    } = options;

    let prose = '';
    let code = '';
    let math = '';

    visit(tree, (node) => {
      const value = (node as {value?: unknown}).value;
      if (typeof value !== 'string' || value.length === 0) {
        return;
      }
      switch (node.type) {
        case 'text':
          prose += `${value} `;
          break;
        case 'code':
        case 'inlineCode':
          if (includeCode) code += `${value}\n`;
          break;
        case 'math':
        case 'inlineMath':
          if (includeMath) math += `${value} `;
          break;
        default:
          break;
      }
    });

    const p = countProse(prose);
    const c = countTokens(code);
    const m = countTokens(math);

    const proseCount = p.cjk + p.words;
    const codeCount = c.cjk + c.words;
    const mathCount = m.cjk + m.words;
    const wordCount = proseCount + codeCount + mathCount;

    const minutes = Math.max(
      1,
      Math.ceil(
        p.cjk / rate(cjkPerMinute) +
          p.words / rate(wordsPerMinute) +
          codeCount / rate(codePerMinute) +
          mathCount / rate(mathPerMinute),
      ),
    );

    const data = file.data as {frontMatter?: Record<string, unknown>};
    data.frontMatter ??= {};
    data.frontMatter.wordCount = wordCount;
    data.frontMatter.readingTime = `约 ${minutes} 分钟`;
    data.frontMatter.readingMinutes = minutes;
    data.frontMatter.proseCount = proseCount;
    data.frontMatter.codeCount = codeCount;
    data.frontMatter.mathCount = mathCount;
  };

export default remarkReadingTime;