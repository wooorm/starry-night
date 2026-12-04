// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/LFDT-Minokawa/compact>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.compact'],
  names: ['compact'],
  patterns: [
    {include: '#keywords'},
    {include: '#strings'},
    {include: '#numbers'},
    {include: '#comments'},
    {include: '#support'}
  ],
  repository: {
    comments: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.definition.comment.begin.compact'},
            2: {name: 'punctuation.definition.comment.end.compact'}
          },
          match: '(/\\*)(\\*/)',
          name: 'comment.block.empty.compact'
        },
        {
          begin: '/\\*',
          beginCaptures: {
            0: {name: 'punctuation.definition.comment.begin.compact'}
          },
          end: '\\*/',
          endCaptures: {
            0: {name: 'punctuation.definition.comment.end.compact'}
          },
          name: 'comment.block.compact'
        },
        {
          begin: '//',
          beginCaptures: {0: {name: 'punctuation.definition.comment.compact'}},
          end: '$',
          name: 'comment.line.double-slash.compact'
        }
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            '\\b(as|assert|circuit|constructor|const|contract|default|disclose|else|emit|enum|fold|for|if|implements|include|ledger|map|new|of|pad|pragma|return|struct|type|witness|pure|sealed|slice)\\b',
          name: 'keyword.control.compact'
        },
        {
          match: '\\b(import|from|module|export|prefix)\\b',
          name: 'keyword.control.import.compact'
        },
        {
          match: '\\b(true|false)\\b',
          name: 'constant.language.boolean.compact'
        },
        {
          match:
            '\\b(this|await|break|case|catch|class|continue|debugger|delete|do|extends|finally|function|in|instanceof|null|super|switch|throw|try|typeof|var|void|while|with|yield|implements|interface|package|private|protected|public|let|static)\\b',
          name: 'keyword.reserved.compact'
        }
      ]
    },
    numbers: {
      patterns: [
        {
          match: '\\b(?<!\\$)0(x|X)[0-9a-fA-F]+\\b(?!\\$)',
          name: 'constant.numeric.hex.compact'
        },
        {
          match: '\\b(?<!\\$)0(b|B)[01]+\\b(?!\\$)',
          name: 'constant.numeric.binary.compact'
        },
        {
          match: '\\b(?<!\\$)0(o|O)?[0-7]+\\b(?!\\$)',
          name: 'constant.numeric.octal.compact'
        },
        {
          captures: {
            0: {name: 'constant.numeric.decimal.compact'},
            1: {name: 'meta.delimiter.decimal.period.compact'},
            2: {name: 'meta.delimiter.decimal.period.compact'},
            3: {name: 'meta.delimiter.decimal.period.compact'},
            4: {name: 'meta.delimiter.decimal.period.compact'},
            5: {name: 'meta.delimiter.decimal.period.compact'},
            6: {name: 'meta.delimiter.decimal.period.compact'}
          },
          match:
            '(?x)\n(?<!\\$)(?:\n  (?:\\b[0-9]+(\\.)[0-9]+[eE][+-]?[0-9]+\\b)| # 1.1E+3\n  (?:\\b[0-9]+(\\.)[eE][+-]?[0-9]+\\b)|       # 1.E+3\n  (?:\\B(\\.)[0-9]+[eE][+-]?[0-9]+\\b)|       # .1E+3\n  (?:\\b[0-9]+[eE][+-]?[0-9]+\\b)|            # 1E+3\n  (?:\\b[0-9]+(\\.)[0-9]+\\b)|                # 1.1\n  (?:\\b[0-9]+(\\.)\\B)|                      # 1.\n  (?:\\B(\\.)[0-9]+\\b)|                      # .1\n  (?:\\b[0-9]+\\b(?!\\.))                     # 1\n)(?!\\$)'
        }
      ]
    },
    strings: {
      begin: '"',
      end: '"',
      name: 'string.quoted.double.compact',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.compact'}]
    },
    support: {
      patterns: [
        {
          match: '\\b(Bytes|Boolean|Field|Opaque|Uint|Vector)\\b',
          name: 'support.class.compact'
        }
      ]
    }
  },
  scopeName: 'source.compact'
}

export default grammar
