// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/aardappel/goose>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.goose'],
  names: ['goose'],
  patterns: [
    {include: '#comments'},
    {include: '#strings'},
    {match: '\\broot\\b(?=\\s+struct\\b)', name: 'storage.modifier.goose'},
    {
      match:
        '\\bdeprecated\\b(?=\\s+("[^"]*"\\s+)?(checkfree|inline|simd|recursive|export|extern|fn|thread_fn)\\b)',
      name: 'storage.modifier.goose'
    },
    {include: '#declarations'},
    {
      match: '\\b(?:bool|varint|[iu](?:8|16|32|64)|f(?:32|64))\\b',
      name: 'storage.type.goose'
    },
    {match: '\\b(?:true|false|null)\\b', name: 'constant.language.goose'},
    {match: '\\bself\\b', name: 'variable.language.goose'},
    {
      match:
        '\\b(?:if|else|while|for|in|loop|block|guard|defer|match|return|break|continue)\\b',
      name: 'keyword.control.goose'
    },
    {match: '\\b(?:import|namespace|as)\\b', name: 'keyword.other.goose'},
    {
      match: '\\b(?:struct|enum|type|fn|thread_fn|let|var|const)\\b',
      name: 'storage.type.goose'
    },
    {
      match: '\\b(?:export|extern|simd|recursive|pad|reusable)\\b',
      name: 'storage.modifier.goose'
    },
    {include: '#numbers'},
    {
      match:
        '\\b(?:print|str|format|assert|abort|exit|hardware_threads|thread_spawn|thread_spawn_contained|thread_wait|qput|qget|qpoll|qlimit|default|copy|move_from|to_bytes|bytes_of|from_bytes|embed_shader|embed_file|src_file|src_line|index_of|range_index|check_length|push|append|pop|pop_n|resize|clear|alloc_index|alloc_ref|free|alloc_slice|realloc_slice|free_slice)\\b(?=\\s*[<(])',
      name: 'support.function.goose'
    },
    {
      match: '(?<=\\.)\\b(?:len|cap)\\b',
      name: 'support.variable.property.goose'
    },
    {
      match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*::)',
      name: 'entity.name.namespace.goose'
    },
    {
      match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*\\()',
      name: 'entity.name.function.goose'
    },
    {match: '\\b[A-Z][A-Z0-9_]*\\b', name: 'constant.other.goose'},
    {match: '\\b[A-Z][A-Za-z0-9_]*\\b', name: 'entity.name.type.goose'},
    {
      match: '\\.==|\\.!=|\\.=|\\.\\.|::|->|=>|<<=?|>>=?|[+*/%=&|^!<>-]=?|[?~]',
      name: 'keyword.operator.goose'
    },
    {match: '[{}\\[\\]()]', name: 'punctuation.section.goose'},
    {match: '[.,;:]', name: 'punctuation.separator.goose'}
  ],
  repository: {
    'block-comment': {
      begin: '/\\*',
      end: '\\*/',
      name: 'comment.block.goose',
      patterns: [{include: '#block-comment'}]
    },
    comments: {
      patterns: [
        {begin: '//', end: '$', name: 'comment.line.double-slash.goose'},
        {include: '#block-comment'}
      ]
    },
    declarations: {
      patterns: [
        {
          captures: {
            1: {name: 'storage.type.function.goose'},
            2: {name: 'entity.name.function.goose'}
          },
          match:
            '\\b(fn|thread_fn)\\s+((?:::)?(?:[A-Za-z_][A-Za-z0-9_]*::)*[A-Za-z_][A-Za-z0-9_]*)'
        },
        {
          captures: {
            1: {name: 'storage.type.goose'},
            2: {name: 'entity.name.type.goose'}
          },
          match:
            '\\b(struct|enum|type)\\s+((?:::)?(?:[A-Za-z_][A-Za-z0-9_]*::)*[A-Za-z_][A-Za-z0-9_]*)'
        },
        {
          captures: {
            1: {name: 'keyword.other.goose'},
            2: {name: 'entity.name.namespace.goose'},
            3: {name: 'keyword.operator.goose'},
            4: {name: 'entity.name.namespace.goose'}
          },
          match:
            '\\b(namespace)\\s+([A-Za-z_][A-Za-z0-9_]*)\\s*(=)\\s*([A-Za-z_][A-Za-z0-9_]*)'
        },
        {
          captures: {
            1: {name: 'keyword.other.goose'},
            2: {name: 'entity.name.namespace.goose'}
          },
          match: '\\b(namespace)\\s+([A-Za-z_][A-Za-z0-9_]*)'
        }
      ]
    },
    escapes: {
      patterns: [
        {
          match: '\\\\(?:[ntr0\\\\"\']|x[0-9a-fA-F]{2})',
          name: 'constant.character.escape.goose'
        },
        {match: '\\\\.', name: 'invalid.illegal.escape.goose'}
      ]
    },
    numbers: {
      patterns: [
        {
          match:
            '\\b0[xX][0-9a-fA-F]+(?:_[0-9a-fA-F]+)*(?:\\.[0-9a-fA-F]+(?:_[0-9a-fA-F]+)*)?[pP][+-]?[0-9]+(?:_[0-9]+)*',
          name: 'constant.numeric.float.hex.goose'
        },
        {
          match: '\\b0[xX][0-9a-fA-F]+(?:_[0-9a-fA-F]+)*',
          name: 'constant.numeric.integer.hex.goose'
        },
        {
          match:
            '\\b[0-9]+(?:_[0-9]+)*(?:\\.[0-9]+(?:_[0-9]+)*(?:[eE][+-]?[0-9]+(?:_[0-9]+)*)?|[eE][+-]?[0-9]+(?:_[0-9]+)*)',
          name: 'constant.numeric.float.goose'
        },
        {match: '\\b[0-9]+(?:_[0-9]+)*', name: 'constant.numeric.integer.goose'}
      ]
    },
    strings: {
      patterns: [
        {begin: '"""', end: '"""', name: 'string.quoted.triple.goose'},
        {
          begin: '"',
          end: '"|$',
          name: 'string.quoted.double.goose',
          patterns: [{include: '#escapes'}]
        },
        {
          begin: "'",
          end: "'|$",
          name: 'string.quoted.single.goose',
          patterns: [{include: '#escapes'}]
        }
      ]
    }
  },
  scopeName: 'source.goose'
}

export default grammar
