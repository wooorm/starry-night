// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/spgennard/vscode_cobol>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: ['hlasm'],
  patterns: [
    {include: '#comment.full'},
    {include: '#line'},
    {include: '#the_line'}
  ],
  repository: {
    branch_instructions: {
      patterns: [
        {
          match:
            '(^|\\b)(?i:b|bct|be|ber|bh|bhr|bl|blr|bm|bmr|bne|bner|bnh|bnhr|bnl|bnlr|bnm|bnmr|bno|bnor|bnp|bnpr|bnz|bnzr|bo|bor|bor|bp|bpr|br|bz|bz|bzr|nop|nopr|abend)\\b',
          name: 'keyword.control'
        }
      ]
    },
    'char.def.strings': {
      match: '([0-9]*)(([cC][lL]([0-9]+))|([cC]([0-9]+))|([cC][uU])([0-9]+))',
      name: 'string.character'
    },
    'char.ln.strings': {
      match: "(([0-9]*)([cC][lL])|([cC][uU][lL]))([0-9]*)'.*'",
      name: 'string.character'
    },
    'char.strings': {
      match: "(([cC])|([cC][uU]))'.*'",
      name: 'string.character'
    },
    comment: {
      patterns: [{match: '^(\\*.{,70})|(^\\.\\*.{,69})', name: 'comment'}]
    },
    'comment.full': {
      patterns: [{match: '^(\\*.*$)|(^\\.\\*.*$)', name: 'comment'}]
    },
    constants: {
      patterns: [
        {include: '#char.strings'},
        {include: '#char.ln.strings'},
        {include: '#char.def.strings'},
        {include: '#hex.strings'},
        {include: '#hex.ln.strings'},
        {include: '#hex.strings.invalid'},
        {include: '#double.strings'},
        {include: '#single.strings'}
      ]
    },
    directives: {
      patterns: [
        {
          match:
            '\\b(?i:amode|com|copy|csect|dc|dsect|ds|drop|eject|end|entry|equ|ltorg|macro|mend|mexit|mnote|org|print|rmode|space|start|title|using)\\b',
          name: 'keyword.other.directives'
        }
      ]
    },
    'double.strings': {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin'}},
      end: '("|$)',
      endCaptures: {0: {name: 'punctuation.definition.string.end'}},
      name: 'string.quoted.double'
    },
    general_instructions: {
      patterns: [
        {
          match:
            '(^|\\b)(?i:a|ahi|ah|al|alr|ap|ar|axr|bal|balr|bas|basm|bassm|bc|bcr|bctr|bsm|bxh|bxle|c|cds|chi|ch|cl|clc|clcl|cli|clm|clr|cp|cr|cs|cvb|cvd|cxr|d|dp|dr|ed|edmk|ex|ic|icm|ipm|l|la|lcr|lhi|lh|lm|lnr|lpr|lr|lx|ltr|m|mh|mp|mr|mvc|mvcin|mvcl|mvi|mvn|mvo|mvz|n|nc|ni|nr|o|oc|oi|or|pack|s|sh|sl|sla|slda|sldl|sll|slr|sp|sr|sra|srda|srdl|srl|srp|st|stb|stc|spm|stcm|sth|stm|svc|tm|tr|trt|unpk|x|xc|xi|xr|zap|save|return|equregs|t)\\b',
          name: 'keyword'
        }
      ]
    },
    'hex.ln.strings': {
      match: "([0-9]*([xX]|[xX][lL]))([0-9]*)'[[:xdigit:]]*'",
      name: 'constant.numeric.integer.hexadecimal'
    },
    'hex.strings': {
      match: "([0-9]*([xX]|[fF]))'[[:xdigit:]]*'",
      name: 'constant.numeric.integer.hexadecimal'
    },
    'hex.strings.invalid': {
      match: "([xX])'.*'",
      name: 'invalid.illegal.hexadecimal'
    },
    instructions: {
      patterns: [
        {include: '#general_instructions'},
        {include: '#branch_instructions'}
      ]
    },
    label: {
      patterns: [
        {match: '(^[0-9a-z@A-Z$#_\\$]+)', name: 'entity.name.function'}
      ]
    },
    line: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#the_line'}]},
            2: {name: 'comment.line.identification.sequence.field'}
          },
          match: '^(.{71,71})[ xX]([0-9]*$)'
        }
      ]
    },
    macros: {
      patterns: [
        {
          match:
            '(^|\\b|\\s+)(?i:actr|ago|aif|anop|chau|close|dcb|gbla|gblb|gblc|get|lcla|lclb|lclc|open|ppio|put|read|seta|setb|setc|snap|write|wto|wtor|wtorpc)\\b',
          name: 'entity.name.function'
        }
      ]
    },
    operators: {
      patterns: [
        {
          match: '\\b(?i:and:eq:ge:gt:le:lt:ne:not:or)\\b',
          name: 'keyword.operator'
        }
      ]
    },
    parameters: {
      patterns: [
        {
          match:
            '\\b(?i:blksize|dcb|ddname|dsorg|eodad|gen|id|lrecl|lv|macrf|nogen|pdata|recfm|record|ru|storage|synad)\\b',
          name: 'variable.parameter'
        }
      ]
    },
    'single.strings': {match: "\\s('.*')", name: 'string'},
    start_with_label: {
      captures: {
        1: {patterns: [{include: '#label'}]},
        2: {
          patterns: [
            {include: '#instructions'},
            {include: '#directives'},
            {include: '#macros'}
          ]
        }
      },
      match: '^([0-9a-z@A-Z$#_\\$]+)\\s+(\\w+)'
    },
    start_with_no_label: {
      captures: {
        1: {
          patterns: [
            {include: '#instructions'},
            {include: '#directives'},
            {include: '#macros'}
          ]
        }
      },
      match: '^\\s+(\\w+)'
    },
    the_line: {
      patterns: [
        {include: '#comment'},
        {include: '#start_with_label'},
        {include: '#start_with_no_label'},
        {include: '#operators'},
        {include: '#parameters'},
        {include: '#constants'}
      ]
    }
  },
  scopeName: 'source.hlasm'
}

export default grammar
