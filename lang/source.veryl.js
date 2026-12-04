// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/veryl-lang/veryl>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.veryl'],
  names: ['veryl'],
  patterns: [
    {include: '#declarations'},
    {include: '#imports'},
    {include: '#generics'},
    {include: '#keywords'},
    {include: '#storages'},
    {include: '#strings'},
    {include: '#comments'},
    {include: '#numbers'},
    {include: '#operators'},
    {include: '#identifiers'}
  ],
  repository: {
    comments: {
      patterns: [
        {
          begin: '/\\*',
          beginCaptures: {0: {name: 'punctuation.definition.comment.veryl'}},
          end: '\\*/',
          endCaptures: {0: {name: 'punctuation.definition.comment.veryl'}},
          name: 'comment.block.veryl'
        },
        {
          begin: '//',
          beginCaptures: {0: {name: 'punctuation.definition.comment.veryl'}},
          end: '$\\n?',
          name: 'comment.line.double-slash.veryl'
        }
      ]
    },
    declarations: {
      patterns: [
        {
          begin: '(?<![a-zA-Z0-9_$])module(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.type.module.veryl'}},
          patterns: [{include: '#comments'}]
        },
        {
          begin: '(?<![a-zA-Z0-9_$])interface(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.type.interface.veryl'}},
          patterns: [{include: '#comments'}]
        },
        {
          begin: '(?<![a-zA-Z0-9_$])package(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.type.namespace.veryl'}},
          patterns: [{include: '#comments'}]
        },
        {
          begin: '(?<![a-zA-Z0-9_$])function(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.function.veryl'}},
          patterns: [{include: '#comments'}]
        },
        {
          begin: '(?<![a-zA-Z0-9_$])struct(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.type.struct.veryl'}},
          patterns: [{include: '#comments'}]
        },
        {
          begin: '(?<![a-zA-Z0-9_$])enum(?![a-zA-Z0-9_$])',
          beginCaptures: {0: {name: 'keyword.other.veryl'}},
          end: '((?:r#)?[a-zA-Z_][a-zA-Z0-9_$]*)|(?=\\S)(?!//|/\\*)',
          endCaptures: {1: {name: 'entity.name.type.enum.veryl'}},
          patterns: [{include: '#comments'}]
        }
      ]
    },
    generics: {
      begin: '(::)(<)',
      beginCaptures: {
        1: {name: 'punctuation.separator.namespace.veryl'},
        2: {name: 'punctuation.definition.generic.begin.veryl'}
      },
      end: '(>)|(?=[;{}])',
      endCaptures: {1: {name: 'punctuation.definition.generic.end.veryl'}},
      patterns: [{include: '$self'}]
    },
    identifiers: {
      patterns: [
        {
          match: '(?<![a-zA-Z0-9_$])(?:r#|\\$)?[a-zA-Z_][a-zA-Z0-9_$]*',
          name: 'variable.other.identifier.veryl'
        }
      ]
    },
    imports: {
      begin: '(?<![a-zA-Z0-9_$])import(?![a-zA-Z0-9_$])',
      beginCaptures: {0: {name: 'keyword.other.veryl'}},
      end: ';',
      patterns: [
        {match: '\\*', name: 'punctuation.definition.wildcard.veryl'},
        {include: '$self'}
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            '(?<![a-zA-Z0-9_$])(case|default|else|if_reset|if|inside|outside|switch|for|in|repeat|rev|step)(?![a-zA-Z0-9_$])',
          name: 'keyword.control.veryl'
        },
        {
          match:
            '(?<![a-zA-Z0-9_$])(embed|enum|function|include|interface|modport|module|package|proto|pub|struct|union|unsafe|alias|always_comb|always_ff|assign|as|bind|block|connect|const|final|gen|import|initial|inst|let|mixin|param|return|break|type|var|false|lsb|msb|reset_active|reset_inactive|true)(?![a-zA-Z0-9_$])',
          name: 'keyword.other.veryl'
        }
      ]
    },
    numbers: {
      patterns: [
        {
          match:
            "(?<![a-zA-Z0-9_$])(?:[0-9]+(?:_[0-9]+)*)?'(?:s?[bodh][0-9a-fA-FxzXZ]+(?:_[0-9a-fA-FxzXZ]+)*|[01xzXZ])(?![a-zA-Z0-9_$])",
          name: 'constant.numeric.integer.veryl'
        },
        {
          match:
            '(?<![a-zA-Z0-9_$])[0-9]+(?:_[0-9]+)*\\.[0-9]+(?:_[0-9]+)*(?:[eE][+-]?[0-9]+(?:_[0-9]+)*)?(?![a-zA-Z0-9_$])',
          name: 'constant.numeric.float.veryl'
        },
        {
          match: '(?<![a-zA-Z0-9_$])[0-9]+(?:_[0-9]+)*(?![a-zA-Z0-9_$])',
          name: 'constant.numeric.integer.veryl'
        }
      ]
    },
    operators: {
      patterns: [
        {match: '::', name: 'punctuation.separator.namespace.veryl'},
        {
          match:
            '<<<=|>>>=|<<=|>>=|<<<|>>>|<<|>>|==\\?|!=\\?|==|!=|<=|>=|<:|>:|<>|->|<-|\\+:|-:|\\.\\.=|\\.\\.|\\*\\*|\\|\\||&&|~[&|^]|[+*/%&|^\\-]=|[=+*/%&|^~!?\\-]',
          name: 'keyword.operator.veryl'
        }
      ]
    },
    storages: {
      patterns: [
        {
          match:
            '(?<![a-zA-Z0-9_$])(bit|bbool|lbool|clock|clock_posedge|clock_negedge|f32|f64|i8|i16|i32|i64|logic|reset|reset_async_high|reset_async_low|reset_sync_high|reset_sync_low|signed|string|tri|p8|p16|p32|p64|u8|u16|u32|u64)(?![a-zA-Z0-9_$])',
          name: 'storage.type.veryl'
        },
        {
          match:
            '(?<![a-zA-Z0-9_$])(converse|inout|input|output|same)(?![a-zA-Z0-9_$])',
          name: 'storage.modifier.veryl'
        }
      ]
    },
    strings: {
      begin: '"',
      end: '"',
      name: 'string.quoted.double.veryl',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.veryl'}]
    }
  },
  scopeName: 'source.veryl'
}

export default grammar
