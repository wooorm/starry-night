// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/SkipLabs/vscode-skip>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.sk'],
  names: ['skip'],
  patterns: [{include: '#file'}],
  repository: {
    annotations: {
      captures: {
        1: {name: 'storage.type.annotation.skip'},
        2: {name: 'entity.name.tag.annotation.skip'}
      },
      match:
        '@(?:(alloc|allow_tracked_call|always_inline|cpp_export|cpp_extern|cpp_runtime|cpp_virtual|debug|disasm|export|gc|intrinsic|may_alloc|no_alloc|no_gc|no_inline|no_return|no_throw|synonym|test|wasm_export)|([a-z_][a-zA-Z0-9_]*))\\b'
    },
    block: {
      patterns: [
        {
          begin: '{',
          end: '}',
          name: 'meta.block.skip',
          patterns: [{include: '#code'}]
        }
      ]
    },
    characters: {
      patterns: [
        {
          match:
            '\\\\([abefnrtv\\\\\'"0${`]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8})',
          name: 'constant.character.escape.skip'
        },
        {match: '\\\\.?', name: 'invalid.illegal.character.escape.skip'}
      ]
    },
    code: {
      patterns: [
        {include: '#keywords'},
        {include: '#comments'},
        {include: '#constants'},
        {include: '#block'},
        {include: '#parenthesis'},
        {include: '#identifiers'},
        {include: '#operators'},
        {include: '#annotations'}
      ]
    },
    comments: {
      patterns: [
        {
          begin: '/\\*\\*(?!/)',
          captures: {0: {name: 'punctuation.definition.comment.skip'}},
          end: '\\*/',
          name: 'comment.block.documentation.skip'
        },
        {
          begin: '/\\*',
          captures: {0: {name: 'punctuation.definition.comment.skip'}},
          end: '\\*/',
          name: 'comment.block.skip'
        },
        {
          begin: '(^[ \\t]+)?(?=//)',
          beginCaptures: {
            1: {name: 'punctuation.whitespace.comment.leading.skip'}
          },
          end: '(?!\\G)',
          patterns: [
            {
              begin: '//',
              beginCaptures: {0: {name: 'punctuation.definition.comment.skip'}},
              end: '\\n',
              name: 'comment.line.double-slash.skip'
            }
          ]
        }
      ]
    },
    constants: {
      patterns: [
        {match: '\\b(true|false)\\b', name: 'constant.language.bool.skip'},
        {match: '\\b0[xX][0-9a-fA-F]+\\b', name: 'constant.numeric.hex.skip'},
        {match: '\\b0[oO][0-7]+\\b', name: 'constant.numeric.octal.skip'},
        {
          match:
            '\\b[0-9]+(?:\\.[0-9]+(?:[eE][+-]?[0-9]+)?|[eE][+-]?[0-9]+)\\b',
          name: 'constant.numeric.float.skip'
        },
        {match: '\\b[0-9]+\\b', name: 'constant.numeric.decimal.skip'},
        {
          begin: '"',
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.skip'}
          },
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end.skip'}},
          name: 'string.quoted.double.skip',
          patterns: [{include: '#characters'}]
        },
        {
          begin: '`',
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.skip'}
          },
          end: '`',
          endCaptures: {0: {name: 'punctuation.definition.string.end.skip'}},
          name: 'string.interpolated.skip',
          patterns: [
            {include: '#characters'},
            {
              begin: '\\$\\{',
              beginCaptures: {
                0: {name: 'punctuation.section.embedded.begin.skip'}
              },
              end: '}',
              endCaptures: {0: {name: 'punctuation.section.embedded.end.skip'}},
              name: 'meta.embedded.expression.skip',
              patterns: [{include: '#code'}]
            }
          ]
        },
        {
          begin: "'",
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.skip'}
          },
          end: "'",
          endCaptures: {0: {name: 'punctuation.definition.string.end.skip'}},
          name: 'string.quoted.single.skip',
          patterns: [{include: '#characters'}]
        }
      ]
    },
    file: {
      patterns: [
        {include: '#comments'},
        {include: '#modules'},
        {include: '#code'}
      ]
    },
    identifiers: {
      patterns: [
        {match: '\\b_\\b', name: 'constant.language.wildcard.skip'},
        {match: '\\b[A-Z][a-zA-Z0-9_]*\\b', name: 'entity.name.type.skip'},
        {match: '\\b[a-z_][[:word:]]*\\b', name: 'variable.other.skip'},
        {match: '\\$[[:word:]]+\\b', name: 'invalid.illegal.identifier.skip'}
      ]
    },
    keywords: {
      patterns: [
        {
          captures: {
            1: {name: 'storage.type.skip'},
            2: {name: 'entity.name.function.skip'}
          },
          match: '\\b(fun)[[:space:]]+([a-zA-Z_][a-zA-Z0-9_]*)\\b'
        },
        {
          captures: {
            1: {name: 'storage.type.skip'},
            2: {name: 'entity.name.type.skip'}
          },
          match: '\\b(class|trait|type)[[:space:]]+([A-Z][a-zA-Z0-9_]*)\\b'
        },
        {
          captures: {
            1: {name: 'punctuation.accessor.skip'},
            2: {name: 'variable.other.member.skip'}
          },
          match: '(\\.)(concurrent|default)\\b'
        },
        {
          match:
            '\\b(break|catch|continue|do|else|for|if|loop|match|return|throw|try|while|yield)\\b',
          name: 'keyword.control.skip'
        },
        {
          match: '\\b(children|class(?!\\()|const|fun|macro|trait|type)\\b',
          name: 'storage.type.skip'
        },
        {match: '\\b(as|await|in|is|with)\\b', name: 'keyword.operator.skip'},
        {
          match:
            '\\b(async|base(?=.+class\\b)|deferred|extends|extension|final|frozen|mutable|native|nonNullable|overridable|private|protected|readonly|static(?=[[:space:]]+[[:word:]])|untracked|uses|value)\\b',
          name: 'storage.modifier.skip'
        },
        {
          match: '\\b(inst|this|static(?=[[:space:]]*[^[:space:][:word:]]))\\b',
          name: 'variable.language.skip'
        },
        {
          match:
            '\\b(Array|Bool|Char|Float|Int|Iterator|List|Map|Option|Sequence|Set|String|Vector|void)\\b',
          name: 'support.type.skip'
        },
        {
          match: '\\b(class(?=\\()|freeze|show|unsafe_chill_trust_me)\\b',
          name: 'keyword.other.magic.skip'
        },
        {
          match: '\\b(Base|Class|Concrete|default|from|inspect)\\b',
          name: 'keyword.other.skip'
        },
        {
          captures: {
            1: {name: 'keyword.other.macro.skip'},
            2: {name: 'variable.other.macro.skip'}
          },
          match:
            '#(?:(env|forEachField|forEachFunction|log|ThisClass|thisClassName)|([[:word:]]+))\\b'
        },
        {match: '\\b(concurrent)\\b', name: 'invalid.deprecated.skip'},
        {match: '\\b(module)\\b', name: 'invalid.illegal.misplaced.skip'}
      ]
    },
    modules: {
      patterns: [
        {
          begin: '\\b(module)[[:space:]]+([[:word:]]+)[[:space:]]*;',
          beginCaptures: {
            1: {name: 'keyword.other.skip'},
            2: {name: 'entity.name.namespace.skip'}
          },
          end: '\\b(module)[[:space:]]+(end);',
          endCaptures: {
            1: {name: 'keyword.other.skip'},
            2: {name: 'keyword.other.skip'}
          },
          name: 'meta.module.skip',
          patterns: [{include: '#code'}]
        },
        {
          captures: {
            1: {name: 'keyword.other.skip'},
            2: {name: 'keyword.other.skip'},
            3: {name: 'entity.name.namespace.skip'},
            4: {name: 'entity.name.namespace.skip'}
          },
          match:
            '\\b(module)[[:space:]]+(alias)[[:space:]]+([[:word:]]+)[[:space:]]*=[[:space:]]*([[:word:]]+);'
        }
      ]
    },
    operators: {
      patterns: [
        {match: '(!\\.|[=!]==|~(?!>)|\\*\\*)', name: 'invalid.illegal.skip'},
        {match: '\\.!(?!=)', name: 'keyword.operator.assignment.skip'},
        {match: '!(?!=)', name: 'keyword.operator.logical.skip'},
        {
          match:
            '([+%?^]|/(?![/*])|\\*(?!\\*)|->?|~>|=>|=\\.|[<>]=?|(!=|==?)(?!=)|&&?|\\|[|>]?|::?|@(?![a-z_]))',
          name: 'keyword.operator.skip'
        }
      ]
    },
    parenthesis: {
      patterns: [
        {
          begin: '\\(',
          end: '\\)',
          name: 'meta.parenthesis.skip',
          patterns: [{include: '#code'}]
        }
      ]
    }
  },
  scopeName: 'source.skip'
}

export default grammar
