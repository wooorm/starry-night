// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/maj2c/jte-template-syntax-highlight>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.java', 'text.html.basic'],
  extensions: ['.jte'],
  names: ['java-template-engine', 'jte'],
  patterns: [
    {include: '#jte-comment'},
    {include: '#jte-content-block'},
    {include: '#jte-end-keyword'},
    {include: '#jte-control'},
    {include: '#jte-call'},
    {include: '#jte-declaration'},
    {include: '#jte-output'},
    {include: '#html_tags'},
    {include: 'text.html.basic'}
  ],
  repository: {
    'class-value': {
      patterns: [
        {
          begin: '"',
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.html'}
          },
          end: '"',
          endCaptures: {0: {name: 'punctuation.definition.string.end.html'}},
          name: 'string.quoted.double.jte',
          patterns: [
            {
              match: '[^\\s"$]+',
              name: 'entity.other.attribute-name.class.html'
            },
            {include: '#jte-output'}
          ]
        },
        {
          begin: "'",
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.html'}
          },
          end: "'",
          endCaptures: {0: {name: 'punctuation.definition.string.end.html'}},
          name: 'string.quoted.single.jte',
          patterns: [
            {
              match: "[^\\s'$]+",
              name: 'entity.other.attribute-name.class.html'
            },
            {include: '#jte-output'}
          ]
        }
      ]
    },
    entities: {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.definition.entity.html'},
            3: {name: 'punctuation.definition.entity.html'}
          },
          match: '(&)([a-zA-Z0-9]+|#[0-9]+|#x[0-9a-fA-F]+)(;)',
          name: 'constant.character.entity.html'
        },
        {match: '&', name: 'invalid.illegal.bad-ampersand.html'}
      ]
    },
    'escaped-double-quote': {
      match: '\\"',
      name: 'constant.character.escape.jte'
    },
    'escaped-single-quote': {
      match: "\\'",
      name: 'constant.character.escape.jte'
    },
    html_tags: {
      patterns: [
        {
          begin: '(<)([a-zA-Z0-9:-]+)(?=[^>]*></\\2>)',
          beginCaptures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.html'}
          },
          end: '(>(<)/)(\\2)(>)',
          endCaptures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'meta.scope.between-tag-pair.html'},
            3: {name: 'entity.name.tag.html'},
            4: {name: 'punctuation.definition.tag.html'}
          },
          name: 'meta.tag.any.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {
          begin: '(<\\?)(xml)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.xml.html'}
          },
          end: '(\\?>)',
          name: 'meta.tag.preprocessor.xml.html',
          patterns: [{include: '#tag_generic_attribute'}, {include: '#string'}]
        },
        {
          begin: '<!--',
          captures: {0: {name: 'punctuation.definition.comment.html'}},
          end: '--\\s*>',
          name: 'comment.block.html',
          patterns: [
            {match: '--', name: 'invalid.illegal.bad-comments-or-CDATA.html'}
          ]
        },
        {
          begin: '<!',
          captures: {0: {name: 'punctuation.definition.tag.html'}},
          end: '>',
          name: 'meta.tag.sgml.html',
          patterns: [
            {
              begin: '(DOCTYPE|doctype)',
              captures: {1: {name: 'entity.name.tag.doctype.html'}},
              end: '(?=>)',
              name: 'meta.tag.sgml.doctype.html',
              patterns: [
                {
                  match: '"[^">]*"',
                  name: 'string.quoted.double.doctype.identifiers-and-DTDs.html'
                }
              ]
            },
            {
              begin: '\\[CDATA\\[',
              end: ']](?=>)',
              name: 'constant.other.inline-data.html'
            },
            {
              match: '(\\s*)(?!--|>)\\S(\\s*)',
              name: 'invalid.illegal.bad-comments-or-CDATA.html'
            }
          ]
        },
        {
          begin: '(?:^\\s+)?(<)((?i:style))\\b(?![^>]*/>)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.style.html'},
            3: {name: 'punctuation.definition.tag.html'}
          },
          end: '(</)((?i:style))(>)(?:\\s*\\n)?',
          name: 'source.css.embedded.html',
          patterns: [
            {include: '#tag-stuff'},
            {
              begin: '(>)',
              beginCaptures: {1: {name: 'punctuation.definition.tag.html'}},
              end: '(?=</(?i:style))',
              patterns: [{include: '#jte-output'}, {include: 'source.css'}]
            }
          ]
        },
        {
          begin: '(?:^\\s+)?(<)((?i:script))\\b(?![^>]*/>)',
          beginCaptures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.script.html'}
          },
          end: '(?<=</(script|SCRIPT))(>)(?:\\s*\\n)?',
          endCaptures: {2: {name: 'punctuation.definition.tag.html'}},
          name: 'source.js.embedded.html',
          patterns: [
            {include: '#tag-stuff'},
            {
              begin: '(?<!</(?:script|SCRIPT))(>)',
              captures: {
                1: {name: 'punctuation.definition.tag.html'},
                2: {name: 'entity.name.tag.script.html'}
              },
              end: '(</)((?i:script))',
              patterns: [
                {
                  captures: {1: {name: 'punctuation.definition.comment.js'}},
                  match: '(//).*?((?=</script)|$\\n?)',
                  name: 'comment.line.double-slash.js'
                },
                {
                  begin: '/\\*',
                  captures: {0: {name: 'punctuation.definition.comment.js'}},
                  end: '\\*/|(?=</script)',
                  name: 'comment.block.js'
                },
                {include: '#jte-output'},
                {include: 'source.js'}
              ]
            }
          ]
        },
        {
          begin: '(</?)((?i:body|head|html)\\b)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.structure.any.html'}
          },
          end: '(>)',
          name: 'meta.tag.structure.any.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {
          begin:
            '(</?)((?i:address|blockquote|dd|div|header|section|footer|aside|nav|dl|dt|fieldset|form|frame|frameset|h1|h2|h3|h4|h5|h6|iframe|noframes|object|ol|p|ul|applet|center|dir|hr|menu|pre)\\b)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.block.any.html'}
          },
          end: '(>)',
          name: 'meta.tag.block.any.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {
          begin:
            '(</?)((?i:a|abbr|acronym|area|b|base|basefont|bdo|big|br|button|caption|cite|code|col|colgroup|del|dfn|em|font|head|html|i|img|input|ins|isindex|kbd|label|legend|li|link|map|meta|noscript|optgroup|option|param|q|s|samp|script|select|small|span|strike|strong|style|sub|sup|table|tbody|td|textarea|tfoot|th|thead|title|tr|tt|u|var)\\b)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.inline.any.html'}
          },
          end: '((?: ?/)?>)',
          name: 'meta.tag.inline.any.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {
          begin: '(</?)([a-zA-Z0-9:-]+)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.other.html'}
          },
          end: '(>)',
          name: 'meta.tag.other.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {
          begin: '(</?)([a-zA-Z0-9{}:-]+)',
          captures: {
            1: {name: 'punctuation.definition.tag.html'},
            2: {name: 'entity.name.tag.tokenised.html'}
          },
          end: '(>)',
          name: 'meta.tag.tokenised.html',
          patterns: [{include: '#tag-stuff'}]
        },
        {include: '#entities'},
        {match: '<>', name: 'invalid.illegal.incomplete.html'},
        {match: '<', name: 'invalid.illegal.bad-angle-bracket.html'}
      ]
    },
    'java-baseline': {
      patterns: [
        {include: '#java-string'},
        {include: '#java-comment'},
        {include: '#java-constant'},
        {include: '#java-primitive-type'},
        {include: '#java-keyword-control'},
        {include: '#java-keyword-modifier'},
        {include: '#java-keyword-other'},
        {include: '#java-number'},
        {include: '#java-method-call'},
        {include: '#java-type-reference'}
      ]
    },
    'java-comment': {
      patterns: [
        {
          begin: '/\\*',
          beginCaptures: {0: {name: 'punctuation.definition.comment.java'}},
          end: '\\*/',
          endCaptures: {0: {name: 'punctuation.definition.comment.java'}},
          name: 'comment.block.java'
        },
        {
          begin: '//',
          beginCaptures: {0: {name: 'punctuation.definition.comment.java'}},
          end: '(?=\\n)',
          name: 'comment.line.double-slash.java'
        }
      ]
    },
    'java-constant': {
      match: '\\b(true|false|null)\\b',
      name: 'constant.language.java'
    },
    'java-keyword-control': {
      match:
        '\\b(assert|break|case|catch|continue|default|do|else|finally|for|goto|if|instanceof|new|return|super|switch|this|throw|throws|try|while|yield)\\b',
      name: 'keyword.control.java'
    },
    'java-keyword-modifier': {
      match:
        '\\b(abstract|final|native|private|protected|public|static|strictfp|synchronized|transient|volatile)\\b',
      name: 'storage.modifier.java'
    },
    'java-keyword-other': {
      match: '\\b(extends|implements|import|package)\\b',
      name: 'keyword.other.java'
    },
    'java-method-call': {
      match:
        '\\b(?!assert\\b|break\\b|case\\b|catch\\b|continue\\b|default\\b|do\\b|else\\b|finally\\b|for\\b|goto\\b|if\\b|instanceof\\b|new\\b|return\\b|super\\b|switch\\b|this\\b|throw\\b|throws\\b|try\\b|while\\b|yield\\b)[A-Za-z_$][A-Za-z0-9_$]*(?=\\s*\\()',
      name: 'entity.name.function.java'
    },
    'java-number': {
      match:
        '\\b(0[xX][0-9a-fA-F_]+[lL]?|0[bB][01_]+[lL]?|[0-9][0-9_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?[fFdDlL]?)\\b',
      name: 'constant.numeric.java'
    },
    'java-primitive-type': {
      match:
        '\\b(void|boolean|byte|short|int|long|char|float|double|var|val)\\b',
      name: 'storage.type.java'
    },
    'java-string': {
      patterns: [
        {
          begin: '"',
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.java'}
          },
          end: '"|(?=\\n)',
          endCaptures: {0: {name: 'punctuation.definition.string.end.java'}},
          name: 'string.quoted.double.java',
          patterns: [{match: '\\\\.', name: 'constant.character.escape.java'}]
        },
        {
          begin: "'",
          beginCaptures: {
            0: {name: 'punctuation.definition.string.begin.java'}
          },
          end: "'|(?=\\n)",
          endCaptures: {0: {name: 'punctuation.definition.string.end.java'}},
          name: 'string.quoted.single.java',
          patterns: [{match: '\\\\.', name: 'constant.character.escape.java'}]
        }
      ]
    },
    'java-type-reference': {
      match: '\\b[A-Z][a-zA-Z0-9_]*\\b',
      name: 'entity.name.type.java'
    },
    'jte-braces': {
      begin: '\\{',
      end: '\\}',
      name: 'meta.brace.curly.java',
      patterns: [
        {include: '#jte-braces'},
        {include: '#java-baseline'},
        {include: 'source.java'}
      ]
    },
    'jte-call': {
      begin: '(@)(template|tag)((?:\\.[a-zA-Z0-9_]+)+)\\s*(\\()',
      beginCaptures: {
        1: {name: 'punctuation.definition.keyword.jte'},
        2: {name: 'keyword.control.directive.jte'},
        3: {name: 'entity.name.function.jte'},
        4: {name: 'punctuation.definition.parameters.begin.jte'}
      },
      contentName: 'source.java',
      end: '\\)',
      endCaptures: {0: {name: 'punctuation.definition.parameters.end.jte'}},
      name: 'meta.template-call.jte',
      patterns: [
        {include: '#jte-content-block'},
        {include: '#jte-parens'},
        {include: '#java-baseline'},
        {include: 'source.java'}
      ]
    },
    'jte-comment': {
      begin: '<%--|<;--',
      beginCaptures: {0: {name: 'punctuation.definition.comment.jte'}},
      end: '--%>|--;>',
      endCaptures: {0: {name: 'punctuation.definition.comment.jte'}},
      name: 'comment.block.jte',
      patterns: [
        {match: '--%>|-->', name: 'invalid.illegal.bad-comment-end.jte'}
      ]
    },
    'jte-content-block': {
      begin: '(@)(``)',
      beginCaptures: {
        1: {name: 'punctuation.definition.keyword.jte'},
        2: {name: 'punctuation.definition.content-block.begin.jte'}
      },
      end: '``',
      endCaptures: {0: {name: 'punctuation.definition.content-block.end.jte'}},
      name: 'meta.content-block.jte',
      patterns: [{include: '$self'}]
    },
    'jte-control': {
      begin: '(@)(if|elseif|for)\\b',
      beginCaptures: {
        1: {name: 'punctuation.definition.keyword.jte'},
        2: {name: 'keyword.control.flow.jte'}
      },
      end: '(?<=\\))|(?=\\n)',
      name: 'meta.directive.control.jte',
      patterns: [
        {include: '#jte-parens'},
        {include: '#java-baseline'},
        {include: 'source.java'}
      ]
    },
    'jte-declaration': {
      begin: '(@)(import|param)\\b',
      beginCaptures: {
        1: {name: 'punctuation.definition.keyword.jte'},
        2: {name: 'keyword.control.directive.jte'}
      },
      contentName: 'source.java',
      end: '\\n',
      name: 'meta.directive.declaration.jte',
      patterns: [{include: '#java-baseline'}, {include: 'source.java'}]
    },
    'jte-end-keyword': {
      captures: {
        1: {name: 'punctuation.definition.keyword.jte'},
        2: {name: 'keyword.control.flow.jte'}
      },
      match: '(@)(else|endif|endfor)\\b',
      name: 'meta.directive.end.jte'
    },
    'jte-output': {
      begin: '(\\$unsafe\\{|[\\$!;]\\{)',
      beginCaptures: {
        1: {name: 'punctuation.definition.template-expression.begin.jte'}
      },
      contentName: 'source.java',
      end: '\\}',
      endCaptures: {
        0: {name: 'punctuation.definition.template-expression.end.jte'}
      },
      name: 'meta.template-expression.jte',
      patterns: [
        {include: '#jte-braces'},
        {include: '#java-baseline'},
        {include: 'source.java'}
      ]
    },
    'jte-parens': {
      begin: '\\(',
      contentName: 'source.java',
      end: '\\)',
      name: 'meta.brace.round.java',
      patterns: [
        {include: '#jte-parens'},
        {include: '#java-baseline'},
        {include: 'source.java'}
      ]
    },
    string: {
      patterns: [
        {include: '#string-single-quoted'},
        {include: '#string-double-quoted'}
      ]
    },
    'string-double-quoted': {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.html'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.html'}},
      name: 'string.quoted.double.jte',
      patterns: [
        {include: '#escaped-double-quote'},
        {include: '#jte-comment'},
        {include: '#jte-output'}
      ]
    },
    'string-single-quoted': {
      begin: "'",
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.html'}},
      end: "'",
      endCaptures: {0: {name: 'punctuation.definition.string.end.html'}},
      name: 'string.quoted.single.jte',
      patterns: [
        {include: '#escaped-single-quote'},
        {include: '#jte-comment'},
        {include: '#jte-output'}
      ]
    },
    'tag-stuff': {
      patterns: [
        {include: '#tag_id_attribute'},
        {include: '#tag_class_attribute'},
        {include: '#tag_style_attribute'},
        {include: '#tag_event_attribute'},
        {include: '#tag_generic_attribute'},
        {include: '#string'},
        {include: '#jte-comment'},
        {include: '#jte-output'}
      ]
    },
    tag_class_attribute: {
      begin: '\\b(class)\\b\\s*(=)',
      beginCaptures: {
        1: {name: 'entity.other.attribute-name.class.html'},
        2: {name: 'punctuation.separator.key-value.html'}
      },
      end: '(?<=\'|")',
      name: 'meta.attribute-with-value.class.html',
      patterns: [{include: '#class-value'}]
    },
    tag_event_attribute: {
      begin: '\\b(on[a-zA-Z]+)\\b\\s*(=)',
      beginCaptures: {
        1: {name: 'entity.other.attribute-name.event.html'},
        2: {name: 'punctuation.separator.key-value.html'}
      },
      end: '(?<=\'|")',
      name: 'meta.attribute-with-value.event.html',
      patterns: [
        {
          begin: '"',
          contentName: 'source.js',
          end: '"',
          name: 'string.quoted.double.jte',
          patterns: [{include: '#jte-output'}]
        },
        {
          begin: "'",
          contentName: 'source.js',
          end: "'",
          name: 'string.quoted.single.jte',
          patterns: [{include: '#jte-output'}]
        }
      ]
    },
    tag_generic_attribute: {
      begin: '\\b([a-zA-Z0-9_-]+)\\b\\s*(=)',
      captures: {
        1: {name: 'entity.other.attribute-name.generic.html'},
        2: {name: 'punctuation.separator.key-value.html'}
      },
      end: '(?<=\'|")',
      name: 'entity.other.attribute-name.html',
      patterns: [{include: '#string'}, {include: '#jte-output'}]
    },
    tag_id_attribute: {
      begin: '\\b(id)\\b\\s*(=)',
      captures: {
        1: {name: 'entity.other.attribute-name.id.html'},
        2: {name: 'punctuation.separator.key-value.html'}
      },
      end: '(?<=\'|"|)',
      name: 'meta.attribute-with-value.id.html',
      patterns: [{include: '#string'}]
    },
    tag_style_attribute: {
      begin: '\\b(style)\\b\\s*(=)',
      beginCaptures: {
        1: {name: 'entity.other.attribute-name.style.html'},
        2: {name: 'punctuation.separator.key-value.html'}
      },
      end: '(?<=\'|")',
      name: 'meta.attribute-with-value.style.html',
      patterns: [
        {
          begin: '"',
          contentName: 'source.css',
          end: '"',
          name: 'string.quoted.double.jte',
          patterns: [{include: '#jte-output'}]
        },
        {
          begin: "'",
          contentName: 'source.css',
          end: "'",
          name: 'string.quoted.single.jte',
          patterns: [{include: '#jte-output'}]
        }
      ]
    }
  },
  scopeName: 'text.html.jte'
}

export default grammar
