/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: [],
  patterns: [
    {match: '//.*', name: 'comment.line.double-slash.moonbit.config'},
    {
      match: '(?:"(?:[^"\\\\]|\\\\.)*"|[[:alpha:]_][[:alnum:]_]*)(?=\\s*[:=])',
      name: 'support.type.property-name.moonbit.config'
    },
    {
      begin: '"',
      end: '"|$',
      name: 'string.quoted.double.moonbit.config',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.moonbit.config'}
      ]
    },
    {
      match: '@[[:alpha:]_][[:alnum:]_]*(?:/[[:alpha:]_][[:alnum:]_]*)*',
      name: 'entity.name.namespace.moonbit.config'
    },
    {match: '\\bimport\\b', name: 'keyword.control.import.moonbit.config'},
    {match: '\\bfor\\b', name: 'keyword.control.context.moonbit.config'},
    {match: '\\bas\\b', name: 'keyword.operator.expression.moonbit.config'},
    {
      match: '[[:alpha:]_][[:alnum:]_]*(?=\\s*\\()',
      name: 'support.function.moonbit.config'
    },
    {
      match: '\\b(?:true|false)\\b',
      name: 'constant.language.boolean.moonbit.config'
    },
    {match: '\\b[0-9][0-9_]*', name: 'constant.numeric.moonbit.config'},
    {match: '=', name: 'keyword.operator.assignment.moonbit.config'}
  ],
  scopeName: 'source.moonbit.config'
}

export default grammar
