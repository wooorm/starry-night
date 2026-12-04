// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/gorriecoe/atom-silverstripe>
// and licensed `bsd-3-clause`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['text.html.basic'],
  extensions: [],
  names: ['silverstripe-templates'],
  patterns: [
    {include: 'text.html.basic'},
    {
      begin: '<% +(?!>)(include|require)*[-=]?',
      captures: {
        0: {name: 'support.function.ss'},
        1: {name: 'keyword.control.import.include.ss'}
      },
      end: '-? %>',
      name: 'keyword.control.ss',
      patterns: [
        {
          captures: {1: {name: 'punctuation.definition.comment'}},
          match: '(#).*?(?=-? %>)',
          name: 'comment.line.number-sign'
        }
      ]
    },
    {
      begin: '<%--+(?!>)[-=]?',
      captures: {0: {name: 'punctuation.definition.comment.html'}},
      end: '-?--%>',
      name: 'comment.block.ss',
      patterns: [
        {
          captures: {1: {name: 'punctuation.definition.comment.html'}},
          match: '(#).*?(?=-?--%>)',
          name: 'invalid.illegal.bad-comments-or-CDATA.html'
        }
      ]
    },
    {
      begin: '<%t',
      beginCaptures: {0: {name: 'support.function.ss'}},
      end: '-? %>',
      endCaptures: {0: {name: 'support.function.ss'}},
      name: 'keyword.control.import.include.ss'
    },
    {
      begin: '(<(?!/|%)([a-zA-Z]*))',
      beginCaptures: {1: {name: 'punctuation.definition.tag.begin.html.ss'}},
      end: '(?!%>)(>)',
      endCaptures: {1: {name: 'punctuation.definition.tag.end.html.ss'}},
      name: 'meta.tag.block.any.html.ss',
      patterns: [
        {include: '#ss-variable-open'},
        {include: '#ss-variable-closed'}
      ]
    },
    {include: '#ss-variable-open'},
    {include: '#ss-variable-closed'}
  ],
  repository: {
    'ss-variable-closed': {begin: '{\\$', end: '}', name: 'variable.ss'},
    'ss-variable-open': {
      match: '\\$(\\.?[\\w]+(\\([\\,\\.\'"\\s\\w]*\\))*)*',
      name: 'variable.ss'
    }
  },
  scopeName: 'text.html.ss'
}

export default grammar
