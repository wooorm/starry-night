// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/Alhadis/language-apl>
// and licensed `isc`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.apl', '.dyalog'],
  names: ['apl'],
  patterns: [
    {
      captures: {1: {name: 'punctuation.definition.comment.hashbang.apl'}},
      match: '\\A(#!).*(?=\\s*$)',
      name: 'comment.line.hashbang.apl'
    },
    {include: '#main'}
  ],
  repository: {
    brackets: {
      patterns: [
        {
          begin: '\\(',
          beginCaptures: {
            0: {
              name: 'punctuation.bracket.round.begin.apl',
              patterns: [{include: '#punct'}]
            }
          },
          end: '\\)',
          endCaptures: {
            0: {
              name: 'punctuation.bracket.round.end.apl',
              patterns: [{include: '#punct'}]
            }
          },
          name: 'meta.round.bracketed.group.apl',
          patterns: [{include: '#common'}]
        },
        {
          begin: '\\[',
          beginCaptures: {
            0: {
              name: 'punctuation.bracket.square.begin.apl',
              patterns: [{include: '#punct'}]
            }
          },
          end: '\\]',
          endCaptures: {
            0: {
              name: 'punctuation.bracket.square.end.apl',
              patterns: [{include: '#punct'}]
            }
          },
          name: 'meta.square.bracketed.group.apl',
          patterns: [{include: '#common'}]
        }
      ]
    },
    class: {
      begin:
        "(?x)\n(?<=\\s|^|\\A﻿)\n((:)Class)\n\\s+\n(\n\t'(?:[^']|'')*+'\n\t|\n\t(?![¯0-9])\n\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n)\n\\s*\n(\n\t(:)\n\t\\s*\n\t(?:\n\t\t(\n\t\t\t'(?:[^']|'')*+'\n\t\t\t|\n\t\t\t(?![¯0-9])\n\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t)\n\t\t\\s*\n\t)?\n)?\n(.*?)$",
      beginCaptures: {
        1: {name: 'keyword.control.class.begin.apl'},
        2: {name: 'punctuation.definition.class.apl'},
        3: {
          name: 'entity.name.type.class.apl',
          patterns: [{include: '#strings'}]
        },
        4: {name: 'entity.other.inherited-class.apl'},
        5: {name: 'punctuation.separator.inheritance.apl'},
        6: {patterns: [{include: '#strings'}]},
        7: {
          name: 'entity.other.class.interfaces.apl',
          patterns: [{include: '#csv'}]
        }
      },
      end: '(?<=\\s|^)((:)EndClass)(?=\\b)',
      endCaptures: {
        1: {name: 'keyword.control.class.end.apl'},
        2: {name: 'punctuation.definition.class.apl'}
      },
      name: 'meta.class.apl',
      patterns: [
        {include: '#field'},
        {include: '#property'},
        {include: '#main'}
      ]
    },
    comma: {
      captures: {0: {patterns: [{include: '#punct'}]}},
      match: ',',
      name: 'punctuation.separator.delimiter.comma.apl'
    },
    'command-arguments': {
      begin: '\\b(?=\\S)',
      end: '\\b(?=\\s)',
      name: 'variable.parameter.argument.apl',
      patterns: [{include: '#common'}]
    },
    'command-switches': {
      patterns: [
        {
          begin: '(?<=\\s)(-)((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)(=)',
          beginCaptures: {
            1: {name: 'punctuation.delimiter.switch.apl'},
            2: {name: 'entity.name.switch.apl'},
            3: {name: 'punctuation.assignment.switch.apl'}
          },
          end: '\\b(?=\\s)',
          name: 'variable.parameter.switch.apl',
          patterns: [{include: '#common'}]
        },
        {
          captures: {
            1: {name: 'punctuation.delimiter.switch.apl'},
            2: {name: 'entity.name.switch.apl'}
          },
          match:
            '(?<=\\s)(-)((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)(?!=)',
          name: 'variable.parameter.switch.apl'
        }
      ]
    },
    comment: {
      begin: '⍝+',
      captures: {0: {name: 'punctuation.definition.comment.apl'}},
      end: '$',
      name: 'comment.line.lamp.apl'
    },
    common: {
      patterns: [
        {include: '#class'},
        {include: '#definition'},
        {include: '#namespaces'},
        {include: '#comment'},
        {include: '#label'},
        {include: '#sck'},
        {include: '#strings'},
        {include: '#number'},
        {include: '#lambda'},
        {include: '#sysvars'},
        {include: '#symbols'},
        {include: '#name'},
        {include: '#brackets'}
      ]
    },
    csv: {patterns: [{include: '#comma'}, {include: '#main'}]},
    definition: {
      begin:
        '(?x)\n\t(?:^|(?<=\\A﻿))\\s*?\n\n\t# 1: keyword.operator.nabla.apl\n\t(∇)\n\n\n\t(?:\n\t\t\\s*\n\n\t\t(?:\n\t\t\t# 2: entity.function.return-value.apl\n\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)\n\n\t\t\t|\n\n\t\t\t\\s*\n\t\t\t# 3: entity.function.return-value.shy.apl\n\t\t\t(\n\t\t\t\t(\\{)          # 4: punctuation.definition.return-value.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\})          # 5: punctuation.definition.return-value.end.apl\n\n\t\t\t\t|\n\n\t\t\t\t(\\()          # 6: punctuation.definition.return-value.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\))          # 7: punctuation.definition.return-value.end.apl\n\n\t\t\t\t|\n\n\t\t\t\t(\\(\\s*\\{)   # 8: punctuation.definition.return-value.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\}\\s*\\))   # 9: punctuation.definition.return-value.end.apl\n\n\t\t\t\t|\n\n\t\t\t\t(\\{\\s*\\()   # 10: punctuation.definition.return-value.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\)\\s*\\})   # 11: punctuation.definition.return-value.end.apl\n\t\t\t)\n\t\t\t\\s*\n\t\t)\n\n\t\t\\s*\n\n\t\t# 12: keyword.operator.assignment.apl\n\t\t(←)\n\t)?\n\n\t\\s*\n\n\t(?:\n\t\t#═══════════════════ MONADIC ═══════════════════\n\t\t(?:\n\t\t\t# 13: entity.function.name.apl\n\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)\n\n\t\t\t\\s*\n\n\n\t\t\t# 14: entity.function.axis.apl\n\t\t\t(\n\t\t\t\t# 15: punctuation.definition.axis.begin.apl\n\t\t\t\t(\\[)\n\t\t\t\t\t\\s*\n\t\t\t\t\t(?:\n\t\t\t\t\t\t\\s*\n\t\t\t\t\t\t(?![¯0-9])\n\t\t\t\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t\t\t\t\\s*\n\n\t\t\t\t\t\t# 16: invalid.illegal.extra-characters.apl\n\t\t\t\t\t\t(.*?)\n\t\t\t\t\t\t|\n\t\t\t\t\t\t# 17: invalid.illegal.apl\n\t\t\t\t\t\t([^\\]]*)\n\t\t\t\t\t)\n\t\t\t\t\t\\s*\n\t\t\t\t# 18: punctuation.definition.axis.end.apl\n\t\t\t\t(\\])\n\t\t\t)?\n\n\t\t\t\\s*?\n\n\n\t\t\t# 19: entity.function.arguments.right.apl\n\t\t\t(\n\t\t\t\t(?<=\\s|\\]) (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t\t|\n\t\t\t\t(\\()   # 20: punctuation.definition.arguments.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\))   # 21: punctuation.definition.arguments.end.apl\n\t\t\t)\n\t\t\t\\s*\n\t\t\t(?=;|$)\n\t\t)\n\n\t\t|\n\n\t\t#═══════════════════ DYADIC/AMBIVALENT ═══════════════════\n\t\t(?:\n\t\t\t# 22: entity.function.arguments.left.apl\n\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s+)\n\n\t\t\t|\n\n\t\t\t# 23: entity.function.arguments.left.optional.apl\n\t\t\t(\n\t\t\t\t(\\{)          # 24: punctuation.definition.arguments.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\})          # 25: punctuation.definition.arguments.end.apl\n\t\t\t\t|\n\t\t\t\t(\\(\\s*\\{)   # 26: punctuation.definition.arguments.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\}\\s*\\))   # 27: punctuation.definition.arguments.end.apl\n\t\t\t\t|\n\t\t\t\t(\\{\\s*\\()   # 28: punctuation.definition.arguments.begin.apl\n\t\t\t\t(?:\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)*\n\t\t\t\t(\\)\\s*\\})   # 29: punctuation.definition.arguments.end.apl\n\t\t\t)\n\t\t)?\n\n\t\t\\s*\n\n\t\t(?:\n\t\t\t# 30: entity.function.name.apl\n\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)\n\n\t\t\t\\s*\n\n\t\t\t# 31: entity.function.axis.apl\n\t\t\t(\n\t\t\t\t# 32: punctuation.definition.axis.begin.apl\n\t\t\t\t(\\[)\n\t\t\t\t\t\\s*\n\t\t\t\t\t(?:\n\t\t\t\t\t\t\\s*\n\t\t\t\t\t\t(?![¯0-9])\n\t\t\t\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t\t\t\t\\s*\n\n\t\t\t\t\t\t# 33: invalid.illegal.extra-characters.apl\n\t\t\t\t\t\t(.*?)\n\t\t\t\t\t\t|\n\t\t\t\t\t\t# 34: invalid.illegal.apl\n\t\t\t\t\t\t([^\\]]*)\n\t\t\t\t\t)\n\t\t\t\t\t\\s*\n\t\t\t\t# 35: punctuation.definition.axis.end.apl\n\t\t\t\t(\\])\n\t\t\t)?\n\n\t\t\t|\n\n\t\t\t# 36: entity.function.operands.apl\n\t\t\t(\n\t\t\t\t# 37: punctuation.definition.operands.begin.apl\n\t\t\t\t(\\()\n\n\t\t\t\t# 38: entity.function.operands.left.apl\n\t\t\t\t(\\s* (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)?\n\n\t\t\t\t\\s*\n\n\t\t\t\t# 39: entity.function.name.apl\n\t\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)\n\n\t\t\t\t\\s*?\n\n\t\t\t\t# 40: entity.function.axis.apl\n\t\t\t\t(\n\t\t\t\t\t# 41: punctuation.definition.axis.begin.apl\n\t\t\t\t\t(\\[)\n\t\t\t\t\t\t\\s*\n\t\t\t\t\t\t(?:\n\t\t\t\t\t\t\t\\s*\n\t\t\t\t\t\t\t(?![¯0-9])\n\t\t\t\t\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t\t\t\t\t\\s*\n\n\t\t\t\t\t\t\t# 42: invalid.illegal.extra-characters.apl\n\t\t\t\t\t\t\t(.*?)\n\t\t\t\t\t\t\t|\n\t\t\t\t\t\t\t# 43: invalid.illegal.apl\n\t\t\t\t\t\t\t([^\\]]*)\n\t\t\t\t\t\t)\n\t\t\t\t\t\t\\s*\n\t\t\t\t\t# 44: punctuation.definition.axis.end.apl\n\t\t\t\t\t(\\])\n\t\t\t\t)?\n\n\t\t\t\t\\s*\n\n\t\t\t\t# 45: entity.function.operands.right.apl\n\t\t\t\t((?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+ \\s*)?\n\n\t\t\t\t# 46: punctuation.definition.operands.end.apl\n\t\t\t\t(\\))\n\t\t\t)\n\t\t)\n\n\t\t\\s*\n\n\t\t# 47: entity.function.arguments.right.apl\n\t\t(\n\t\t\t(?<=\\s|\\])\n\t\t\t(?![¯0-9])\n\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t|\n\t\t\t\\s*\n\t\t\t(\\()   # 48: punctuation.definition.arguments.begin.apl\n\t\t\t(?:\n\t\t\t\t\\s*\n\t\t\t\t(?![¯0-9])\n\t\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t\t\t\t\\s*\n\t\t\t)*\n\t\t\t(\\))   # 49: punctuation.definition.arguments.end.apl\n\t\t)?\n\t)\n\n\t\\s*\n\n\t(?:\n\t\t(⍝.*)   # 50: comment.line.lamp.apl\n\t\t|\n\t\t([^;]+) # 51: invalid.illegal.arguments.right.apl\n\t)?\n\n\t# 52: entity.function.local-variables.apl\n\t(\n\t\t# 53: Include “;”\n\t\t(\n\t\t\t(?>\n\t\t\t\t\\s*\n\t\t\t\t;\n\t\t\t\t(?:\n\t\t\t\t\t\\s*\n\t\t\t\t\t[⎕A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ]\n\t\t\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]*\n\t\t\t\t\t\\s*\n\t\t\t\t)+\n\t\t\t)+\n\t\t)\n\t\t|\n\t\t# 54: invalid.illegal.local-variables.apl\n\t\t([^⍝]+)\n\t)?\n\n\t\\s*\n\n\t# 55: comment.line.lamp.apl\n\t(⍝.*)?\n$',
      beginCaptures: {
        0: {name: 'entity.function.definition.apl'},
        1: {name: 'keyword.operator.nabla.apl'},
        10: {
          name: 'punctuation.definition.return-value.begin.apl',
          patterns: [{include: '#punct'}]
        },
        11: {
          name: 'punctuation.definition.return-value.end.apl',
          patterns: [{include: '#punct'}]
        },
        12: {name: 'keyword.operator.assignment.apl'},
        13: {
          name: 'entity.function.name.apl',
          patterns: [{include: '#embolden'}]
        },
        14: {name: 'entity.function.axis.apl'},
        15: {
          name: 'punctuation.definition.axis.begin.apl',
          patterns: [{include: '#punct'}]
        },
        16: {name: 'invalid.illegal.extra-characters.apl'},
        17: {name: 'invalid.illegal.apl'},
        18: {
          name: 'punctuation.definition.axis.end.apl',
          patterns: [{include: '#punct'}]
        },
        19: {name: 'entity.function.arguments.right.apl'},
        2: {name: 'entity.function.return-value.apl'},
        20: {
          name: 'punctuation.definition.arguments.begin.apl',
          patterns: [{include: '#punct'}]
        },
        21: {
          name: 'punctuation.definition.arguments.end.apl',
          patterns: [{include: '#punct'}]
        },
        22: {name: 'entity.function.arguments.left.apl'},
        23: {name: 'entity.function.arguments.left.optional.apl'},
        24: {
          name: 'punctuation.definition.arguments.begin.apl',
          patterns: [{include: '#punct'}]
        },
        25: {
          name: 'punctuation.definition.arguments.end.apl',
          patterns: [{include: '#punct'}]
        },
        26: {
          name: 'punctuation.definition.arguments.begin.apl',
          patterns: [{include: '#punct'}]
        },
        27: {
          name: 'punctuation.definition.arguments.end.apl',
          patterns: [{include: '#punct'}]
        },
        28: {
          name: 'punctuation.definition.arguments.begin.apl',
          patterns: [{include: '#punct'}]
        },
        29: {
          name: 'punctuation.definition.arguments.end.apl',
          patterns: [{include: '#punct'}]
        },
        3: {name: 'entity.function.return-value.shy.apl'},
        30: {
          name: 'entity.function.name.apl',
          patterns: [{include: '#embolden'}]
        },
        31: {name: 'entity.function.axis.apl'},
        32: {
          name: 'punctuation.definition.axis.begin.apl',
          patterns: [{include: '#punct'}]
        },
        33: {name: 'invalid.illegal.extra-characters.apl'},
        34: {name: 'invalid.illegal.apl'},
        35: {
          name: 'punctuation.definition.axis.end.apl',
          patterns: [{include: '#punct'}]
        },
        36: {name: 'entity.function.operands.apl'},
        37: {
          name: 'punctuation.definition.operands.begin.apl',
          patterns: [{include: '#punct'}]
        },
        38: {name: 'entity.function.operands.left.apl'},
        39: {
          name: 'entity.function.name.apl',
          patterns: [{include: '#embolden'}]
        },
        4: {
          name: 'punctuation.definition.return-value.begin.apl',
          patterns: [{include: '#punct'}]
        },
        40: {name: 'entity.function.axis.apl'},
        41: {
          name: 'punctuation.definition.axis.begin.apl',
          patterns: [{include: '#punct'}]
        },
        42: {name: 'invalid.illegal.extra-characters.apl'},
        43: {name: 'invalid.illegal.apl'},
        44: {
          name: 'punctuation.definition.axis.end.apl',
          patterns: [{include: '#punct'}]
        },
        45: {name: 'entity.function.operands.right.apl'},
        46: {
          name: 'punctuation.definition.operands.end.apl',
          patterns: [{include: '#punct'}]
        },
        47: {name: 'entity.function.arguments.right.apl'},
        48: {
          name: 'punctuation.definition.arguments.begin.apl',
          patterns: [{include: '#punct'}]
        },
        49: {
          name: 'punctuation.definition.arguments.end.apl',
          patterns: [{include: '#punct'}]
        },
        5: {
          name: 'punctuation.definition.return-value.end.apl',
          patterns: [{include: '#punct'}]
        },
        50: {name: 'comment.line.lamp.apl'},
        51: {name: 'invalid.illegal.arguments.right.apl'},
        52: {name: 'entity.function.local-variables.apl'},
        53: {patterns: [{include: '#semi'}]},
        54: {name: 'invalid.illegal.local-variables.apl'},
        55: {name: 'comment.line.lamp.apl'},
        6: {
          name: 'punctuation.definition.return-value.begin.apl',
          patterns: [{include: '#punct'}]
        },
        7: {
          name: 'punctuation.definition.return-value.end.apl',
          patterns: [{include: '#punct'}]
        },
        8: {
          name: 'punctuation.definition.return-value.begin.apl',
          patterns: [{include: '#punct'}]
        },
        9: {
          name: 'punctuation.definition.return-value.end.apl',
          patterns: [{include: '#punct'}]
        }
      },
      end: '^\\s*?(?:(∇)|(⍫))\\s*?(⍝.*?)?$',
      endCaptures: {
        1: {name: 'keyword.operator.nabla.apl'},
        2: {name: 'keyword.operator.lock.apl'},
        3: {name: 'comment.line.lamp.apl'}
      },
      name: 'meta.function.apl',
      patterns: [
        {
          captures: {
            0: {name: 'entity.function.local-variables.apl'},
            1: {patterns: [{include: '#semi'}]}
          },
          match:
            '(?x)\n^\\s*\n(\n\t(?>\n\t\t;\n\t\t(?:\n\t\t\t\\s*\n\t\t\t[⎕A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ]\n\t\t\t[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]*\n\t\t\t\\s*\n\t\t)+\n\t)+\n)',
          name: 'entity.function.definition.apl'
        },
        {include: '#main'}
      ]
    },
    dot: {
      captures: {0: {patterns: [{include: '#punct'}]}},
      match: '\\.',
      name: 'punctuation.delimiter.group.namespace.separator.apl'
    },
    'embedded-apl': {
      begin: '(?i)(<(\\?|%)(?:apl(?=\\s+)|=))',
      beginCaptures: {1: {name: 'punctuation.section.embedded.begin.apl'}},
      end: '(?<=\\s)(\\2>)',
      endCaptures: {1: {name: 'punctuation.section.embedded.end.apl'}},
      name: 'meta.embedded.block.apl',
      patterns: [{include: '#common'}]
    },
    embolden: {match: '.+', name: 'markup.bold.identifier.apl'},
    eof: {
      begin: '(?:^|(?<=\\A﻿))\\s*((\\))OFF|(\\])NEXTFILE)\\b(.*)$',
      beginCaptures: {
        1: {name: 'entity.name.command.eof.apl'},
        2: {name: 'punctuation.definition.command.apl'},
        3: {name: 'punctuation.definition.command.apl'},
        4: {patterns: [{include: '#comment'}]}
      },
      contentName: 'comment.block.documentation.apl',
      end: '(?=N)A'
    },
    field: {
      begin: '(?<=\\s|^)(:)Field(?=\\s)',
      beginCaptures: {
        0: {name: 'keyword.control.field.apl'},
        1: {name: 'punctuation.definition.field.apl'}
      },
      end: '\\s*(←.*)?(?:$|(?=⍝))',
      endCaptures: {
        0: {name: 'entity.other.initial-value.apl'},
        1: {patterns: [{include: '#common'}]}
      },
      name: 'meta.field.apl',
      patterns: [
        {
          match: '(?<=\\s|^)(Public|Private)(?=\\s|$)',
          name: 'storage.modifier.access.${1:/downcase}.apl'
        },
        {
          match: '(?<=\\s|^)(Shared|Instance|ReadOnly)(?=\\s|$)',
          name: 'storage.modifier.${1:/downcase}.apl'
        },
        {
          captures: {0: {patterns: [{include: '#strings'}]}},
          match: "'(?:[^']|'')*+'|(?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+",
          name: 'entity.name.type.apl'
        }
      ]
    },
    glob: {match: '\\*', name: 'keyword.operator.glob.wildcard.apl'},
    heredocs: {
      patterns: [
        {
          begin: '^.*?⎕INP\\s+(\'|")((?i).*?HTML?.*?|END-OF-⎕INP)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'text.embedded.html.basic',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: 'text.html.basic'}, {include: '#embedded-apl'}]
        },
        {
          begin: '^.*?⎕INP\\s+(\'|")((?i).*?(?:XML|XSLT|SVG|RSS).*?)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'text.embedded.xml',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: 'text.xml'}, {include: '#embedded-apl'}]
        },
        {
          begin: '^.*?⎕INP\\s+(\'|")((?i).*?(?:CSS|stylesheet).*?)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'source.embedded.css',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: 'source.css'}, {include: '#embedded-apl'}]
        },
        {
          begin:
            '^.*?⎕INP\\s+(\'|")((?i).*?(?:JS(?!ON)|(?:ECMA|J|Java).?Script).*?)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'source.embedded.js',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: 'source.js'}, {include: '#embedded-apl'}]
        },
        {
          begin: '^.*?⎕INP\\s+(\'|")((?i).*?(?:JSON).*?)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'source.embedded.json',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: 'source.json'}, {include: '#embedded-apl'}]
        },
        {
          begin: '^.*?⎕INP\\s+(\'|")(?i)((?:Raw|Plain)?\\s*Te?xt)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          contentName: 'text.embedded.plain',
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: '#embedded-apl'}]
        },
        {
          begin: '^.*?⎕INP\\s+(\'|")(.*?)\\1.*$',
          beginCaptures: {0: {patterns: [{include: '#common'}]}},
          end: '^.*?\\2.*?$',
          endCaptures: {0: {name: 'constant.other.apl'}},
          name: 'meta.heredoc.apl',
          patterns: [{include: '#main'}]
        }
      ]
    },
    index: {
      begin: '(?<=[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9])\\[',
      beginCaptures: {
        0: {
          name: 'punctuation.definition.item-access.begin.apl',
          patterns: [{include: '#punct'}]
        }
      },
      end: '\\]',
      endCaptures: {
        0: {
          name: 'punctuation.definition.item-access.end.apl',
          patterns: [{include: '#punct'}]
        }
      },
      name: 'meta.array.index.item-access.apl',
      patterns: [{include: '#common'}]
    },
    label: {
      captures: {
        1: {name: 'entity.label.name.apl'},
        2: {name: 'punctuation.definition.label.apl'}
      },
      match:
        '(?:^|(?<=\\A﻿))\\s*((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)(:)',
      name: 'meta.label.apl'
    },
    lambda: {
      begin: '\\{',
      beginCaptures: {
        0: {
          name: 'punctuation.definition.lambda.begin.apl',
          patterns: [{include: '#punct'}]
        }
      },
      end: '\\}',
      endCaptures: {
        0: {
          name: 'punctuation.definition.lambda.end.apl',
          patterns: [{include: '#punct'}]
        }
      },
      name: 'meta.lambda.function.apl',
      patterns: [{include: '#common'}, {include: '#lambda-variables'}]
    },
    'lambda-variables': {
      patterns: [
        {match: '⍺⍺', name: 'constant.language.lambda.operands.left.apl'},
        {match: '⍵⍵', name: 'constant.language.lambda.operands.right.apl'},
        {match: '[⍺⍶]', name: 'constant.language.lambda.arguments.left.apl'},
        {match: '[⍵⍹]', name: 'constant.language.lambda.arguments.right.apl'},
        {match: 'χ', name: 'constant.language.lambda.arguments.axis.apl'},
        {
          match: '∇∇',
          name: 'constant.language.lambda.operands.self.operator.apl'
        },
        {
          match: '∇',
          name: 'constant.language.lambda.operands.self.function.apl'
        },
        {match: 'λ', name: 'constant.language.lambda.symbol.apl'}
      ]
    },
    main: {
      patterns: [
        {include: '#heredocs'},
        {include: '#common'},
        {include: '#eof'},
        {include: '#syscmds'},
        {include: '#usercmds'}
      ]
    },
    name: {
      match: '(?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+',
      name: 'variable.other.readwrite.apl'
    },
    namespaces: {
      captures: {
        0: {
          patterns: [
            {include: '#index'},
            {match: '⎕SE', name: 'support.constant.system.namespace.apl'},
            {match: '[^\\s#.]', name: 'entity.name.tag.namespace.apl'},
            {include: '#dot'},
            {include: '#symbols'}
          ]
        }
      },
      match:
        '(?x) (?<!\\w)\n(?:\n\t(?<=\\)) \\.\n\t|\n\t(?: (?![¯0-9]) [A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+\n\t|   \\#\\#?\n\t|   ⎕SE\n\t)\n\t(?:\\[ (?:[^\\[\\]]+) \\])?+\n\t\\.\n\t(?!\\#|⎕SE\\b)\n)++',
      name: 'meta.namespaces.apl'
    },
    number: {
      match:
        '¯?[0-9][¯0-9A-Za-z]*(?:\\.[¯0-9Ee][¯0-9A-Za-z]*)*|¯?\\.[0-9Ee][¯0-9A-Za-z]*',
      name: 'constant.numeric.apl'
    },
    property: {
      begin:
        "(?xi) ^\\s*\n((:)Property)\n(?:\\s+(Numbered|Keyed))?\n(?:\\s+(Default))?\n\\s+('(?:[^']|'')*+'|(?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)",
      beginCaptures: {
        0: {name: 'meta.statement.property.apl'},
        1: {name: 'keyword.control.property.begin.apl'},
        2: {name: 'punctuation.definition.property.apl'},
        3: {name: 'storage.modifier.property.${3:/downcase}.apl'},
        4: {name: 'storage.modifier.default-property.apl'},
        5: {name: 'entity.name.property.apl', patterns: [{include: '#strings'}]}
      },
      end: '(?<=\\s|^)((:)EndProperty)(?=\\b)',
      endCaptures: {
        0: {name: 'meta.statement.end-property.apl'},
        1: {name: 'keyword.control.property.end.apl'},
        2: {name: 'punctuation.definition.property.apl'}
      },
      name: 'meta.property.apl',
      patterns: [{include: '#main'}]
    },
    punct: {
      patterns: [
        {match: '{|}', name: 'brackethighlighter.curly'},
        {match: '\\[|\\]', name: 'brackethighlighter.square'},
        {match: '\\(|\\)', name: 'brackethighlighter.round'},
        {match: '[,;.]', name: 'brackethighlighter.tag'}
      ]
    },
    sck: {
      patterns: [
        {include: '#sckRequire'},
        {include: '#sckFileSpans'},
        {include: '#sckOOP'},
        {
          captures: {1: {name: 'punctuation.definition.keyword.sck.apl'}},
          match: '(?<=\\s|^|\\A﻿)(:)[A-Za-z]+',
          name: 'keyword.control.sck.apl'
        }
      ]
    },
    sckFileSpans: {
      patterns: [
        {
          begin:
            '(?<=^|\\A﻿)\\s*((:)Namespace)(?=$|\\s)(?:\\s+((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+))?',
          beginCaptures: {
            0: {name: 'meta.statement.namespace.apl'},
            1: {name: 'keyword.control.directive.namespace.begin.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'},
            3: {name: 'entity.name.tag.namespace.apl'}
          },
          end: '^\\s*((:)EndNamespace)(?=$|\\s)',
          endCaptures: {
            0: {name: 'meta.statement.end-namespace.apl'},
            1: {name: 'keyword.control.directive.namespace.end.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          name: 'meta.namespace-script.apl',
          patterns: [{include: '#main'}]
        },
        {
          begin:
            '(?i)(?<=^|\\A﻿)\\s*((:)Interface)(?=$|\\s)(?:\\s+((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+))?',
          beginCaptures: {
            0: {name: 'meta.statement.interface.apl'},
            1: {name: 'keyword.control.directive.interface.begin.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'},
            3: {name: 'entity.other.class.interface.apl'}
          },
          end: '^\\s*((:)EndInterface)(?=$|\\s)',
          endCaptures: {
            0: {name: 'meta.statement.end-interface.apl'},
            1: {name: 'keyword.control.directive.interface.end.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          name: 'meta.interface-script.apl',
          patterns: [{include: '#main'}]
        }
      ]
    },
    sckOOP: {
      patterns: [
        {
          begin: '(?i)^\\s*((:)Access)(?=$|\\s)',
          beginCaptures: {
            1: {name: 'keyword.control.directive.access.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          end: '(?=\\s*(?:$|⍝))',
          name: 'meta.statement.access.apl',
          patterns: [
            {
              match: '(?i)(?<=\\s)(Private|Public)(?=$|\\s)',
              name: 'storage.modifier.access.${1:/downcase}.apl'
            },
            {
              match: '(?i)(?<=\\s)(Instance|Shared)(?=$|\\s)',
              name: 'storage.modifier.instantiation.${1:/downcase}.apl'
            },
            {
              match: '(?i)(?<=\\s)(Overridable|Override)(?=$|\\s)',
              name: 'storage.modifier.method.${1:/downcase}.apl'
            },
            {
              match: '(?i)(?<=\\s)WebMethod(?=$|\\s)',
              name: 'storage.modifier.method.web.apl'
            }
          ]
        },
        {
          begin: '(?i)^\\s*((:)Implements)(?=$|\\s)',
          beginCaptures: {
            1: {name: 'keyword.control.directive.implements.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          end: '(?=\\s*(?:$|⍝))',
          name: 'meta.statement.implements.apl',
          patterns: [
            {
              begin: '(?i)\\G\\s+(Constructor)(?=$|\\s)',
              beginCaptures: {
                1: {name: 'constant.language.implementation.apl'}
              },
              end: '(?=\\s*(?:$|⍝))',
              name: 'meta.constructor-spec.apl',
              patterns: [
                {
                  beginCaptures: {
                    1: {name: 'keyword.control.directive.base-constructor.apl'},
                    2: {name: 'punctuation.definition.keyword.sck.apl'},
                    3: {patterns: [{include: '#common'}]}
                  },
                  match: '(?i)\\G\\s+((:)Base)(?=$|\\s)(?:\\s+((?=\\S)[^⍝]+))?'
                }
              ]
            },
            {
              captures: {1: {name: 'constant.language.implementation.apl'}},
              match: '(?i)\\G\\s+(Destructor)(?=$|\\s)',
              name: 'meta.destructor-spec.apl'
            },
            {
              begin: '(?i)\\G\\s+(Method)(?=$|\\s)',
              beginCaptures: {
                1: {name: 'constant.language.implementation.apl'}
              },
              end: '([^\\s⍝]+)|(?=\\s*(?:$|⍝))',
              endCaptures: {
                1: {patterns: [{include: '#namespaces'}, {include: '#name'}]}
              },
              name: 'meta.method-spec.apl'
            },
            {
              begin: '(?i)\\G\\s+(Trigger)(?=$|\\s)',
              beginCaptures: {
                1: {name: 'constant.language.implementation.apl'}
              },
              end: '(?=\\s*(?:$|⍝))',
              name: 'meta.trigger-spec.apl',
              patterns: [
                {include: '#namespaces'},
                {include: '#name'},
                {include: '#comma'},
                {
                  captures: {1: {patterns: [{include: '#glob'}]}},
                  match: '\\G\\s+(\\*)(?=\\s*(?:$|⍝))'
                }
              ]
            }
          ]
        },
        {
          captures: {
            1: {name: 'keyword.control.directive.using.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'},
            3: {patterns: [{include: '#namespaces'}]},
            4: {name: 'entity.other.dotnet-namespace.apl'},
            5: {patterns: [{include: '#comma'}]},
            6: {name: 'string.unquoted.filepath.dotnet-assembly.apl'},
            7: {name: 'constant.other.reference.link'}
          },
          match:
            '(?i)^\\s*((:)Using)(?=$|\\s)(?:\\s+((?:[^\\s,⍝.]+\\.)++)?([^\\s,⍝.]+)?(?:(,)(([^\\s⍝]+)))?)?',
          name: 'meta.statement.using.apl'
        },
        {
          begin: '(?i)^\\s*((:)Attribute)(?=$|\\s)',
          beginCaptures: {
            1: {name: 'keyword.control.directive.attribute.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          end: '(?=\\s*(?:$|⍝))',
          name: 'meta.statement.attribute.apl',
          patterns: [
            {
              captures: {1: {name: 'entity.other.attribute-name.apl'}},
              match: '\\G\\s+(\\w+)'
            },
            {include: '#common'}
          ]
        },
        {
          begin: '(?i)^\\s*((:)Signature)(?=$|\\s)',
          beginCaptures: {
            1: {name: 'keyword.control.directive.signature.apl'},
            2: {name: 'punctuation.definition.keyword.sck.apl'}
          },
          end: '(?=\\s*(?:$|⍝))',
          name: 'meta.statement.signature.apl',
          patterns: [
            {
              captures: {
                1: {patterns: [{include: '#namespaces'}]},
                2: {
                  name: 'storage.type.result.dotnet.apl',
                  patterns: [{include: '#brackets'}]
                },
                3: {name: 'keyword.operator.assignment.apl'},
                4: {name: 'entity.name.method.apl'}
              },
              match:
                '\\G\\s+((?:[^\\s,⍝.]+\\.)++)?([^\\s,⍝.]+)(←)((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)',
              name: 'meta.result-type.apl'
            },
            {
              captures: {
                1: {name: 'storage.type.argument.apl'},
                2: {name: 'variable.parameter.argument.apl'}
              },
              match:
                '(?x) (?!\\G)\n((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+) \\s+\n((?![¯0-9])[A-Z_a-zÀ-ÖØ-Ýßà-öø-üþ∆⍙Ⓐ-Ⓩ¯0-9]+)',
              name: 'meta.argument-spec.apl'
            },
            {include: '#comma'}
          ]
        }
      ]
    },
    sckRequire: {
      begin: '(?<=\\s|^|\\A﻿)(:)Require(?=$|\\s)',
      beginCaptures: {
        0: {name: 'keyword.control.directive.require.apl'},
        1: {name: 'punctuation.definition.keyword.sck.apl'}
      },
      end: '([^⍝\\s]+)|(?=\\s*(?:$|⍝))',
      endCaptures: {
        1: {
          patterns: [
            {
              captures: {1: {name: 'invalid.illegal.not-allowed.apl'}},
              match: '^file://(\\.[/\\\\])?\\S*/[^/\\s]+$',
              name: 'constant.other.reference.link.file.apl'
            }
          ]
        }
      },
      name: 'meta.statement.require.apl'
    },
    semi: {
      captures: {0: {patterns: [{include: '#punct'}]}},
      match: ';',
      name: 'punctuation.separator.delimiter.semicolon.apl'
    },
    strings: {
      patterns: [
        {
          applyEndPatternLast: true,
          begin: "'",
          beginCaptures: {0: {name: 'punctuation.definition.string.begin.apl'}},
          end: "'|$",
          endCaptures: {0: {name: 'punctuation.definition.string.end.apl'}},
          name: 'string.quoted.single.apl',
          patterns: [
            {match: "''", name: 'constant.character.escape.single-quote.apl'},
            {
              match: "[^']*[^'\\n\\r\\\\]$",
              name: 'invalid.illegal.unclosed-string.apl'
            }
          ]
        },
        {
          begin: '"',
          beginCaptures: {0: {name: 'punctuation.definition.string.begin.apl'}},
          end: '"|$',
          endCaptures: {0: {name: 'punctuation.definition.string.end.apl'}},
          name: 'string.quoted.double.apl',
          patterns: [
            {
              match: '[^"]*[^"\\n\\r\\\\]$',
              name: 'invalid.illegal.unclosed-string.apl'
            }
          ]
        }
      ]
    },
    symbols: {
      patterns: [
        {
          match: '(?<=\\s)←(?=\\s|$)',
          name: 'keyword.spaced.operator.assignment.apl'
        },
        {match: '(?<=\\s)→(?=\\s|$)', name: 'keyword.spaced.control.goto.apl'},
        {
          match: '(?<=\\s)≡(?=\\s|$)',
          name: 'keyword.spaced.operator.identical.apl'
        },
        {
          match: '(?<=\\s)≢(?=\\s|$)',
          name: 'keyword.spaced.operator.not-identical.apl'
        },
        {match: '\\+', name: 'keyword.operator.plus.apl'},
        {match: '[-−]', name: 'keyword.operator.minus.apl'},
        {match: '×', name: 'keyword.operator.times.apl'},
        {match: '÷', name: 'keyword.operator.divide.apl'},
        {match: '⌊', name: 'keyword.operator.floor.apl'},
        {match: '⌈', name: 'keyword.operator.ceiling.apl'},
        {match: '[∣|]', name: 'keyword.operator.absolute.apl'},
        {match: '[⋆*]', name: 'keyword.operator.exponent.apl'},
        {match: '⍟', name: 'keyword.operator.logarithm.apl'},
        {match: '○', name: 'keyword.operator.circle.apl'},
        {match: '!', name: 'keyword.operator.factorial.apl'},
        {match: '∧', name: 'keyword.operator.and.apl'},
        {match: '∨', name: 'keyword.operator.or.apl'},
        {match: '⍲', name: 'keyword.operator.nand.apl'},
        {match: '⍱', name: 'keyword.operator.nor.apl'},
        {match: '<', name: 'keyword.operator.less.apl'},
        {match: '≤', name: 'keyword.operator.less-or-equal.apl'},
        {match: '=', name: 'keyword.operator.equal.apl'},
        {match: '≥', name: 'keyword.operator.greater-or-equal.apl'},
        {match: '>', name: 'keyword.operator.greater.apl'},
        {match: '≠', name: 'keyword.operator.not-equal.apl'},
        {match: '[∼~]', name: 'keyword.operator.tilde.apl'},
        {match: '\\?', name: 'keyword.operator.random.apl'},
        {match: '[∊∈]', name: 'keyword.operator.member-of.apl'},
        {match: '⍷', name: 'keyword.operator.find.apl'},
        {match: ',', name: 'keyword.operator.comma.apl'},
        {match: '⍪', name: 'keyword.operator.comma-bar.apl'},
        {match: '⌷', name: 'keyword.operator.squad.apl'},
        {match: '⍳', name: 'keyword.operator.iota.apl'},
        {match: '⍴', name: 'keyword.operator.rho.apl'},
        {match: '↑', name: 'keyword.operator.take.apl'},
        {match: '↓', name: 'keyword.operator.drop.apl'},
        {match: '⊣', name: 'keyword.operator.left.apl'},
        {match: '⊢', name: 'keyword.operator.right.apl'},
        {match: '⊤', name: 'keyword.operator.encode.apl'},
        {match: '⊥', name: 'keyword.operator.decode.apl'},
        {match: '\\/', name: 'keyword.operator.slash.apl'},
        {match: '⌿', name: 'keyword.operator.slash-bar.apl'},
        {match: '\\x5C', name: 'keyword.operator.backslash.apl'},
        {match: '⍀', name: 'keyword.operator.backslash-bar.apl'},
        {match: '⌽', name: 'keyword.operator.rotate-last.apl'},
        {match: '⊖', name: 'keyword.operator.rotate-first.apl'},
        {match: '⍉', name: 'keyword.operator.transpose.apl'},
        {match: '⍋', name: 'keyword.operator.grade-up.apl'},
        {match: '⍒', name: 'keyword.operator.grade-down.apl'},
        {match: '⌹', name: 'keyword.operator.quad-divide.apl'},
        {match: '≡', name: 'keyword.operator.identical.apl'},
        {match: '≢', name: 'keyword.operator.not-identical.apl'},
        {match: '⊂', name: 'keyword.operator.enclose.apl'},
        {match: '⊃', name: 'keyword.operator.pick.apl'},
        {match: '∩', name: 'keyword.operator.intersection.apl'},
        {match: '∪', name: 'keyword.operator.union.apl'},
        {match: '⍎', name: 'keyword.operator.hydrant.apl'},
        {match: '⍕', name: 'keyword.operator.thorn.apl'},
        {match: '⊆', name: 'keyword.operator.underbar-shoe-left.apl'},
        {match: '⍸', name: 'keyword.operator.underbar-iota.apl'},
        {match: '¨', name: 'keyword.operator.each.apl'},
        {match: '⍤', name: 'keyword.operator.rank.apl'},
        {match: '⌸', name: 'keyword.operator.quad-equal.apl'},
        {match: '⍨', name: 'keyword.operator.commute.apl'},
        {match: '⍣', name: 'keyword.operator.power.apl'},
        {match: '\\.', name: 'keyword.operator.dot.apl'},
        {match: '∘', name: 'keyword.operator.jot.apl'},
        {match: '⍠', name: 'keyword.operator.quad-colon.apl'},
        {match: '&', name: 'keyword.operator.ampersand.apl'},
        {match: '⌶', name: 'keyword.operator.i-beam.apl'},
        {match: '⌺', name: 'keyword.operator.quad-diamond.apl'},
        {match: '@', name: 'keyword.operator.at.apl'},
        {match: '◊', name: 'keyword.operator.lozenge.apl'},
        {match: ';', name: 'keyword.operator.semicolon.apl'},
        {match: '¯', name: 'keyword.operator.high-minus.apl'},
        {match: '←', name: 'keyword.operator.assignment.apl'},
        {match: '→', name: 'keyword.control.goto.apl'},
        {match: '⍬', name: 'constant.language.zilde.apl'},
        {match: '⋄', name: 'keyword.operator.diamond.apl'},
        {match: '⍫', name: 'keyword.operator.lock.apl'},
        {match: '⎕', name: 'keyword.operator.quad.apl'},
        {match: '##', name: 'constant.language.namespace.parent.apl'},
        {match: '#', name: 'constant.language.namespace.root.apl'},
        {match: '::', name: 'keyword.operator.error-guard.dyalog.apl'},
        {match: '⌻', name: 'keyword.operator.quad-jot.apl'},
        {match: '⌼', name: 'keyword.operator.quad-circle.apl'},
        {match: '⌾', name: 'keyword.operator.circle-jot.apl'},
        {match: '⍁', name: 'keyword.operator.quad-slash.apl'},
        {match: '⍂', name: 'keyword.operator.quad-backslash.apl'},
        {match: '⍃', name: 'keyword.operator.quad-less.apl'},
        {match: '⍄', name: 'keyword.operator.greater.apl'},
        {match: '⍅', name: 'keyword.operator.vane-left.apl'},
        {match: '⍆', name: 'keyword.operator.vane-right.apl'},
        {match: '⍇', name: 'keyword.operator.quad-arrow-left.apl'},
        {match: '⍈', name: 'keyword.operator.quad-arrow-right.apl'},
        {match: '⍊', name: 'keyword.operator.tack-down.apl'},
        {match: '⍌', name: 'keyword.operator.quad-caret-down.apl'},
        {match: '⍍', name: 'keyword.operator.quad-del-up.apl'},
        {match: '⍏', name: 'keyword.operator.vane-up.apl'},
        {match: '⍐', name: 'keyword.operator.quad-arrow-up.apl'},
        {match: '⍑', name: 'keyword.operator.tack-up.apl'},
        {match: '⍓', name: 'keyword.operator.quad-caret-up.apl'},
        {match: '⍔', name: 'keyword.operator.quad-del-down.apl'},
        {match: '⍖', name: 'keyword.operator.vane-down.apl'},
        {match: '⍗', name: 'keyword.operator.quad-arrow-down.apl'},
        {match: '⍘', name: 'keyword.operator.underbar-quote.apl'},
        {match: '⍚', name: 'keyword.operator.underbar-diamond.apl'},
        {match: '⍛', name: 'keyword.operator.underbar-jot.apl'},
        {match: '⍜', name: 'keyword.operator.underbar-circle.apl'},
        {match: '⍞', name: 'keyword.operator.quad-quote.apl'},
        {match: '⍡', name: 'keyword.operator.dotted-tack-up.apl'},
        {match: '⍢', name: 'keyword.operator.dotted-del.apl'},
        {match: '⍥', name: 'keyword.operator.dotted-circle.apl'},
        {match: '⍦', name: 'keyword.operator.stile-shoe-up.apl'},
        {match: '⍧', name: 'keyword.operator.stile-shoe-left.apl'},
        {match: '⍩', name: 'keyword.operator.dotted-greater.apl'},
        {match: '⍭', name: 'keyword.operator.stile-tilde.apl'},
        {match: '⍮', name: 'keyword.operator.underbar-semicolon.apl'},
        {match: '⍯', name: 'keyword.operator.quad-not-equal.apl'},
        {match: '⍰', name: 'keyword.operator.quad-question.apl'}
      ]
    },
    syscmds: {
      patterns: [
        {
          begin: '(?:^|(?<=\\A﻿))\\s*((\\))NS)(?=$|\\s)',
          beginCaptures: {
            1: {name: 'entity.name.command.apl'},
            2: {name: 'punctuation.definition.command.apl'}
          },
          end: '\\S+|(?=\\s*(?:$|⍝))',
          endCaptures: {
            0: {
              patterns: [
                {include: '#namespaces'},
                {include: '#name'},
                {match: '.+', name: 'invalid.illegal.bad-namespace.apl'}
              ]
            }
          },
          name: 'meta.system.command.define-namespace.apl'
        },
        {
          begin: '(?:^|(?<=\\A﻿))\\s*((\\))\\S+)',
          beginCaptures: {
            1: {name: 'entity.name.command.apl'},
            2: {name: 'punctuation.definition.command.apl'}
          },
          end: '$',
          name: 'meta.system.command.apl',
          patterns: [
            {include: '#command-arguments'},
            {include: '#command-switches'},
            {include: '#common'}
          ]
        }
      ]
    },
    sysvars: {
      captures: {
        1: {name: 'punctuation.definition.quad.apl'},
        2: {name: 'punctuation.definition.quad-quote.apl'}
      },
      match: '(?:(⎕)|(⍞))[A-Za-z]*',
      name: 'support.system.variable.apl'
    },
    usercmdInnards: {
      patterns: [
        {include: '#command-arguments'},
        {include: '#command-switches'},
        {include: '#common'}
      ]
    },
    usercmds: {
      patterns: [
        {
          begin: '(?:^|(?<=\\A﻿))\\s*((\\])(\\S+))',
          beginCaptures: {
            1: {name: 'entity.name.command.user.apl'},
            2: {name: 'punctuation.definition.command.apl'},
            3: {
              patterns: [
                {
                  captures: {0: {name: 'constant.other.reference.link'}},
                  match: '(?:\\G|^)(?:/[^/]+)++',
                  name: 'string.unquoted.filepath.apl'
                },
                {include: '#dot'},
                {include: '#glob'},
                {
                  match: '(?:^|\\G)(⎕←)',
                  name: 'keyword.operator.quad.display-result.line-by-line.apl'
                },
                {include: '#symbols'}
              ]
            }
          },
          end: '$',
          name: 'meta.user.command.apl',
          patterns: [{include: '#usercmdInnards'}]
        },
        {
          begin: '(?:^|(?<=\\A﻿))\\s*((\\]))(?=$|\\s)',
          beginCaptures: {
            1: {name: 'entity.name.command.user.help.apl'},
            2: {name: 'punctuation.definition.command.apl'}
          },
          end: '$',
          name: 'meta.user.command.apl',
          patterns: [{include: '#usercmdInnards'}]
        }
      ]
    }
  },
  scopeName: 'source.apl'
}

export default grammar
