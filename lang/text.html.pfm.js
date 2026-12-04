// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/pngwn/MDsveX>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.css', 'source.ts'],
  extensions: ['.svx'],
  names: ['mdsvex'],
  patterns: [
    {include: '#frontmatter'},
    {include: '#import-statement'},
    {include: '#fenced-code-block'},
    {include: '#script-block'},
    {include: '#style-block'},
    {include: '#svelte-block'},
    {include: '#svelte-tag'},
    {include: '#html-comment'},
    {include: '#heading'},
    {include: '#thematic-break'},
    {include: '#directive-block'},
    {include: '#footnote-definition'},
    {include: '#directive-close'},
    {include: '#link-definition'},
    {include: '#table-row'},
    {include: '#blockquote'},
    {include: '#list-item'},
    {include: '#inline'}
  ],
  repository: {
    autolink: {
      captures: {
        1: {name: 'punctuation.definition.link.begin.pfm'},
        2: {name: 'markup.underline.link.pfm'},
        3: {name: 'punctuation.definition.link.end.pfm'}
      },
      match: '(<)((?!svelte:)[A-Za-z][A-Za-z0-9+.-]{1,31}:[^\\s<>]*)(>)',
      name: 'meta.link.autolink.pfm'
    },
    blockquote: {
      begin: '^\\s*(>)',
      beginCaptures: {1: {name: 'punctuation.definition.quote.begin.pfm'}},
      end: '$',
      name: 'markup.quote.pfm',
      patterns: [
        {include: '#table-row-continued'},
        {include: '#list-item-continued'},
        {include: '#inline-quoted'}
      ]
    },
    'code-span': {
      captures: {
        1: {name: 'punctuation.definition.raw.begin.pfm'},
        2: {name: 'markup.raw.inline.pfm'},
        3: {name: 'punctuation.definition.raw.end.pfm'}
      },
      match: '(?<!`)(`+)(?!`)(.+?)(?<!`)(\\1)(?!`)',
      name: 'markup.inline.raw.string.pfm'
    },
    'component-tag': {
      begin: '(<)([A-Z][a-zA-Z0-9]*)',
      beginCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'support.class.component.svelte'}
      },
      end: '(/?>)|^(?=[ \\t]*$)',
      endCaptures: {1: {name: 'punctuation.definition.tag.end.html'}},
      name: 'meta.tag.component.pfm',
      patterns: [{include: '#tag-attributes'}]
    },
    'container-prefix': {
      patterns: [
        {match: '>', name: 'punctuation.definition.quote.begin.pfm'},
        {match: '[-*+]|\\d+[.)]', name: 'punctuation.definition.list.begin.pfm'}
      ]
    },
    directive: {
      captures: {
        1: {name: 'punctuation.definition.directive.pfm'},
        2: {name: 'entity.name.tag.directive.pfm'},
        3: {name: 'punctuation.definition.directive.label.begin.pfm'},
        4: {name: 'meta.directive.label.pfm', patterns: [{include: '#inline'}]},
        5: {name: 'punctuation.definition.directive.label.end.pfm'},
        6: {name: 'punctuation.definition.directive.args.begin.pfm'},
        7: {
          name: 'meta.directive.args.pfm',
          patterns: [{include: '#directive-arg'}]
        },
        8: {name: 'punctuation.definition.directive.args.end.pfm'}
      },
      match:
        '(?<![\\w:])(:{1,3})([A-Za-z_][\\w-]*)(\\[)((?:[^\\[\\]\\n\\\\]|\\\\.|\\[[^\\[\\]\\n]*\\])*)(\\])(?:(\\()((?:[ \\t]*[A-Za-z_][\\w-]*[ \\t]*=[ \\t]*(?:"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|(?!["\'])[^,\\s)]+)[ \\t]*(?:,[ \\t]*[A-Za-z_][\\w-]*[ \\t]*=[ \\t]*(?:"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|(?!["\'])[^,\\s)]+)[ \\t]*)*|[ \\t]*))(\\)))?',
      name: 'meta.directive.pfm'
    },
    'directive-arg': {
      patterns: [
        {
          captures: {
            1: {name: 'entity.other.attribute-name.pfm'},
            2: {name: 'punctuation.separator.key-value.pfm'},
            3: {name: 'string.unquoted.directive-arg.pfm'}
          },
          match:
            '([A-Za-z_][\\w-]*)\\s*(=)\\s*((?:"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|(?!["\'])[^,\\s)]+))'
        },
        {match: ',', name: 'punctuation.separator.arguments.pfm'}
      ]
    },
    'directive-block': {
      captures: {
        1: {patterns: [{include: '#container-prefix'}]},
        10: {name: 'punctuation.definition.directive.args.end.pfm'},
        2: {name: 'meta.directive.pfm'},
        3: {name: 'punctuation.definition.directive.pfm'},
        4: {name: 'entity.name.tag.directive.pfm'},
        5: {name: 'punctuation.definition.directive.label.begin.pfm'},
        6: {
          name: 'meta.directive.pfm meta.directive.label.pfm',
          patterns: [{include: '#inline'}]
        },
        7: {name: 'punctuation.definition.directive.label.end.pfm'},
        8: {name: 'punctuation.definition.directive.args.begin.pfm'},
        9: {
          name: 'meta.directive.pfm meta.directive.args.pfm',
          patterns: [{include: '#directive-arg'}]
        }
      },
      match:
        '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d+[.)])[ \\t]+)*)((:{2,})([A-Za-z][\\w-]*)(?:(\\[)((?:[^\\[\\]\\n\\\\]|\\\\.|\\[[^\\[\\]\\n]*\\])*)(\\]))?(?:(\\()((?:[ \\t]*[A-Za-z_][\\w-]*[ \\t]*=[ \\t]*(?:"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|(?!["\'])[^,\\s)]+)[ \\t]*(?:,[ \\t]*[A-Za-z_][\\w-]*[ \\t]*=[ \\t]*(?:"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|(?!["\'])[^,\\s)]+)[ \\t]*)*|[ \\t]*))(\\)))?)[ \\t]*$'
    },
    'directive-close': {
      captures: {1: {name: 'punctuation.definition.directive.end.pfm'}},
      match: '^[ \\t]*(?:>[ \\t]*)*(:{3,})[ \\t]*$'
    },
    emphasis: {
      begin: '(?<=^|[\\s\\p{P}\\p{S}])(_)(?=\\S)',
      beginCaptures: {1: {name: 'punctuation.definition.italic.begin.pfm'}},
      end: '(?!\\G)(?<=\\S)(_)(?=[\\s\\p{P}\\p{S}]|$)|^(?=[ \\t]*$|[ \\t]*(?:>|#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.italic.end.pfm'}},
      name: 'markup.italic.pfm',
      patterns: [{include: '#inline'}]
    },
    'emphasis-quoted': {
      begin: '(?<=^|[\\s\\p{P}\\p{S}])(_)(?=\\S)',
      beginCaptures: {1: {name: 'punctuation.definition.italic.begin.pfm'}},
      end: '(?!\\G)(?<=\\S)(_)(?=[\\s\\p{P}\\p{S}]|$)|^(?=[ \\t]*(?:>[ \\t]*)*$|(?![ \\t]*>)|[ \\t]*(?:>[ \\t]*)+(?:#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.italic.end.pfm'}},
      name: 'markup.italic.pfm',
      patterns: [{include: '#quote-continued'}, {include: '#inline'}]
    },
    escape: {
      match: '\\\\[\\\\`*_{}\\[\\]()#+\\-.!|~>^:<&$]',
      name: 'constant.character.escape.pfm'
    },
    'fence-meta': {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.import.pfm'},
            2: {name: 'punctuation.separator.key-value.pfm'},
            3: {name: 'markup.underline.link.pfm'}
          },
          match: '(?<![^\\s`])(src)(=)("[^"]*"|\'[^\']*\'|[^\\s]+)'
        },
        {
          captures: {
            1: {name: 'keyword.control.run.pfm'},
            2: {name: 'punctuation.separator.key-value.pfm'},
            3: {name: 'constant.language.run.pfm'}
          },
          match: '(?<![^\\s`])(run)(?:(=)(client))?(?=\\s|$)'
        },
        {
          match: '(?<![^\\s`])(eval|twoslash)(?=\\s|$)',
          name: 'keyword.control.flag.pfm'
        },
        {
          match:
            '(?<![^\\s`])(:(?:no-)?line-numbers(?:=\\d+)?|showLineNumbers(?:\\{\\d+\\})?)(?=\\s|$)',
          name: 'keyword.other.line-numbers.pfm'
        },
        {
          match: '(?<![^\\s`])\\{[\\d,\\s-]+\\}(?:#[\\w-]+)?',
          name: 'constant.numeric.line-range.pfm'
        },
        {
          match: '(?<![^\\s`])/[^/\\s]+/(?:[\\d,-]+|#[\\w-]+)?',
          name: 'string.regexp.word.pfm'
        },
        {match: '(?<![^\\s`])\\[[^\\]]*\\]', name: 'string.other.title.pfm'},
        {
          captures: {
            1: {name: 'entity.other.attribute-name.pfm'},
            2: {name: 'punctuation.separator.key-value.pfm'},
            3: {name: 'string.quoted.fence-meta.pfm'}
          },
          match: '(?<![^\\s`])([A-Za-z_][\\w-]*)(=)("[^"]*"|\'[^\']*\'|[^\\s]+)'
        },
        {
          match: '(?<![^\\s`])[A-Za-z_][\\w-]*(?=\\s|$)',
          name: 'entity.other.attribute-name.pfm'
        }
      ]
    },
    'fenced-code-block': {
      patterns: [
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(js|javascript|mjs|cjs|es6)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.javascript',
              patterns: [{include: 'source.js'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(jsx)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.javascriptreact',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(ts|typescript|mts|cts)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.typescript',
              patterns: [{include: 'source.ts'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(tsx)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.typescriptreact',
              patterns: [{include: 'source.tsx'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(css)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.css',
              patterns: [{include: 'source.css'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(scss)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.scss',
              patterns: [{include: 'source.css.scss'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(less)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.less',
              patterns: [{include: 'source.css.less'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(html|htm|xhtml)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.html',
              patterns: [{include: 'text.html.basic'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(json|json5)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.json',
              patterns: [{include: 'source.json'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(jsonc)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.jsonc',
              patterns: [{include: 'source.json.comments'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(jsonl|jsonlines)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.jsonl',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(svelte)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.svelte',
              patterns: [{include: 'source.svelte'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(vue)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.vue',
              patterns: [{include: 'text.html.vue'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(handlebars|hbs)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.handlebars',
              patterns: [{include: 'text.html.handlebars'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(pug|jade)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.jade',
              patterns: [{include: 'text.jade'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(twig)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.twig',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(python|py|py3)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.python',
              patterns: [{include: 'source.python'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(rust|rs)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.rust',
              patterns: [{include: 'source.rust'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(go|golang)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.go',
              patterns: [{include: 'source.go'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(bash|sh|shell|zsh)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.shellscript',
              patterns: [{include: 'source.shell'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(powershell|ps1|pwsh)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.powershell',
              patterns: [{include: 'source.powershell'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(bat|batch)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.bat',
              patterns: [{include: 'source.batchfile'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(yaml|yml)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.yaml',
              patterns: [{include: 'source.yaml'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(ini|conf)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.ini',
              patterns: [{include: 'source.ini'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(xml|xsd|rss)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.xml',
              patterns: [{include: 'text.xml'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(xsl|xslt)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.xsl',
              patterns: [{include: 'text.xml.xsl'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(sql)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.sql',
              patterns: [{include: 'source.sql'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(dockerfile|Dockerfile)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.dockerfile',
              patterns: [{include: 'source.dockerfile'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(makefile|Makefile|make)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.makefile',
              patterns: [{include: 'source.makefile'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(gitignore|ignore)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.ignore',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(diff|patch)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.diff',
              patterns: [{include: 'source.diff'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(log)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.log',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(c|h)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.c',
              patterns: [{include: 'source.c'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(cpp|c\\+\\+|cxx|hpp)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.cpp',
              patterns: [{include: 'source.c++'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(csharp|cs|c#)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.csharp',
              patterns: [{include: 'source.cs'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(fsharp|fs|f#)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.fsharp',
              patterns: [{include: 'source.fsharp'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(java)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.java',
              patterns: [{include: 'source.java'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(scala|sbt)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.scala',
              patterns: [{include: 'source.scala'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(groovy|gvy)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.groovy',
              patterns: [{include: 'source.groovy'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(clojure|clj|cljs)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.clojure',
              patterns: [{include: 'source.clojure'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(swift)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.swift',
              patterns: [{include: 'source.swift'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(objective-c|objectivec|objc|obj-c)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.objective-c',
              patterns: [{include: 'source.objc'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(dart)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.dart',
              patterns: [{include: 'source.dart'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(vb)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.vb',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(coffeescript|coffee)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.coffeescript',
              patterns: [{include: 'source.coffee'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(ruby|rb)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.ruby',
              patterns: [{include: 'source.ruby'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(php)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.php',
              patterns: [
                {include: 'text.html.basic'},
                {include: 'text.html.php'}
              ],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(perl|pl|pm)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.perl',
              patterns: [{include: 'source.perl'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(raku|perl6)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.raku',
              patterns: [{include: 'source.perl.6'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(lua)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.lua',
              patterns: [{include: 'source.lua'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(r|R)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.r',
              patterns: [{include: 'source.r'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(julia)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.julia',
              patterns: [{include: 'source.julia'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(erlang|erl)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.erlang',
              patterns: [{include: 'source.erlang'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(elixir|ex|exs)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.elixir',
              patterns: [{include: 'source.elixir'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(abap)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.abap',
              patterns: [{include: 'source.abap'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(yang)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.yang',
              patterns: [{include: 'source.yang'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(math|latex|tex)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.latex',
              patterns: [{include: 'text.tex.latex'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(bibtex)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.bibtex',
              patterns: [{include: 'text.bibtex'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(restructuredtext|rst)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.restructuredtext',
              patterns: [],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(markdown|md)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.markdown',
              patterns: [{include: 'text.md'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(mdx)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.mdx',
              patterns: [{include: 'source.mdx'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})(svx|pfm|mdsvex)(?=[ \\t]|$)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm',
          patterns: [
            {
              begin: '(^|\\G)(\\s*)(.*)',
              contentName: 'meta.embedded.block.pfm',
              patterns: [{include: '$self'}],
              while: '(^|\\G)(?![ \\t]*(?:>[ \\t]*)*`{3,}[ \\t]*$)'
            }
          ]
        },
        {
          begin:
            '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)(`{3,})((?:[^\\s`=\\[{/]+(?=[ \\t]|$))?)([^`]*)$',
          beginCaptures: {
            1: {patterns: [{include: '#container-prefix'}]},
            2: {name: 'punctuation.definition.code.begin.pfm'},
            3: {name: 'fenced_code.block.language.pfm'},
            4: {patterns: [{include: '#fence-meta'}]}
          },
          end: '^[ \\t]*(?:>[ \\t]*)*(\\2`*)[ \\t]*$',
          endCaptures: {1: {name: 'punctuation.definition.code.end.pfm'}},
          name: 'markup.fenced_code.block.pfm'
        }
      ]
    },
    'footnote-definition': {
      captures: {
        1: {name: 'punctuation.definition.footnote.begin.pfm'},
        2: {name: 'entity.name.footnote.pfm'},
        3: {name: 'punctuation.definition.footnote.end.pfm'},
        4: {patterns: [{include: '#inline'}]}
      },
      match: '^\\s*(\\[\\^)([^\\s\\[\\]^]+)(\\]:)(?:[ \\t]+(\\S.*)|[ \\t]*)$',
      name: 'meta.footnote.definition.pfm'
    },
    'footnote-reference': {
      captures: {
        1: {name: 'punctuation.definition.footnote.begin.pfm'},
        2: {name: 'entity.name.footnote.pfm'},
        3: {name: 'punctuation.definition.footnote.end.pfm'}
      },
      match: '(?<!\\\\)(\\[\\^)([^\\s\\[\\]^]+)(\\])',
      name: 'meta.footnote.reference.pfm'
    },
    frontmatter: {
      begin: '\\A(---)(\\s*$)',
      beginCaptures: {
        1: {name: 'punctuation.definition.frontmatter.begin.pfm'}
      },
      end: '^(---)(\\s*$)',
      endCaptures: {1: {name: 'punctuation.definition.frontmatter.end.pfm'}},
      name: 'meta.frontmatter.pfm',
      patterns: [{include: 'source.yaml'}]
    },
    'hard-break': {
      match: '\\\\$',
      name: 'constant.character.escape.hard-break.pfm'
    },
    heading: {
      captures: {
        1: {patterns: [{include: '#container-prefix'}]},
        2: {name: 'markup.heading.pfm'},
        3: {name: 'punctuation.definition.heading.pfm'},
        4: {
          name: 'markup.heading.pfm entity.name.section.pfm',
          patterns: [{include: '#inline'}]
        }
      },
      match:
        '^([ \\t]*(?:>[ \\t]*|(?:[-*+]|\\d{1,9}[.)])[ \\t]+)*)((#{1,6})(?:[ \\t]+(.*?))?)[ \\t]*$'
    },
    'html-comment': {
      begin: '<!--',
      captures: {0: {name: 'punctuation.definition.comment.html'}},
      end: '-->',
      name: 'comment.block.html'
    },
    'html-tag': {
      begin: '(</?)(\\w[\\w-]*(?::[\\w-]+)?)',
      beginCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'entity.name.tag.html'}
      },
      end: '(/?>)|^(?=[ \\t]*$)',
      endCaptures: {1: {name: 'punctuation.definition.tag.end.html'}},
      name: 'meta.tag.html.pfm',
      patterns: [{include: '#tag-attributes'}]
    },
    image: {
      captures: {
        1: {name: 'punctuation.definition.image.pfm'},
        2: {name: 'string.other.link.description.pfm'},
        3: {name: 'punctuation.definition.link.begin.pfm'},
        4: {name: 'markup.underline.link.image.pfm'},
        5: {name: 'punctuation.definition.link.end.pfm'}
      },
      match: '(!)\\[([^\\]]*)](\\()([^)]*)(\\))',
      name: 'meta.image.inline.pfm'
    },
    'import-specifiers': {
      patterns: [
        {match: '//.*$', name: 'comment.line.double-slash.ts'},
        {match: '/\\*.*?\\*/', name: 'comment.block.ts'},
        {match: '"[^"]*"|\'[^\']*\'', name: 'string.quoted.ts'},
        {match: '\\b(?:as|type)\\b', name: 'keyword.control.as.ts'},
        {match: '\\{', name: 'punctuation.definition.block.ts'},
        {match: ',', name: 'punctuation.separator.comma.ts'},
        {match: '[A-Za-z_$][\\w$]*', name: 'variable.other.readwrite.alias.ts'}
      ]
    },
    'import-statement': {
      patterns: [
        {
          begin: '^(import)\\b(?=[^{}]*\\{[^}]*$)',
          beginCaptures: {1: {name: 'keyword.control.import.pfm'}},
          end: '(\\})(.*)$|^(?=[ \\t]*$)',
          endCaptures: {
            1: {name: 'punctuation.definition.block.ts'},
            2: {patterns: [{include: 'source.ts'}]}
          },
          name: 'meta.import.pfm',
          patterns: [{include: '#import-specifiers'}]
        },
        {
          captures: {
            1: {name: 'keyword.control.import.pfm'},
            2: {patterns: [{include: 'source.ts'}]}
          },
          match: '^(import)\\b(?=\\s*["\']|.*\\bfrom\\s*["\'])(.*)$',
          name: 'meta.import.pfm'
        }
      ]
    },
    inline: {
      patterns: [
        {include: '#html-comment'},
        {include: '#svelte-block'},
        {include: '#svelte-tag'},
        {include: '#svelte-expression'},
        {include: '#autolink'},
        {include: '#component-tag'},
        {include: '#html-tag'},
        {include: '#math-span'},
        {include: '#code-span'},
        {include: '#emphasis'},
        {include: '#strong'},
        {include: '#strikethrough'},
        {include: '#subscript'},
        {include: '#superscript'},
        {include: '#directive'},
        {include: '#footnote-reference'},
        {include: '#link'},
        {include: '#image'},
        {include: '#link-reference'},
        {include: '#hard-break'},
        {include: '#escape'}
      ]
    },
    'inline-quoted': {
      patterns: [
        {include: '#emphasis-quoted'},
        {include: '#strong-quoted'},
        {include: '#strikethrough-quoted'},
        {include: '#inline'}
      ]
    },
    link: {
      captures: {
        1: {name: 'punctuation.definition.link.begin.pfm'},
        2: {
          name: 'string.other.link.title.pfm',
          patterns: [{include: '#inline'}]
        },
        3: {name: 'punctuation.definition.link.end.pfm'},
        4: {name: 'punctuation.definition.link.begin.pfm'},
        5: {name: 'markup.underline.link.pfm'},
        6: {name: 'punctuation.definition.link.end.pfm'}
      },
      match:
        '(\\[)((?:[^\\[\\]\\\\]|\\\\.|\\[(?:[^\\[\\]\\\\]|\\\\.|\\[(?:[^\\[\\]\\\\]|\\\\.)*\\])*\\])*)(\\])(\\()([^)]*)(\\))',
      name: 'meta.link.inline.pfm'
    },
    'link-definition': {
      captures: {
        1: {name: 'punctuation.definition.constant.begin.pfm'},
        2: {name: 'constant.other.reference.link.pfm'},
        3: {name: 'punctuation.definition.constant.end.pfm'},
        4: {name: 'punctuation.separator.key-value.pfm'},
        5: {name: 'markup.underline.link.pfm'},
        6: {name: 'string.other.link.description.title.pfm'}
      },
      match:
        '^[ \\t]*(?:>[ \\t]*)*(\\[)([^\\]^][^\\]]*)(\\])(:)[ \\t]*(<[^>]*>|\\S+)(?:[ \\t]+("[^"]*"|\'[^\']*\'|\\([^)]*\\)))?[ \\t]*$',
      name: 'meta.link.reference.def.pfm'
    },
    'link-reference': {
      captures: {
        1: {name: 'punctuation.definition.image.pfm'},
        2: {name: 'punctuation.definition.link.begin.pfm'},
        3: {
          name: 'string.other.link.title.pfm',
          patterns: [{include: '#inline'}]
        },
        4: {name: 'punctuation.definition.link.end.pfm'},
        5: {name: 'punctuation.definition.constant.begin.pfm'},
        6: {name: 'constant.other.reference.link.pfm'},
        7: {name: 'punctuation.definition.constant.end.pfm'}
      },
      match:
        '(!)?(\\[)((?:[^\\[\\]\\\\]|\\\\.|\\[(?:[^\\[\\]\\\\]|\\\\.|\\[(?:[^\\[\\]\\\\]|\\\\.)*\\])*\\])*)(\\])(\\[)([^\\]]*)(\\])',
      name: 'meta.link.reference.pfm'
    },
    'list-item': {
      captures: {
        1: {name: 'punctuation.definition.list.begin.pfm'},
        2: {name: 'punctuation.definition.task.begin.pfm'},
        3: {name: 'constant.language.task.unchecked.pfm'},
        4: {name: 'constant.language.task.checked.pfm'},
        5: {name: 'punctuation.definition.task.end.pfm'}
      },
      match:
        '^\\s*([-*+]|\\d+[.)]) (?:(\\[)(?:( )|([xX]))(\\])(?=[ \\t]+\\S))?',
      name: 'markup.list.pfm'
    },
    'list-item-continued': {
      captures: {
        1: {name: 'punctuation.definition.list.begin.pfm'},
        2: {name: 'punctuation.definition.task.begin.pfm'},
        3: {name: 'constant.language.task.unchecked.pfm'},
        4: {name: 'constant.language.task.checked.pfm'},
        5: {name: 'punctuation.definition.task.end.pfm'}
      },
      match:
        '\\G\\s*([-*+]|\\d+[.)]) (?:(\\[)(?:( )|([xX]))(\\])(?=[ \\t]+\\S))?',
      name: 'markup.list.pfm'
    },
    'math-span': {
      captures: {
        1: {name: 'punctuation.definition.math.begin.pfm'},
        2: {name: 'punctuation.definition.raw.begin.pfm'},
        3: {name: 'meta.embedded.math.pfm markup.raw.inline.pfm'},
        4: {name: 'punctuation.definition.raw.end.pfm'},
        5: {name: 'punctuation.definition.math.end.pfm'}
      },
      match: '(\\$)(`{1,2})(?!`)(.+?)(?<!`)(\\2)(?!`)(\\$)',
      name: 'markup.math.inline.pfm'
    },
    'quote-continued': {
      match: '^[ \\t]*(?:>[ \\t]*)+',
      name: 'punctuation.definition.quote.begin.pfm'
    },
    'script-block': {
      begin: '(<)(script)([^>]*)(>)',
      beginCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'entity.name.tag.html'},
        3: {patterns: [{include: '#tag-attributes'}]},
        4: {name: 'punctuation.definition.tag.end.html'}
      },
      contentName: 'source.ts',
      end: '(</)(script)(>)',
      endCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'entity.name.tag.html'},
        3: {name: 'punctuation.definition.tag.end.html'}
      },
      name: 'meta.script.pfm',
      patterns: [{include: 'source.ts'}]
    },
    strikethrough: {
      begin: '(~~)(?=\\S)',
      beginCaptures: {
        1: {name: 'punctuation.definition.strikethrough.begin.pfm'}
      },
      end: '(?<=\\S)(~~)|^(?=[ \\t]*$|[ \\t]*(?:>|#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.strikethrough.end.pfm'}},
      name: 'markup.strikethrough.pfm',
      patterns: [{include: '#inline'}]
    },
    'strikethrough-quoted': {
      begin: '(~~)(?=\\S)',
      beginCaptures: {
        1: {name: 'punctuation.definition.strikethrough.begin.pfm'}
      },
      end: '(?<=\\S)(~~)|^(?=[ \\t]*(?:>[ \\t]*)*$|(?![ \\t]*>)|[ \\t]*(?:>[ \\t]*)+(?:#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.strikethrough.end.pfm'}},
      name: 'markup.strikethrough.pfm',
      patterns: [{include: '#quote-continued'}, {include: '#inline'}]
    },
    strong: {
      begin: '(?<=^|[\\s\\p{P}\\p{S}])(\\*)(?=\\S)',
      beginCaptures: {1: {name: 'punctuation.definition.bold.begin.pfm'}},
      end: '(?!\\G)(?<=\\S)(\\*)(?=[\\s\\p{P}\\p{S}]|$)|^(?=[ \\t]*$|[ \\t]*(?:>|#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.bold.end.pfm'}},
      name: 'markup.bold.pfm',
      patterns: [{include: '#inline'}]
    },
    'strong-quoted': {
      begin: '(?<=^|[\\s\\p{P}\\p{S}])(\\*)(?=\\S)',
      beginCaptures: {1: {name: 'punctuation.definition.bold.begin.pfm'}},
      end: '(?!\\G)(?<=\\S)(\\*)(?=[\\s\\p{P}\\p{S}]|$)|^(?=[ \\t]*(?:>[ \\t]*)*$|(?![ \\t]*>)|[ \\t]*(?:>[ \\t]*)+(?:#{1,6}(?:[ \\t]|$)|`{3,}|[-*+][ \\t]|\\d{1,9}[.)][ \\t]|\\||:{2,}))',
      endCaptures: {1: {name: 'punctuation.definition.bold.end.pfm'}},
      name: 'markup.bold.pfm',
      patterns: [{include: '#quote-continued'}, {include: '#inline'}]
    },
    'style-block': {
      begin: '(<)(style)([^>]*)(>)',
      beginCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'entity.name.tag.html'},
        3: {patterns: [{include: '#tag-attributes'}]},
        4: {name: 'punctuation.definition.tag.end.html'}
      },
      contentName: 'source.css',
      end: '(</)(style)(>)',
      endCaptures: {
        1: {name: 'punctuation.definition.tag.begin.html'},
        2: {name: 'entity.name.tag.html'},
        3: {name: 'punctuation.definition.tag.end.html'}
      },
      name: 'meta.style.pfm',
      patterns: [{include: 'source.css'}]
    },
    subscript: {
      captures: {
        1: {name: 'punctuation.definition.subscript.begin.pfm'},
        3: {name: 'punctuation.definition.subscript.end.pfm'}
      },
      match: '(?<![~\\\\])(~)(?![~\\s])([^~\\n]*?[^~\\s\\\\])(~)(?!~)',
      name: 'markup.subscript.pfm'
    },
    superscript: {
      captures: {
        1: {name: 'punctuation.definition.superscript.begin.pfm'},
        3: {name: 'punctuation.definition.superscript.end.pfm'}
      },
      match:
        '(?<!\\\\)(?<!\\\\\\[)(\\^)(?!\\s)((?:[^\\^\\n`\\\\]|\\\\.|`[^`\\n]*`)*?(?:[^\\^\\s\\\\`]|`[^`\\n]*`))(\\^)',
      name: 'markup.superscript.pfm'
    },
    'svelte-block': {
      patterns: [
        {
          begin: '(\\{)(#)(if|each|await|key)',
          beginCaptures: {
            1: {name: 'punctuation.definition.block.begin.pfm'},
            2: {name: 'punctuation.definition.keyword.pfm'},
            3: {name: 'keyword.control.svelte'}
          },
          end: '(\\})',
          endCaptures: {1: {name: 'punctuation.definition.block.end.pfm'}},
          name: 'meta.svelte.block.pfm',
          patterns: [{include: 'source.ts'}]
        },
        {
          begin: '(\\{)(:)(else if|else|then|catch)',
          beginCaptures: {
            1: {name: 'punctuation.definition.block.begin.pfm'},
            2: {name: 'punctuation.definition.keyword.pfm'},
            3: {name: 'keyword.control.svelte'}
          },
          end: '(\\})',
          endCaptures: {1: {name: 'punctuation.definition.block.end.pfm'}},
          name: 'meta.svelte.block.pfm',
          patterns: [{include: 'source.ts'}]
        },
        {
          captures: {
            1: {name: 'punctuation.definition.block.begin.pfm'},
            2: {name: 'punctuation.definition.keyword.pfm'},
            3: {name: 'keyword.control.svelte'},
            4: {name: 'punctuation.definition.block.end.pfm'}
          },
          match: '(\\{)(/)(if|each|await|key)(\\})',
          name: 'meta.svelte.block.pfm'
        }
      ]
    },
    'svelte-expression': {
      begin: '(\\{)',
      beginCaptures: {1: {name: 'punctuation.definition.expression.begin.pfm'}},
      end: '(\\})',
      endCaptures: {1: {name: 'punctuation.definition.expression.end.pfm'}},
      name: 'meta.svelte.expression.pfm',
      patterns: [{include: 'source.ts'}]
    },
    'svelte-tag': {
      begin: '(\\{)(@)(html|debug|const|render)',
      beginCaptures: {
        1: {name: 'punctuation.definition.tag.begin.pfm'},
        2: {name: 'punctuation.definition.keyword.pfm'},
        3: {name: 'keyword.control.svelte'}
      },
      end: '(\\})',
      endCaptures: {1: {name: 'punctuation.definition.tag.end.pfm'}},
      name: 'meta.svelte.tag.pfm',
      patterns: [{include: 'source.ts'}]
    },
    'table-cells': {
      patterns: [
        {
          captures: {1: {name: 'punctuation.definition.table.delimiter.pfm'}},
          match: '(?<=\\|)[ \\t]*(:?-+:?)[ \\t]*(?=\\||$)'
        },
        {
          captures: {1: {name: 'keyword.operator.table.merge.pfm'}},
          match: '(?<=\\|)[ \\t]*(>|\\^)[ \\t]*(?=\\||$)'
        },
        {match: '\\\\\\|', name: 'constant.character.escape.pfm'},
        {match: '\\|\\|', name: 'punctuation.separator.table.header.pfm'},
        {match: '\\|', name: 'punctuation.separator.table.cell.pfm'},
        {include: '#inline'}
      ]
    },
    'table-row': {
      begin: '^[ \\t]*(?:(?:[-*+]|\\d+[.)])[ \\t]+)?(?=\\|)',
      end: '$',
      name: 'markup.table.row.pfm',
      patterns: [{include: '#table-cells'}]
    },
    'table-row-continued': {
      begin: '\\G[ \\t]*(?=\\|)',
      end: '$',
      name: 'markup.table.row.pfm',
      patterns: [{include: '#table-cells'}]
    },
    'tag-attributes': {
      patterns: [
        {
          begin: '([a-zA-Z_][a-zA-Z0-9_:-]*)(=)(\\{)',
          beginCaptures: {
            1: {name: 'entity.other.attribute-name.html'},
            2: {name: 'punctuation.separator.key-value.html'},
            3: {name: 'punctuation.definition.expression.begin.pfm'}
          },
          end: '(\\})',
          endCaptures: {1: {name: 'punctuation.definition.expression.end.pfm'}},
          patterns: [{include: 'source.ts'}]
        },
        {
          captures: {
            1: {name: 'entity.other.attribute-name.html'},
            2: {name: 'punctuation.separator.key-value.html'},
            3: {name: 'string.quoted.html'}
          },
          match: '([a-zA-Z_][a-zA-Z0-9_:-]*)(=)("[^"]*"|\'[^\']*\')'
        },
        {
          captures: {1: {name: 'entity.other.attribute-name.html'}},
          match: '([a-zA-Z_][a-zA-Z0-9_:-]*)'
        }
      ]
    },
    'thematic-break': {
      match: '^(---|-\\s-\\s-|\\*\\s\\*\\s\\*|\\*{3,})\\s*$',
      name: 'meta.separator.pfm'
    }
  },
  scopeName: 'text.html.pfm'
}

export default grammar
