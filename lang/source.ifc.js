// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/NepomukWolf/vscode-ifc>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.ifc', '.step', '.stp'],
  names: ['ifc', 'iso-10303-21', 'p21', 'step'],
  patterns: [
    {include: '#comments'},
    {include: '#keywords'},
    {include: '#instance-id'},
    {include: '#entity-name'},
    {include: '#enumeration'},
    {include: '#string'},
    {include: '#number'},
    {include: '#null'},
    {include: '#omitted'}
  ],
  repository: {
    comments: {
      patterns: [{begin: '/\\*', end: '\\*/', name: 'comment.block.ifc'}]
    },
    'entity-name': {
      patterns: [
        {match: '\\b[A-Z][A-Z0-9_]*\\b', name: 'entity.name.class.ifc'}
      ]
    },
    enumeration: {
      patterns: [
        {
          match: '\\.[A-Z][A-Z0-9_]*\\.',
          name: 'constant.language.enumeration.ifc'
        }
      ]
    },
    'instance-id': {
      patterns: [{match: '#[0-9]+', name: 'variable.other.instance.ifc'}]
    },
    keywords: {
      patterns: [
        {
          match: '\\b(ISO-10303-21|END-ISO-10303-21|HEADER|DATA|ENDSEC)\\b',
          name: 'keyword.control.ifc'
        }
      ]
    },
    null: {patterns: [{match: '\\$', name: 'constant.language.null.ifc'}]},
    number: {
      patterns: [
        {
          match: '-?[0-9]+(\\.[0-9]*)?([Ee][+-]?[0-9]+)?',
          name: 'constant.numeric.ifc'
        }
      ]
    },
    omitted: {
      patterns: [{match: '\\*', name: 'constant.language.omitted.ifc'}]
    },
    string: {
      patterns: [
        {
          begin: "'",
          end: "'",
          name: 'string.quoted.single.ifc',
          patterns: [{match: "''", name: 'constant.character.escape.ifc'}]
        }
      ]
    }
  },
  scopeName: 'source.ifc'
}

export default grammar
