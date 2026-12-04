// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/SkriptLang/skript-grammar>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: ['skript'],
  patterns: [
    {include: '#comment'},
    {include: '#members'},
    {include: '#sections'},
    {include: '#code'}
  ],
  repository: {
    code: {
      patterns: [
        {include: '#literals'},
        {include: '#constants'},
        {include: '#variables'},
        {include: '#values'},
        {include: '#expressions'},
        {include: '#effects'}
      ]
    },
    comment: {
      patterns: [
        {
          begin: '(?<!#)#[^#\\n\\r]{0,1}',
          end: '(\\n|\\r|$)',
          name: 'comment.line.number-sign.skript',
          patterns: [{include: '#comment_text'}]
        }
      ]
    },
    comment_text: {
      patterns: [
        {
          begin: '"',
          beginCaptures: {0: {name: 'punctuation.definition.string.begin'}},
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end'}},
          name: 'punctuation.reset'
        },
        {
          begin: '`',
          beginCaptures: {0: {name: 'punctuation.definition.string.begin'}},
          end: '`',
          endCaptures: {0: {name: 'punctuation.definition.string.end'}},
          name: 'punctuation.reset',
          patterns: [{include: '#code'}]
        }
      ]
    },
    constants: {
      patterns: [
        {
          captures: {0: {name: 'variable.other.constant.skript'}},
          match: '\\b(none|null|false|true)\\b'
        }
      ]
    },
    effect_stop: {
      patterns: [
        {
          captures: {1: {name: 'markup.strike'}},
          match: '^(?:\\s+)(stop|cancel|return|exit)'
        }
      ]
    },
    effects: {patterns: [{include: '#effect_stop'}]},
    expression_function_use: {
      patterns: [
        {
          begin: '\\b(\\w+)\\(',
          beginCaptures: {1: {name: 'entity.name.function'}},
          end: '\\)',
          patterns: [{include: '#code'}]
        }
      ]
    },
    expressions: {patterns: [{include: '#expression_function_use'}]},
    input: {
      patterns: [
        {
          begin: '(%)',
          beginCaptures: {
            0: {name: 'punctuation.definition.input.begin'},
            1: {name: 'markup.bold'}
          },
          end: '(%)',
          endCaptures: {
            0: {name: 'punctuation.definition.input.end'},
            1: {name: 'markup.bold'}
          },
          name: 'punctuation.reset',
          patterns: [{include: '#code'}]
        }
      ]
    },
    keywords: {
      patterns: [
        {
          captures: {0: {name: 'keyword.control'}},
          match: '\\b(return|stop|if|else|loop|while)\\b'
        }
      ]
    },
    literal_number: {
      patterns: [
        {match: '\\b[0-9]+\\.[0-9]+\\b', name: 'constant.numeric.decimal'},
        {match: '\\b[0-9]+\\b', name: 'constant.numeric.decimal'}
      ]
    },
    literal_permission: {
      patterns: [
        {
          begin: 'permission (")',
          beginCaptures: {1: {name: 'punctuation.definition.string.begin'}},
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end'}},
          patterns: [
            {include: '#member_command_permission'},
            {include: '#literal_string_inputs'}
          ]
        }
      ]
    },
    literal_string: {
      patterns: [
        {
          begin: '"',
          beginCaptures: {0: {name: 'punctuation.definition.string.begin'}},
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end'}},
          name: 'string.quoted.double',
          patterns: [{include: '#literal_string_inputs'}]
        }
      ]
    },
    literal_string_code: {
      patterns: [
        {
          captures: {0: {name: 'keyword.type.colour'}},
          match: '&[A-Fa-f0-9kLlLmMnNoOrR]'
        }
      ]
    },
    literal_string_inputs: {
      patterns: [
        {include: '#variable_option'},
        {include: '#literal_string_code'},
        {include: '#literal_string_markup'},
        {include: '#input'}
      ]
    },
    literal_string_link: {
      patterns: [
        {captures: {0: {name: 'markup.underline'}}, match: 'https?://[^\\s"]+'},
        {
          captures: {0: {name: 'keyword.type.markup'}},
          match: '<(bold|italic|underline|strikethrough|magic|reset)>'
        },
        {
          captures: {0: {name: 'keyword.type.markup'}},
          match:
            '<(black|(?:dark )?(?:blue|green|aqua|red|purple|gr[ae]y)|cyan|gold|orange|yellow|white|magenta|light (?:gr[ae]y|green|purple)?)>'
        }
      ]
    },
    literal_string_markup: {
      patterns: [
        {
          captures: {
            0: {name: 'keyword.type.markup'},
            1: {name: 'markup.bold'}
          },
          match: '<(##)[A-Fa-f0-9]{3,6}>'
        },
        {
          captures: {0: {name: 'keyword.type.markup'}},
          match: '<(bold|italic|underline|strikethrough|magic|reset)>'
        },
        {
          captures: {0: {name: 'keyword.type.markup'}},
          match:
            '<(black|(?:dark )?(?:blue|green|aqua|red|purple|gr[ae]y)|cyan|gold|orange|yellow|white|magenta|light (?:gr[ae]y|green|purple)?)>'
        }
      ]
    },
    literals: {
      patterns: [
        {include: '#literal_permission'},
        {include: '#literal_string'},
        {include: '#literal_number'},
        {include: '#literal_colour'}
      ]
    },
    member_aliases: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.event'},
            2: {name: 'punctuation.definition.section.start'}
          },
          match: '^(aliases)(:)'
        }
      ]
    },
    member_aliases_entry: {
      patterns: [
        {
          captures: {
            1: {name: 'variable.other.alias'},
            2: {name: 'markup.bold'},
            3: {patterns: [{match: '\\w+', name: 'entity.name.type.alias'}]}
          },
          match: '^(?:\\s+)([\\w ]+) ?(=)([\\w ,]+)\\s*$'
        }
      ]
    },
    member_command: {
      patterns: [
        {
          begin: '^command',
          beginCaptures: {0: {name: 'keyword.control.command'}},
          end: ':',
          endCaptures: {0: {name: 'punctuation.definition.section.start'}},
          name: 'meta.command',
          patterns: [
            {include: '#member_command_name'},
            {include: '#member_command_argument'}
          ]
        }
      ]
    },
    member_command_argument: {
      patterns: [
        {
          captures: {
            1: {name: 'markup.bold'},
            2: {name: 'variable.other'},
            3: {name: 'markup.bold'}
          },
          match: '(<)(.+?)(>)'
        },
        {
          captures: {
            1: {name: 'markup.bold'},
            2: {name: 'variable.other'},
            3: {name: 'markup.bold'}
          },
          match: '(\\[<)(.+?)(>\\])'
        }
      ]
    },
    member_command_name: {
      patterns: [
        {
          captures: {
            1: {name: 'markup.bold'},
            2: {name: 'entity.name.function.command'}
          },
          match: '(?<!<)(/)?(\\w+)'
        }
      ]
    },
    member_command_options: {
      patterns: [
        {captures: {1: {name: 'keyword.other'}}, match: '(cooldown): (.+)'},
        {
          captures: {
            1: {name: 'keyword.other'},
            2: {name: 'entity.name.type.alias'}
          },
          match: '(executable by): (.+)'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {
              name: 'string.unquoted',
              patterns: [{include: '#literal_string_inputs'}]
            }
          },
          match:
            '(description|cooldown message|(?:no )?permission message): (.+)'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#member_command_name'}]}
          },
          match: '(aliases): (.+)'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {
              patterns: [
                {include: '#member_command_name'},
                {include: '#member_command_argument'}
              ]
            }
          },
          match: '(usage): (.+)'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#member_command_permission'}]}
          },
          match: '(permission|cooldown bypass): (.+)'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#variables'}]}
          },
          match: '(cooldown storage): (.+)'
        },
        {captures: {1: {name: 'keyword.control'}}, match: '(trigger):'}
      ]
    },
    member_command_permission: {
      patterns: [
        {captures: {1: {name: 'variable.other.permission'}}, match: '([\\w]+)'},
        {
          captures: {
            1: {name: 'markup.bold'},
            2: {name: 'variable.other.permission'}
          },
          match: '(?<=\\w)(\\.)([\\w*]+)'
        }
      ]
    },
    member_event: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.event'},
            2: {name: 'entity.name.function.event'},
            3: {name: 'punctuation.definition.section.start'}
          },
          match: '^(on|at|every) (.+)(:)'
        }
      ]
    },
    member_function: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {name: 'entity.name.function'},
            3: {patterns: [{include: '#member_function_parameter'}]},
            5: {name: 'entity.name.type.class'},
            6: {name: 'punctuation.definition.section.start'}
          },
          match: '^(function) (\\w+)\\((.*)\\)\\s*(::) ([\\w ]+)(:)',
          name: 'meta.function'
        },
        {
          captures: {
            1: {name: 'keyword.control'},
            2: {name: 'entity.name.function'},
            3: {patterns: [{include: '#member_function_parameter'}]},
            4: {name: 'punctuation.definition.section.start'}
          },
          match: '^(function) (\\w+)\\((.+)\\)(:)',
          name: 'meta.function'
        }
      ]
    },
    member_function_parameter: {
      patterns: [
        {
          captures: {
            0: {name: 'variable.parameter'},
            1: {name: 'variable.other'},
            2: {name: 'markup.bold'},
            3: {name: 'entity.name.type.class'}
          },
          match: '(\\w+)(:) (\\w+)'
        }
      ]
    },
    member_options: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.event'},
            2: {name: 'punctuation.definition.section.start'}
          },
          match: '^(options)(:)'
        }
      ]
    },
    member_variables: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.event'},
            2: {name: 'punctuation.definition.section.start'}
          },
          match: '^(variables)(:)'
        }
      ]
    },
    members: {
      patterns: [
        {include: '#member_options'},
        {include: '#member_aliases'},
        {include: '#member_variables'},
        {include: '#member_aliases_entry'},
        {include: '#member_event'},
        {include: '#member_command'},
        {include: '#member_command_options'},
        {include: '#member_function'}
      ]
    },
    section_if: {
      patterns: [
        {
          captures: {
            0: {name: 'meta.section'},
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#code'}]},
            3: {name: 'punctuation.definition.section.start'}
          },
          match: '^(?:\\s+)((?:else )?if) (.+)(:)'
        },
        {
          captures: {
            0: {name: 'meta.section'},
            1: {name: 'keyword.control'},
            2: {name: 'punctuation.definition.section.start'}
          },
          match: '^(?:\\s+)(else)(:)'
        }
      ]
    },
    section_loop: {
      patterns: [
        {
          captures: {
            0: {name: 'meta.section'},
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#code'}]},
            3: {name: 'punctuation.definition.section.start'}
          },
          match: '^(?:\\s+)(loop) (.+)(:)'
        }
      ]
    },
    section_while: {
      patterns: [
        {
          captures: {
            0: {name: 'meta.section'},
            1: {name: 'keyword.control'},
            2: {patterns: [{include: '#code'}]},
            3: {name: 'punctuation.definition.section.start'}
          },
          match: '^(?:\\s+)(while) (.+)(:)'
        }
      ]
    },
    sections: {
      patterns: [
        {include: '#section_if'},
        {include: '#section_loop'},
        {include: '#section_while'}
      ]
    },
    values: {
      patterns: [
        {
          captures: {
            1: {name: 'variable.other'},
            2: {name: 'markup.bold'},
            3: {name: 'entity.name.type.class'},
            4: {name: 'markup.bold'},
            5: {name: 'constant.numeric'}
          },
          match: '(event|loop|arg)(-)([\\w]+)(-)([\\d]+)'
        },
        {
          captures: {
            1: {name: 'variable.other'},
            2: {name: 'markup.bold'},
            5: {name: 'constant.numeric'}
          },
          match: '(arg)(-)([\\w]+)(-)([\\d]+)'
        },
        {
          captures: {
            1: {name: 'variable.other'},
            2: {name: 'markup.bold'},
            3: {name: 'entity.name.type.class'}
          },
          match: '(event|loop|arg)(-)([\\w]+)'
        }
      ]
    },
    variable_list_separator: {
      patterns: [
        {
          captures: {
            0: {name: 'punctuation.separator.variable'},
            1: {name: 'markup.bold'}
          },
          match: '(::\\*)(?=})'
        },
        {
          captures: {
            0: {name: 'punctuation.separator.variable'},
            1: {name: 'markup.bold'}
          },
          match: '(::)'
        }
      ]
    },
    variable_option: {
      patterns: [
        {
          begin: '({)(@)',
          beginCaptures: {
            1: {name: 'markup.bold'},
            2: {name: 'markup.underline'}
          },
          end: '(})',
          endCaptures: {1: {name: 'markup.bold'}},
          name: 'variable.other.option',
          patterns: [{include: '#input'}]
        }
      ]
    },
    variables: {
      patterns: [
        {include: '#variable_option'},
        {
          begin: '({)(_)',
          beginCaptures: {
            1: {name: 'markup.bold'},
            2: {name: 'markup.underline'}
          },
          end: '(})',
          endCaptures: {1: {name: 'markup.bold'}},
          name: 'variable.other.local',
          patterns: [{include: '#input'}, {include: '#variable_list_separator'}]
        },
        {
          begin: '({)',
          beginCaptures: {1: {name: 'markup.bold'}},
          end: '(})',
          endCaptures: {1: {name: 'markup.bold'}},
          name: 'variable.other',
          patterns: [{include: '#input'}, {include: '#variable_list_separator'}]
        }
      ]
    }
  },
  scopeName: 'source.skript'
}

export default grammar
