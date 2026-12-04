// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/a5huynh/vscode-ron>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.ron'],
  names: ['ron'],
  patterns: [{include: '#expression'}],
  repository: {
    array: {
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.section.array.begin.ron'}},
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.section.array.end.ron'}},
      name: 'meta.structure.array.ron',
      patterns: [
        {include: '#value'},
        {include: '#option'},
        {include: '#struct-name'},
        {include: '#enum-variant'},
        {match: ',', name: 'punctuation.separator.array.ron'}
      ]
    },
    attribute: {
      begin: '(#)\\s*(!)\\s*(\\[)',
      beginCaptures: {
        1: {name: 'punctuation.definition.attribute.ron'},
        2: {name: 'punctuation.definition.attribute.ron'},
        3: {name: 'punctuation.definition.attribute.begin.ron'}
      },
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.definition.attribute.end.ron'}},
      name: 'meta.attribute.ron',
      patterns: [
        {include: '#block_comment'},
        {include: '#line_comment'},
        {
          begin: '\\b(enable)\\s*(\\()',
          beginCaptures: {
            1: {name: 'keyword.other.attribute.ron'},
            2: {name: 'punctuation.section.parens.begin.ron'}
          },
          end: '\\)',
          endCaptures: {0: {name: 'punctuation.section.parens.end.ron'}},
          patterns: [
            {include: '#block_comment'},
            {include: '#line_comment'},
            {
              match: '[A-Za-z_][A-Za-z_0-9]*',
              name: 'support.constant.extension.ron'
            },
            {match: ',', name: 'punctuation.separator.attribute.ron'}
          ]
        }
      ]
    },
    block_comment: {
      begin: '/\\*',
      end: '\\*/',
      name: 'comment.block.ron',
      patterns: [{include: '#block_comment'}]
    },
    character: {
      begin: "(?<!\\w)(b?)(')",
      beginCaptures: {
        1: {name: 'storage.type.string.ron'},
        2: {name: 'punctuation.definition.string.begin.ron'}
      },
      contentName: 'constant.character.ron',
      end: "'",
      endCaptures: {0: {name: 'punctuation.definition.string.end.ron'}},
      name: 'string.quoted.single.ron',
      patterns: [{include: '#escapes'}]
    },
    constant: {match: '\\b(true|false)\\b', name: 'constant.language.ron'},
    dictionary: {
      begin: '\\{',
      beginCaptures: {0: {name: 'punctuation.section.dictionary.begin.ron'}},
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.section.dictionary.end.ron'}},
      patterns: [
        {include: '#value'},
        {include: '#option'},
        {include: '#struct-name'},
        {include: '#object'},
        {include: '#enum-variant'},
        {match: ',', name: 'punctuation.separator.dictionary.ron'},
        {match: ':', name: 'punctuation.separator.dictionary.key-value.ron'}
      ]
    },
    'enum-variant': {match: '[a-z_][A-Za-z_0-9]*', name: 'entity.name.tag.ron'},
    escapes: {
      captures: {
        1: {name: 'constant.character.escape.backslash.ron'},
        2: {name: 'constant.character.escape.bit.ron'},
        3: {name: 'constant.character.escape.unicode.ron'},
        4: {name: 'constant.character.escape.unicode.punctuation.ron'},
        5: {name: 'constant.character.escape.unicode.punctuation.ron'}
      },
      match: '(\\\\)(?:(x[0-9a-fA-F]{2})|(u(\\{)[0-9a-fA-F]{1,6}(\\}))|.)',
      name: 'constant.character.escape.ron'
    },
    expression: {
      patterns: [
        {include: '#attribute'},
        {include: '#array'},
        {include: '#block_comment'},
        {include: '#constant'},
        {include: '#dictionary'},
        {include: '#line_comment'},
        {include: '#number'},
        {include: '#range'},
        {include: '#raw_string'},
        {include: '#struct-field'},
        {include: '#option'},
        {include: '#struct-name'},
        {include: '#object'},
        {include: '#string'},
        {include: '#character'},
        {include: '#enum-variant'}
      ]
    },
    line_comment: {
      begin: '//',
      end: '$',
      name: 'comment.line.double-slash.ron'
    },
    number: {
      patterns: [
        {
          captures: {1: {name: 'storage.type.numeric.ron'}},
          match: '(?<!\\w)[+-]?\\b(?:inf|NaN)(f32|f64)?\\b(?!\\s*:)',
          name: 'constant.language.float.ron'
        },
        {
          captures: {1: {name: 'storage.type.numeric.ron'}},
          match:
            '(?<!\\w)[+-]?\\b0x[0-9a-fA-F][0-9a-fA-F_]*((?:[iu](?:8|16|32|64|128)))?\\b',
          name: 'constant.numeric.hex.ron'
        },
        {
          captures: {1: {name: 'storage.type.numeric.ron'}},
          match: '(?<!\\w)[+-]?\\b0b[01][01_]*((?:[iu](?:8|16|32|64|128)))?\\b',
          name: 'constant.numeric.binary.ron'
        },
        {
          captures: {1: {name: 'storage.type.numeric.ron'}},
          match:
            '(?<!\\w)[+-]?\\b0o[0-7][0-7_]*((?:[iu](?:8|16|32|64|128)))?\\b',
          name: 'constant.numeric.octal.ron'
        },
        {
          captures: {1: {name: 'storage.type.numeric.ron'}},
          match:
            '(?<!\\w)[+-]?(?:\\b[0-9][0-9_]*(?:\\.(?!\\.)(?:[0-9][0-9_]*)?)?|(?<!\\.)\\.[0-9][0-9_]*)(?:[eE][+-]?[0-9_]*[0-9][0-9_]*)?((?:[iu](?:8|16|32|64|128))|f(?:32|64))?(?!\\w)',
          name: 'constant.numeric.ron'
        }
      ]
    },
    object: {
      begin: '\\(',
      beginCaptures: {0: {name: 'punctuation.section.parens.begin.ron'}},
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.section.parens.end.ron'}},
      patterns: [
        {include: '#value'},
        {include: '#dictionary'},
        {include: '#struct-field'},
        {include: '#option'},
        {include: '#struct-name'},
        {include: '#enum-variant'},
        {include: '#object'},
        {match: ',', name: 'punctuation.separator.parens.ron'}
      ]
    },
    option: {match: '\\b(?:Some|None)\\b', name: 'entity.name.type.option.ron'},
    range: {match: '\\.\\.=?', name: 'keyword.operator.range.ron'},
    raw_string: {
      begin: '\\b(b?r)(#*)(\\")',
      beginCaptures: {
        1: {name: 'storage.type.string.ron'},
        2: {name: 'punctuation.definition.string.begin.ron'},
        3: {name: 'punctuation.definition.string.begin.ron'}
      },
      end: '(\\")(\\2)',
      endCaptures: {
        1: {name: 'punctuation.definition.string.end.ron'},
        2: {name: 'punctuation.definition.string.end.ron'}
      },
      name: 'string.quoted.other.raw.ron'
    },
    string: {
      begin: '(?<!\\w)(b?)(\\")',
      beginCaptures: {
        1: {name: 'storage.type.string.ron'},
        2: {name: 'punctuation.definition.string.begin.ron'}
      },
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.ron'}},
      name: 'string.quoted.double.ron',
      patterns: [{include: '#escapes'}]
    },
    'struct-field': {
      captures: {
        1: {name: 'variable.other.member.ron'},
        2: {name: 'punctuation.separator.key-value.ron'}
      },
      match: '([a-z_][A-Za-z_0-9]*)\\s*(:)'
    },
    'struct-name': {match: '[A-Z][A-Za-z_0-9]*', name: 'entity.name.type.ron'},
    value: {
      patterns: [
        {include: '#array'},
        {include: '#block_comment'},
        {include: '#constant'},
        {include: '#dictionary'},
        {include: '#line_comment'},
        {include: '#number'},
        {include: '#range'},
        {include: '#object'},
        {include: '#raw_string'},
        {include: '#string'},
        {include: '#character'}
      ]
    }
  },
  scopeName: 'source.ron'
}

export default grammar
