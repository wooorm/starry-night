// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/roc-lang/roc-vscode>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.roc'],
  names: ['roc'],
  patterns: [
    {include: '#shebang'},
    {include: '#comments'},
    {include: '#import'},
    {include: '#exposes-list'},
    {include: '#requires'},
    {include: '#type-declaration'},
    {include: '#annotation'},
    {include: '#function-definition'},
    {include: '#lambda'},
    {include: '#strings'},
    {include: '#keywords'},
    {include: '#tuple-access'},
    {include: '#numbers'},
    {include: '#field-access'},
    {include: '#types-and-tags'},
    {include: '#identifiers'},
    {include: '#operators'},
    {include: '#punctuation'}
  ],
  repository: {
    annotation: {
      patterns: [
        {
          begin: '^\\s*([a-z_][A-Za-z0-9_]*!?)\\s+(:)(?![:=])(?=.*(?:->|=>))',
          beginCaptures: {
            1: {name: 'entity.name.function.roc'},
            2: {name: 'punctuation.separator.annotation.roc'}
          },
          end: '$',
          name: 'meta.annotation.function.roc',
          patterns: [{include: '#type-expression'}]
        },
        {
          begin: '^\\s*([a-z_][A-Za-z0-9_]*!?)\\s+(:)(?![:=])',
          beginCaptures: {
            1: {name: 'variable.other.definition.roc'},
            2: {name: 'punctuation.separator.annotation.roc'}
          },
          end: '$',
          name: 'meta.annotation.roc',
          patterns: [{include: '#type-expression'}]
        }
      ]
    },
    char: {
      captures: {
        1: {name: 'punctuation.definition.string.begin.roc'},
        2: {name: 'constant.character.escape.roc'},
        3: {name: 'punctuation.definition.string.end.roc'}
      },
      match:
        "(')(?:[^'\\\\]|(\\\\(?:[nrt\\\"'\\\\$]|u\\([0-9A-Fa-f]{1,6}\\))))(')",
      name: 'string.quoted.single.roc'
    },
    comment: {
      captures: {1: {name: 'punctuation.definition.comment.roc'}},
      match: '(#).*$',
      name: 'comment.line.number-sign.roc'
    },
    comments: {patterns: [{include: '#doc-comment'}, {include: '#comment'}]},
    'doc-comment': {
      begin: '^\\s*(##)(?=\\s|$)',
      beginCaptures: {1: {name: 'punctuation.definition.comment.roc'}},
      name: 'comment.block.documentation.roc',
      patterns: [
        {
          begin: '\\s*(```+)\\s*(roc)\\s*$',
          beginCaptures: {
            1: {name: 'punctuation.definition.markdown.roc'},
            2: {name: 'fenced_code.block.language.roc'}
          },
          contentName: 'meta.embedded.block.roc',
          end: '\\s*(```+)\\s*$',
          endCaptures: {1: {name: 'punctuation.definition.markdown.roc'}},
          patterns: [{include: 'source.roc'}]
        },
        {
          begin: '\\s*(```+)[^`]*$',
          beginCaptures: {1: {name: 'punctuation.definition.markdown.roc'}},
          end: '\\s*(```+)\\s*$',
          endCaptures: {1: {name: 'punctuation.definition.markdown.roc'}},
          name: 'markup.raw.block.roc'
        },
        {match: '`[^`]+`', name: 'markup.inline.raw.roc'}
      ],
      while: '^\\s*(##)(?=\\s|$)',
      whileCaptures: {1: {name: 'punctuation.definition.comment.roc'}}
    },
    escape: {
      patterns: [
        {
          match: '\\\\(?:[nrt\\"\'\\\\$]|u\\([0-9A-Fa-f]{1,6}\\))',
          name: 'constant.character.escape.roc'
        },
        {match: '\\\\.', name: 'invalid.illegal.escape.roc'}
      ]
    },
    'exposes-list': {
      begin: '\\b(module|package|exposes|app)\\s*(\\[)',
      beginCaptures: {
        1: {name: 'keyword.other.header.roc'},
        2: {name: 'punctuation.section.brackets.begin.roc'}
      },
      end: '(\\])',
      endCaptures: {1: {name: 'punctuation.section.brackets.end.roc'}},
      patterns: [
        {include: '#comment'},
        {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'entity.name.type.roc'},
        {match: '\\b[a-z_][A-Za-z0-9_]*!?', name: 'variable.other.roc'},
        {match: '\\.\\.', name: 'keyword.operator.spread.roc'},
        {include: '#punctuation'}
      ]
    },
    'field-access': {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.roc'},
            2: {name: 'entity.name.function.method.roc'}
          },
          match: '(\\.\\??)([a-z_][A-Za-z0-9_]*!?)(?=\\()'
        },
        {
          captures: {
            1: {name: 'punctuation.accessor.roc'},
            2: {name: 'variable.other.property.roc'}
          },
          match: '(\\.\\??)([a-z_][A-Za-z0-9_]*!?)'
        }
      ]
    },
    'function-definition': {
      captures: {
        1: {name: 'entity.name.function.roc'},
        2: {name: 'keyword.operator.assignment.roc'}
      },
      match: '^\\s*([a-z_][A-Za-z0-9_]*!?)\\s*(=)(?![=>])(?=\\s*\\|)'
    },
    identifiers: {
      patterns: [
        {
          captures: {1: {name: 'entity.name.function.call.roc'}},
          match: '\\b([a-z_][A-Za-z0-9_]*!?)(?=\\()'
        },
        {
          match: '\\$[A-Za-z_][A-Za-z0-9_]*',
          name: 'variable.other.mutable.roc'
        },
        {match: '\\b_\\b', name: 'variable.language.wildcard.roc'},
        {match: '\\b_[A-Za-z0-9_]+!?', name: 'variable.other.unused.roc'},
        {
          captures: {
            1: {name: 'variable.other.property.roc'},
            2: {name: 'punctuation.separator.key-value.roc'}
          },
          match: '\\b([a-z_][A-Za-z0-9_]*!?)(:)(?![:=])'
        },
        {match: '\\b[a-z_][A-Za-z0-9_]*!?', name: 'variable.other.roc'}
      ]
    },
    import: {
      begin: '^\\s*(import)\\b',
      beginCaptures: {1: {name: 'keyword.control.import.roc'}},
      end: '$',
      name: 'meta.import.roc',
      patterns: [
        {include: '#comment'},
        {include: '#string-double'},
        {
          match: '\\b(as|exposing)\\b(?![!$])',
          name: 'keyword.control.import.roc'
        },
        {
          captures: {
            1: {name: 'punctuation.separator.annotation.roc'},
            2: {patterns: [{include: '#type-expression'}]}
          },
          match: '(:)\\s*(.*?)(?=\\s*(?:#|$))'
        },
        {
          match: '\\b[A-Z][A-Za-z0-9_]*\\b',
          name: 'entity.name.type.module.roc'
        },
        {
          match: '\\b[a-z_][A-Za-z0-9_]*(?=\\.)',
          name: 'entity.name.namespace.roc'
        },
        {match: '\\b[a-z_][A-Za-z0-9_]*!?', name: 'variable.other.roc'},
        {match: '\\.\\.', name: 'keyword.operator.spread.roc'},
        {include: '#punctuation'}
      ]
    },
    interpolation: {
      begin: '(\\$\\{)',
      beginCaptures: {1: {name: 'punctuation.section.interpolation.begin.roc'}},
      contentName: 'source.roc.embedded',
      end: '(\\})',
      endCaptures: {1: {name: 'punctuation.section.interpolation.end.roc'}},
      name: 'meta.interpolation.roc',
      patterns: [
        {
          begin: '\\{',
          beginCaptures: {0: {name: 'punctuation.section.braces.roc'}},
          end: '\\}',
          endCaptures: {0: {name: 'punctuation.section.braces.roc'}},
          patterns: [{include: '$self'}]
        },
        {include: '$self'}
      ]
    },
    keywords: {
      patterns: [
        {match: '\\bfor!', name: 'keyword.control.loop.roc'},
        {
          match: '\\b(if|else|match|for|in|while|break|return)\\b(?![!$])',
          name: 'keyword.control.roc'
        },
        {match: '\\b(crash|dbg|expect)\\b(?![!$])', name: 'keyword.other.roc'},
        {match: '\\bvar\\b(?![!$])', name: 'storage.modifier.roc'},
        {match: '\\b(and|or)\\b(?![!$])', name: 'keyword.operator.word.roc'},
        {
          match: '\\b(import|exposing)\\b(?![!$])',
          name: 'keyword.control.import.roc'
        },
        {match: '\\bas\\b(?![!$])', name: 'keyword.control.as.roc'},
        {
          match:
            '\\b(app|module|package|packages|platform|hosted|interface|exposes|imports|provides|requires|generates|targets|with|has)\\b(?![!$])',
          name: 'keyword.other.header.roc'
        },
        {
          match: '\\b(where|implements)\\b(?![!$])',
          name: 'keyword.other.where.roc'
        }
      ]
    },
    lambda: {
      begin: '(?:(?<=[=(,\\[{?>:])|^)\\s*(\\|)(?!>)(?=[^|\\n]*\\|)',
      beginCaptures: {1: {name: 'punctuation.definition.parameters.begin.roc'}},
      end: '(\\|)',
      endCaptures: {1: {name: 'punctuation.definition.parameters.end.roc'}},
      name: 'meta.function.parameters.roc',
      patterns: [
        {include: '#comment'},
        {include: '#strings'},
        {include: '#numbers'},
        {match: '\\bas\\b', name: 'keyword.control.as.roc'},
        {
          captures: {
            1: {name: 'variable.other.property.roc'},
            2: {name: 'punctuation.separator.key-value.roc'}
          },
          match: '\\b([a-z_][A-Za-z0-9_]*)\\s*(:)'
        },
        {match: '\\b_\\b', name: 'variable.language.wildcard.roc'},
        {match: '\\b_[A-Za-z0-9_]+\\b', name: 'variable.other.unused.roc'},
        {match: '\\b[a-z_][A-Za-z0-9_]*!?', name: 'variable.parameter.roc'},
        {include: '#types-and-tags'},
        {match: '\\.\\.', name: 'keyword.operator.spread.roc'},
        {include: '#punctuation'}
      ]
    },
    numbers: {
      captures: {
        1: {name: 'constant.numeric.roc'},
        2: {name: 'punctuation.accessor.roc'},
        3: {name: 'storage.type.numeric.roc'},
        4: {name: 'storage.type.numeric.roc'}
      },
      match:
        '(?<![\\w$])(0[xX][0-9A-Fa-f_]+|0[oO][0-7_]+|0[bB][01_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][-+]?\\d[\\d_]*)?)(?:(\\.)([A-Z][A-Za-z0-9_]*)|(u8|u16|u32|u64|u128|i8|i16|i32|i64|i128|f32|f64|dec)\\b)?'
    },
    operators: {
      patterns: [
        {match: '\\|>', name: 'keyword.operator.pipe.roc'},
        {match: '->|=>|<-', name: 'keyword.operator.arrow.roc'},
        {match: '\\?\\?', name: 'keyword.operator.default.roc'},
        {match: '\\?', name: 'keyword.operator.try.roc'},
        {match: ':=|::', name: 'keyword.operator.type.definition.roc'},
        {match: '==|!=|<=|>=|<|>', name: 'keyword.operator.comparison.roc'},
        {match: '\\.\\.<|\\.\\.=', name: 'keyword.operator.range.roc'},
        {match: '\\.\\.\\.', name: 'keyword.other.ellipsis.roc'},
        {match: '\\.\\.', name: 'keyword.operator.spread.roc'},
        {match: '//|[+\\-*/%^]', name: 'keyword.operator.arithmetic.roc'},
        {match: '=', name: 'keyword.operator.assignment.roc'},
        {match: '!', name: 'keyword.operator.logical.roc'},
        {match: '\\|', name: 'keyword.operator.alternative.roc'},
        {match: '&|\\\\', name: 'keyword.operator.roc'},
        {match: ':', name: 'punctuation.separator.annotation.roc'}
      ]
    },
    punctuation: {
      patterns: [
        {match: ',', name: 'punctuation.separator.comma.roc'},
        {match: '[{}]', name: 'punctuation.section.braces.roc'},
        {match: '[\\[\\]]', name: 'punctuation.section.brackets.roc'},
        {match: '[()]', name: 'punctuation.section.parens.roc'},
        {match: '\\.', name: 'punctuation.accessor.roc'}
      ]
    },
    requires: {
      begin: '\\b(requires)\\b',
      beginCaptures: {1: {name: 'keyword.other.header.roc'}},
      end: '$',
      patterns: [{include: '#type-expression'}]
    },
    shebang: {match: '\\A#!.*$', name: 'comment.line.shebang.roc'},
    'string-double': {
      begin: '\\"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.roc'}},
      end: '(\\")|$',
      endCaptures: {1: {name: 'punctuation.definition.string.end.roc'}},
      name: 'string.quoted.double.roc',
      patterns: [{include: '#escape'}, {include: '#interpolation'}]
    },
    'string-multiline': {
      begin: '\\\\\\\\',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.roc'}},
      end: '$',
      name: 'string.quoted.other.multiline.roc',
      patterns: [{include: '#escape'}, {include: '#interpolation'}]
    },
    strings: {
      patterns: [
        {include: '#string-multiline'},
        {include: '#string-double'},
        {include: '#char'}
      ]
    },
    tags: {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'constant.other.tag.roc'},
    'tuple-access': {
      captures: {
        1: {name: 'punctuation.accessor.roc'},
        2: {name: 'variable.other.property.index.roc'}
      },
      match: '(?<=[A-Za-z0-9_!)\\]}])(\\.)(\\d+)\\b'
    },
    'type-declaration': {
      begin:
        '^\\s*([A-Z][A-Za-z0-9_]*)(?:(\\()([^)]*)(\\)))?\\s*(:=|::|:)(?![:=])',
      beginCaptures: {
        1: {name: 'entity.name.type.roc'},
        2: {name: 'punctuation.section.parens.begin.roc'},
        3: {
          patterns: [
            {
              match: '\\b[a-z_][A-Za-z0-9_]*\\b',
              name: 'entity.name.type.parameter.roc'
            },
            {include: '#punctuation'}
          ]
        },
        4: {name: 'punctuation.section.parens.end.roc'},
        5: {name: 'keyword.operator.type.definition.roc'}
      },
      end: '(?=\\.\\{)|$',
      name: 'meta.type.declaration.roc',
      patterns: [{include: '#type-expression'}]
    },
    'type-expression': {
      patterns: [
        {include: '#comment'},
        {
          match: '\\b(where|implements)\\b(?![!$])',
          name: 'keyword.other.where.roc'
        },
        {
          begin: '(?<!\\bwhere\\s)(\\[)',
          beginCaptures: {1: {name: 'punctuation.section.brackets.begin.roc'}},
          end: '(\\])',
          endCaptures: {1: {name: 'punctuation.section.brackets.end.roc'}},
          name: 'meta.type.tag-union.roc',
          patterns: [
            {include: '#comment'},
            {include: '#type-parens'},
            {
              captures: {
                1: {name: 'keyword.operator.spread.roc'},
                2: {name: 'entity.name.type.parameter.roc'}
              },
              match: '(\\.\\.)([a-z_][A-Za-z0-9_]*)?'
            },
            {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'constant.other.tag.roc'},
            {include: '#punctuation'}
          ]
        },
        {include: '#type-parens'},
        {
          begin: '(\\{)',
          beginCaptures: {1: {name: 'punctuation.section.braces.begin.roc'}},
          end: '(\\})',
          endCaptures: {1: {name: 'punctuation.section.braces.end.roc'}},
          name: 'meta.type.record.roc',
          patterns: [
            {include: '#comment'},
            {
              captures: {
                1: {name: 'variable.other.property.roc'},
                2: {name: 'punctuation.separator.annotation.roc'}
              },
              match: '\\b([a-z_][A-Za-z0-9_]*!?)\\s*(\\?:|:)(?![:=])'
            },
            {match: '\\?\\?', name: 'keyword.operator.default.roc'},
            {include: '#type-expression'},
            {include: '#strings'},
            {include: '#numbers'},
            {include: '#tags'}
          ]
        },
        {
          captures: {
            1: {name: 'punctuation.accessor.roc'},
            2: {name: 'variable.other.property.roc'}
          },
          match: '(\\.)([a-z_][A-Za-z0-9_]*!?)'
        },
        {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'entity.name.type.roc'},
        {match: '\\b_\\b', name: 'variable.language.wildcard.roc'},
        {
          match: '\\b[a-z_][A-Za-z0-9_]*\\b',
          name: 'entity.name.type.parameter.roc'
        },
        {match: '->|=>', name: 'keyword.operator.arrow.roc'},
        {match: '\\.\\.', name: 'keyword.operator.spread.roc'},
        {match: ':', name: 'punctuation.separator.annotation.roc'},
        {include: '#punctuation'}
      ]
    },
    'type-parens': {
      begin: '(\\()',
      beginCaptures: {1: {name: 'punctuation.section.parens.begin.roc'}},
      end: '(\\))',
      endCaptures: {1: {name: 'punctuation.section.parens.end.roc'}},
      patterns: [{include: '#type-expression'}]
    },
    'types-and-tags': {
      patterns: [
        {
          captures: {
            1: {name: 'entity.name.type.roc'},
            2: {name: 'entity.name.type.roc'}
          },
          match:
            '(?:(?<=\\.)|\\b)([A-Z][A-Za-z0-9_]*)(?=\\.)|(?<=[)}\\]]\\.)([A-Z][A-Za-z0-9_]*)\\b'
        },
        {include: '#tags'}
      ]
    }
  },
  scopeName: 'source.roc'
}

export default grammar
