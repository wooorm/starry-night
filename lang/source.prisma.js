// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/prisma/vscode-prisma>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.prisma'],
  names: ['prisma'],
  patterns: [
    {include: '#triple_comment'},
    {include: '#double_comment'},
    {include: '#multi_line_comment'},
    {include: '#types_block_definition'},
    {include: '#namespace_block_definition'},
    {include: '#model_block_definition'},
    {include: '#config_block_definition'},
    {include: '#enum_block_definition'},
    {include: '#generic_mixin_block_definition'},
    {include: '#type_definition'}
  ],
  repository: {
    array: {
      begin: '\\[',
      beginCaptures: {1: {name: 'punctuation.definition.tag.prisma'}},
      end: '\\]',
      endCaptures: {1: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.array',
      patterns: [{include: '#double_comment_inline'}, {include: '#value'}]
    },
    assignment: {
      patterns: [
        {
          begin: '^\\s*(\\w+)\\s*(=)\\s*',
          beginCaptures: {
            1: {name: 'variable.other.assignment.prisma'},
            2: {name: 'keyword.operator.terraform'}
          },
          end: '\\n',
          patterns: [{include: '#value'}, {include: '#double_comment_inline'}]
        }
      ]
    },
    attribute: {
      captures: {1: {name: 'entity.name.function.attribute.prisma'}},
      match: '(@@?[\\w\\.]+)',
      name: 'source.prisma.attribute'
    },
    attribute_with_arguments: {
      begin: '(@@?[\\w\\.]+)(\\()',
      beginCaptures: {
        1: {name: 'entity.name.function.attribute.prisma'},
        2: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.attribute.with_arguments',
      patterns: [
        {include: '#double_comment_inline'},
        {include: '#named_argument'},
        {include: '#value'}
      ]
    },
    backtick_escape: {
      match: '\\\\[`\\\\]',
      name: 'constant.character.escape.prisma'
    },
    backtick_string: {
      begin: '`',
      beginCaptures: {0: {name: 'string.quoted.backtick.start.prisma'}},
      end: '`',
      endCaptures: {0: {name: 'string.quoted.backtick.end.prisma'}},
      name: 'string.quoted.backtick.prisma',
      patterns: [{include: '#backtick_escape'}]
    },
    boolean: {
      match: '\\b(true|false)\\b',
      name: 'constant.language.boolean.prisma'
    },
    config_block_definition: {
      begin: '^\\s*(generator|datasource)\\s+([A-Za-z][\\w]*)\\s+({)',
      beginCaptures: {
        1: {name: 'storage.type.config.prisma'},
        2: {name: 'entity.name.type.config.prisma'},
        3: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {1: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#mixin_inclusion'},
        {include: '#assignment'}
      ]
    },
    double_comment: {begin: '//', end: '$\\n?', name: 'comment.prisma'},
    double_comment_inline: {match: '//[^\\n]*', name: 'comment.prisma'},
    double_quoted_string: {
      begin: '"',
      beginCaptures: {0: {name: 'string.quoted.double.start.prisma'}},
      end: '"|$',
      endCaptures: {0: {name: 'string.quoted.double.end.prisma'}},
      name: 'unnamed',
      patterns: [
        {include: '#string_interpolation'},
        {match: '\\\\.', name: 'constant.character.escape.prisma'},
        {
          match: '([\\w\\-\\/\\._%@:\\?=]+)',
          name: 'string.quoted.double.prisma'
        }
      ]
    },
    enum_block_definition: {
      begin: '^\\s*(enum)\\s+(?:(mixin)\\s+)?([A-Za-z][\\w]*)\\s*({)',
      beginCaptures: {
        1: {name: 'storage.type.enum.prisma'},
        2: {name: 'storage.modifier.mixin.prisma'},
        3: {name: 'entity.name.type.enum.prisma'},
        4: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#mixin_inclusion'},
        {include: '#enum_value_definition'}
      ]
    },
    enum_value_definition: {
      patterns: [
        {
          captures: {1: {name: 'variable.other.assignment.prisma'}},
          match: '^\\s*(\\w+)\\s*'
        },
        {include: '#attribute_with_arguments'},
        {include: '#attribute'}
      ]
    },
    field_definition: {
      name: 'scalar.field',
      patterns: [
        {
          captures: {
            1: {name: 'variable.other.assignment.prisma'},
            2: {name: 'invalid.illegal.colon.prisma'},
            3: {name: 'variable.language.relations.prisma'},
            4: {name: 'support.type.primitive.prisma'},
            5: {name: 'keyword.operator.list_type.prisma'},
            6: {name: 'keyword.operator.optional_type.prisma'},
            7: {name: 'invalid.illegal.required_type.prisma'}
          },
          match:
            '^\\s*(\\w+)(\\s*:)?\\s+((?!(?:Int|BigInt|String|DateTime|Bytes|Decimal|Float|Json|Boolean)\\b)\\b\\w+)?(Int|BigInt|String|DateTime|Bytes|Decimal|Float|Json|Boolean)?(\\[\\])?(\\?)?(\\!)?'
        },
        {include: '#attribute_with_arguments'},
        {include: '#attribute'}
      ]
    },
    functional: {
      begin: '(\\w+)(\\()',
      beginCaptures: {
        1: {name: 'support.function.functional.prisma'},
        2: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.functional',
      patterns: [{include: '#double_comment_inline'}, {include: '#value'}]
    },
    generic_mixin_block_definition: {
      begin:
        '^\\s*((?!namespace\\b|types\\b)[A-Za-z_]\\w*)\\s+(mixin)\\s+([A-Za-z_]\\w*)\\s*({)',
      beginCaptures: {
        1: {name: 'storage.type.config.prisma'},
        2: {name: 'storage.modifier.mixin.prisma'},
        3: {name: 'entity.name.type.mixin.prisma'},
        4: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#mixin_inclusion'},
        {include: '#assignment'},
        {include: '#attribute_with_arguments'},
        {include: '#attribute'}
      ]
    },
    identifier: {
      patterns: [
        {match: '\\b(\\w)+\\b', name: 'support.constant.constant.prisma'}
      ]
    },
    literal: {
      name: 'source.prisma.literal',
      patterns: [
        {include: '#boolean'},
        {include: '#number'},
        {include: '#double_quoted_string'},
        {include: '#single_quoted_string'},
        {include: '#backtick_string'},
        {include: '#identifier'}
      ]
    },
    map_key: {
      name: 'source.prisma.key',
      patterns: [
        {
          captures: {
            1: {name: 'variable.parameter.key.prisma'},
            2: {name: 'punctuation.definition.separator.key-value.prisma'}
          },
          match: '(\\w+)\\s*(:)\\s*'
        }
      ]
    },
    mixin_inclusion: {
      captures: {
        1: {name: 'keyword.operator.mixin.prisma'},
        2: {name: 'entity.name.type.mixin.prisma'}
      },
      match: '(\\+)[ \\t]*([A-Za-z_]\\w*(?:[ \\t]*\\.[ \\t]*[A-Za-z_]\\w*)*)'
    },
    model_block_definition: {
      begin:
        '^\\s*(model|type|view)\\s+(?:(mixin)\\s+)?([A-Za-z][\\w]*)\\s*({)',
      beginCaptures: {
        1: {name: 'storage.type.model.prisma'},
        2: {name: 'storage.modifier.mixin.prisma'},
        3: {name: 'entity.name.type.model.prisma'},
        4: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#mixin_inclusion'},
        {include: '#field_definition'}
      ]
    },
    multi_line_comment: {begin: '/\\*', end: '\\*/', name: 'comment.prisma'},
    named_argument: {
      name: 'source.prisma.named_argument',
      patterns: [{include: '#map_key'}, {include: '#value'}]
    },
    namespace_block_definition: {
      begin: '^\\s*(namespace)\\s+([A-Za-z][\\w]*)\\s*({)',
      beginCaptures: {
        1: {name: 'storage.type.namespace.prisma'},
        2: {name: 'entity.name.type.namespace.prisma'},
        3: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#model_block_definition'},
        {include: '#enum_block_definition'},
        {include: '#generic_mixin_block_definition'},
        {include: '#type_definition'}
      ]
    },
    number: {
      match:
        '((0(x|X)[0-9a-fA-F]*)|(\\+|-)?\\b(([0-9]+\\.?[0-9]*)|(\\.[0-9]+))((e|E)(\\+|-)?[0-9]+)?)([LlFfUuDdg]|UL|ul)?\\b',
      name: 'constant.numeric.prisma'
    },
    single_quoted_string: {
      begin: "'",
      beginCaptures: {0: {name: 'string.quoted.single.start.prisma'}},
      end: "'|$",
      endCaptures: {0: {name: 'string.quoted.single.end.prisma'}},
      name: 'string.quoted.single.prisma',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.prisma'}]
    },
    string_interpolation: {
      patterns: [
        {
          begin: '\\$\\{',
          beginCaptures: {
            0: {name: 'keyword.control.interpolation.start.prisma'}
          },
          end: '\\s*\\}',
          endCaptures: {0: {name: 'keyword.control.interpolation.end.prisma'}},
          name: 'source.tag.embedded.source.prisma',
          patterns: [{include: '#value'}]
        }
      ]
    },
    tagged_literal: {
      patterns: [
        {include: '#tagged_literal_sql_backtick'},
        {include: '#tagged_literal_json_backtick'},
        {include: '#tagged_literal_sql_quoted'},
        {include: '#tagged_literal_json_single_quoted'},
        {include: '#tagged_literal_other'}
      ]
    },
    tagged_literal_json_backtick: {
      begin: '\\b((?:[A-Za-z_]\\w*\\.)?(?:jsonb|json))\\b([ \\t]*)(`)',
      beginCaptures: {
        1: {name: 'entity.name.function.tagged-template.prisma'},
        3: {name: 'punctuation.definition.string.begin.prisma'}
      },
      contentName: 'meta.embedded.block.json',
      end: '`',
      endCaptures: {0: {name: 'punctuation.definition.string.end.prisma'}},
      patterns: [{include: '#backtick_escape'}, {include: 'source.json'}]
    },
    tagged_literal_json_single_quoted: {
      captures: {
        1: {name: 'entity.name.function.tagged-template.prisma'},
        3: {name: 'punctuation.definition.string.begin.prisma'},
        4: {
          name: 'meta.embedded.block.json',
          patterns: [
            {match: '\\\\.', name: 'constant.character.escape.prisma'},
            {include: 'source.json'}
          ]
        },
        5: {name: 'punctuation.definition.string.end.prisma'}
      },
      match:
        "\\b((?:[A-Za-z_]\\w*\\.)?(?:jsonb|json))\\b([ \\t]*)(')((?:\\\\.|[^'])*)(')"
    },
    tagged_literal_other: {
      captures: {1: {name: 'entity.name.function.tagged-template.prisma'}},
      match: '\\b([A-Za-z_]\\w*(?:\\.[A-Za-z_]\\w*)?)\\b(?=[ \\t]*[`\'"])'
    },
    tagged_literal_sql_backtick: {
      begin: '\\b((?:[A-Za-z_]\\w*\\.)?sql)\\b([ \\t]*)(`)',
      beginCaptures: {
        1: {name: 'entity.name.function.tagged-template.prisma'},
        3: {name: 'punctuation.definition.string.begin.prisma'}
      },
      contentName: 'meta.embedded.block.sql',
      end: '`',
      endCaptures: {0: {name: 'punctuation.definition.string.end.prisma'}},
      patterns: [
        {include: '#backtick_escape'},
        {
          captures: {1: {name: 'punctuation.definition.comment.sql'}},
          match: '(--)(?:\\\\.|[^`\\\\])*',
          name: 'comment.line.double-dash.sql'
        },
        {
          begin: '\\$(\\w*)\\$',
          end: '\\$\\1\\$',
          name: 'string.quoted.other.sql'
        },
        {
          match: "[Ee]'(?:\\\\.|''|[^'\\\\])*'",
          name: 'string.quoted.single.sql'
        },
        {include: 'source.sql'}
      ]
    },
    tagged_literal_sql_quoted: {
      captures: {
        1: {name: 'entity.name.function.tagged-template.prisma'},
        3: {name: 'punctuation.definition.string.begin.prisma'},
        4: {
          name: 'meta.embedded.block.sql',
          patterns: [
            {match: '\\\\.', name: 'constant.character.escape.prisma'},
            {include: 'source.sql'}
          ]
        },
        5: {name: 'punctuation.definition.string.end.prisma'}
      },
      match:
        '\\b((?:[A-Za-z_]\\w*\\.)?sql)\\b([ \\t]*)([\'"])((?:\\\\.|(?!\\3).)*)(\\3)'
    },
    triple_comment: {begin: '///', end: '$\\n?', name: 'comment.prisma'},
    type_alias_definition: {
      patterns: [
        {
          captures: {
            1: {name: 'entity.name.type.alias.prisma'},
            2: {name: 'keyword.operator.assignment.prisma'},
            3: {name: 'support.type.primitive.prisma'}
          },
          match: '^\\s*(\\w+)\\s*(=)\\s*(\\w+)'
        },
        {include: '#attribute_with_arguments'},
        {include: '#attribute'}
      ]
    },
    type_definition: {
      patterns: [
        {
          captures: {
            1: {name: 'storage.type.type.prisma'},
            2: {name: 'entity.name.type.type.prisma'},
            3: {name: 'support.type.primitive.prisma'}
          },
          match: '^\\s*(type)\\s+(\\w+)\\s*=\\s*(\\w+)'
        },
        {include: '#attribute_with_arguments'},
        {include: '#attribute'}
      ]
    },
    types_block_definition: {
      begin: '^\\s*(types)\\s*({)',
      beginCaptures: {
        1: {name: 'storage.type.types.prisma'},
        2: {name: 'punctuation.definition.tag.prisma'}
      },
      end: '\\s*\\}',
      endCaptures: {0: {name: 'punctuation.definition.tag.prisma'}},
      name: 'source.prisma.embedded.source',
      patterns: [
        {include: '#triple_comment'},
        {include: '#double_comment'},
        {include: '#multi_line_comment'},
        {include: '#type_alias_definition'}
      ]
    },
    value: {
      name: 'source.prisma.value',
      patterns: [
        {include: '#tagged_literal'},
        {include: '#array'},
        {include: '#functional'},
        {include: '#literal'}
      ]
    }
  },
  scopeName: 'source.prisma'
}

export default grammar
