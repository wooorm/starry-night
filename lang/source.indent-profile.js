// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/Alhadis/language-etc>
// and licensed `isc`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.c'],
  extensions: [],
  names: ['indent-profile', 'indent'],
  patterns: [{include: '#main'}],
  repository: {
    main: {
      patterns: [
        {include: 'source.c#comments'},
        {include: '#type'},
        {include: '#option'}
      ]
    },
    option: {
      patterns: [
        {
          captures: {
            1: {
              name: 'variable.assignment.parameter.option.short.indent-profile'
            },
            2: {name: 'punctuation.definition.dash.short.option.indent-profile'}
          },
          match:
            '(?x) ^\\s*\n((-)?\n(as|n?bacc|badp?|bap|bbb|bbo|bc|bfda|bfde|blf|bli|bls|bl|brf|brs|br|bs|c\\+\\+|cdb|cdw|ce|cs\n|dj|n?ee?i|n?fbs|fc1|fca|n?fcb|fnc|gnu|gts|hnl|h|kr|linux|lps|lp|nbadp?|nbap|nbbb|nbbo|nbc|nbfda|nbfde\n|nbs|ncdb|ncdw|nce|ncs|ndj|nfc1|nfca|ngts|nhnl|nip|nlps|nlp|npcs|npmt|npro|nprs|npsl\n|nsaf|nsai|nsaw|nsc|nsob|nss|ntac|nut|nv|orig|o|pal|par|pcs|pmt|prs|psl|saf|sai\n|sar|saw|sc|slc|sob|ss|st|ta|troff|ut|v))\n(?=$|\\s|/[/*])',
          name: 'meta.option.short.niladic.$3.indent-profile'
        },
        {
          captures: {
            1: {
              name: 'variable.assignment.parameter.option.long.indent-profile'
            },
            2: {name: 'punctuation.definition.dash.long.option.indent-profile'}
          },
          match:
            '(?x) ^\\s*\n((--)?\n(align-with-spaces\n|berkeley-style\n|berkeley\n|Bill-Shannon  # https://blog.dshr.org/2020/06/bill-shannon-rip.html\n|blank-before-sizeof\n|blank-lines-after-commas\n|blank-lines-after-declarations\n|blank-lines-after-ifdefs\n|blank-lines-after-procedures\n|blank-lines-after-procedure-declarations\n|blank-lines-before-block-comments\n|brace-indent\n|braces-after-func-def-line\n|braces-after-if-line\n|braces-after-struct-decl-line\n|braces-on-func-def-line\n|braces-on-if-line\n|braces-on-struct-decl-line\n|break-after-boolean-operator\n|break-before-boolean-operator\n|break-function-decl-args-end\n|break-function-decl-args\n|c-plus-plus\n|comment-delimiters-on-blank-lines\n|continue-at-parentheses\n|cuddle-do-while\n|cuddle-else\n|dont-break-function-decl-args-end\n|dont-break-function-decl-args\n|dont-break-procedure-type\n|dont-cuddle-do-while\n|dont-cuddle-else\n|dont-format-comments\n|dont-format-first-column-comments\n|dont-indent-parameters\n|dont-left-justify-declarations\n|dont-line-up-parentheses\n|dont-space-special-semicolon\n|dont-star-comments\n|dont-tab-align-comments\n|fix-nested-comments\n|format-all-comments\n|format-first-column-comments\n|gettext-strings\n|gnu-style\n|help\n|honour-newlines\n|ignore-newlines\n|ignore-profile\n|k-and-r-style\n|kernighan-and-ritchie\n|kernighan-and-ritchie-style\n|leave-optional-blank-lines\n|leave-preprocessor-space\n|left-justify-declarations\n|linux-style\n|no-Bill-Shannon\n|no-blank-before-sizeof\n|no-blank-lines-after-commas\n|no-blank-lines-after-declarations\n|no-blank-lines-after-ifdefs\n|no-blank-lines-after-procedure-declarations\n|no-blank-lines-after-procedures\n|no-blank-lines-before-block-comments\n|no-comment-delimiters-on-blank-lines\n|no-extra-expression-indentation\n|no-gettext-strings\n|no-parameter-indentation\n|no-space-after-casts?\n|no-space-after-for\n|no-space-after-function-call-names\n|no-space-after-if\n|no-space-after-parentheses\n|no-space-after-while\n|no-tabs\n|no-verbosity\n|original-style\n|original\n|output-file\n|output\n|pointer-align-left\n|pointer-align-right\n|preserve-mtime\n|procnames-start-lines\n|remove-preprocessor-space\n|single-line-conditionals\n|space-after-cast\n|space-after-for\n|space-after-if\n|space-after-parentheses\n|space-after-procedure-calls\n|space-after-while\n|space-special-semicolon\n|spaces-around-initializers\n|standard-output\n|start-left-side-of-comments\n|swallow-optional-blank-lines\n|usage\n|use-tabs\n|verbose\n)) (?=$|\\s)',
          name: 'meta.option.long.niladic.$3.indent-profile'
        },
        {
          captures: {
            1: {
              name: 'variable.assignment.parameter.option.short.indent-profile'
            },
            2: {
              name: 'punctuation.definition.dash.short.option.indent-profile'
            },
            4: {name: 'constant.numeric.integer.argument.indent-profile'}
          },
          match:
            '(?x) ^\\s*\n((-)? (bli|cbi|cd|ci|cli|cp|c|di|d|il|ip|i|lc|ldi|l|ndj|pi|ppi|sbi|ts)) (\\d+)?\n(?=$|\\s|/[*/])',
          name: 'meta.option.short.monadic.$3.indent-profile'
        },
        {
          captures: {
            1: {
              name: 'variable.assignment.parameter.option.long.indent-profile'
            },
            2: {name: 'punctuation.definition.dash.long.option.indent-profile'},
            4: {name: 'constant.numeric.integer.argument.indent-profile'}
          },
          match:
            '(?x) ^\\s*\n((--)?\n(brace-indent\n|case-brace-indentation\n|case-indentation\n|comment-indentation\n|comment-line-length\n|continuation-indentation\n|declaration-comment-column\n|declaration-indentation\n|dont-left-justify-declarations\n|else-endif-column\n|extra-expression-indentation\n|indentation-level\n|indent-label\n|indent-level\n|label-offset\n|line-comments-indentation\n|line-length\n|parameter-indentation\n|paren-indentation\n|preprocessor-indentation\n|struct-brace-indentation\n|tab-size))\n(?:\\s* (\\d+))?\n(?=$|\\s|/[*/])',
          name: 'meta.option.long.monadic.$3.indent-profile'
        },
        {
          captures: {
            1: {
              name: 'variable.assignment.parameter.option.long.indent-profile'
            },
            2: {name: 'punctuation.definition.dash.long.option.indent-profile'}
          },
          match: '^\\s*((--?)?version)(?=$|\\s|/[*/])'
        }
      ]
    },
    type: {
      captures: {
        1: {name: 'variable.assignment.parameter.option.short.indent-profile'},
        2: {name: 'punctuation.definition.dash.short.option.indent-profile'},
        3: {name: 'entity.name.type.indent-profile'}
      },
      match: '^\\s*((-)?T)(?:\\s*((?!\\d)\\w+))?+(?=$|\\s*)',
      name: 'meta.typedef.indent-profile'
    }
  },
  scopeName: 'source.indent-profile'
}

export default grammar
