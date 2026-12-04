// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/carbon-language/carbon.tmbundle>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.carbon'],
  names: ['carbon'],
  patterns: [
    {include: '#comments'},
    {include: '#cpp-inline'},
    {include: '#strings'},
    {include: '#builtin-functions'},
    {include: '#choice-definitions'},
    {include: '#declarations'},
    {include: '#inheritance'},
    {include: '#type-annotation'},
    {include: '#keywords'},
    {include: '#literals'},
    {include: '#numbers'},
    {include: '#operators'},
    {include: '#identifiers'},
    {include: '#punctuation'}
  ],
  repository: {
    bindings: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.definition.raw-identifier.carbon'},
            2: {name: 'variable.parameter.carbon'}
          },
          match:
            '(?<!\\.)(?<!->)\\b(r#)?([A-Za-z_][A-Za-z0-9_]*)(?=\\s*:(?![=!?]))',
          name: 'variable.other.carbon'
        }
      ]
    },
    'builtin-functions': {
      patterns: [
        {
          begin: '\\b(fn)\\b(?=[^"/;]*=\\s*")',
          beginCaptures: {1: {name: 'storage.type.carbon'}},
          end: '(?=;)|$',
          patterns: [
            {
              captures: {
                1: {name: 'keyword.operator.carbon'},
                2: {name: 'string.quoted.double.carbon'},
                3: {name: 'punctuation.definition.string.begin.carbon'},
                4: {name: 'support.function.builtin.carbon'},
                5: {name: 'punctuation.definition.string.end.carbon'}
              },
              match: '(=)\\s*((")([^"\\\\\\n]*)("))'
            },
            {include: '#declarations'},
            {include: '#comments'},
            {include: '#strings'},
            {include: '#type-annotation'},
            {include: '#keywords'},
            {include: '#literals'},
            {include: '#numbers'},
            {include: '#operators'},
            {include: '#identifiers'},
            {include: '#punctuation'}
          ]
        }
      ]
    },
    'choice-definitions': {
      patterns: [
        {
          begin: '\\b(choice)\\b',
          beginCaptures: {1: {name: 'storage.type.carbon'}},
          end: '(?<=\\})|(?=[^\\s({])',
          patterns: [
            {
              begin: '(?<=\\bchoice)\\s+(?=(?:r#)?[A-Za-z_])',
              end: '((?:r#)?[A-Za-z_][A-Za-z0-9_]*)\\b(?!\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)|(?=[^\\sA-Za-z_])|$',
              endCaptures: {1: {name: 'entity.name.type.carbon'}},
              patterns: [{include: '#declared-name-qualifier'}]
            },
            {include: '#comments'},
            {
              begin: '\\(',
              beginCaptures: {
                0: {
                  name: 'punctuation.section.parens.begin.bracket.round.carbon'
                }
              },
              end: '(\\))|$',
              endCaptures: {
                1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
              },
              patterns: [{include: '#choice-parameters'}]
            },
            {
              begin: '\\{',
              beginCaptures: {
                0: {
                  name: 'punctuation.section.block.begin.bracket.curly.carbon'
                }
              },
              end: '(\\})|(?=[;=])',
              endCaptures: {
                1: {name: 'punctuation.section.block.end.bracket.curly.carbon'}
              },
              patterns: [
                {include: '#comments'},
                {
                  begin: '\\(',
                  beginCaptures: {
                    0: {
                      name: 'punctuation.section.parens.begin.bracket.round.carbon'
                    }
                  },
                  end: '(\\))|$',
                  endCaptures: {
                    1: {
                      name: 'punctuation.section.parens.end.bracket.round.carbon'
                    }
                  },
                  patterns: [{include: '#choice-parameters'}]
                },
                {
                  begin: '\\[',
                  beginCaptures: {
                    0: {
                      name: 'punctuation.section.brackets.begin.bracket.square.carbon'
                    }
                  },
                  end: '(\\])|$',
                  endCaptures: {
                    1: {
                      name: 'punctuation.section.brackets.end.bracket.square.carbon'
                    }
                  },
                  patterns: [{include: '#choice-parameters'}]
                },
                {include: '#keywords'},
                {include: '#literals'},
                {
                  match: '\\b(?:r#)?[A-Za-z_][A-Za-z0-9_]*\\b',
                  name: 'variable.other.enummember.carbon'
                },
                {include: '#numbers'},
                {include: '#operators'},
                {include: '#punctuation'}
              ]
            }
          ]
        }
      ]
    },
    'choice-parameters': {
      patterns: [
        {include: '#comments'},
        {include: '#strings'},
        {include: '#inheritance'},
        {include: '#type-annotation'},
        {include: '#keywords'},
        {include: '#literals'},
        {include: '#numbers'},
        {include: '#operators'},
        {include: '#identifiers'},
        {include: '#punctuation'}
      ]
    },
    comments: {
      patterns: [
        {
          captures: {
            1: {name: 'comment.line.double-slash.carbon'},
            2: {name: 'punctuation.definition.comment.carbon'},
            3: {name: 'keyword.other.directive.carbon'}
          },
          match: '^\\s*((//)(@(?:dump-sem-ir-(?:begin|end)|include-in-dumps)))$'
        },
        {
          captures: {1: {name: 'punctuation.definition.comment.carbon'}},
          match: '(//).*$',
          name: 'comment.line.double-slash.carbon'
        }
      ]
    },
    'cpp-inline': {
      patterns: [
        {
          begin:
            "\\b(?:(import)\\s+(Cpp)\\s+(inline)|(inline)\\s+(Cpp))\\s*(''')([^\\s'\\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?",
          beginCaptures: {
            1: {name: 'keyword.control.import.carbon'},
            2: {name: 'support.class.carbon'},
            3: {name: 'storage.type.carbon'},
            4: {name: 'storage.type.carbon'},
            5: {name: 'support.class.carbon'},
            6: {name: 'punctuation.definition.string.begin.carbon'},
            7: {name: 'entity.name.tag.language.carbon'},
            8: {name: 'comment.line.double-slash.carbon'},
            9: {name: 'punctuation.definition.comment.carbon'}
          },
          contentName: 'meta.embedded.block.cpp',
          end: "(''')\\s*(;)?",
          endCaptures: {
            1: {name: 'punctuation.definition.string.end.carbon'},
            2: {name: 'punctuation.terminator.statement.carbon'}
          },
          patterns: [{include: 'source.c++'}]
        },
        {
          begin:
            '\\b(?:(import)\\s+(Cpp)\\s+(inline)|(inline)\\s+(Cpp))\\s*(")',
          beginCaptures: {
            1: {name: 'keyword.control.import.carbon'},
            2: {name: 'support.class.carbon'},
            3: {name: 'storage.type.carbon'},
            4: {name: 'storage.type.carbon'},
            5: {name: 'support.class.carbon'},
            6: {name: 'punctuation.definition.string.begin.carbon'}
          },
          contentName: 'meta.embedded.inline.cpp',
          end: '(")\\s*(;)?',
          endCaptures: {
            1: {name: 'punctuation.definition.string.end.carbon'},
            2: {name: 'punctuation.terminator.statement.carbon'}
          },
          patterns: [{include: 'source.c++'}]
        }
      ]
    },
    declarations: {
      patterns: [
        {
          begin: '(?<=\\bfn)\\s+(?=(?:r#)?[A-Za-z_])',
          end: '(?:(destroy)|((?:r#)?[A-Za-z_][A-Za-z0-9_]*))\\b(?!\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)|(?=[^\\sA-Za-z_])|$',
          endCaptures: {
            1: {name: 'keyword.other.carbon'},
            2: {name: 'entity.name.function.definition.carbon'}
          },
          patterns: [{include: '#declared-name-qualifier'}]
        },
        {
          begin: '(?<=\\bclass)\\s+(?=(?:r#)?[A-Za-z_])',
          end: '((?:r#)?[A-Za-z_][A-Za-z0-9_]*)\\b(?!\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)|(?=[^\\sA-Za-z_])|$',
          endCaptures: {1: {name: 'entity.name.type.class.carbon'}},
          patterns: [{include: '#declared-name-qualifier'}]
        },
        {
          begin:
            '(?:(?<=\\balias)|(?<=\\bconstraint)|(?<=\\binterface))\\s+(?=(?:r#)?[A-Za-z_])',
          end: '((?:r#)?[A-Za-z_][A-Za-z0-9_]*)\\b(?!\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)|(?=[^\\sA-Za-z_])|$',
          endCaptures: {1: {name: 'entity.name.type.carbon'}},
          patterns: [{include: '#declared-name-qualifier'}]
        },
        {
          captures: {
            1: {name: 'storage.type.carbon'},
            2: {name: 'storage.modifier.carbon'},
            3: {name: 'punctuation.definition.raw-identifier.carbon'},
            4: {name: 'variable.other.constant.carbon'}
          },
          match:
            '\\b(let)\\s+((?:(?:generic|ref|template|unused|var)\\s+)*)(?!_\\s*:)(r#)?([A-Za-z_][A-Za-z0-9_]*)(?=\\s*:(?![=!?]))'
        },
        {
          captures: {
            1: {name: 'storage.type.carbon'},
            2: {name: 'storage.modifier.carbon'},
            3: {name: 'punctuation.definition.raw-identifier.carbon'},
            4: {name: 'variable.other.carbon'}
          },
          match:
            '\\b(var)\\s+((?:(?:generic|ref|template|unused)\\s+)*)(?!(?:_|self)\\s*:)(r#)?([A-Za-z_][A-Za-z0-9_]*)(?=\\s*:(?![=!?]))'
        },
        {
          captures: {
            1: {name: 'keyword.control.import.carbon'},
            2: {name: 'entity.name.namespace.carbon'}
          },
          match:
            '\\b(import)\\s+(?!(?:library|inline|Core|Cpp)\\b)((?:r#)?[A-Za-z_][A-Za-z0-9_]*)'
        },
        {
          captures: {
            1: {name: 'storage.type.carbon'},
            2: {name: 'entity.name.namespace.carbon'}
          },
          match:
            '\\b(package|namespace)\\s+(?!(?:library|Core|Cpp)\\b)((?:r#)?[A-Za-z_][A-Za-z0-9_]*)'
        },
        {
          captures: {
            1: {name: 'storage.type.carbon'},
            2: {name: 'string.quoted.double.carbon'},
            3: {name: 'punctuation.definition.string.begin.carbon'},
            4: {name: 'entity.name.namespace.library.carbon'},
            5: {name: 'punctuation.definition.string.end.carbon'}
          },
          match: '\\b(library)\\s+((")((?:\\\\.|[^"\\\\\\n])*)("))'
        }
      ]
    },
    'declared-name-qualifier': {
      patterns: [
        {
          begin:
            '(((?:r#)?[A-Za-z_][A-Za-z0-9_]*))\\b(?=\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)',
          beginCaptures: {
            1: {name: 'entity.name.type.carbon'},
            2: {name: 'entity.name.scope-resolution.carbon'}
          },
          end: '(\\.)',
          endCaptures: {1: {name: 'punctuation.separator.dot-access.carbon'}},
          patterns: [{include: '#type-body'}]
        }
      ]
    },
    'expression-parens': {
      patterns: [
        {
          begin: '\\(',
          beginCaptures: {
            0: {name: 'punctuation.section.parens.begin.bracket.round.carbon'}
          },
          end: '(\\))|$',
          endCaptures: {
            1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
          },
          patterns: [{include: '#expression-parens'}, {include: '$self'}]
        }
      ]
    },
    identifiers: {
      patterns: [
        {include: '#bindings'},
        {
          captures: {1: {name: 'punctuation.definition.raw-identifier.carbon'}},
          match: '\\b(r#)([A-Za-z_][A-Za-z0-9_]*)',
          name: 'variable.other.carbon'
        },
        {
          match: '(?:(?<=\\.)|(?<=\\->))[A-Za-z_][A-Za-z0-9_]*(?=\\s*\\()',
          name: 'entity.name.function.member.carbon'
        },
        {
          match: '(?:(?<=\\.)|(?<=\\->))[A-Za-z_][A-Za-z0-9_]*\\b',
          name: 'variable.other.property.carbon'
        },
        {
          match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*\\()',
          name: 'entity.name.function.call.carbon'
        },
        {match: '\\b[A-Za-z_][A-Za-z0-9_]*\\b', name: 'variable.other.carbon'}
      ]
    },
    'impls-clause': {
      patterns: [
        {
          begin: '\\b(impls)\\b',
          beginCaptures: {
            1: {name: 'keyword.operator.expression.impls.carbon'}
          },
          end: '(?=[,;={}\\)\\]]|[-+/%!<>|^~?@\\\\]|//|\\b(?:in|and|or|not|as|impls)\\b|$)',
          name: 'meta.inheritance-clause.carbon',
          patterns: [{include: '#inheritance-body'}]
        }
      ]
    },
    inheritance: {
      patterns: [
        {
          begin:
            '\\b(impl)\\b(?!\\s*(?:adapt|alias|base|choice|class|constraint|export|fn|impl|import|interface|let|library|match_first|namespace|observe|package|require|var)\\b)',
          beginCaptures: {1: {name: 'storage.type.carbon'}},
          end: '(?=[;{]|$)',
          name: 'meta.type.annotation.carbon',
          patterns: [
            {
              begin: '\\b(as)\\b',
              beginCaptures: {
                1: {name: 'keyword.operator.expression.as.carbon'}
              },
              end: '(?=[,;={}\\)\\]]|[-+/%!<>|^~?@\\\\]|//|\\b(?:in|and|or|not|as|impls)\\b|$)',
              name: 'meta.inheritance-clause.carbon',
              patterns: [{include: '#inheritance-body'}]
            },
            {include: '#type-body'}
          ]
        },
        {
          begin: '(?<!\\.)\\b(base)\\s*(:)(?![=!?])',
          beginCaptures: {
            1: {name: 'storage.type.carbon'},
            2: {name: 'keyword.operator.type.annotation.carbon'}
          },
          end: '(?=[,;={}\\)\\]]|[-+/%!<>|^~?@\\\\]|//|\\b(?:in|and|or|not|as|impls)\\b|$)',
          name: 'meta.inheritance-clause.carbon',
          patterns: [{include: '#inheritance-body'}]
        },
        {include: '#impls-clause'}
      ]
    },
    'inheritance-body': {
      patterns: [
        {
          begin: '(?<=[A-Za-z0-9_\\]])\\(',
          beginCaptures: {
            0: {name: 'punctuation.section.parens.begin.bracket.round.carbon'}
          },
          end: '(\\))|$',
          endCaptures: {
            1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
          },
          patterns: [{include: '#expression-parens'}, {include: '$self'}]
        },
        {
          begin: '\\(',
          beginCaptures: {
            0: {name: 'punctuation.section.parens.begin.bracket.round.carbon'}
          },
          end: '(\\))|$',
          endCaptures: {
            1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
          },
          patterns: [{include: '#inheritance-body'}]
        },
        {
          begin: '\\b(where)\\b',
          beginCaptures: {1: {name: 'keyword.other.where.carbon'}},
          end: '(?=[;{}\\)\\]]|$)',
          patterns: [{include: '#expression-parens'}, {include: '$self'}]
        },
        {include: '#keywords'},
        {include: '#literals'},
        {
          match: '\\b(?:r#)?[A-Za-z_][A-Za-z0-9_]*\\b(?!\\s*\\.)',
          name: 'entity.other.inherited-class.carbon'
        },
        {include: '#type-body'}
      ]
    },
    keywords: {
      patterns: [
        {match: '(?<=\\.)\\b(base)\\b', name: 'keyword.other.base.carbon'},
        {match: '\\b(import)\\b', name: 'keyword.control.import.carbon'},
        {
          match:
            '\\b(adapt|alias|choice|class|constraint|fn|inline|interface|let|library|match_first|namespace|observe|require|var)\\b',
          name: 'storage.type.carbon'
        },
        {match: '\\b(base)\\b(?!\\s*class\\b)', name: 'storage.type.carbon'},
        {match: '\\b(export)\\b(?!\\s*import\\b)', name: 'storage.type.carbon'},
        {
          match:
            '\\b(impl)\\b(?!\\s*(adapt|alias|base|choice|class|constraint|export|fn|impl|import|interface|let|library|match_first|namespace|observe|package|require|var)\\b)',
          name: 'storage.type.carbon'
        },
        {match: '\\b(package)\\b(?!\\.)', name: 'storage.type.carbon'},
        {
          match:
            '\\b(abstract|const|eval|extend|extern|final|generic|musteval|override|partial|private|protected|ref|runtime|static|template|unsafe|unused|val|virtual)\\b',
          name: 'storage.modifier.carbon'
        },
        {match: '\\b(default)\\b(?!\\s*=>)', name: 'storage.modifier.carbon'},
        {
          match: '\\b(base)\\b(?=\\s*class\\b)',
          name: 'storage.modifier.carbon'
        },
        {
          match: '\\b(export)\\b(?=\\s*import\\b)',
          name: 'storage.modifier.carbon'
        },
        {
          match:
            '\\b(impl)\\b(?=\\s*(adapt|alias|base|choice|class|constraint|export|fn|impl|import|interface|let|library|match_first|namespace|observe|package|require|var)\\b)',
          name: 'storage.modifier.carbon'
        },
        {
          match:
            '\\b(break|case|continue|else|for|if|match|return|returned|then|while)\\b',
          name: 'keyword.control.carbon'
        },
        {match: '\\b(default)\\b(?=\\s*=>)', name: 'keyword.control.carbon'},
        {match: '\\b(and|or)\\b', name: 'keyword.control.carbon'},
        {match: '\\b(not)\\b', name: 'keyword.operator.expression.not.carbon'},
        {match: '\\b(as)\\b', name: 'keyword.operator.expression.as.carbon'},
        {
          match: '\\b(impls)\\b',
          name: 'keyword.operator.expression.impls.carbon'
        },
        {match: '\\b(in)\\b', name: 'keyword.operator.expression.in.carbon'},
        {
          match: '\\b(like)\\b',
          name: 'keyword.operator.expression.like.carbon'
        },
        {
          match: '\\b(typeof)\\b',
          name: 'keyword.operator.expression.typeof.carbon'
        },
        {match: '\\b(where)\\b', name: 'keyword.other.where.carbon'},
        {
          match: '\\b(destroy|each|expand|forall|form|friend)\\b',
          name: 'keyword.other.carbon'
        }
      ]
    },
    literals: {
      patterns: [
        {match: '\\b(self|Self)\\b', name: 'variable.language.carbon'},
        {match: '\\b(_)\\b', name: 'variable.language.carbon'},
        {match: '\\b(Core|Cpp)\\b', name: 'support.class.carbon'},
        {match: '\\b(package)\\b(?=\\.)', name: 'variable.language.carbon'},
        {match: '\\b(true|false)\\b', name: 'constant.language.carbon'},
        {match: '\\b(array|auto|type)\\b', name: 'support.type.builtin.carbon'},
        {match: '\\b(bool|char|str)\\b', name: 'support.type.primitive.carbon'},
        {match: '\\b[iuf][1-9][0-9]*\\b', name: 'support.type.primitive.carbon'}
      ]
    },
    numbers: {
      patterns: [
        {
          captures: {1: {name: 'keyword.other.unit.hexadecimal.carbon'}},
          match:
            '(?<!\\.)(?<!->)\\b(0x)[_0-9A-Za-z]*\\.[0-9A-Za-z][_0-9A-Za-z]*(?:(?<=[a-z])[-+][0-9A-Za-z][_0-9A-Za-z]*)?',
          name: 'constant.numeric.hex.carbon'
        },
        {
          captures: {1: {name: 'keyword.other.unit.hexadecimal.carbon'}},
          match: '\\b(0x)[_0-9A-Za-z]*',
          name: 'constant.numeric.hex.carbon'
        },
        {
          captures: {1: {name: 'keyword.other.unit.octal.carbon'}},
          match: '\\b(0o)[_0-9A-Za-z]*',
          name: 'constant.numeric.octal.carbon'
        },
        {
          captures: {1: {name: 'keyword.other.unit.binary.carbon'}},
          match: '\\b(0b)[_0-9A-Za-z]*',
          name: 'constant.numeric.binary.carbon'
        },
        {
          match:
            '(?<!\\.)(?<!->)\\b[0-9][_0-9A-Za-z]*\\.[0-9A-Za-z][_0-9A-Za-z]*(?:(?<=[a-z])[-+][0-9A-Za-z][_0-9A-Za-z]*)?',
          name: 'constant.numeric.decimal.carbon'
        },
        {
          match: '\\b[0-9][_0-9A-Za-z]*',
          name: 'constant.numeric.decimal.carbon'
        },
        {match: '\\$[0-9]+', name: 'variable.parameter.carbon'}
      ]
    },
    operators: {
      patterns: [
        {match: ':!', name: 'keyword.operator.type.annotation.symbolic.carbon'},
        {match: ':\\?', name: 'keyword.operator.type.annotation.form.carbon'},
        {match: ':(?![=!?])', name: 'keyword.operator.type.annotation.carbon'},
        {
          match: '(?<=[A-Za-z0-9_)\\]}])\\->(?!\\?)',
          name: 'punctuation.separator.pointer-access.carbon'
        },
        {
          match: '\\->\\?',
          name: 'keyword.operator.function-result.form.carbon'
        },
        {match: '\\->(?!\\?)', name: 'keyword.operator.function-result.carbon'},
        {match: '=>', name: 'keyword.operator.arrow.fat.carbon'},
        {
          match:
            '<=>|<<=|>>=|==|!=|<=|>=|<<|>>|\\+\\+|--|\\+=|-=|\\*=|/=|%=|&=|\\|=|\\^=|~=|:=|<-|<>|[-+*/%&|^~!<>=@?\\\\]',
          name: 'keyword.operator.carbon'
        }
      ]
    },
    punctuation: {
      patterns: [
        {
          match: '\\(',
          name: 'punctuation.section.parens.begin.bracket.round.carbon'
        },
        {
          match: '\\)',
          name: 'punctuation.section.parens.end.bracket.round.carbon'
        },
        {
          match: '\\{',
          name: 'punctuation.section.block.begin.bracket.curly.carbon'
        },
        {
          match: '\\}',
          name: 'punctuation.section.block.end.bracket.curly.carbon'
        },
        {
          match: '\\[',
          name: 'punctuation.section.brackets.begin.bracket.square.carbon'
        },
        {
          match: '\\]',
          name: 'punctuation.section.brackets.end.bracket.square.carbon'
        },
        {match: '\\.', name: 'punctuation.separator.dot-access.carbon'},
        {match: ',', name: 'punctuation.separator.comma.carbon'},
        {match: ';', name: 'punctuation.terminator.statement.carbon'}
      ]
    },
    'string-escapes': {
      patterns: [
        {
          match: '\\\\(?:[tnr0\'\\"\\\\]|x[0-9A-F]{2}|u\\{[0-9A-F]+\\})',
          name: 'constant.character.escape.carbon'
        }
      ]
    },
    'string-escapes-1': {
      patterns: [
        {
          match: '\\\\#(?:[tnr0\'\\"\\\\]|x[0-9A-F]{2}|u\\{[0-9A-F]+\\})',
          name: 'constant.character.escape.carbon'
        }
      ]
    },
    'string-escapes-2': {
      patterns: [
        {
          match: '\\\\##(?:[tnr0\'\\"\\\\]|x[0-9A-F]{2}|u\\{[0-9A-F]+\\})',
          name: 'constant.character.escape.carbon'
        }
      ]
    },
    'string-escapes-raw': {
      patterns: [
        {
          match: '\\\\#{3,}(?:[tnr0\'\\"\\\\]|x[0-9A-F]{2}|u\\{[0-9A-F]+\\})',
          name: 'constant.character.escape.carbon'
        }
      ]
    },
    strings: {
      patterns: [
        {
          begin:
            "(#{3,})(''')([^\\s'\\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?",
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'},
            3: {name: 'entity.name.tag.language.carbon'},
            4: {name: 'comment.line.double-slash.carbon'},
            5: {name: 'punctuation.definition.comment.carbon'}
          },
          end: "(''')\\1",
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.triple.carbon',
          patterns: [{include: '#string-escapes-raw'}]
        },
        {
          begin:
            "(##)(''')([^\\s'\\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?",
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'},
            3: {name: 'entity.name.tag.language.carbon'},
            4: {name: 'comment.line.double-slash.carbon'},
            5: {name: 'punctuation.definition.comment.carbon'}
          },
          end: "('''##)",
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.triple.carbon',
          patterns: [{include: '#string-escapes-2'}]
        },
        {
          begin: "(#)(''')([^\\s'\\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?",
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'},
            3: {name: 'entity.name.tag.language.carbon'},
            4: {name: 'comment.line.double-slash.carbon'},
            5: {name: 'punctuation.definition.comment.carbon'}
          },
          end: "('''#)",
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.triple.carbon',
          patterns: [{include: '#string-escapes-1'}]
        },
        {
          begin: "(''')([^\\s'\\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?",
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'entity.name.tag.language.carbon'},
            3: {name: 'comment.line.double-slash.carbon'},
            4: {name: 'punctuation.definition.comment.carbon'}
          },
          end: "(''')",
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.triple.carbon',
          patterns: [{include: '#string-escapes'}]
        },
        {
          begin: '(""")([^\\s\'\\"#]*)(?:[ \\t]*((//)(?:[ \\t][^\\n]*)?)$)?',
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'entity.name.tag.language.carbon'},
            3: {name: 'comment.line.double-slash.carbon'},
            4: {name: 'punctuation.definition.comment.carbon'}
          },
          end: '(""")',
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.triple.carbon',
          patterns: [{include: '#string-escapes'}]
        },
        {
          begin: '(#{3,})(")',
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'}
          },
          end: '(")\\1|$',
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.double.carbon',
          patterns: [{include: '#string-escapes-raw'}]
        },
        {
          begin: '(##)(")',
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'}
          },
          end: '("##)|$',
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.double.carbon',
          patterns: [{include: '#string-escapes-2'}]
        },
        {
          begin: '(#)(")',
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'},
            2: {name: 'punctuation.definition.string.begin.carbon'}
          },
          end: '("#)|$',
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.double.carbon',
          patterns: [{include: '#string-escapes-1'}]
        },
        {
          begin: '(")',
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'}
          },
          end: '(")|$',
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.double.carbon',
          patterns: [{include: '#string-escapes'}]
        },
        {
          begin: "(')",
          beginCaptures: {
            1: {name: 'punctuation.definition.string.begin.carbon'}
          },
          end: "(')|$",
          endCaptures: {1: {name: 'punctuation.definition.string.end.carbon'}},
          name: 'string.quoted.single.carbon',
          patterns: [{include: '#string-escapes'}]
        }
      ]
    },
    'type-annotation': {
      patterns: [
        {
          begin:
            '(:!)|(:\\?)|(:(?![=!?]))|((?<![A-Za-z0-9_)\\]}])\\->\\?)|((?<![A-Za-z0-9_)\\]}])\\->(?!\\?))|\\b(as)\\b|\\b(adapt)\\b|\\b(require)\\b',
          beginCaptures: {
            1: {name: 'keyword.operator.type.annotation.symbolic.carbon'},
            2: {name: 'keyword.operator.type.annotation.form.carbon'},
            3: {name: 'keyword.operator.type.annotation.carbon'},
            4: {name: 'keyword.operator.function-result.form.carbon'},
            5: {name: 'keyword.operator.function-result.carbon'},
            6: {name: 'keyword.operator.expression.as.carbon'},
            7: {name: 'storage.type.carbon'},
            8: {name: 'storage.type.carbon'}
          },
          end: '(?=[,;={}\\)\\]]|[-+/%!<>|^~?@\\\\]|//|\\b(?:in|and|or|not|as|impls)\\b|$)',
          name: 'meta.type.annotation.carbon',
          patterns: [{include: '#type-body'}]
        }
      ]
    },
    'type-body': {
      patterns: [
        {
          begin: '\\(',
          beginCaptures: {
            0: {name: 'punctuation.section.parens.begin.bracket.round.carbon'}
          },
          end: '(\\))|$',
          endCaptures: {
            1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
          },
          patterns: [{include: '#type-body'}]
        },
        {
          begin: '\\[',
          beginCaptures: {
            0: {
              name: 'punctuation.section.brackets.begin.bracket.square.carbon'
            }
          },
          end: '(\\])|$',
          endCaptures: {
            1: {name: 'punctuation.section.brackets.end.bracket.square.carbon'}
          },
          patterns: [{include: '#type-body'}]
        },
        {
          begin: '\\bwhere\\b',
          beginCaptures: {0: {name: 'keyword.other.where.carbon'}},
          end: '(?=[;{}\\)\\]]|$)',
          patterns: [{include: '#expression-parens'}, {include: '$self'}]
        },
        {include: '#impls-clause'},
        {include: '#comments'},
        {include: '#strings'},
        {
          begin: '\\b(typeof)\\s*(\\()',
          beginCaptures: {
            1: {name: 'keyword.operator.expression.typeof.carbon'},
            2: {name: 'punctuation.section.parens.begin.bracket.round.carbon'}
          },
          end: '(\\))|$',
          endCaptures: {
            1: {name: 'punctuation.section.parens.end.bracket.round.carbon'}
          },
          patterns: [{include: '#expression-parens'}, {include: '$self'}]
        },
        {include: '#keywords'},
        {include: '#literals'},
        {include: '#numbers'},
        {
          match: '(?<=[A-Za-z0-9_)\\]*])\\*(?!=)',
          name: 'keyword.operator.type.pointer.carbon'
        },
        {include: '#operators'},
        {include: '#bindings'},
        {
          captures: {1: {name: 'entity.name.scope-resolution.carbon'}},
          match:
            '(?:(?<=[A-Za-z0-9_)\\]]\\.)|(?<!\\.))\\b((?:r#)?[A-Za-z_][A-Za-z0-9_]*)\\b(?=\\s*(?:\\[[^\\[\\]]*\\]\\s*)?(?:\\([^()]*(?:\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*)?\\.)',
          name: 'entity.name.type.carbon'
        },
        {
          captures: {1: {name: 'punctuation.definition.raw-identifier.carbon'}},
          match:
            '(?:(?<=[A-Za-z0-9_)\\]]\\.)|(?<!\\.))\\b(r#)?[A-Za-z_][A-Za-z0-9_]*\\b',
          name: 'entity.name.type.carbon'
        },
        {include: '#identifiers'},
        {include: '#punctuation'}
      ]
    }
  },
  scopeName: 'source.carbon'
}

export default grammar
