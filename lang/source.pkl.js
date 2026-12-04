// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/apple/pkl.tmbundle>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.pkl'],
  names: ['pkl'],
  patterns: [
    {
      captures: {
        1: {name: 'variable.language.pkl'},
        2: {name: 'variable.other.module.pkl'}
      },
      match:
        '(?x:\n  \\b\n  (module)\n  \\s+\n  (\n    (?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)(?:\\.(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))*\n  )\n)'
    },
    {
      begin:
        '(?x:\n  (typealias)\n  \\s+\n  ((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))\n  \\s*(<[^>]*>)? # type parameters\n  \\s*(=)\\s*\n)',
      beginCaptures: {
        1: {name: 'keyword.class.pkl'},
        2: {name: 'entity.name.type.pkl'},
        3: {
          patterns: [
            {
              match:
                '\\b(?:in|out)(?=\\s+(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
              name: 'storage.modifier.pkl'
            },
            {
              match: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)|[<>]',
              name: 'entity.name.type.pkl'
            }
          ]
        },
        4: {name: 'keyword.operator.pkl'}
      },
      end: '(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    {
      captures: {
        1: {name: 'keyword.class.pkl'},
        2: {name: 'entity.name.type.pkl'},
        3: {
          patterns: [
            {
              match:
                '\\b(?:in|out)(?=\\s+(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
              name: 'storage.modifier.pkl'
            },
            {
              match: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)|[<>]',
              name: 'entity.name.type.pkl'
            }
          ]
        }
      },
      match:
        '\\b(class)\\s+((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))\\s*(<[^>]*>)?'
    },
    {
      captures: {
        1: {name: 'keyword.control.pkl'},
        2: {name: 'variable.other.property.pkl'},
        3: {name: 'variable.other.property.pkl'},
        4: {name: 'storage.modifier.pkl'}
      },
      match:
        '(?x:\n  \\b(for)\n  \\s*\\(\n  ((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))(?:\\s*,\\s*((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)))* # bindings\n  \\s+\n  (in)\n)'
    },
    {
      begin: '\\b(new)\\s+(?=(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
      beginCaptures: {1: {name: 'keyword.control.pkl'}},
      end: '(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    {
      captures: {
        1: {name: 'keyword.pkl'},
        2: {name: 'variable.function.pkl'},
        3: {
          patterns: [
            {
              match:
                '\\b(?:in|out)(?=\\s+(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
              name: 'storage.modifier.pkl'
            },
            {
              match: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)|[<>]',
              name: 'entity.name.type.pkl'
            }
          ]
        }
      },
      match:
        '\\b(function)\\s+((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))\\s*(<[^>]*>)?'
    },
    {
      begin: '\\b(as|is)\\s+(?=(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
      beginCaptures: {1: {name: 'keyword.pkl'}},
      end: '(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    {
      begin: '\\b(extends)\\s+(?=(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))',
      beginCaptures: {1: {name: 'storage.modifier.pkl'}},
      end: '(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    {
      match: '\\b(false|true|null)(?!\\w)',
      name: 'constant.character.language.pkl'
    },
    {match: '//.*', name: 'comment.line.pkl'},
    {begin: '/\\*', end: '\\*/', name: 'comment.block.pkl'},
    {
      begin:
        '(?x:\n  ((?:\\b|\\s*)(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)) # variable name\n  \\s*\n  (:)\n  \\s*\n  (?=[\\p{L}_$"`(]) # start of a type\n)',
      beginCaptures: {
        1: {name: 'variable.other.property.pkl'},
        2: {name: 'punctuation.pkl'}
      },
      end: '\\s*(=)|,|\\)|(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      endCaptures: {1: {name: 'keyword.operator.pkl'}},
      patterns: [{include: '#type'}]
    },
    {
      captures: {
        1: {name: 'variable.other.property.pkl'},
        2: {name: 'keyword.operator.pkl'}
      },
      match:
        '(?x:\n  (?<![\\p{L}0-9_$])\n  ((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)) # variable name\n  \\s*\n  (=)(?!=)\n)'
    },
    {
      begin: '(:)\\s*(?=[\\p{L}_$"`(])',
      beginCaptures: {1: {name: 'punctuation.pkl'}},
      end: '(?<=[\\p{L}0-9_$>?)"`])(?<!->)(?=\\s*(?:[^\\s|<(\\-?]|\\?\\?|-(?!>)|$))|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    {
      begin:
        '(?x:\n  ((?:(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)\\s*(?:\\?\\.|\\.)\\s*)*) # receiver, e.g. `qux.`\n  (?!(?:if|else|when|for|let|in|is|as|throw|trace|read|import|new|function)(?![\\p{L}0-9_$])) # keywords that look like calls\n  ((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)) # method name\n  (?=\\s*(?:<(?:[\\p{L}0-9_$,\\s<>?|.]|"[^"]*"|`[^`]+`)*>\\s*)?\\() # type arguments, followed by call arguments\n)',
      beginCaptures: {
        1: {patterns: [{include: '$self'}]},
        2: {name: 'variable.function.pkl'}
      },
      end: '(?<=\\))',
      name: 'meta.function-call.pkl',
      patterns: [
        {
          begin: '<',
          captures: {0: {name: 'entity.name.type.pkl'}},
          end: '>|(?=[{}=])|^[ \\t]*$',
          patterns: [{include: '#type'}]
        },
        {include: '#parentheses'}
      ]
    },
    {
      captures: {1: {name: 'variable.other.property.pkl'}},
      match: '^\\s*((?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`))\\s*\\{'
    },
    {
      match:
        '\\b(abstract|external|extends|hidden|amends|local|fixed|const|open|out|in)(?!\\w)',
      name: 'storage.modifier.pkl'
    },
    {
      match:
        '\\b(function|import\\*|extends|amends|read\\*|read\\?|import|throw|trace|read|let|as|is)(?!\\w)',
      name: 'keyword.pkl'
    },
    {
      match: '\\b(import|else|when|for|new|if)(?!\\w)',
      name: 'keyword.control.pkl'
    },
    {
      match:
        '(?x:\n  \\b\n  0x(?:[\\da-fA-F][\\da-fA-F_]*[\\da-fA-F]|[\\da-fA-F_])\n  \\b\n)',
      name: 'constant.numeric.hex.pkl'
    },
    {
      match: '(?x:\n  \\b\n  0b(?:[0-1][0-1_]*[0-1]|[0-1])\n  \\b\n)',
      name: 'constant.numeric.binary.pkl'
    },
    {
      match: '(?x:\n  \\b\n  0o(?:[0-7][0-7_]*[0-7]|[0-7])\n  \\b\n)',
      name: 'constant.numeric.octal.pkl'
    },
    {
      match: '(?x:\n  \\b\n  (?:\\d[0-9_]*\\d|\\d)\n  \\b\n)',
      name: 'constant.numeric.decimal.pkl'
    },
    {
      match:
        '(?x:\n  \\b\n  (?:\n    (?:\\d[0-9_]*\\d|\\d)?              # 0 or more digits\n    \\.                               # dot literal\n    (?:\\d[0-9_]*\\d|\\d)               # 1 or more digits\n    (?:[eE][+-]?(?:\\d[0-9_]*\\d|\\d))? # optional exponent\n    |                                # OR\n    (?:\\d[0-9_]*\\d|\\d)               # 1 or more digits\n    [eE][+-]?(?:\\d[0-9_]*\\d|\\d)      # exponent\n  )\n  \\b\n)',
      name: 'constant.numeric.pkl'
    },
    {
      match:
        '(?x:\n  # MATH\n  \\+    # add\n  |\n  -     # minus\n  |\n  \\*    # multiply\n  |\n  /     # divide\n  |\n  ~/    # integer divide\n  |\n  %     # modulo\n  |\n  \\*\\*  # power\n  |\n  >     # greater than\n  |\n  >=    # greater than or equals\n  |\n  <     # less than\n  |\n  <=    # less than or equals\n  |\n  ==    # equals\n  |\n  !=    # not equals\n\n  # LOGICAL\n  |\n  !     # unary not\n  |\n  &&    # and\n  |\n  \\|\\|  # or\n  |\n\n  # MISCELLANEOUS\n  \\|>   # function pipe\n  |\n  \\?\\?  # nullish coalesce\n  |\n  !!    # non-null assertion\n  |\n  =     # assignments\n  |\n  ->    # lambda arrow\n  |\n  \\|    # type union\n)',
      name: 'keyword.operator.pkl'
    },
    {
      match: '\\b(module|outer|super|this)(?!\\w)',
      name: 'variable.language.pkl'
    },
    {match: '\\b(unknown|never)(?!\\w)', name: 'support.type.pkl'},
    {match: '[(){}\\[\\]]', name: 'meta.brace.pkl'},
    {match: '\\b(typealias|class)(?!\\w)', name: 'keyword.class.pkl'},
    {
      match:
        '(?x:\n  \\?\\.  # optional chain\n  |\n  \\.    # member access\n  |\n  ;     # semicolon\n  |\n  :     # colon\n)',
      name: 'punctuation.pkl'
    },
    {
      match: '@(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)',
      name: 'entity.name.type.pkl'
    },
    {include: '#strings'},
    {
      match: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)',
      name: 'variable.other.property.pkl'
    }
  ],
  repository: {
    'generic-type': {
      begin: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)\\s*<',
      captures: {0: {name: 'entity.name.type.pkl'}},
      end: '>\\??|(?=[{}=])|^[ \\t]*$',
      patterns: [{include: '#type'}]
    },
    parentheses: {
      begin: '\\(',
      captures: {0: {name: 'meta.brace.pkl'}},
      end: '\\)',
      patterns: [{include: '#parentheses'}, {include: '$self'}]
    },
    strings: {
      patterns: [
        {
          begin: '(""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(""")',
          name: 'string.quoted.triple.0.pkl',
          patterns: [
            {match: '\\\\(?=\\r?$)', name: 'constant.character.escape.0.pkl'},
            {
              begin: '\\\\\\(',
              captures: {0: {name: 'constant.character.escape.0.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.0.pkl'
            }
          ]
        },
        {
          begin: '(")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  (")         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.0.pkl',
          patterns: [
            {
              begin: '\\\\\\(',
              captures: {0: {name: 'constant.character.escape.0.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.0.pkl'
            }
          ]
        },
        {
          begin: '(#""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""#)',
          name: 'string.quoted.triple.1.pkl',
          patterns: [
            {
              match: '\\\\\\#(?=\\r?$)',
              name: 'constant.character.escape.1.pkl'
            },
            {
              begin: '\\\\\\#\\(',
              captures: {0: {name: 'constant.character.escape.1.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.1.pkl'
            }
          ]
        },
        {
          begin: '(#")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.1.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\(',
              captures: {0: {name: 'constant.character.escape.1.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.1.pkl'
            }
          ]
        },
        {
          begin: '(##""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""##)',
          name: 'string.quoted.triple.2.pkl',
          patterns: [
            {
              match: '\\\\\\#\\#(?=\\r?$)',
              name: 'constant.character.escape.2.pkl'
            },
            {
              begin: '\\\\\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.2.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.2.pkl'
            }
          ]
        },
        {
          begin: '(##")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.2.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.2.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.2.pkl'
            }
          ]
        },
        {
          begin: '(###""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""###)',
          name: 'string.quoted.triple.3.pkl',
          patterns: [
            {
              match: '\\\\\\#\\#\\#(?=\\r?$)',
              name: 'constant.character.escape.3.pkl'
            },
            {
              begin: '\\\\\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.3.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.3.pkl'
            }
          ]
        },
        {
          begin: '(###")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#\\#\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.3.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.3.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.3.pkl'
            }
          ]
        },
        {
          begin: '(####""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""####)',
          name: 'string.quoted.triple.4.pkl',
          patterns: [
            {
              match: '\\\\\\#\\#\\#\\#(?=\\r?$)',
              name: 'constant.character.escape.4.pkl'
            },
            {
              begin: '\\\\\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.4.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.4.pkl'
            }
          ]
        },
        {
          begin: '(####")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#\\#\\#\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.4.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.4.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.4.pkl'
            }
          ]
        },
        {
          begin: '(#####""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""#####)',
          name: 'string.quoted.triple.5.pkl',
          patterns: [
            {
              match: '\\\\\\#\\#\\#\\#\\#(?=\\r?$)',
              name: 'constant.character.escape.5.pkl'
            },
            {
              begin: '\\\\\\#\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.5.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.5.pkl'
            }
          ]
        },
        {
          begin: '(#####")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#\\#\\#\\#\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.5.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.5.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.5.pkl'
            }
          ]
        },
        {
          begin: '(######""")',
          captures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '("""######)',
          name: 'string.quoted.triple.6.pkl',
          patterns: [
            {
              match: '\\\\\\#\\#\\#\\#\\#\\#(?=\\r?$)',
              name: 'constant.character.escape.6.pkl'
            },
            {
              begin: '\\\\\\#\\#\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.6.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.6.pkl'
            }
          ]
        },
        {
          begin: '(######")',
          beginCaptures: {1: {name: 'punctuation.delimiter.pkl'}},
          end: '(?x:\n  ("\\#\\#\\#\\#\\#\\#)         # string end\n  |                     # OR\n  (.?$)                 # error; unterminated string (flag last character as an error)\n)',
          endCaptures: {
            1: {name: 'punctuation.delimimter.pkl'},
            2: {name: 'invalid.illegal.newline.pkl'}
          },
          name: 'string.quoted.double.6.pkl',
          patterns: [
            {
              begin: '\\\\\\#\\#\\#\\#\\#\\#\\(',
              captures: {0: {name: 'constant.character.escape.6.pkl'}},
              contentName: 'meta.interpolation.pkl',
              end: '\\)',
              patterns: [{include: '#parentheses'}, {include: '$self'}]
            },
            {
              captures: {
                1: {name: 'invalid.illegal.unrecognized-string-escape.pkl'}
              },
              match:
                '(?x:                 # turn on extended mode\n  \\\\\\#\\#\\#\\#\\#\\#\n  (?:\n    [trn"\\\\]         # tab, carriage return, newline, quote, backslash\n    |                # OR\n    u                # the letter u\n    \\{               # curly opening brace literal\n    [\\da-fA-F]+      # 1 or more hex number literal\n    }                # curly end literal\n  )\n  |                  # OR\n  (                  # capture group: invalid escape\n    \\\\\\#\\#\\#\\#\\#\\#   # the escape char\n    .                # any character\n  )\n)',
              name: 'constant.character.escape.6.pkl'
            }
          ]
        }
      ]
    },
    type: {
      patterns: [
        {match: '//.*', name: 'comment.line.pkl'},
        {begin: '/\\*', end: '\\*/', name: 'comment.block.pkl'},
        {match: '\\|', name: 'keyword.operator.pkl'},
        {include: '#generic-type'},
        {
          match: '(?:[\\p{L}_$][\\p{L}0-9_$]*|`[^`]+`)\\??',
          name: 'entity.name.type.pkl'
        },
        {
          begin: '(?<=[\\p{L}0-9_$>?`)])\\(',
          captures: {0: {name: 'meta.brace.pkl'}},
          end: '\\)',
          patterns: [{include: '#parentheses'}, {include: '$self'}]
        },
        {
          begin: '\\(',
          captures: {0: {name: 'meta.brace.pkl'}},
          end: '\\)',
          patterns: [{include: '#type'}]
        },
        {match: '->', name: 'keyword.operator.pkl'},
        {match: '\\?(?!\\?)', name: 'entity.name.type.pkl'},
        {include: '#strings'}
      ]
    }
  },
  scopeName: 'source.pkl'
}

export default grammar
