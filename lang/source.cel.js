// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/authzed/spicedb-vscode>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: [],
  patterns: [{include: '#comments'}, {include: '#expressions'}],
  repository: {
    comments: {
      begin: '(\\/\\/)',
      beginCaptures: {1: {name: 'punctuation.definition.comment.cel'}},
      end: '(?:\\n|$)',
      name: 'comment.line.double-slash.cel'
    },
    expressions: {
      patterns: [
        {include: '#reserved-identifiers'},
        {include: '#function-calls'},
        {include: '#object-constructions'},
        {include: '#parens'},
        {include: '#lists'},
        {include: '#maps'},
        {include: '#numbers'},
        {include: '#strings'},
        {include: '#langauge-constants'},
        {include: '#operators'}
      ]
    },
    'function-calls': {
      captures: {1: {name: 'variable.function.cel'}},
      match: '([_a-zA-Z][_a-zA-Z0-9]+)(?=\\()'
    },
    'langauge-constants': {
      match: '\\b(true|false|null)\\b',
      name: 'constant.language.cel'
    },
    lists: {
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.definition.list.begin.cel'}},
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.definition.list.end.cel'}},
      name: 'meta.structure.list.cel',
      patterns: [
        {include: '#expressions'},
        {match: ',', name: 'punctuation.separator.list.cel'}
      ]
    },
    maps: {
      begin: '\\{',
      beginCaptures: {0: {name: 'punctuation.definition.map.begin.cel'}},
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.definition.map.end.cel'}},
      name: 'meta.structure.map.cel',
      patterns: [
        {include: '#expressions'},
        {match: ',|:', name: 'punctuation.separator.map.cel'}
      ]
    },
    numbers: {
      patterns: [
        {
          match: '([0-9]*\\.[0-9]+([eE][+-]?[0-9]+)?)',
          name: 'constant.numeric.floating-point.cel'
        },
        {
          match: '([0-9]+[eE][+-]?[0-9]+)',
          name: 'constant.numeric.floating-point.cel'
        },
        {
          match: '([0-9]+|0x[0-9a-fA-F]+)[uU]?',
          name: 'constant.numeric.integer.cel'
        }
      ]
    },
    'object-constructions': {
      begin: '([_a-zA-Z][_a-zA-Z0-9]+)(\\{)',
      beginCaptures: {
        1: {name: 'variable.object.cel'},
        2: {name: 'punctuation.definition.object.begin.cel'}
      },
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.definition.object.end.cel'}},
      name: 'meta.structure.object.cel',
      patterns: [{include: '#object-kv'}]
    },
    'object-kv': {
      begin: '([_a-zA-Z][_a-zA-Z0-9]*:)',
      beginCaptures: {1: {name: 'entity.name.type.attribute-name.cel'}},
      end: '(,)|(?=\\})',
      endCaptures: {1: {name: 'punctuation.separator.object.cel'}},
      patterns: [{include: '#expressions'}]
    },
    operators: {
      patterns: [
        {match: '(&&|\\|\\|)', name: 'keyword.operator.logical.cel'},
        {
          match: '(<=|<|>=|>|==|!=|(?<=[^A-Za-z_])in\\b)',
          name: 'keyword.operator.comparison.cel'
        },
        {match: '(\\+|-|\\*|\\/|%|!)', name: 'keyword.operator.arithmetic.cel'}
      ]
    },
    parens: {
      begin: '\\(',
      beginCaptures: {0: {name: 'punctuation.parenthesis.begin.cel'}},
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.parenthesis.end.cel'}},
      patterns: [{include: '#expressions'}]
    },
    'reserved-identifiers': {
      patterns: [
        {
          match:
            '\\b(as|break|const|continue|else|for|function|if|import|let|loop|package|namespace|return|var|void|while)\\b',
          name: 'invalid.illegal.cel'
        }
      ]
    },
    'string-escape-sequence': {
      patterns: [
        {match: '\\\\[bfnrt"\'\\\\]', name: 'constant.character.escape.cel'},
        {match: '\\\\u[0-9a-fA-F]{4}', name: 'constant.character.escape.cel'},
        {match: '\\\\U[0-9a-fA-F]{8}', name: 'constant.character.escape.cel'},
        {
          match: '\\\\[xX][0-9a-fA-F]{2}',
          name: 'constant.character.escape.cel'
        },
        {match: '\\\\0[0-8]{3}', name: 'constant.character.escape.cel'}
      ]
    },
    'string-multi-line': {
      begin: '([\'"]{3})',
      end: '(\\1)',
      name: 'string.quoted.triple.cel',
      patterns: [{include: '#string-escape-sequence'}]
    },
    'string-raw-multi-line': {
      begin: '([rR])([\'"]{3})',
      beginCaptures: {1: {name: 'storage.type.raw-string.cel'}},
      end: '(\\2)',
      name: 'string.quoted.triple.cel'
    },
    'string-raw-single-line': {
      begin: '([rR])([\'"])',
      beginCaptures: {1: {name: 'storage.type.raw-string.cel'}},
      end: '(\\2|$)',
      name: 'string.quoted.single.cel'
    },
    'string-single-line': {
      begin: '([\'"])',
      end: '(\\1|$)',
      name: 'string.quoted.single.cel',
      patterns: [{include: '#string-escape-sequence'}]
    },
    strings: {
      patterns: [
        {include: '#string-multi-line'},
        {include: '#string-raw-multi-line'},
        {include: '#string-single-line'},
        {include: '#string-raw-single-line'}
      ]
    }
  },
  scopeName: 'source.cel'
}

export default grammar
