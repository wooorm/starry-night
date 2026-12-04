// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/wgsl-analyzer/wgsl-analyzer>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.wgsl'],
  extensions: ['.wesl'],
  names: ['wesl'],
  patterns: [
    {include: '#documentation_comment'},
    {include: '#keywords'},
    {include: 'source.wgsl'}
  ],
  repository: {
    documentation_comment: {
      match: '\\s*///.*',
      name: 'comment.line.documentation.wgsl'
    },
    keywords: {
      patterns: [
        {match: '\\b(import)\\b', name: 'keyword.control.import.wesl'},
        {match: '\\b(package|super|as)\\b', name: 'keyword.control.wesl'},
        {match: '\\b(public|private)\\b', name: 'storage.modifier.wesl'},
        {match: '::', name: 'keyword.operator.module.wesl'}
      ]
    }
  },
  scopeName: 'source.wesl'
}

export default grammar
