// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/JuliaEditorSupport/atom-language-julia>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  dependencies: ['source.julia', 'source.shell'],
  extensions: [],
  names: ['julia-repl'],
  patterns: [
    {
      begin: '^(julia>)',
      beginCaptures: {1: {name: 'entity.name.tag.prompt.julia.console'}},
      end: '^(?!\\s{7})',
      patterns: [{include: 'source.julia'}]
    },
    {
      captures: {
        1: {name: 'punctuation.separator.prompt.shell.julia.console'},
        2: {patterns: [{include: 'source.shell'}]}
      },
      match: '^(shell>) (.+)$'
    },
    {
      captures: {
        1: {name: 'punctuation.separator.prompt.help.julia.console'},
        2: {patterns: [{include: 'source.julia'}]}
      },
      match: '^(help\\?>) (.+)$'
    }
  ],
  scopeName: 'source.julia.console'
}

export default grammar
