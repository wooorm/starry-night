// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/mkatychev/vscode-tree-sitter-query>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: ['tree-sitter-query', 'tsq'],
  patterns: [{include: '#expression'}],
  repository: {
    anchor: {match: '(?<!\\w)\\.(?!\\w)', name: 'keyword.operator.anchor.tsq'},
    capture: {
      captures: {
        1: {name: 'punctuation.definition.capture.tsq'},
        2: {name: 'entity.name.type.capture.tsq'}
      },
      match: '(@)([a-zA-Z_][a-zA-Z0-9_.]*)'
    },
    comment: {
      begin: ';',
      beginCaptures: {0: {name: 'punctuation.definition.comment.tsq'}},
      end: '(?=\\n)',
      name: 'comment.line.semicolon.tsq'
    },
    'comment-extends': {
      match: '^[ \\t]*;+[ \\t]*extends[ \\t]*$',
      name: 'keyword.control.directive.tsq'
    },
    'comment-format-ignore': {
      match: '^[ \\t]*;+[ \\t]*format-ignore[ \\t]*$',
      name: 'keyword.control.directive.tsq'
    },
    'comment-inherits': {
      match: '^[ \\t]*;+[ \\t]*inherits[ \\t]*:[^\\n]*$',
      name: 'keyword.control.import.tsq'
    },
    'escape-sequence': {match: '\\\\.', name: 'constant.character.escape.tsq'},
    expression: {
      patterns: [
        {include: '#comment-inherits'},
        {include: '#comment-extends'},
        {include: '#comment-format-ignore'},
        {include: '#comment'},
        {include: '#predicate-regex'},
        {include: '#predicate-set'},
        {include: '#predicate-call'},
        {include: '#expression-paren'},
        {include: '#expression-bracket'},
        {include: '#string'},
        {include: '#capture'},
        {include: '#anchor'},
        {include: '#quantifier'},
        {include: '#field-negated'},
        {include: '#field'},
        {include: '#keyword-missing'},
        {include: '#keyword-error'},
        {include: '#wildcard'},
        {include: '#node'}
      ]
    },
    'expression-bracket': {
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.section.brackets.begin.tsq'}},
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.section.brackets.end.tsq'}},
      name: 'meta.expression.alternative.tsq',
      patterns: [{include: '#expression'}]
    },
    'expression-paren': {
      begin: '\\(',
      beginCaptures: {0: {name: 'punctuation.section.parens.begin.tsq'}},
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.tsq'}},
      name: 'meta.expression.group.tsq',
      patterns: [{include: '#expression'}]
    },
    field: {
      captures: {
        1: {name: 'variable.other.member.tsq'},
        2: {name: 'punctuation.separator.field.tsq'}
      },
      match: '([a-zA-Z_][a-zA-Z0-9_-]*)(:)'
    },
    'field-negated': {
      captures: {
        1: {name: 'keyword.operator.negation.tsq'},
        2: {name: 'variable.other.property.tsq'}
      },
      match: '(!)([a-zA-Z_][a-zA-Z0-9_-]*)'
    },
    'keyword-error': {match: '\\bERROR\\b', name: 'keyword.control.error.tsq'},
    'keyword-missing': {
      match: '\\bMISSING\\b',
      name: 'keyword.control.missing.tsq'
    },
    node: {match: '[a-zA-Z_][a-zA-Z0-9_-]*', name: 'variable.other.node.tsq'},
    'predicate-call': {
      begin: '(\\()\\s*(#)([a-zA-Z_][a-zA-Z0-9_-]*)([?!]?)',
      beginCaptures: {
        1: {name: 'punctuation.section.parens.begin.tsq'},
        2: {name: 'punctuation.definition.predicate.tsq'},
        3: {name: 'entity.name.function.predicate.tsq'},
        4: {name: 'punctuation.definition.predicate-type.tsq'}
      },
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.tsq'}},
      patterns: [
        {include: '#capture'},
        {include: '#string'},
        {include: '#predicate-number'},
        {include: '#predicate-identifier'}
      ]
    },
    'predicate-identifier': {
      match: '[a-zA-Z_][a-zA-Z0-9_-]*',
      name: 'variable.parameter.tsq'
    },
    'predicate-number': {
      match: '(?<!\\w)[-+]?[0-9]+(?:\\.[0-9]+)?(?!\\w)',
      name: 'constant.numeric.tsq'
    },
    'predicate-property': {
      match: '[a-zA-Z_][a-zA-Z0-9_-]*',
      name: 'variable.other.property.tsq'
    },
    'predicate-regex': {
      begin: '(\\()\\s*(#)((?:not-)?(?:match|vim-match|lua-match|gsub)\\??)',
      beginCaptures: {
        1: {name: 'punctuation.section.parens.begin.tsq'},
        2: {name: 'punctuation.definition.predicate.tsq'},
        3: {name: 'entity.name.function.predicate.tsq'}
      },
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.tsq'}},
      patterns: [{include: '#capture'}, {include: '#regex-string'}]
    },
    'predicate-set': {
      begin: '(\\()\\s*(#)(set!)',
      beginCaptures: {
        1: {name: 'punctuation.section.parens.begin.tsq'},
        2: {name: 'punctuation.definition.predicate.tsq'},
        3: {name: 'entity.name.function.predicate.tsq'}
      },
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.tsq'}},
      patterns: [
        {include: '#capture'},
        {include: '#string'},
        {include: '#predicate-number'},
        {include: '#predicate-property'}
      ]
    },
    quantifier: {match: '[?*+]', name: 'keyword.operator.quantifier.tsq'},
    'regex-string': {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.tsq'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.tsq'}},
      name: 'string.regexp.tsq',
      patterns: [{include: '#escape-sequence'}]
    },
    string: {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.tsq'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.tsq'}},
      name: 'string.quoted.double.tsq',
      patterns: [{include: '#escape-sequence'}]
    },
    wildcard: {match: '\\b_\\b', name: 'constant.language.wildcard.tsq'}
  },
  scopeName: 'source.tsq'
}

export default grammar
