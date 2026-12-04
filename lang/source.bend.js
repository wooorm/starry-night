// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/gouveags/bend-grammar>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.bend'],
  names: ['bend', 'bend2'],
  patterns: [
    {match: '#.*$', name: 'comment.line.number-sign.bend'},
    {
      begin: '"',
      end: '"',
      name: 'string.quoted.double.bend',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.bend'}]
    },
    {match: "'(?:\\\\.|[^'\\\\])'", name: 'string.quoted.single.bend'},
    {
      captures: {
        1: {name: 'keyword.declaration.bend'},
        2: {name: 'entity.name.function.bend'}
      },
      match: '\\b(def|law)\\s+([A-Za-z_][A-Za-z0-9_.]*)'
    },
    {
      captures: {
        1: {name: 'keyword.declaration.bend'},
        2: {name: 'entity.name.type.bend'}
      },
      match: '\\b(type|object)\\s+([A-Za-z_][A-Za-z0-9_]*)'
    },
    {match: '@unsafe\\b', name: 'storage.modifier.bend'},
    {
      match:
        '\\b(?:as|ask|bend|bind|case|def|do|else|exs|fold|for|fork|if|import|in|is|lambda|law|let|match|open|return|switch|type|use|when|where|with)\\b',
      name: 'keyword.control.bend'
    },
    {match: '\\b(?:Type|Data|Kind|Quant)\\b', name: 'storage.type.bend'},
    {
      match:
        '\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|[0-9][0-9_]*(?:\\.[0-9][0-9_]*)?(?:[eE][+-]?[0-9][0-9_]*)?(?:[ \\t]*n\\b)?)',
      name: 'constant.numeric.bend'
    },
    {match: '\\?[A-Za-z_][A-Za-z0-9_]*', name: 'variable.other.hole.bend'},
    {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'support.type.bend'},
    {
      match: '==|!=|<=|>=|->|=>|<-|<&>|\\+\\+|<>|[-+*/%<>=&|!@^~\\\\λ]',
      name: 'keyword.operator.bend'
    }
  ],
  scopeName: 'source.bend'
}

export default grammar
