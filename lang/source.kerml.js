// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/Open-MBEE/sysml-v2-textmate>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.kerml'],
  names: ['kerml'],
  patterns: [
    {include: '#comments'},
    {include: '#strings'},
    {include: '#quoted-names'},
    {include: '#declaration-names'},
    {include: '#type-references'},
    {include: '#constants'},
    {include: '#keywords-declaration'},
    {include: '#keywords-control'},
    {include: '#keywords-modifier'},
    {include: '#keywords-relationship'},
    {include: '#keywords-operator'},
    {include: '#keywords-other'},
    {include: '#keywords-contextual'},
    {include: '#qualified-names'},
    {include: '#numbers'},
    {include: '#operators'}
  ],
  repository: {
    comments: {
      patterns: [
        {begin: '//\\*', end: '\\*/', name: 'comment.block.note.source.kerml'},
        {match: '//.*$', name: 'comment.line.double-slash.source.kerml'},
        {begin: '/\\*', end: '\\*/', name: 'comment.block.source.kerml'}
      ]
    },
    constants: {
      match: '\\b(?:false|null|true)\\b',
      name: 'constant.language.source.kerml'
    },
    'declaration-names': {
      captures: {
        1: {name: 'keyword.declaration.source.kerml'},
        2: {name: 'entity.name.type.source.kerml'}
      },
      match:
        "\\b(alias|def|namespace|package)\\s+([A-Za-z_][A-Za-z0-9_]*|'[^']*')"
    },
    'keywords-contextual': {
      match: '\\b(?:junction|history|shallow|choice|chain|deep|done|var)\\b',
      name: 'keyword.other.contextual.source.kerml'
    },
    'keywords-control': {
      match:
        '\\b(?:succession|transition|terminate|parallel|exhibit|include|perform|require|satisfy|accept|assert|assign|decide|render|return|after|entry|first|merge|until|while|else|exit|fork|join|loop|send|then|when|for|via|at|do|if|to)\\b',
      name: 'keyword.control.source.kerml'
    },
    'keywords-declaration': {
      match:
        '\\b(?:multiplicity|verification|interaction|requirement|allocation|classifier|connection|constraint|dependency|occurrence|attribute|connector|interface|metaclass|namespace|predicate|rendering|viewpoint|analysis|behavior|datatype|function|language|metadata|binding|comment|concern|feature|package|action|struct|assoc|class|event|state|calc|case|enum|expr|flow|item|part|port|step|type|view|def|doc|rep)\\b',
      name: 'keyword.declaration.source.kerml'
    },
    'keywords-modifier': {
      match:
        '\\b(?:individual|composite|nonunique|protected|timeslice|variation|abstract|constant|snapshot|standard|default|derived|library|ordered|portion|private|variant|member|public|const|inout|all|end|new|out|ref|in)\\b',
      name: 'storage.modifier.source.kerml'
    },
    'keywords-operator': {
      match:
        '\\b(?:defined|hastype|implies|chains|istype|meta|and|not|xor|as|or)\\b',
      name: 'keyword.operator.word.source.kerml'
    },
    'keywords-other': {
      match:
        '\\b(?:stakeholder|objective|allocate|connect|message|subject|assume|expose|filter|locale|verify|about|actor|frame|bind|bool|from|inv|use|by|of)\\b',
      name: 'keyword.other.source.kerml'
    },
    'keywords-relationship': {
      match:
        '\\b(?:specialization|subclassifier|redefinition|conjugation|differences|specializes|conjugates|disjoining|intersects|references|conjugate|featuring|inverting|redefines|disjoint|featured|crosses|inverse|subsets|subtype|import|subset|typing|unions|alias|typed)\\b',
      name: 'keyword.other.relationship.source.kerml'
    },
    numbers: {
      match: '\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b',
      name: 'constant.numeric.source.kerml'
    },
    operators: {
      match: ':>>|::>|:>|=>|->|\\.\\.|\\*\\*|[=+\\-*/<>!&|^~?@]',
      name: 'keyword.operator.source.kerml'
    },
    'qualified-names': {
      match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*::)',
      name: 'entity.name.namespace.source.kerml'
    },
    'quoted-names': {
      begin: "'",
      end: "'",
      name: 'entity.name.quoted.source.kerml',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.source.kerml'}
      ]
    },
    strings: {
      begin: '"',
      end: '"',
      name: 'string.quoted.double.source.kerml',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.source.kerml'}
      ]
    },
    'type-references': {
      captures: {
        1: {name: 'keyword.operator.source.kerml'},
        2: {name: 'entity.name.type.source.kerml'}
      },
      match:
        "(:>>|::>|:>|:)\\s*((?:[A-Za-z_][A-Za-z0-9_]*::)*(?:[A-Za-z_][A-Za-z0-9_]*|'[^']*'))"
    }
  },
  scopeName: 'source.kerml'
}

export default grammar
