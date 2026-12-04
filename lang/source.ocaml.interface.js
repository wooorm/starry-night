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
  dependencies: ['source.ocaml'],
  extensions: [],
  names: [],
  patterns: [
    {include: 'source.ocaml#directives'},
    {include: 'source.ocaml#comments'},
    {include: 'source.ocaml#attributes'},
    {include: 'source.ocaml#extensions'},
    {include: '#bindings'},
    {include: 'source.ocaml#operators'},
    {include: '#keywords'},
    {include: 'source.ocaml#types'},
    {include: 'source.ocaml#identifiers'}
  ],
  repository: {
    bindings: {
      patterns: [
        {
          match: "\\?([[:lower:]_][[:word:]']*)?",
          name: 'variable.parameter.optional.ocaml'
        },
        {
          match: "~([[:lower:]_][[:word:]']*)?",
          name: 'variable.parameter.labeled.ocaml'
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {patterns: [{include: '$base'}]},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(type)[[:space:]]+(nonrec[[:space:]]+)?(_[[:space:]]+|[+-]?'[[:alpha:]][[:word:]']*[[:space:]]+|\\(.*\\)[[:space:]]+)?([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {patterns: [{include: '$base'}]},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(and)[[:space:]]+(?!(?:module|type|lazy)\\b(?!'))(virtual[[:space:]]+)?(_[[:space:]]+|'[[:alpha:]][[:word:]']*[[:space:]]+|\\(.*\\)[[:space:]]+)?([[:lower:]_][[:word:]']*)(?![[:word:]'])[[:space:]]*(?!,|::|[[:space:]])"
        },
        {
          begin: "\\b(external)[[:space:]]+([[:lower:]_][[:word:]']*)?",
          beginCaptures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'entity.name.function.binding.ocaml'}
          },
          end: '(?<=]|")[[:space:]]*(?:$|(?=]))',
          patterns: [
            {begin: '"', end: '"', name: 'string.quoted.double.ocaml'},
            {include: '$base'}
          ]
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(val)[[:space:]]+(virtual)[[:space:]]+(mutable)[[:space:]]+([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(val|val!)[[:space:]]+(mutable[[:space:]]+)?(virtual[[:space:]]+)?([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(method)[[:space:]]+(virtual)[[:space:]]+(private)[[:space:]]+([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(method|method!)[[:space:]]+(private[[:space:]]+)?(virtual[[:space:]]+)?([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {patterns: [{include: '$base'}]},
            5: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(class)[[:space:]]*([[:space:]]+type)?([[:space:]]+virtual)?[[:space:]]*(\\[.*\\])[[:space:]]*([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'},
            4: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(class)[[:space:]]+(type[[:space:]]+)?(virtual[[:space:]]+)?([[:lower:]_][[:word:]']*)"
        },
        {
          captures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'entity.name.function.binding.ocaml'}
          },
          match:
            "\\b(object)[[:space:]]*\\([[:space:]]*([[:lower:]_][[:word:]']*)"
        },
        {
          begin: '\\b(module)[[:space:]]+(type)[[:space:]]+(of)\\b',
          beginCaptures: {
            1: {name: 'keyword.ocaml'},
            2: {name: 'keyword.ocaml'},
            3: {name: 'keyword.ocaml'}
          },
          end: '(?=val|external|type|exception|class|module|open|include|=)',
          patterns: [{include: 'source.ocaml'}]
        }
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            "\\b(and|as|class|constraint|end|exception|external|functor|in|include|inherit|let[[:space:]]+open|method|module|mutable|nonrec|object|of|open|private|rec|sig|type|val|virtual|with)\\b(?!')",
          name: 'keyword.other.ocaml.interface'
        }
      ]
    }
  },
  scopeName: 'source.ocaml.interface'
}

export default grammar
