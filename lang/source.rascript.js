// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/joshraphael/rascript-syntax>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.rascript'],
  names: ['rascript'],
  patterns: [{include: '#statements'}],
  repository: {
    blocks: {begin: '\\{', end: '\\}', patterns: [{include: '$self'}]},
    booleans: {
      match: '\\b(?:true|false)\\b',
      name: 'constant.language.boolean.rascript'
    },
    brackets: {begin: '\\[', end: '\\]', patterns: [{include: '$self'}]},
    'call-arguments': {
      patterns: [
        {
          match: '\\b(?!\\d)\\w+(?=[\\t ]*=(?![=>]))',
          name: 'variable.parameter.function-call.rascript'
        },
        {include: '$self'}
      ]
    },
    'class-definitions': {
      captures: {
        1: {name: 'keyword.class.rascript'},
        2: {name: 'entity.name.class.rascript'}
      },
      match: '(\\bclass\\b)[\\t ]*(\\b(?!\\d)\\w+)'
    },
    comments: {
      patterns: [
        {
          begin: '/\\*',
          captures: {
            0: {name: 'punctuation.definition.comment.block.rascript'}
          },
          end: '\\*/',
          name: 'comment.block.rascript'
        },
        {
          begin: '//',
          beginCaptures: {
            0: {name: 'punctuation.definition.comment.single.rascript'}
          },
          end: '$',
          name: 'comment.line.double-slash.rascript'
        }
      ]
    },
    controls: {
      patterns: [
        {
          begin: '\\b(if)[\\t ]*\\(',
          beginCaptures: {1: {name: 'keyword.control.rascript'}},
          end: '\\)',
          patterns: [{include: '$self'}]
        },
        {
          captures: {
            1: {name: 'keyword.control.rascript'},
            2: {name: 'variable.other.rascript'},
            3: {name: 'keyword.control.rascript'}
          },
          match: '\\b(for)[\\t ]+(\\b(?!\\d)\\w+)[\\t ]+(in)\\b'
        },
        {match: '\\b(if|else|for|return)\\b', name: 'keyword.control.rascript'}
      ]
    },
    'function-definitions': {
      begin: '(\\bfunction\\b)\\s*(\\w+)\\s*\\(',
      beginCaptures: {
        1: {name: 'keyword.function.rascript'},
        2: {name: 'entity.name.function.rascript'}
      },
      end: '\\)',
      patterns: [
        {include: '#comments'},
        {begin: '=(?!=)', end: '(?=[,)])', patterns: [{include: '$self'}]},
        {match: '\\b(?!\\d)\\w+', name: 'variable.parameter.rascript'}
      ]
    },
    'function-names': {
      patterns: [
        {
          begin:
            '(?<!\\.)\\b(byte|word|tbyte|dword|bit0|bit1|bit2|bit3|bit4|bit5|bit6|bit7|bit|low4|high4|bitcount|word_be|tbyte_be|dword_be|float|float_be|mbf32|mbf32_le|double32|double32_be|prev|prior|bcd|identity_transform|ascii_string_equals|unicode_string_equals|remembered|repeated|once|tally|deduct|never|unless|measured|trigger_when|disable_when|always_true|always_false|format|substring|length|range|array_push|array_pop|array_map|array_contains|array_reduce|array_filter|field_map|dictionary_contains_key|any_of|all_of|none_of|sum_of|tally_of|max_of|assert|achievement|achievement_set|rich_presence_display|rich_presence_value|rich_presence_lookup|rich_presence_ascii_string_lookup|rich_presence_macro|rich_presence_conditional_display|leaderboard|__ornext)\\b\\s*\\(',
          beginCaptures: {1: {name: 'support.function.rascript'}},
          end: '\\)',
          patterns: [{include: '#call-arguments'}]
        },
        {
          begin: '\\b(\\w+)\\s*\\(',
          beginCaptures: {1: {name: 'entity.name.function.call.rascript'}},
          end: '\\)',
          patterns: [{include: '#call-arguments'}]
        },
        {
          begin:
            '\\b(?!(?:if|else|for|in|return|function|class|this|true|false)\\b)((?!\\d)\\w+)\\b(?=[\\t ]*(?://.*)?$)',
          beginCaptures: {1: {name: 'variable.other.rascript'}},
          end: '(?=[^\\s(/])',
          patterns: [
            {include: '#comments'},
            {begin: '\\(', end: '\\)', patterns: [{include: '#call-arguments'}]}
          ]
        }
      ]
    },
    header: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.other.id.rascript'},
            2: {name: 'constant.numeric.id.rascript'}
          },
          match: '^//[\\t ]*(#ID)[\\t ]*=[\\t ]*(\\d+)$',
          name: 'comment.line.double-slash.rascript'
        },
        {
          captures: {
            1: {name: 'keyword.other.version.rascript'},
            2: {name: 'constant.numeric.version.rascript'}
          },
          match:
            '^//[\\t ]*(#MinimumVersion)[\\t ]*=[\\t ]*((?:0\\.7[3-9]|1\\.[0-4])(?:\\.0){0,2}|(?:1\\.3\\.1|1\\.4\\.[12])(?:\\.0)?)$',
          name: 'comment.line.double-slash.rascript'
        }
      ]
    },
    lambdas: {
      patterns: [
        {
          begin: '\\((?=(?:\\w|[\\t ,])*\\)[\\t ]*(?:=>|\\{))',
          end: '\\)',
          patterns: [
            {match: '\\b(?!\\d)\\w+', name: 'variable.parameter.rascript'}
          ]
        },
        {
          match: '\\b(?!\\d)\\w+(?=[\\t ]*=>)',
          name: 'variable.parameter.rascript'
        }
      ]
    },
    numbers: {
      patterns: [
        {
          match: '\\b[0-9]+(\\.[0-9]+)?\\b',
          name: 'constant.numeric.decimal.rascript'
        },
        {
          match: '\\b0x[[:xdigit:]]+\\b',
          name: 'constant.numeric.hexadecimal.rascript'
        }
      ]
    },
    parentheses: {begin: '\\(', end: '\\)', patterns: [{include: '$self'}]},
    statements: {
      patterns: [
        {include: '#header'},
        {include: '#comments'},
        {include: '#controls'},
        {include: '#function-definitions'},
        {include: '#booleans'},
        {include: '#strings'},
        {include: '#numbers'},
        {include: '#function-names'},
        {include: '#class-definitions'},
        {include: '#lambdas'},
        {include: '#parentheses'},
        {include: '#blocks'},
        {include: '#brackets'},
        {include: '#variable-language-this'},
        {include: '#variable-assignment'},
        {include: '#variable-other'}
      ]
    },
    strings: {
      patterns: [
        {
          begin: '"',
          end: '"',
          name: 'string.quoted.double.rascript',
          patterns: [
            {
              match: '\\\\u[[:xdigit:]]{4}',
              name: 'constant.character.escape.rascript'
            },
            {match: '\\\\.', name: 'constant.character.escape.rascript'},
            {
              captures: {
                1: {
                  name: 'punctuation.definition.template-expression.begin.rascript'
                },
                2: {name: 'variable.other.rascript'},
                3: {
                  name: 'punctuation.definition.template-expression.end.rascript'
                }
              },
              match: '(\\{)([0-9]+)(\\})'
            }
          ]
        }
      ]
    },
    'variable-assignment': {
      match: '\\b(?!\\d)\\w+(?=[\\t ]*=(?!=))',
      name: 'variable.other.assignment.rascript'
    },
    'variable-language-this': {
      match: '\\bthis\\b',
      name: 'variable.language.this.rascript'
    },
    'variable-other': {match: '\\b(?!\\d)\\w+', name: 'variable.other.rascript'}
  },
  scopeName: 'source.rascript'
}

export default grammar
