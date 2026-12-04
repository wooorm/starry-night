// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/awslabs/smithy-vscode>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.smithy'],
  names: ['smithy'],
  patterns: [
    {include: '#comment'},
    {
      begin:
        '^(\\$)("(?:[^"\\\\]|\\\\.)*"|[A-Za-z_][A-Za-z0-9_]*)[ \\t]*(:)[ \\t]*',
      beginCaptures: {
        1: {name: 'keyword.statement.control.smithy'},
        2: {name: 'support.type.property-name.smithy'},
        3: {name: 'punctuation.separator.dictionary.pair.smithy'}
      },
      end: '\\n',
      name: 'meta.keyword.statement.control.smithy',
      patterns: [
        {include: '#value'},
        {match: '[^\\s,]', name: 'invalid.illegal.control.smithy'}
      ]
    },
    {
      begin:
        '^(metadata)\\s+("(?:[^"\\\\]|\\\\.)*"|[A-Za-z_][A-Za-z0-9_]*)\\s*(=)\\s*',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'variable.other.smithy'},
        3: {name: 'keyword.operator.smithy'}
      },
      end: '\\n',
      name: 'meta.keyword.statement.metadata.smithy',
      patterns: [{include: '#value'}]
    },
    {
      begin: '^(namespace)\\s+',
      beginCaptures: {1: {name: 'keyword.statement.smithy'}},
      end: '\\n',
      name: 'meta.keyword.statement.namespace.smithy',
      patterns: [
        {
          match: '[A-Za-z_][A-Za-z0-9_]*(\\.[A-Za-z_][A-Za-z0-9_]*)*',
          name: 'entity.name.type.smithy'
        },
        {include: '#comment'},
        {match: '[^\\s,]', name: 'invalid.illegal.namespace.smithy'}
      ]
    },
    {
      begin: '^(use)\\s+',
      beginCaptures: {1: {name: 'keyword.statement.smithy'}},
      end: '\\n',
      name: 'meta.keyword.statement.use.smithy',
      patterns: [
        {
          match:
            '[A-Za-z_][A-Za-z0-9_]*(\\.[A-Za-z_][A-Za-z0-9_]*)*#[A-Za-z_][A-Za-z0-9_]*(\\.[A-Za-z_][A-Za-z0-9_]*)*',
          name: 'entity.name.type.smithy'
        },
        {include: '#comment'},
        {match: '[^\\s,]', name: 'invalid.illegal.use.smithy'}
      ]
    },
    {include: '#trait'},
    {
      begin:
        '(?:^|(?<=[\\s)]))(byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document)\\s+([A-Za-z_][A-Za-z0-9_]*)',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'entity.name.type.smithy'}
      },
      end: '(?<=\\])|(?=^[ \\t]*(?!with\\b|\\[|$)\\S)',
      name: 'meta.keyword.statement.shape.smithy',
      patterns: [{include: '#shape_header'}]
    },
    {
      begin:
        '(?:^|(?<=[\\s)]))(list|set|map|structure|union)\\s+([A-Za-z_][A-Za-z0-9_]*)',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'entity.name.type.smithy'}
      },
      end: '(?<=\\})|(?=^[ \\t]*(?!with\\b|//|\\{|$)\\S)',
      name: 'meta.keyword.statement.shape.smithy',
      patterns: [
        {include: '#shape_header'},
        {
          begin: '\\{',
          beginCaptures: {
            0: {name: 'punctuation.definition.dictionary.begin.smithy'}
          },
          end: '\\}|(?=^(?:apply|byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document|list|set|map|structure|union|enum|intEnum|service|resource|operation)[ \\t]+[A-Za-z_])',
          endCaptures: {
            0: {name: 'punctuation.definition.dictionary.end.smithy'}
          },
          patterns: [{include: '#member_body'}]
        }
      ]
    },
    {
      begin: '(?:^|(?<=[\\s)]))(enum|intEnum)\\s+([A-Za-z_][A-Za-z0-9_]*)',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'entity.name.type.smithy'}
      },
      end: '(?<=\\})|(?=^[ \\t]*(?!with\\b|//|\\{|$)\\S)',
      name: 'meta.keyword.statement.shape.smithy',
      patterns: [
        {include: '#shape_header'},
        {
          begin: '\\{',
          beginCaptures: {
            0: {name: 'punctuation.definition.dictionary.begin.smithy'}
          },
          end: '\\}|(?=^(?:apply|byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document|list|set|map|structure|union|enum|intEnum|service|resource|operation)[ \\t]+[A-Za-z_])',
          endCaptures: {
            0: {name: 'punctuation.definition.dictionary.end.smithy'}
          },
          patterns: [{include: '#enum_body'}]
        }
      ]
    },
    {
      begin:
        '(?:^|(?<=[\\s)]))(service|resource|operation)\\s+([A-Za-z_][A-Za-z0-9_]*)',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'entity.name.type.smithy'}
      },
      end: '(?<=\\})|(?=^[ \\t]*(?!with\\b|//|\\{|$)\\S)',
      name: 'meta.keyword.statement.shape.smithy',
      patterns: [
        {include: '#shape_header'},
        {
          begin: '\\{',
          beginCaptures: {
            0: {name: 'punctuation.definition.dictionary.begin.smithy'}
          },
          end: '\\}|(?=^(?:apply|byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document|list|set|map|structure|union|enum|intEnum|service|resource|operation)[ \\t]+[A-Za-z_])',
          endCaptures: {
            0: {name: 'punctuation.definition.dictionary.end.smithy'}
          },
          patterns: [{include: '#node_body'}]
        }
      ]
    },
    {
      begin: '\\{',
      beginCaptures: {
        0: {name: 'punctuation.definition.dictionary.begin.smithy'}
      },
      end: '\\}|(?=^(?:apply|byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document|list|set|map|structure|union|enum|intEnum|service|resource|operation)[ \\t]+[A-Za-z_])',
      endCaptures: {0: {name: 'punctuation.definition.dictionary.end.smithy'}},
      patterns: [{include: '#member_body'}]
    },
    {
      begin: '^(apply)\\s+([A-Za-z_][A-Za-z0-9_\\.#$]*)\\s*(\\{)',
      beginCaptures: {
        1: {name: 'keyword.statement.smithy'},
        2: {name: 'entity.name.type.smithy'},
        3: {name: 'punctuation.definition.dictionary.begin.smithy'}
      },
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.definition.dictionary.end.smithy'}},
      name: 'meta.keyword.statement.apply.smithy',
      patterns: [{include: '#trait'}, {include: '#comment'}]
    },
    {
      begin: '^(apply)\\s+',
      beginCaptures: {1: {name: 'keyword.statement.smithy'}},
      end: '\\n',
      name: 'meta.keyword.statement.apply.smithy',
      patterns: [
        {include: '#trait'},
        {include: '#shapeid'},
        {include: '#comment'},
        {match: '[^\\s,]', name: 'invalid.illegal.apply.smithy'}
      ]
    },
    {
      begin: '^(?:([1-9][0-9]*)(\\.)[ \\t]+)?([A-Za-z_][A-Za-z0-9_]*)(:)\\s*',
      beginCaptures: {
        1: {name: 'constant.numeric.member-index.smithy'},
        2: {name: 'punctuation.separator.member-index.smithy'},
        3: {name: 'support.type.property-name.smithy'},
        4: {name: 'punctuation.separator.dictionary.pair.smithy'}
      },
      end: '\\n',
      name: 'meta.keyword.statement.member.smithy',
      patterns: [{include: '#member_target'}, {include: '#comment'}]
    }
  ],
  repository: {
    array: {
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.definition.array.begin.smithy'}},
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.definition.array.end.smithy'}},
      name: 'meta.structure.array.smithy',
      patterns: [
        {include: '#value'},
        {match: ',', name: 'punctuation.separator.array.smithy'},
        {match: '[^\\s\\]]', name: 'invalid.illegal.array.smithy'}
      ]
    },
    comment: {
      patterns: [{include: '#doc_comment'}, {include: '#line_comment'}]
    },
    doc_comment: {match: '(///.*)', name: 'comment.block.documentation.smithy'},
    dquote: {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.smithy'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.smithy'}},
      name: 'string.quoted.double.smithy',
      patterns: [
        {
          match: '\\\\(?:["\\\\/bfnrt]|u[0-9A-Fa-f]{4})',
          name: 'constant.character.escape.smithy'
        },
        {match: '\\\\$', name: 'constant.character.escape.smithy'},
        {match: '\\\\.', name: 'invalid.illegal.escape.smithy'}
      ]
    },
    dquote_key: {
      match: '"(?:[^"\\\\]|\\\\.)*"(?=\\s*:)',
      name: 'support.type.property-name.smithy'
    },
    elided_target: {
      captures: {
        1: {name: 'keyword.statement.elision.smithy'},
        2: {name: 'support.type.property-name.smithy'}
      },
      match: '(\\$)([A-Za-z0-9_\\.#$]+)'
    },
    enum_body: {patterns: [{include: '#trait'}, {include: '#object_inner'}]},
    for_resource: {
      captures: {
        1: {name: 'keyword.statement.for-resource.smithy'},
        2: {name: 'entity.name.type.smithy'}
      },
      match:
        '\\b(for)\\s+([A-Za-z_][A-Za-z0-9_]*(?:[.#][A-Za-z_][A-Za-z0-9_]*)*)'
    },
    identifier_key: {
      match:
        '(?<![A-Za-z0-9_.#$])[A-Za-z_][A-Za-z0-9_]*(?:[.#$][A-Za-z_][A-Za-z0-9_]*)*(?=\\s*:)',
      name: 'support.type.property-name.smithy'
    },
    inline_list_inner: {
      patterns: [
        {include: '#member_target'},
        {match: ',', name: 'punctuation.separator.array.smithy'},
        {match: '[^\\s\\]]', name: 'invalid.illegal.inline-list.smithy'}
      ]
    },
    inline_list_member: {
      begin: '([A-Za-z_][A-Za-z0-9_]*)[ \\t]*(:)[ \\t]*(\\[)',
      beginCaptures: {
        1: {name: 'support.type.property-name.smithy'},
        2: {name: 'punctuation.separator.dictionary.key-value.smithy'},
        3: {name: 'punctuation.definition.array.begin.smithy'}
      },
      end: '\\]|(?=^[^\\s])',
      endCaptures: {0: {name: 'punctuation.definition.array.end.smithy'}},
      name: 'meta.structure.inline-list.smithy',
      patterns: [{include: '#inline_list_inner'}]
    },
    inline_list_target: {
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.definition.array.begin.smithy'}},
      end: '\\]|(?=^[^\\s])',
      endCaptures: {0: {name: 'punctuation.definition.array.end.smithy'}},
      name: 'meta.structure.inline-list.smithy',
      patterns: [{include: '#inline_list_inner'}]
    },
    inline_map_inner: {
      patterns: [
        {match: ':', name: 'punctuation.separator.dictionary.key-value.smithy'},
        {include: '#member_target'},
        {match: ',', name: 'punctuation.separator.dictionary.pair.smithy'},
        {match: '[^\\s\\}]', name: 'invalid.illegal.inline-map.smithy'}
      ]
    },
    inline_map_member: {
      begin: '([A-Za-z_][A-Za-z0-9_]*)[ \\t]*(:)[ \\t]*(\\{)',
      beginCaptures: {
        1: {name: 'support.type.property-name.smithy'},
        2: {name: 'punctuation.separator.dictionary.key-value.smithy'},
        3: {name: 'punctuation.definition.dictionary.begin.smithy'}
      },
      end: '\\}|(?=^[^\\s])',
      endCaptures: {0: {name: 'punctuation.definition.dictionary.end.smithy'}},
      name: 'meta.structure.inline-map.smithy',
      patterns: [{include: '#inline_map_inner'}]
    },
    inline_map_target: {
      begin: '\\{',
      beginCaptures: {
        0: {name: 'punctuation.definition.dictionary.begin.smithy'}
      },
      end: '\\}|(?=^[^\\s])',
      endCaptures: {0: {name: 'punctuation.definition.dictionary.end.smithy'}},
      name: 'meta.structure.inline-map.smithy',
      patterns: [{include: '#inline_map_inner'}]
    },
    inline_structure: {
      begin: '(:=)',
      beginCaptures: {
        1: {name: 'punctuation.separator.dictionary.inline-struct.smithy'}
      },
      end: '(?<=\\})|(?=^(?!\\s|\\{|//))',
      patterns: [
        {include: '#trait'},
        {include: '#for_resource'},
        {include: '#with_statement'},
        {include: '#comment'},
        {
          begin: '\\{',
          beginCaptures: {
            0: {name: 'punctuation.definition.dictionary.begin.smithy'}
          },
          end: '\\}|(?=^(?:apply|byte|short|integer|long|float|double|bigInteger|bigDecimal|boolean|blob|string|timestamp|document|list|set|map|structure|union|enum|intEnum|service|resource|operation)[ \\t]+[A-Za-z_])',
          endCaptures: {
            0: {name: 'punctuation.definition.dictionary.end.smithy'}
          },
          patterns: [{include: '#member_body'}]
        }
      ]
    },
    keywords: {
      match: '\\b(?:true|false|null)\\b',
      name: 'constant.language.smithy'
    },
    line_comment: {match: '(//.*)', name: 'comment.line.double-slash.smithy'},
    member_body: {
      patterns: [
        {include: '#trait'},
        {include: '#member_index'},
        {include: '#elided_target'},
        {include: '#inline_list_member'},
        {include: '#inline_map_member'},
        {include: '#object_inner'}
      ]
    },
    member_index: {
      captures: {
        1: {name: 'constant.numeric.member-index.smithy'},
        2: {name: 'punctuation.separator.member-index.smithy'}
      },
      match: '(?<![-+0-9A-Za-z_.$#])([1-9][0-9]*)(\\.)(?=[ \\t])'
    },
    member_target: {
      patterns: [
        {include: '#inline_list_target'},
        {include: '#inline_map_target'},
        {include: '#comment'},
        {include: '#shapeid'}
      ]
    },
    node_body: {
      patterns: [
        {include: '#trait'},
        {include: '#inline_structure'},
        {include: '#object_inner'}
      ]
    },
    number: {
      match:
        '(?x:            # turn on extended mode\n                         -?         # an optional minus\n                         (?:\n                           0        # a zero\n                           |        # ...or...\n                           [1-9]    # a 1-9 character\n                           \\d*      # followed by zero or more digits\n                         )\n                         (?:\n                           (?:\n                             \\.     # a period\n                             \\d+    # followed by one or more digits\n                           )?\n                           (?:\n                             [eE]   # an e character\n                             [+-]?  # followed by an option +/-\n                             \\d+    # followed by one or more digits\n                           )?       # make exponent optional\n                         )?         # make decimal portion optional\n                       )',
      name: 'constant.numeric.smithy'
    },
    object: {
      begin: '\\{',
      beginCaptures: {
        0: {name: 'punctuation.definition.dictionary.begin.smithy'}
      },
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.definition.dictionary.end.smithy'}},
      name: 'meta.structure.dictionary.smithy',
      patterns: [{include: '#object_inner'}]
    },
    object_inner: {
      patterns: [
        {include: '#comment'},
        {include: '#string_key'},
        {match: ':', name: 'punctuation.separator.dictionary.key-value.smithy'},
        {match: '=', name: 'keyword.operator.smithy'},
        {include: '#value', name: 'meta.structure.dictionary.value.smithy'},
        {match: ',', name: 'punctuation.separator.dictionary.pair.smithy'}
      ]
    },
    shape_header: {
      patterns: [
        {include: '#for_resource'},
        {include: '#with_statement'},
        {include: '#comment'}
      ]
    },
    shapeid: {
      match: '[A-Za-z_][A-Za-z0-9_\\.#$]*',
      name: 'entity.name.type.smithy'
    },
    string: {
      patterns: [
        {include: '#tagged_literal'},
        {include: '#textblock'},
        {include: '#dquote'},
        {include: '#shapeid'}
      ]
    },
    string_key: {
      patterns: [{include: '#identifier_key'}, {include: '#dquote_key'}]
    },
    tagged_literal: {
      patterns: [
        {
          begin: '(#)(timestamp|hex|re|b)(?![A-Za-z0-9_])[ \\t]*(""")',
          beginCaptures: {
            1: {name: 'punctuation.definition.tag.smithy'},
            2: {name: 'storage.type.tag.smithy'},
            3: {name: 'punctuation.definition.string.begin.smithy'}
          },
          end: '"""',
          endCaptures: {0: {name: 'punctuation.definition.string.end.smithy'}},
          name: 'string.quoted.double.raw.smithy',
          patterns: [
            {match: '\\\\"', name: 'constant.character.escape.smithy'},
            {match: '\\\\.'}
          ]
        },
        {
          begin: '(#)(timestamp|hex|re|b)(?![A-Za-z0-9_])[ \\t]*(")',
          beginCaptures: {
            1: {name: 'punctuation.definition.tag.smithy'},
            2: {name: 'storage.type.tag.smithy'},
            3: {name: 'punctuation.definition.string.begin.smithy'}
          },
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end.smithy'}},
          name: 'string.quoted.double.raw.smithy',
          patterns: [
            {match: '\\\\"', name: 'constant.character.escape.smithy'},
            {match: '\\\\.'}
          ]
        }
      ]
    },
    textblock: {
      begin: '"""',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.smithy'}},
      end: '"""',
      endCaptures: {0: {name: 'punctuation.definition.string.end.smithy'}},
      name: 'string.quoted.double.smithy',
      patterns: [
        {
          match: '\\\\(?:["\\\\/bfnrt]|u[0-9A-Fa-f]{4})',
          name: 'constant.character.escape.smithy'
        },
        {match: '\\\\$', name: 'constant.character.escape.smithy'},
        {match: '\\\\.', name: 'invalid.illegal.escape.smithy'}
      ]
    },
    trait: {
      patterns: [
        {
          begin:
            '(@)([A-Za-z_][A-Za-z0-9_]*(?:[.#][A-Za-z_][A-Za-z0-9_]*)*)(\\()',
          beginCaptures: {
            1: {name: 'punctuation.definition.annotation.smithy'},
            2: {name: 'storage.type.annotation.smithy'},
            3: {name: 'punctuation.definition.dictionary.begin.smithy'}
          },
          end: '\\)',
          endCaptures: {
            0: {name: 'punctuation.definition.dictionary.end.smithy'}
          },
          name: 'meta.keyword.statement.trait.smithy',
          patterns: [{include: '#object_inner'}, {include: '#value'}]
        },
        {
          captures: {
            1: {name: 'punctuation.definition.annotation.smithy'},
            2: {name: 'storage.type.annotation.smithy'}
          },
          match: '(@)([A-Za-z_][A-Za-z0-9_]*(?:[.#][A-Za-z_][A-Za-z0-9_]*)*)',
          name: 'meta.keyword.statement.trait.smithy'
        }
      ]
    },
    value: {
      patterns: [
        {include: '#comment'},
        {include: '#keywords'},
        {include: '#number'},
        {include: '#string'},
        {include: '#array'},
        {include: '#object'}
      ]
    },
    with_statement: {
      begin: '\\b(with)\\b',
      beginCaptures: {1: {name: 'keyword.statement.with.smithy'}},
      end: '\\]|(?=^[^\\s])',
      endCaptures: {0: {name: 'punctuation.definition.array.end.smithy'}},
      patterns: [
        {match: '\\[', name: 'punctuation.definition.array.begin.smithy'},
        {match: ',', name: 'punctuation.separator.array.smithy'},
        {include: '#shapeid'},
        {include: '#comment'}
      ]
    }
  },
  scopeName: 'source.smithy'
}

export default grammar
