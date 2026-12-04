// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/ocamllabs/vscode-ocaml-platform>
// and licensed `isc`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.ocaml.interface'],
  extensions: ['.ml', '.eliom', '.eliomi', '.ml4', '.mli', '.mll', '.mly'],
  names: ['ocaml'],
  patterns: [
    {include: '#directives'},
    {include: '#comments'},
    {include: '#strings'},
    {include: '#characters'},
    {include: '#attributes'},
    {include: '#extensions'},
    {include: '#modules'},
    {include: '#bindings'},
    {include: '#operators'},
    {include: '#keywords'},
    {include: '#literals'},
    {include: '#types'},
    {include: '#identifiers'}
  ],
  repository: {
    attributes: {
      begin: "\\[(@|@@|@@@)[[:space:]]*([[:alpha:]_]+(\\.[[:word:]']+)*)",
      beginCaptures: {
        1: {name: 'keyword.operator.attribute.ocaml'},
        2: {
          name: 'keyword.other.attribute.ocaml',
          patterns: [
            {
              match: '\\.',
              name: 'keyword.other.ocaml punctuation.other.period punctuation.separator.period'
            }
          ]
        }
      },
      end: '\\]',
      patterns: [{include: '$self'}]
    },
    bindings: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'entity.name.function.binding.ocaml'}
          },
          match: "\\b(for)[[:space:]]+([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {1: {name: 'keyword.ocaml'}, 2: {name: 'keyword.ocaml'}},
          match: "\\b(let)[[:space:]]+(open|exception|module)\\b(?!')"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(let)[[:space:]]+(?!lazy\\b(?!'))(rec[[:space:]]+)?(?!rec\\b(?!'))([[:lower:]_][[:word:]']*)(?![[:word:]'])[[:space:]]*(?!,|::|[[:space:]])"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(let|and)([$&*+\\-/=>@^|<][!?$&*+\\-/=>@^|%:]*)[[:space:]]*(?!lazy\\b(?!'))([[:lower:]_][[:word:]']*)(?![[:word:]'])[[:space:]]*(?!,|::|[[:space:]])"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {patterns: [{include: '$self'}]}
          },
          match: "\\([[:space:]]*(val)[[:space:]]+([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {
              name: 'keyword.other.ocaml punctuation.other.colon punctuation.colon'
            },
            2: {name: 'keyword.ocaml'},
            3: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "(?:\\(|(:))[[:space:]]*(type)((?:[[:space:]]+[[:lower:]_][[:word:]']*)+)"
        },
        {
          begin: "(\\?)\\([[:space:]]*([[:lower:]_][[:word:]']*)",
          beginCaptures: {
            1: {name: 'variable.parameter.optional.ocaml'},
            2: {name: 'variable.parameter.optional.ocaml'}
          },
          end: '\\)',
          patterns: [{include: '$self'}]
        },
        {
          begin: "(~)\\([[:space:]]*([[:lower:]_][[:word:]']*)",
          beginCaptures: {
            1: {name: 'variable.parameter.labeled.ocaml'},
            2: {name: 'variable.parameter.labeled.ocaml'}
          },
          end: '\\)',
          patterns: [{include: '$self'}]
        },
        {include: 'source.ocaml.interface#bindings'}
      ]
    },
    characters: {
      patterns: [
        {
          captures: {1: {name: 'constant.character.escape.ocaml'}},
          match: "'(\\\\\\\\)'",
          name: 'string.quoted.single.ocaml'
        },
        {
          captures: {1: {name: 'constant.character.escape.ocaml'}},
          match: "'(\\\\[\"'ntbr ])'",
          name: 'string.quoted.single.ocaml'
        },
        {
          captures: {1: {name: 'constant.character.escape.ocaml'}},
          match: "'(\\\\[[:digit:]]{3})'",
          name: 'string.quoted.single.ocaml'
        },
        {
          captures: {1: {name: 'constant.character.escape.ocaml'}},
          match: "'(\\\\x[[:xdigit:]]{2})'",
          name: 'string.quoted.single.ocaml'
        },
        {
          captures: {1: {name: 'constant.character.escape.ocaml'}},
          match: "'(\\\\o[0-3][0-7]{2})'",
          name: 'string.quoted.single.ocaml'
        },
        {
          captures: {1: {name: 'invalid.illegal.unknown-escape.ocaml'}},
          match: "'(\\\\.)'",
          name: 'string.quoted.single.ocaml'
        },
        {match: "'.'", name: 'string.quoted.single.ocaml'}
      ]
    },
    comments: {
      patterns: [
        {match: '\\(\\*\\*\\)', name: 'comment.block.ocaml'},
        {
          begin: '\\(\\*\\*(?!\\*)',
          end: '\\*\\)',
          name: 'comment.doc.ocaml',
          patterns: [
            {include: 'source.ocaml.ocamldoc#markup'},
            {include: '#strings-in-comments'},
            {include: '#comments'}
          ]
        },
        {
          begin: '\\(\\*\\$',
          beginCaptures: {0: {name: 'comment.cinaps.ocaml'}},
          end: '\\*\\)',
          endCaptures: {0: {name: 'comment.cinaps.ocaml'}},
          patterns: [{include: '$self'}]
        },
        {
          begin: '\\(\\*',
          end: '\\*\\)',
          name: 'comment.block.ocaml',
          patterns: [{include: '#strings-in-comments'}, {include: '#comments'}]
        }
      ]
    },
    directives: {
      patterns: [
        {
          begin: '^[[:space:]]*(#)[[:space:]]*([[:digit:]]+)',
          beginCaptures: {
            1: {name: 'keyword.other.ocaml'},
            2: {name: 'constant.numeric.decimal.integer.ocaml'}
          },
          contentName: 'comment.line.directive.ocaml',
          end: '$'
        },
        {
          patterns: [
            {
              begin:
                '^[[:space:]]*(#)[[:space:]]*(help|quit|cd|directory|remove_directory|load_rec|load|use|mod_use)',
              beginCaptures: {
                1: {name: 'keyword.other.ocaml'},
                2: {name: 'keyword.other.ocaml'}
              },
              end: '$',
              patterns: [{include: '#strings'}]
            },
            {
              begin:
                '^[[:space:]]*(#)[[:space:]]*(show_class_type|show_class|show_exception|show_module_type|show_module|show_type|show_val|show)',
              beginCaptures: {
                1: {name: 'keyword.other.ocaml'},
                2: {name: 'keyword.other.ocaml'}
              },
              end: '$',
              patterns: [{include: '#types'}, {include: '#identifiers'}]
            },
            {
              begin:
                '^[[:space:]]*(#)[[:space:]]*(install_printer|print_depth|print_length|remove_printer|trace|untrace_all|untrace)',
              beginCaptures: {
                1: {name: 'keyword.other.ocaml'},
                2: {name: 'keyword.other.ocaml'}
              },
              end: '$',
              patterns: [{include: '#literals'}, {include: '#identifiers'}]
            },
            {
              begin:
                '^[[:space:]]*(#)[[:space:]]*(labels|ppx|principal|rectypes|warn_error|warnings)',
              beginCaptures: {
                1: {name: 'keyword.other.ocaml'},
                2: {name: 'keyword.other.ocaml'}
              },
              end: '$',
              patterns: [{include: '#strings'}, {include: '#literals'}]
            }
          ]
        },
        {
          begin:
            '^[[:space:]]*(#)[[:space:]]*(require|list|camlp4o|camlp4r|predicates|thread)',
          beginCaptures: {
            1: {name: 'keyword.other.ocaml'},
            2: {name: 'keyword.other.ocaml'}
          },
          end: '$',
          patterns: [{include: '#strings'}]
        },
        {
          begin:
            '^[[:space:]]*(#)[[:space:]]*(define|undef|ifdef|ifndef|if|else|elif|endif|include|warning|error|ext|endext)',
          beginCaptures: {
            1: {name: 'keyword.other.ocaml'},
            2: {name: 'keyword.other.ocaml'}
          },
          end: '$',
          patterns: [
            {match: '\\b(defined)\\b', name: 'keyword.other.ocaml'},
            {match: '\\\\', name: 'keyword.other.ocaml'},
            {include: '#comments'},
            {include: '#strings'},
            {include: '#characters'},
            {include: '#keywords'},
            {include: '#operators'},
            {include: '#literals'},
            {include: '#types'},
            {include: '#identifiers'}
          ]
        }
      ]
    },
    extensions: {
      begin: "\\[(%|%%)[[:space:]]*([[:alpha:]_]+(\\.[[:word:]']+)*)",
      beginCaptures: {
        1: {name: 'keyword.operator.extension.ocaml'},
        2: {
          name: 'keyword.other.extension.ocaml',
          patterns: [
            {
              match: '\\.',
              name: 'keyword.other.ocaml punctuation.other.period punctuation.separator.period'
            }
          ]
        }
      },
      end: '\\]',
      patterns: [{include: '$self'}]
    },
    identifiers: {
      patterns: [
        {match: '\\b_\\b', name: 'constant.language.ocaml'},
        {
          match: "\\b[[:upper:]][[:word:]']*('|\\b)",
          name: 'constant.language.capital-identifier.ocaml'
        },
        {match: "\\b[[:lower:]_][[:word:]']*('|\\b)", name: 'source.ocaml'},
        {
          match: "\\`[[:alpha:]][[:word:]']*\\b",
          name: 'constant.language.polymorphic-variant.ocaml'
        },
        {match: '\\[\\]', name: 'constant.language.list.ocaml'}
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            "\\b(and|as|assert|begin|class|constraint|do|done|downto|else|end|exception|external|for|fun|function|functor|if|in|include|inherit|initializer|lazy|let|match|method|module|mutable|new|nonrec|object|of|open|private|rec|sig|struct|then|to|try|type|val|virtual|when|while|with)\\b(?!')",
          name: 'keyword.other.ocaml'
        }
      ]
    },
    literals: {
      patterns: [
        {match: '\\b(true|false)\\b', name: 'constant.language.boolean.ocaml'},
        {
          match:
            '\\b([[:digit:]][[:digit:]_]*(\\.[[:digit:]_]*)?[eE][+-]?[[:digit:]][[:digit:]_]*[g-zG-Z]?)\\b',
          name: 'constant.numeric.decimal.float.ocaml'
        },
        {
          match:
            '\\b([[:digit:]][[:digit:]_]*)(\\.[[:digit:]_]*[g-zG-Z]?\\b|\\.)',
          name: 'constant.numeric.decimal.float.ocaml'
        },
        {
          match:
            '\\b((0x|0X)[[:xdigit:]][[:xdigit:]_]*(\\.[[:xdigit:]_]*)?[pP][+-]?[[:digit:]][[:digit:]_]*[g-zG-Z]?)\\b',
          name: 'constant.numeric.hexadecimal.float.ocaml'
        },
        {
          match:
            '\\b((0x|0X)[[:xdigit:]][[:xdigit:]_]*)(\\.[[:xdigit:]_]*[g-zG-Z]?\\b|\\.)',
          name: 'constant.numeric.hexadecimal.float.ocaml'
        },
        {
          match: '\\b([[:digit:]][[:digit:]_]*[lLng-zG-Z]?)\\b',
          name: 'constant.numeric.decimal.integer.ocaml'
        },
        {
          match: '\\b((0x|0X)[[:xdigit:]][[:xdigit:]_]*[lLng-zG-Z]?)\\b',
          name: 'constant.numeric.hexadecimal.integer.ocaml'
        },
        {
          match: '\\b((0o|0O)[0-7][0-7_]*[lLng-zG-Z]?)\\b',
          name: 'constant.numeric.octal.integer.ocaml'
        },
        {
          match: '\\b((0b|0B)[0-1][0-1_]*[lLng-zG-Z]?)\\b',
          name: 'constant.numeric.binary.integer.ocaml'
        },
        {match: '\\(\\)', name: 'constant.language.unit.ocaml'},
        {begin: '\\(', end: '\\)', patterns: [{include: '$self'}]},
        {match: '\\[\\|\\|\\]', name: 'constant.language.array.ocaml'},
        {begin: '\\[\\|', end: '\\|\\]', patterns: [{include: '$self'}]},
        {match: '\\[\\]', name: 'constant.language.list.ocaml'},
        {begin: '\\[', end: ']', patterns: [{include: '$self'}]},
        {begin: '\\{', end: '\\}', patterns: [{include: '$self'}]}
      ]
    },
    modules: {
      patterns: [
        {
          begin: '\\b(sig)\\b',
          beginCaptures: {0: {name: 'keyword.other.ocaml'}},
          end: '\\b(end)\\b',
          endCaptures: {0: {name: 'keyword.other.ocaml'}},
          patterns: [{include: 'source.ocaml.interface'}]
        },
        {
          begin: '\\b(struct)\\b',
          beginCaptures: {0: {name: 'keyword.other.ocaml'}},
          end: '\\b(end)\\b',
          endCaptures: {0: {name: 'keyword.other.ocaml'}},
          patterns: [{include: '$self'}]
        }
      ]
    },
    operators: {
      patterns: [
        {
          match: '\\b(let|and)[$&*+\\-/=>@^|<][!?$&*+\\-/=>@^|%:]*',
          name: 'keyword.ocaml'
        },
        {
          match: '[$&*+\\-/=>@^%<][~!?$&*+\\-/=>@^|%<:.]*',
          name: 'keyword.operator.ocaml'
        },
        {match: '\\|[~!?$&*+\\-/=>@^|%<:.]+', name: 'keyword.operator.ocaml'},
        {match: '(?<!\\[)(\\|)(?!\\])', name: 'keyword.other.ocaml'},
        {match: '#[~!?$&*+\\-/=>@^|%<:.]+', name: 'keyword.operator.ocaml'},
        {match: '![~!?$&*+\\-/=>@^|%<:.]*', name: 'keyword.operator.ocaml'},
        {match: '[?~][~!?$&*+\\-/=>@^|%<:.]+', name: 'keyword.operator.ocaml'},
        {
          match: '\\b(or|mod|land|lor|lxor|lsl|lsr|asr)\\b',
          name: 'keyword.operator.ocaml'
        },
        {match: '#', name: 'keyword.other.ocaml'},
        {
          match: ':',
          name: 'keyword.other.ocaml punctuation.other.colon punctuation.colon'
        },
        {
          match: '\\.',
          name: 'keyword.other.ocaml punctuation.other.period punctuation.separator.period'
        },
        {
          match: ';',
          name: 'keyword.other.ocaml punctuation.separator.terminator punctuation.separator.semicolon'
        },
        {
          match: ',',
          name: 'keyword.other.ocaml punctuation.comma punctuation.separator.comma'
        }
      ]
    },
    strings: {
      patterns: [
        {
          begin:
            "\\{(%%?[[:alpha:]_][[:word:]']*(\\.[[:alpha:]_][[:word:]']*)*[[:space:]]*)?([[:lower:]_]*)\\|",
          beginCaptures: {1: {name: 'keyword.other.extension.ocaml'}},
          end: '\\|\\3\\}',
          name: 'string.quoted.braced.ocaml'
        },
        {
          begin: '"',
          end: '"',
          name: 'string.quoted.double.ocaml',
          patterns: [
            {match: '\\\\$', name: 'constant.character.escape.ocaml'},
            {match: '\\\\\\\\', name: 'constant.character.escape.ocaml'},
            {match: '\\\\["\'ntbr ]', name: 'constant.character.escape.ocaml'},
            {
              match: '\\\\[[:digit:]]{3}',
              name: 'constant.character.escape.ocaml'
            },
            {
              match: '\\\\x[[:xdigit:]]{2}',
              name: 'constant.character.escape.ocaml'
            },
            {
              match: '\\\\o[0-3][0-7]{2}',
              name: 'constant.character.escape.ocaml'
            },
            {
              match: '\\\\u\\{[[:xdigit:]]{1,6}\\}',
              name: 'constant.character.escape.ocaml'
            },
            {
              match:
                '%[-0+ #]*([[:digit:]]+|\\*)?(.([[:digit:]]+|\\*))?[lLn]?[diunlLNxXosScCfFeEgGhHBbat!%@,]',
              name: 'constant.character.printf.ocaml'
            },
            {match: '\\\\.', name: 'invalid.illegal.unknown-escape.ocaml'}
          ]
        }
      ]
    },
    'strings-in-comments': {
      patterns: [
        {match: "'(\\\\)?.'"},
        {
          begin: '"',
          end: '"',
          patterns: [{match: '\\\\\\\\'}, {match: '\\\\"'}]
        },
        {begin: '\\{([[:lower:]_]*)\\|', end: '\\|\\1\\}'}
      ]
    },
    types: {
      patterns: [
        {
          match: "'[[:alpha:]][[:word:]']*\\b|'_\\b",
          name: 'storage.type.ocaml'
        },
        {
          match: "'_[[:alpha:]][[:word:]']*\\b",
          name: 'storage.type.weak.ocaml'
        },
        {
          match:
            '\\b(unit|bool|int|int32|int64|nativeint|float|char|bytes|string)\\b',
          name: 'support.type.ocaml'
        }
      ]
    }
  },
  scopeName: 'source.ocaml'
}

export default grammar
