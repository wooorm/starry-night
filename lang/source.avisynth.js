// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/Purfview/avisynth-textmate>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.avs', '.avsi'],
  names: ['avisynth', 'avisynth+', 'avisynthplus', 'avs', 'avsplus'],
  patterns: [
    {match: '#.*$', name: 'comment.line.number-sign.avisynth'},
    {begin: '/\\*', end: '\\*/', name: 'comment.block.avisynth'},
    {begin: '"""', end: '"""', name: 'string.quoted.multi.avisynth'},
    {
      begin: '(?i)\\b(e)(")',
      beginCaptures: {
        1: {name: 'storage.type.string.avisynth'},
        2: {name: 'punctuation.definition.string.begin.avisynth'}
      },
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.avisynth'}},
      name: 'string.quoted.double.avisynth',
      patterns: [
        {
          match: '\\\\(?:[nrt0af\\\\"\\\'bv]|.)',
          name: 'constant.character.escape.avisynth'
        }
      ]
    },
    {
      begin: '"',
      beginCaptures: {
        0: {name: 'punctuation.definition.string.begin.avisynth'}
      },
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.avisynth'}},
      name: 'string.quoted.double.avisynth'
    },
    {
      begin: '(?i)\\b__END__\\b',
      beginCaptures: {0: {name: 'keyword.control.avisynth'}},
      end: '(?!)',
      name: 'comment.block.avisynth'
    },
    {
      match:
        '(?i)\\b(?:function|global|return|try|catch|if|else|while|for|break|continue)\\b',
      name: 'keyword.control.avisynth'
    },
    {
      captures: {1: {name: 'storage.type.avisynth'}},
      match:
        '(?i)(?<=[(,])(?:\\s|\\\\)*?(clip|int|long|float|double|string|bool|func|array|val)\\b(?=\\s+(?:[A-Za-z_][A-Za-z0-9_]*|"[^"]*"))'
    },
    {
      match: '(?i)\\b(?:true|false|yes|no)\\b',
      name: 'constant.language.boolean.avisynth'
    },
    {match: '(?i)\\blast\\b', name: 'variable.language.avisynth'},
    {
      match: '(?<=\\.)[A-Za-z_][A-Za-z0-9_]*',
      name: 'entity.name.function.avisynth'
    },
    {
      match: '(?i)\\b[A-Za-z_][A-Za-z0-9_]*\\b(?=\\s*\\()',
      name: 'entity.name.function.avisynth'
    },
    {match: '(?i)\\$[0-9a-f]+l?\\b', name: 'constant.numeric.hex.avisynth'},
    {
      match: '(?<![\\w.])(?:[0-9]+\\.[0-9]*|\\.[0-9]+)(?![\\w.])',
      name: 'constant.numeric.float.avisynth'
    },
    {
      match: '(?<![\\w.])[0-9]+(?![\\w.])',
      name: 'constant.numeric.integer.avisynth'
    },
    {
      match: '(?:\\+\\+|==|!=|<>|<=|>=|&&|\\|\\||\\?:|[+\\-*/%<>!?:=])',
      name: 'keyword.operator.avisynth'
    },
    {match: '[().,;\\[\\]{}\\\\]', name: 'punctuation.avisynth'},
    {match: '\\b[A-Za-z_][A-Za-z0-9_]*\\b', name: 'variable.other.avisynth'}
  ],
  scopeName: 'source.avisynth'
}

export default grammar
