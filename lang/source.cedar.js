// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/dekopon-agents/cedar-tm-grammar>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.cedar'],
  names: ['cedar'],
  patterns: [
    {include: '#comment'},
    {include: '#strings'},
    {include: '#annotations'},
    {include: '#isTypes'},
    {include: '#sections'},
    {include: '#keywords'},
    {include: '#operators'},
    {include: '#constants'},
    {include: '#integers'},
    {include: '#booleans'},
    {include: '#variables'},
    {include: '#methods'},
    {include: '#functions'},
    {include: '#ipmethods'},
    {include: '#decimalmethods'},
    {include: '#datetimemethods'},
    {include: '#durationmethods'},
    {include: '#entities'},
    {include: '#namespacedTypes'},
    {include: '#punctuation'}
  ],
  repository: {
    annotations: {
      patterns: [
        {
          captures: {1: {name: 'entity.name.function.decorator.cedar'}},
          match: '([@][_a-zA-Z][_a-zA-Z0-9]*)',
          name: 'meta.decorator.cedar'
        }
      ]
    },
    booleans: {
      patterns: [
        {match: '\\b(true|false)\\b', name: 'constant.language.boolean.cedar'}
      ]
    },
    comment: {match: '//.*(?=$)', name: 'comment.line.double-slash.cedar'},
    constants: {
      patterns: [
        {
          match: '\\b(?<!\\.)(principal|action|resource|context)\\b',
          name: 'variable.language.cedar'
        }
      ]
    },
    datetimemethods: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.cedar'},
            2: {name: 'entity.name.function.member.cedar'},
            3: {name: 'punctuation.section.brackets.cedar'}
          },
          match: '(\\.)(offset|durationSince|toDate|toTime)(\\()'
        }
      ]
    },
    decimalmethods: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.cedar'},
            2: {name: 'entity.name.function.member.cedar'},
            3: {name: 'punctuation.section.brackets.cedar'}
          },
          match:
            '(\\.)(lessThan|lessThanOrEqual|greaterThan|greaterThanOrEqual)(\\()'
        }
      ]
    },
    durationmethods: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.cedar'},
            2: {name: 'entity.name.function.member.cedar'},
            3: {name: 'punctuation.section.brackets.cedar'}
          },
          match: '(\\.)(toMilliseconds|toSeconds|toMinutes|toHours|toDays)(\\()'
        }
      ]
    },
    entities: {
      patterns: [
        {
          captures: {
            1: {name: 'entity.name.type.cedar'},
            3: {name: 'punctuation.separator.namespace.cedar'}
          },
          match:
            '\\b(([_a-zA-Z][_a-zA-Z0-9]*::)*[_a-zA-Z][_a-zA-Z0-9]*)(::)(?=")'
        }
      ]
    },
    functions: {
      patterns: [
        {
          captures: {
            1: {name: 'support.function.cedar'},
            2: {name: 'punctuation.section.brackets.cedar'}
          },
          match: '\\b(ip|decimal|datetime|duration)(\\()'
        }
      ]
    },
    integers: {
      patterns: [{match: '\\b[0-9]+\\b', name: 'constant.numeric.cedar'}]
    },
    ipmethods: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.cedar'},
            2: {name: 'entity.name.function.member.cedar'},
            3: {name: 'punctuation.section.brackets.cedar'}
          },
          match: '(\\.)(isIpv4|isIpv6|isLoopback|isMulticast|isInRange)(\\()'
        }
      ]
    },
    isTypes: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.operator.word.cedar'},
            2: {name: 'entity.name.type.cedar'}
          },
          match:
            '\\b(is)\\s+(([_a-zA-Z][_a-zA-Z0-9]*::)*[_a-zA-Z][_a-zA-Z0-9]*)'
        }
      ]
    },
    keywords: {
      patterns: [
        {
          match: '\\b(if|then|else)\\b',
          name: 'keyword.control.conditional.cedar'
        },
        {match: '\\b(in|has|like|is)\\b', name: 'keyword.operator.word.cedar'}
      ]
    },
    methods: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.accessor.cedar'},
            2: {name: 'entity.name.function.member.cedar'},
            3: {name: 'punctuation.section.brackets.cedar'}
          },
          match:
            '(\\.)(contains|containsAll|containsAny|isEmpty|getTag|hasTag)(\\()'
        }
      ]
    },
    namespacedTypes: {
      patterns: [
        {
          captures: {1: {name: 'entity.name.type.cedar'}},
          match: '\\b(([_a-zA-Z][_a-zA-Z0-9]*::)+[_a-zA-Z][_a-zA-Z0-9]*)\\b'
        }
      ]
    },
    operators: {
      patterns: [
        {
          match: '&&|\\|\\||==|!=|>=|<=|>|<|\\+|-|\\*|!',
          name: 'keyword.operator.cedar'
        }
      ]
    },
    punctuation: {
      patterns: [
        {match: '::', name: 'punctuation.separator.namespace.cedar'},
        {match: '\\.', name: 'punctuation.accessor.cedar'},
        {match: ',', name: 'punctuation.separator.comma.cedar'},
        {match: ';', name: 'punctuation.terminator.cedar'},
        {match: ':', name: 'punctuation.separator.key-value.cedar'},
        {match: '[\\[\\]{}()]', name: 'punctuation.section.brackets.cedar'}
      ]
    },
    sections: {
      patterns: [
        {
          match: '\\b(?<!\\.)(permit|forbid|when|unless)\\b',
          name: 'keyword.control.cedar'
        }
      ]
    },
    strings: {
      begin: '"',
      end: '"|$',
      name: 'string.quoted.double.cedar',
      patterns: [
        {
          match: '\\\\(["\\\\nrt0*]|x[0-9A-Fa-f]{2}|u\\{[0-9A-Fa-f]{1,6}\\})',
          name: 'constant.character.escape.cedar'
        },
        {match: '\\\\.', name: 'invalid.illegal.unknown-escape.cedar'}
      ]
    },
    variables: {
      patterns: [
        {match: '\\?(principal|resource)\\b', name: 'variable.parameter.cedar'}
      ]
    }
  },
  scopeName: 'source.cedar'
}

export default grammar
