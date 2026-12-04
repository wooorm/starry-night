// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/sigilante/metapost-plugin>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.mp'],
  names: ['metapost'],
  patterns: [
    {include: '#comment'},
    {include: '#tex'},
    {include: '#string'},
    {include: '#definition'},
    {include: '#declaration'},
    {include: '#input'},
    {include: '#keywords'},
    {include: '#number'},
    {include: '#operator'},
    {include: '#punctuation'}
  ],
  repository: {
    comment: {
      captures: {1: {name: 'punctuation.definition.comment.metapost'}},
      match: '(%).*$',
      name: 'comment.line.percentage.metapost'
    },
    declaration: {
      begin:
        '(?:^|(?<=;))\\s*(?:(numeric|pair|path|pen|picture|string|transform|color|rgbcolor|cmykcolor|boolean)|(save))(?![A-Za-z_])',
      beginCaptures: {
        1: {name: 'storage.type.metapost'},
        2: {name: 'storage.type.function.metapost'}
      },
      end: '(?=;)',
      name: 'meta.declaration.metapost',
      patterns: [
        {include: '#comment'},
        {match: '[A-Za-z_]+', name: 'entity.name.variable.metapost'},
        {match: '\\[\\]', name: 'punctuation.definition.array.metapost'},
        {include: '#number'},
        {include: '#punctuation'}
      ]
    },
    definition: {
      patterns: [
        {
          begin: '(?<![A-Za-z_])(def|vardef)\\s+([A-Za-z_]+)',
          beginCaptures: {
            1: {name: 'storage.type.function.metapost'},
            2: {name: 'entity.name.function.metapost'}
          },
          end: '(?=:?=)|(?=;)',
          name: 'meta.function.header.metapost',
          patterns: [{include: '#header'}]
        },
        {
          begin:
            '(?<![A-Za-z_])(primarydef|secondarydef|tertiarydef)\\s+([A-Za-z_]+)\\s+([A-Za-z_]+|[^\\sA-Za-z_0-9%;]+)',
          beginCaptures: {
            1: {name: 'storage.type.function.metapost'},
            2: {name: 'variable.parameter.metapost'},
            3: {name: 'entity.name.function.operator.metapost'}
          },
          end: '(?=:?=)|(?=;)',
          name: 'meta.function.header.metapost',
          patterns: [{include: '#header'}]
        }
      ]
    },
    header: {
      patterns: [
        {include: '#comment'},
        {
          match:
            '(?<![A-Za-z_])(?:secondary|tertiary|primary|suffix|expr|text)(?![A-Za-z_])',
          name: 'storage.modifier.parameter.metapost'
        },
        {
          match: '@#|#@|(?<![A-Za-z_])@(?![A-Za-z_])',
          name: 'variable.parameter.suffix.metapost'
        },
        {match: '[A-Za-z_]+', name: 'variable.parameter.metapost'},
        {include: '#punctuation'}
      ]
    },
    input: {
      captures: {
        1: {name: 'keyword.control.import.metapost'},
        2: {name: 'string.unquoted.filename.metapost'}
      },
      match: '(?<![A-Za-z_])(input)\\s+([^\\s;%\\"]+)'
    },
    keywords: {
      patterns: [
        {
          match:
            '(?<![A-Za-z_])(?:expandafter|forsuffixes|begingroup|exitunless|scantokens|endgroup|endinput|forever|downto|elseif|endfor|exitif|within|input|until|dump|else|step|upto|end|for|fi|if|of)(?![A-Za-z_])',
          name: 'keyword.control.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:secondarydef|newinternal|tertiarydef|delimiters|primarydef|interim|enddef|vardef|inner|outer|save|def|let)(?![A-Za-z_])',
          name: 'storage.type.function.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:cmykcolor|transform|rgbcolor|boolean|numeric|picture|string|color|pair|path|pen)(?![A-Za-z_])',
          name: 'storage.type.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:secondary|tertiary|primary|suffix|expr|text)(?![A-Za-z_])',
          name: 'storage.modifier.parameter.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:currentpicture|quartercircle|nullpicture|background|currentpen|fullcircle|halfcircle|unitsquare|pencircle|pensquare|cuttings|identity|infinity|penrazor|penspeck|whatever|withdots|beveled|epsilon|mitered|nullpen|rounded|squared|evenly|origin|black|ditto|false|green|right|white|blue|butt|down|left|true|EOF|red|up)(?![A-Za-z_])',
          name: 'constant.language.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:outputformatoptions|defaultcolormodel|restoreclipcolor|tracingequations|tracinglostchars|numberprecision|tracingcapsules|tracingcommands|tracingrestores|outputfilename|outputtemplate|tracingchoices|tracingmacros|tracingonline|tracingoutput|tracingtitles|defaultscale|dotlabeldiam|numbersystem|outputformat|showstopping|tracingspecs|tracingstats|warningcheck|defaultfont|labeloffset|truecorners|bboxmargin|defaultpen|designsize|fontmaking|miterlimit|mpprocset|mpversion|prologues|troffmode|ahlength|charcode|linejoin|ahangle|charext|jobname|linecap|pausing|chardp|charht|charic|charwd|minute|month|hour|hppp|time|vppp|year|day)(?![A-Za-z_])',
          name: 'variable.language.internal.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:filenametemplate|showdependencies|extra_beginfig|withpostscript|withcmykcolor|withgreyscale|withprescript|boundarychar|drawdblarrow|extra_endfig|showvariable|withoutcolor|withrgbcolor|drawoptions|fontmapfile|fontmapline|tracingnone|doublepath|errmessage|extensible|headerbyte|loggingall|randomseed|tracingall|unfilldraw|closefrom|dotlabels|drawarrow|fontdimen|setbounds|showstats|showtoken|withcolor|beginfig|charlist|dotlabel|everyjob|filldraw|ligtable|readfrom|thelabel|contour|cutdraw|drawdot|errhelp|message|shipout|special|withpen|dashed|endfig|labels|pickup|skipto|undraw|unfill|addto|erase|image|label|write|also|clip|decr|draw|fill|incr|kern|show|to)(?![A-Za-z_])',
          name: 'support.function.command.metapost'
        },
        {
          match:
            '(?<![A-Za-z_])(?:intersectionpoint|intersectiontimes|counterclockwise|directionpoint|reflectedabout|uniformdeviate|directiontime|normaldeviate|rotatedaround|rotatedabout|dashpattern|magentapart|postcontrol|transformed|buildcycle|colormodel|precontrol|unitvector|yellowpart|arclength|blackpart|colorpart|cutbefore|direction|greenpart|interpath|penoffset|substring|takepower|tensepath|bluepart|controls|cutafter|cyanpart|dashpart|fontpart|fontsize|greypart|llcorner|lrcorner|makepath|pathpart|softjoin|textpart|ulcorner|urcorner|arctime|atleast|bounded|ceiling|clipped|decimal|dotprod|inverse|magstep|makepen|penpart|redpart|reverse|rotated|shifted|slanted|stroked|subpath|tension|textual|unknown|xscaled|yscaled|zscaled|center|filled|infont|length|scaled|xxpart|xypart|yxpart|yypart|ASCII|angle|cycle|floor|known|point|round|xpart|ypart|bbox|char|cosd|curl|mexp|mlog|sind|sqrt|thru|abs|and|bot|dir|div|hex|lft|max|min|mod|not|oct|odd|off|str|top|on|or|rt)(?![A-Za-z_])',
          name: 'support.function.metapost'
        },
        {
          match: '@#|#@|(?<![A-Za-z_])@(?![A-Za-z_])',
          name: 'variable.parameter.suffix.metapost'
        },
        {
          match: '(?<![A-Za-z_])[xyz](?=\\d)',
          name: 'variable.other.point.metapost'
        }
      ]
    },
    number: {
      patterns: [
        {
          captures: {
            1: {name: 'constant.numeric.metapost'},
            2: {name: 'keyword.other.unit.metapost'}
          },
          match: '(\\d*\\.\\d+|\\d+)(mm|cm|pt|bp|in|pc|dd|cc)(?![A-Za-z_])'
        },
        {match: '\\d*\\.\\d+|\\d+', name: 'constant.numeric.metapost'},
        {
          match: '(?<![A-Za-z_])(?:bp|cc|cm|dd|in|mm|pc|pt)(?![A-Za-z_])',
          name: 'keyword.other.unit.metapost'
        }
      ]
    },
    operator: {
      patterns: [
        {match: ':=', name: 'keyword.operator.assignment.metapost'},
        {
          match: '\\.\\.\\.|\\.\\.|---|--|&',
          name: 'keyword.operator.path.metapost'
        },
        {match: '<>|<=|>=|=|<|>', name: 'keyword.operator.comparison.metapost'},
        {
          match: '\\*\\*|\\+-\\+|\\+\\+|[-+*/]',
          name: 'keyword.operator.arithmetic.metapost'
        },
        {match: '#', name: 'keyword.operator.sharp.metapost'}
      ]
    },
    punctuation: {
      patterns: [
        {match: ';', name: 'punctuation.terminator.statement.metapost'},
        {match: ',', name: 'punctuation.separator.metapost'},
        {match: ':', name: 'punctuation.separator.colon.metapost'}
      ]
    },
    string: {
      begin: '"',
      beginCaptures: {
        0: {name: 'punctuation.definition.string.begin.metapost'}
      },
      end: '"|$',
      endCaptures: {0: {name: 'punctuation.definition.string.end.metapost'}},
      name: 'string.quoted.double.metapost'
    },
    tex: {
      begin: '(?<![A-Za-z_])(btex|verbatimtex)(?![A-Za-z_])',
      beginCaptures: {1: {name: 'keyword.control.tex.begin.metapost'}},
      contentName: 'meta.embedded.block.latex',
      end: '(?<![A-Za-z_])(etex)(?![A-Za-z_])',
      endCaptures: {1: {name: 'keyword.control.tex.end.metapost'}},
      patterns: [{include: 'text.tex.latex'}]
    }
  },
  scopeName: 'source.metapost'
}

export default grammar
