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
  dependencies: ['etc'],
  extensions: [],
  names: ['artistic-style-configuration', 'astyle', 'astylerc'],
  patterns: [{include: '#main'}],
  repository: {
    braceModifiers: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match:
            '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)? (attach-namespaces |attach-classes |attach-inlines |attach-extern-c |attach-closing-while |indent-classes |indent-modifiers |indent-switches |indent-cases |indent-lambda |indent-namespaces |indent-extern-c |indent-after-parens |indent-labels |indent-preproc-block |indent-preproc-define |indent-preproc-cond |indent-col1-comments) )(?=$|\\s|,)',
          name: 'meta.option.brace-modifier.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match:
            '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)? (indent-continuation |min-conditional-indent |max-continuation-indent) ) (?:(=) (\\d+)?)? (?=$|\\s|,)',
          name: 'meta.option.brace-modifier.$3.astylerc'
        }
      ]
    },
    braceStyles: {
      captures: {
        1: {patterns: [{include: '#opLong'}]},
        2: {patterns: [{include: '#opDash'}]},
        3: {patterns: [{include: 'etc#eql'}]},
        4: {name: 'entity.long.option.name.curlrc'}
      },
      match:
        '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)?style) (=) (1tbs|allman|attach|banner|bsd|break|gnu|google|horstmann|java|k[&/]?r|knf |linux|lisp|mozilla|none|otbs|pico|python|ratliff|run-in|stroustrup|vtk |webkit|whitesmith)(?=$|\\s|,)',
      name: 'meta.option.brace-style.$4.astylerc'
    },
    formattingOptions: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?mode)(?:(=)(cs?|java|objc|js|ghc|gsc)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.mode.astylerc'
        },
        {
          begin: '(?<=^|\\s|,|\\A﻿)\\s*((--)?(include|exclude))(=)',
          beginCaptures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]}
          },
          end: '(?=$|\\s|,)',
          name: 'meta.option.formatting.$3.astylerc',
          patterns: [
            {
              begin: '\\G"',
              beginCaptures: {
                0: {name: 'punctuation.definition.string.begin.astylerc'}
              },
              contentName: 'constant.other.reference.link',
              end: '"',
              endCaptures: {
                0: {name: 'punctuation.definition.string.end.astylerc'}
              },
              name: 'string.quoted.double.filepath.astylerc'
            },
            {
              begin: "\\G'",
              beginCaptures: {
                0: {name: 'punctuation.definition.string.begin.astylerc'}
              },
              contentName: 'constant.other.reference.link',
              end: "'",
              endCaptures: {
                0: {name: 'punctuation.definition.string.end.astylerc'}
              },
              name: 'string.quoted.single.filepath.astylerc'
            },
            {
              begin: '\\G(?=[^\'"\\s])',
              contentName: 'constant.other.reference.link',
              end: '(?=$|\\s|,)',
              name: 'string.unquoted.filepath.astylerc'
            }
          ]
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?max-code-length)(?:(=)(\\d+)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.max-code-length.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?max-code-length-mode)(?:(=)(code|total|ignore-side-comments)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.max-code-length-mode.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?break-elseifs)(?:(=)(no-indent)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.break-elseifs.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?remove-braces)(?:(=)(one-line)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.remove-braces.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?((?:attach|break)-return-type))(?:(=)(decl)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?add-braces)(?:(=)(nested)?)?(?=$|\\s|,)',
          name: 'meta.option.formatting.add-braces.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match:
            '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)? (add-one-line-braces |break-after-logical |break-closing-braces |break-one-line-headers |close-templates |convert-tabs |keep-one-line-blocks |keep-one-line-statements |remove-comment-prefix) )(?=$|\\s|,)',
          name: 'meta.option.formatting.$3.astylerc'
        }
      ]
    },
    indentOptions: {
      captures: {
        1: {patterns: [{include: '#opLong'}]},
        2: {patterns: [{include: '#opDash'}]},
        3: {patterns: [{include: 'etc#eql'}]},
        4: {name: 'constant.language.option.astylerc'},
        5: {patterns: [{include: 'etc#eql'}]},
        6: {patterns: [{include: 'etc#intNoExp'}]}
      },
      match:
        '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)?indent) (=) (spaces|tab|force-tab(?:-x)?|none(?!=)) (?:(=) (\\d+))? (?=$|\\s|,)',
      name: 'meta.option.indent-option.$4.astylerc'
    },
    main: {
      patterns: [
        {include: 'etc#commentStartHash'},
        {include: '#braceStyles'},
        {include: '#braceModifiers'},
        {include: '#indentOptions'},
        {include: '#paddingOptions'},
        {include: '#formattingOptions'},
        {include: '#objcOptions'},
        {include: '#otherOptions'},
        {include: '#shortOptions'}
      ]
    },
    objcOptions: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?pad-method-colon)(?:(=)(none|all|after|before)?)?(?=$|\\s|,)',
          name: 'meta.option.obj-c.pad-method-colon.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?(pad-(?:method-prefix|(?:return|param)-type)))(?:(=)(none)?)?(?=$|\\s|,)',
          name: 'meta.option.obj-c.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match: '(?<=^|\\s|,|\\A﻿)\\s*((--)?align-method-colon)(?=$|\\s|,)',
          name: 'meta.option.obj-c.align-method-colon.astylerc'
        }
      ]
    },
    opDash: {
      match: '--',
      name: 'punctuation.definition.dash.long.option.astylerc'
    },
    opLong: {
      match: '.+',
      name: 'variable.assignment.parameter.option.long.astylerc'
    },
    opShort: {
      match: '.+',
      name: 'variable.assignment.parameter.option.short.astylerc'
    },
    otherOptions: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'},
            5: {name: 'string.unquoted.backup-file.suffix.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?suffix)(?:(=)(?:(none)|(\\S+))?)?(?=$|\\s|,)',
          name: 'meta.option.other.suffix.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?lineend)(?:(=)(linux|windows|macold)?)?(?=$|\\s|,)',
          name: 'meta.option.other.lineend.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match:
            '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)? (accept-empty-list |dry-run |error-on-changes |errors-to-stdout |formatted |ignore-exclude-errors(?:-x)? |preserve-date |quiet |recursive |verbose) )(?=$|\\s|,)',
          name: 'meta.option.other.$3.astylerc'
        }
      ]
    },
    paddingOptions: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?break-blocks)(?:(=)(all)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.break-blocks.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?(pad-(?:comma|empty-paren|header|oper)))(?=$|\\s|,)',
          name: 'meta.option.padding.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?(pad-(?:include|semicolon(?==))))(?:(=)(none)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?pad-negation)(?:(=)(before)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.pad-negation.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?(pad-(?:brackets|paren)|pad-first-paren-out(?!=)))(?:(=)(in|out|none)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?line-between-members)(?:(=)(all)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.line-between-members.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            3: {patterns: [{include: 'etc#eql'}]},
            4: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?squeeze-lines)(?:(=)(\\d+)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.squeeze-lines.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]},
            4: {patterns: [{include: 'etc#eql'}]},
            5: {name: 'constant.language.option.astylerc'}
          },
          match:
            '(?<=^|\\s|,|\\A﻿)\\s*((--)?(align-(?:pointer(?!=none)|reference)))(?:(=)(none|type|middle|name)?)?(?=$|\\s|,)',
          name: 'meta.option.padding.$3.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opLong'}]},
            2: {patterns: [{include: '#opDash'}]}
          },
          match:
            '(?x) (?<=^|\\s|,|\\A﻿) \\s* ((--)? ((?:delete|fill)-empty-lines |eof-newline |pad-(?:brackets|paren)-(?:in|out) |unpad-(?:brackets|paren|method-prefix|return-type|param-type|semicolon) |(?:attach|break)-return-type-decl |(?:squeeze|preserve)-ws) )(?=$|\\s|,)',
          name: 'meta.option.padding.$3.astylerc'
        }
      ]
    },
    shortOption: {
      patterns: [
        {
          captures: {
            1: {patterns: [{include: '#opShort'}]},
            2: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match: '(m|M|xt)(\\d+)',
          name: 'meta.option.brace-modifier.$1.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opShort'}]},
            2: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match: '(xC)(\\d+)',
          name: 'meta.option.formatting.max-code-length.astylerc'
        },
        {
          captures: {
            1: {patterns: [{include: '#opShort'}]},
            2: {patterns: [{include: 'etc#intNoExp'}]}
          },
          match: '(s(?=\\d)|t|x?T)(\\d+)?',
          name: 'meta.option.indent-option.$1.astylerc'
        },
        {
          captures: {1: {patterns: [{include: '#opShort'}]}},
          match: '([CKLNSYw]|x[EGUVWaclnw])',
          name: 'meta.option.brace-modifier.$1.astylerc'
        },
        {
          captures: {1: {patterns: [{include: '#opShort'}]}},
          match: '(A(?!13)(?:1[0-7]|[1-9]))',
          name: 'meta.option.brace-style.${1:/downcase}.astylerc'
        },
        {
          captures: {1: {patterns: [{include: '#opShort'}]}},
          match: '(f|F)',
          name: 'meta.option.padding.break-blocks.$1.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'p',
          name: 'meta.option.padding.pad-oper.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xg',
          name: 'meta.option.padding.pad-comma.astylerc'
        },
        {
          captures: {1: {patterns: [{include: '#opShort'}]}},
          match: '([DPUd]|xd)',
          name: 'meta.option.padding.pad-paren.$1.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'H',
          name: 'meta.option.padding.pad-header.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xo',
          name: 'meta.option.padding.pad-empty-paren.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xe',
          name: 'meta.option.padding.delete-empty-lines.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'k[1-3]',
          name: 'meta.option.padding.align-pointer.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'W[0-3]',
          name: 'meta.option.padding.align-reference.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xb',
          name: 'meta.option.formatting.break-one-line-headers.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[jk]',
          name: 'meta.option.formatting.remove-braces.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[BD]',
          name: 'meta.option.formatting.break-return-type.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xy',
          name: 'meta.option.formatting.close-templates.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xp',
          name: 'meta.option.formatting.remove-comment-prefix.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xL',
          name: 'meta.option.formatting.break-after-logical.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[fh]',
          name: 'meta.option.formatting.attach-return-type.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xM',
          name: 'meta.option.obj-c.align-method-colon.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[QR]',
          name: 'meta.option.obj-c.pad-method-prefix.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[qr]',
          name: 'meta.option.obj-c.pad-return-type.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x[Ss]',
          name: 'meta.option.obj-c.pad-param-type.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'xP[0-3]',
          name: 'meta.option.obj-c.pad-method-colon.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'z[1-3]',
          name: 'meta.option.other.lineend.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'x?i',
          name: 'meta.option.other.ignore-exclude-errors.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'E',
          name: 'meta.option.padding.fill-empty-lines.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'j|J',
          name: 'meta.option.formatting.add-braces.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'O|o',
          name: 'meta.option.formatting.keep-one-line.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'c',
          name: 'meta.option.formatting.convert-tabs.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'e',
          name: 'meta.option.formatting.break-elseifs.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'X',
          name: 'meta.option.other.errors-to-stdout.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'Z',
          name: 'meta.option.other.preserve-date.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'v',
          name: 'meta.option.other.verbose.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'Q',
          name: 'meta.option.other.formatted.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'q',
          name: 'meta.option.other.quiet.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'y',
          name: 'meta.option.formatting.break-closing-braces.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'n',
          name: 'meta.option.other.no-suffix.astylerc'
        },
        {
          captures: {0: {patterns: [{include: '#opShort'}]}},
          match: 'r|R',
          name: 'meta.option.other.recursive.astylerc'
        }
      ]
    },
    shortOptionBundle: {
      begin: '(?<=^|\\s|,|\\A﻿)\\s*((-))',
      beginCaptures: {
        1: {name: 'variable.assignment.parameter.option.short.astylerc'},
        2: {name: 'punctuation.definition.dash.short.option.astylerc'}
      },
      end: '(?=$|\\s|,)',
      name: 'meta.option-bundle.astylerc',
      patterns: [{include: '#shortOption'}]
    },
    shortOptionDashless: {
      captures: {1: {patterns: [{include: '#shortOption'}]}},
      match:
        '(?x) (?<=^|\\s|,|\\A﻿) \\s* ( A(?!13)(?:1[0-7]|[1-9]) | (?:s(?=\\d)|t|x?T)\\d* | (?:x[tC]|m|M)\\d+ | [kz][1-3] | (?:W|xP)[0-3] | x[BDEGLMQRSUVWabcdefghijklnopqrswy] | [CDEFHJKLNOPQRSUXYZcdefijnopqrvwy] )(?=$|\\s|,)'
    },
    shortOptions: {
      patterns: [
        {include: '#shortOptionBundle'},
        {include: '#shortOptionDashless'}
      ]
    }
  },
  scopeName: 'source.astylerc'
}

export default grammar
