// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/ErwenL/lumerical-script-language>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  extensionsWithDot: ['.lsf'],
  names: ['lumerical-script'],
  patterns: [
    {include: '#keywords'},
    {include: '#function_call'},
    {include: '#matrix_brackets'},
    {include: '#cell_braces'},
    {include: '#operators'},
    {include: '#strings'},
    {include: '#complex_number'},
    {include: '#constant'},
    {include: '#number'},
    {include: '#comment'},
    {include: '#comment'},
    {include: '#function_call'},
    {include: '#readwrite_variable'}
  ],
  repository: {
    cell_braces: {
      begin: '\\{',
      end: '\\}',
      name: 'meta.cell.literal.lumscript',
      patterns: [
        {include: '#strings'},
        {include: '#constant'},
        {include: '#number'},
        {include: '#operators'},
        {include: '#comment'},
        {include: '#readwrite_variable'}
      ]
    },
    comment: {
      match: '\\#[^\n]*',
      name: 'punctuation.definition.comment.lumscript'
    },
    complex_number: {
      match:
        '\\b(?x: -?(?:0|[1-9]\\d*)(?:(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)?)[ij]\\b',
      name: 'constant.numeric.complex.lumscript'
    },
    constant: {
      match:
        '\\b(pi|eps0|um|inf|Inf|nan|NaN|true|false|i|j|eps|realmax|realmin)\\b',
      name: 'constant.language.lumscript'
    },
    data_types: {
      match:
        '\\b(double|single|int8|uint8|int16|uint16|int32|uint32|int64|uint64|logical|char|string|struct|cell|table)\\b',
      name: 'storage.type.lumscript'
    },
    function_call: {
      begin: '([a-zA-Z][a-zA-Z0-9_]*)\\s*(\\()',
      beginCaptures: {
        1: {name: 'entity.name.function.lumscript'},
        2: {name: 'punctuation.section.parens.begin.lumscript'}
      },
      end: '(\\)|(?<!\\.\\.\\.)\\n)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.lumscript'}},
      name: 'meta.function-call.parens.lumscript',
      patterns: [
        {include: '#strings'},
        {include: '#constant'},
        {include: '#number'},
        {include: '#operators'},
        {include: '#comment'},
        {include: '#function_call'},
        {include: '#readwrite_variable'}
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            '\\b(if|else|elseif|for|while|switch|case|otherwise|try|catch|break|continue|return|end)\\b',
          name: 'keyword.control.lumscript'
        },
        {match: '\\b(function)\\b', name: 'keyword.function.lumscript'},
        {
          match: '\\b(global|persistent|parfor|spmd)\\b',
          name: 'keyword.storage.modifier.lumscript'
        }
      ]
    },
    matrix_brackets: {
      begin: '\\[',
      end: '\\]',
      name: 'meta.matrix.literal.lumscript',
      patterns: [
        {include: '#strings'},
        {include: '#constant'},
        {include: '#number'},
        {include: '#operators'},
        {include: '#comment'},
        {include: '#readwrite_variable'}
      ]
    },
    number: {
      match: '\\b(?x: -?(?:0|[1-9]\\d*)(?:(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)?)\\b',
      name: 'constant.numeric.lumscript'
    },
    operators: {
      patterns: [
        {
          match: '(?<!\\w)\\?(?=\\w)',
          name: 'keyword.operator.question.lumscript'
        },
        {
          match:
            '(?<=[a-zA-Z0-9\\s])(\\+|-|\\*|\\.\\*|/|\\./|\\\\|\\.\\\\|\\^|\\.\\^|%)(?=[a-zA-Z0-9\\s])',
          name: 'keyword.operator.arithmetic.lumscript'
        },
        {
          match:
            '(?<=[a-zA-Z0-9\\s])(==|~==|!=|&|&&|\\||\\|\\|)(?=[a-zA-Z0-9\\s])',
          name: 'keyword.operator.logical.lumscript'
        },
        {
          match: '(?<=[a-zA-Z0-9\\s])(=)(?!=)',
          name: 'keyword.operator.assignment.lumscript'
        },
        {
          match: '(?<=[a-zA-Z0-9_\\s(){,]|^):(?=[a-zA-Z0-9_\\s()},]|$)',
          name: 'keyword.operator.vector.colon.lumscript'
        },
        {
          match: '(?<=[a-zA-Z0-9\\s])(>|>=|<|<=)(?=[a-zA-Z0-9\\s])',
          name: 'keyword.operator.relational.lumscript'
        },
        {
          match: "(?<=[a-zA-Z0-9_)\\]}])'(?!\\w)",
          name: 'keyword.operator.transpose.lumscript'
        },
        {
          match: "(?<=[a-zA-Z0-9_)\\]}])\\.'(?!\\w)",
          name: 'keyword.operator.transpose.nonconjugate.lumscript'
        },
        {
          match: '\\.(?=[a-zA-Z])',
          name: 'keyword.operator.field.access.lumscript'
        },
        {
          match: '\\.\\.\\.',
          name: 'keyword.operator.line.continuation.lumscript'
        },
        {
          match: '!(?!=)',
          name: 'keyword.operator.logical.not.exclamation.lumscript'
        },
        {match: '~(?!=)', name: 'keyword.operator.logical.not.lumscript'},
        {match: '~=', name: 'keyword.operator.relational.not.equals.lumscript'}
      ]
    },
    readwrite_variable: {
      match:
        '(?<![a-zA-Z0-9_]|\\.)[a-zA-Z][a-zA-Z0-9_]*(?![a-zA-Z0-9_](?:\\(|\\{|\\.\\())',
      name: 'variable.other.readwrite.matlab'
    },
    strings: {
      begin: '("|\')',
      end: '("|\')',
      name: 'string.quoted.double.lumscript',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.lumscript'}]
    }
  },
  scopeName: 'source.lumscript'
}

export default grammar
