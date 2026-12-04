// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/nirapod-labs/easycrypt-vscode>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  extensionsWithDot: ['.ec'],
  names: ['easycrypt'],
  patterns: [
    {include: '#comments'},
    {include: '#strings'},
    {include: '#require'},
    {include: '#declarations'},
    {include: '#keywords'},
    {include: '#builtins'},
    {include: '#type-variables'},
    {include: '#memories'},
    {include: '#numbers'},
    {include: '#module-names'},
    {include: '#punctuation'},
    {include: '#operators'}
  ],
  repository: {
    builtins: {
      patterns: [
        {
          match: "(?<![\\w'])(?:true|false|tt)(?![\\w'])",
          name: 'constant.language.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:unit|bool|int|real|distr)(?![\\w'])",
          name: 'support.type.builtin.easycrypt'
        }
      ]
    },
    'comment-nested': {
      begin: '\\(\\*',
      end: '\\*\\)',
      patterns: [{include: '#comment-nested'}]
    },
    comments: {
      patterns: [
        {
          match:
            '\\(\\*(?:[=<>+\\-*/\\\\%&^|:#$]*[ \\t]+|[=<>+\\-*/\\\\%&^|:#$]*[=<>+\\-/\\\\%&^|:#$])?\\)',
          name: 'keyword.operator.section.easycrypt'
        },
        {
          begin: '\\(\\*[&^]',
          beginCaptures: {
            0: {name: 'punctuation.definition.comment.begin.easycrypt'}
          },
          end: '[&^]?\\*\\)',
          endCaptures: {
            0: {name: 'punctuation.definition.comment.end.easycrypt'}
          },
          name: 'comment.block.documentation.easycrypt',
          patterns: [{include: '#comment-nested'}]
        },
        {
          begin: '\\(\\*',
          beginCaptures: {
            0: {name: 'punctuation.definition.comment.begin.easycrypt'}
          },
          end: '\\*\\)',
          endCaptures: {
            0: {name: 'punctuation.definition.comment.end.easycrypt'}
          },
          name: 'comment.block.easycrypt',
          patterns: [{include: '#comment-nested'}]
        }
      ]
    },
    declarations: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.other.declaration.easycrypt'},
            2: {name: 'entity.name.function.easycrypt'}
          },
          match:
            "(?<![\\w'])(lemma|axiom|op|const|pred|inductive|notation|abbrev|exception)[ \\t]+([A-Za-z_][\\w']*)(?![\\w'])"
        },
        {
          captures: {
            1: {name: 'keyword.other.judgement.easycrypt'},
            2: {name: 'entity.name.function.easycrypt'}
          },
          match:
            "(?<![\\w'])(equiv|hoare|ehoare|phoare)[ \\t]+([A-Za-z_][\\w']*)(?![\\w'])"
        },
        {
          captures: {
            1: {name: 'keyword.other.declaration.easycrypt'},
            2: {name: 'keyword.other.declaration.easycrypt'},
            3: {name: 'entity.name.type.module.easycrypt'}
          },
          match:
            "(?<![\\w'])(module)(?:[ \\t]+(type))?[ \\t]+([A-Z][\\w']*)(?![\\w'])"
        },
        {
          captures: {
            1: {name: 'keyword.other.declaration.easycrypt'},
            2: {name: 'entity.name.type.easycrypt'}
          },
          match: "(?<![\\w'])(type|subtype)[ \\t]+([A-Za-z_][\\w']*)(?![\\w'])"
        },
        {
          captures: {
            1: {name: 'keyword.other.declaration.easycrypt'},
            2: {name: 'entity.name.namespace.easycrypt'}
          },
          match:
            "(?<![\\w'])(theory|section|end)[ \\t]+(?!section(?![\\w']))([A-Za-z_][\\w']*)(?![\\w'])"
        },
        {
          captures: {
            1: {name: 'storage.type.program.easycrypt'},
            2: {name: 'entity.name.function.procedure.easycrypt'}
          },
          match: "(?<![\\w'])(proc)[ \\t]+([a-z_][\\w']*)(?![\\w'])"
        }
      ]
    },
    keywords: {
      patterns: [
        {
          match: "(?<![\\w'])(?:admit|admitted)(?![\\w'])",
          name: 'keyword.other.admit.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:proof|qed|realize|abort)(?![\\w'])",
          name: 'keyword.control.proof.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:require|import|export|include|from)(?![\\w'])",
          name: 'keyword.control.import.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:local|global|declare|abstract|axiomatized)(?![\\w'])",
          name: 'storage.modifier.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:axiom|lemma|op|const|pred|inductive|notation|abbrev|type|subtype|module|theory|section|end|clone|exception|instance|hint|with|rename|remove|as|of|goal|array|bind|circuit|bitstring)(?![\\w'])",
          name: 'keyword.other.declaration.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:print|search|locate|prover|timeout|why3|dump|exit|debug|fail|pragma|time|undo)(?![\\w'])",
          name: 'keyword.other.command.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:if|then|else|elif|match|while|for|return|raise|async)(?![\\w'])",
          name: 'keyword.control.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:proc|var|glob)(?![\\w'])",
          name: 'storage.type.program.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:res|Top|Self)(?![\\w'])",
          name: 'variable.language.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:forall|exists|fun|let|in|is)(?![\\w'])",
          name: 'keyword.other.logic.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:equiv|hoare|ehoare|phoare|islossless|Pr)(?![\\w'])",
          name: 'keyword.other.judgement.easycrypt'
        },
        {
          match: "(?<![\\w'])(?:try|first|last|do|expect|extens)(?![\\w'])",
          name: 'keyword.control.tactical.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:by|done|exact|assumption|smt|coq|check|edit|fix|reflexivity|solve)(?![\\w'])",
          name: 'keyword.control.tactic.closing.easycrypt'
        },
        {
          match:
            "(?<![\\w'])(?:algebra|alias|apply|auto|beta|byehoare|byequiv|byphoare|bypr|byupto|call|case|cbv|cfold|change|clear|congr|conseq|delta|eager|ecall|elim|eta|exfalso|exlim|fel|field|fieldeq|fission|fusion|gen|have|idassign|idtac|inline|interleave|iota|kill|left|logic|modpath|move|outline|pose|pr_bounded|progress|rcondf|rcondt|replace|rewrite|right|ring|ringeq|rnd|rndsem|rwnormal|seq|sim|simplify|skip|sp|split|splitwhile|subst|suff|swap|symmetry|transitivity|trivial|unroll|weakmem|wlog|wp|zeta)(?![\\w'])",
          name: 'support.function.tactic.easycrypt'
        }
      ]
    },
    memories: {
      match: "&(?:[a-z][\\w']*|_[\\w']+|[0-9]+)(?![\\w'])",
      name: 'variable.other.memory.easycrypt'
    },
    'module-names': {
      match: "(?<![\\w'])[A-Z][\\w']*",
      name: 'entity.name.type.module.easycrypt'
    },
    numbers: {
      patterns: [
        {
          match: "(?<![\\w'])0x[0-9A-Fa-f]+(?![\\w'])",
          name: 'constant.numeric.hex.easycrypt'
        },
        {
          match: "(?<![\\w'])[0-9]+\\.[0-9]+(?![\\w'])",
          name: 'constant.numeric.decimal.easycrypt'
        },
        {
          match: "(?<![\\w'])[0-9]+(?![\\w'])",
          name: 'constant.numeric.integer.easycrypt'
        }
      ]
    },
    operators: {
      patterns: [
        {
          match: '`[=<>+\\-*/\\\\%&^|:#$]+`',
          name: 'keyword.operator.easycrypt'
        },
        {match: "\\\\[A-Za-z0-9_']+", name: 'keyword.operator.named.easycrypt'},
        {
          match: '[=<>+\\-*/\\\\%&^|:#$~!@?]+',
          name: 'keyword.operator.easycrypt'
        }
      ]
    },
    punctuation: {
      patterns: [
        {match: '\\{0,1\\}', name: 'constant.language.dbool.easycrypt'},
        {match: '\\{\\|?', name: 'punctuation.section.braces.begin.easycrypt'},
        {match: '\\|?\\}', name: 'punctuation.section.braces.end.easycrypt'},
        {
          match: '\\.?\\[',
          name: 'punctuation.section.brackets.begin.easycrypt'
        },
        {match: '\\]', name: 'punctuation.section.brackets.end.easycrypt'},
        {match: '\\(', name: 'punctuation.section.parens.begin.easycrypt'},
        {match: '\\)', name: 'punctuation.section.parens.end.easycrypt'},
        {match: '\\.\\.', name: 'keyword.operator.range.easycrypt'},
        {
          match: '\\.(?=[ \\t\\r\\n]|$)',
          name: 'punctuation.terminator.easycrypt'
        },
        {match: '[,;]', name: 'punctuation.separator.easycrypt'}
      ]
    },
    require: {
      captures: {
        1: {name: 'keyword.control.import.easycrypt'},
        2: {name: 'entity.name.namespace.easycrypt'},
        3: {name: 'keyword.control.import.easycrypt'},
        4: {name: 'keyword.control.import.easycrypt'}
      },
      match:
        "(?<![\\w'])(?:(from)[ \\t]+([A-Za-z_][\\w']*)[ \\t]+)?(require)(?:[ \\t]+(import|export))?(?![\\w'])",
      name: 'meta.require.easycrypt'
    },
    strings: {
      begin: '"',
      beginCaptures: {
        0: {name: 'punctuation.definition.string.begin.easycrypt'}
      },
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.easycrypt'}},
      name: 'string.quoted.double.easycrypt',
      patterns: [{match: '\\\\.', name: 'constant.character.escape.easycrypt'}]
    },
    'type-variables': {
      match: "(?<![\\w'])'(?:[a-z][\\w']*|_[\\w']+)",
      name: 'variable.parameter.type.easycrypt'
    }
  },
  scopeName: 'source.easycrypt'
}

export default grammar
