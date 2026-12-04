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
  extensions: ['.sysml'],
  names: ['sysml', 'sysmlv2', 'sysml2'],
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
        {begin: '//\\*', end: '\\*/', name: 'comment.block.note.source.sysml'},
        {match: '//.*$', name: 'comment.line.double-slash.source.sysml'},
        {begin: '/\\*', end: '\\*/', name: 'comment.block.source.sysml'}
      ]
    },
    constants: {
      match: '\\b(?:false|null|true)\\b',
      name: 'constant.language.source.sysml'
    },
    'declaration-names': {
      captures: {
        1: {name: 'keyword.declaration.source.sysml'},
        2: {name: 'entity.name.type.source.sysml'}
      },
      match:
        "\\b(alias|def|namespace|package)\\s+([A-Za-z_][A-Za-z0-9_]*|'[^']*')"
    },
    'keywords-contextual': {
      match: '\\b(?:junction|history|shallow|choice|chain|deep|done)\\b',
      name: 'keyword.other.contextual.source.sysml'
    },
    'keywords-control': {
      match:
        '\\b(?:succession|transition|terminate|parallel|exhibit|include|perform|require|satisfy|accept|assert|assign|decide|render|return|after|entry|first|merge|until|while|else|exit|fork|join|loop|send|then|when|for|via|at|do|if|to)\\b',
      name: 'keyword.control.source.sysml'
    },
    'keywords-declaration': {
      match:
        '\\b(?:multiplicity|verification|interaction|requirement|allocation|classifier|connection|constraint|dependency|occurrence|attribute|connector|interface|metaclass|namespace|predicate|rendering|viewpoint|analysis|behavior|datatype|function|language|metadata|binding|comment|concern|feature|package|action|struct|assoc|class|event|state|calc|case|enum|expr|flow|item|part|port|step|type|view|def|doc|rep)\\b',
      name: 'keyword.declaration.source.sysml'
    },
    'keywords-modifier': {
      match:
        '\\b(?:individual|composite|nonunique|protected|timeslice|variation|abstract|constant|snapshot|standard|default|derived|library|ordered|portion|private|variant|member|public|const|inout|all|end|new|out|ref|in)\\b',
      name: 'storage.modifier.source.sysml'
    },
    'keywords-operator': {
      match:
        '\\b(?:defined|hastype|implies|chains|istype|meta|and|not|xor|as|or)\\b',
      name: 'keyword.operator.word.source.sysml'
    },
    'keywords-other': {
      match:
        '\\b(?:stakeholder|objective|allocate|connect|message|subject|assume|expose|filter|locale|verify|about|actor|frame|bind|bool|from|inv|use|by|of)\\b',
      name: 'keyword.other.source.sysml'
    },
    'keywords-relationship': {
      match:
        '\\b(?:specialization|subclassifier|redefinition|conjugation|differences|specializes|conjugates|disjoining|intersects|references|conjugate|featuring|inverting|redefines|disjoint|featured|crosses|inverse|subsets|subtype|import|subset|typing|unions|alias|typed)\\b',
      name: 'keyword.other.relationship.source.sysml'
    },
    numbers: {
      match: '\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b',
      name: 'constant.numeric.source.sysml'
    },
    operators: {
      match: ':>>|::>|:>|=>|->|\\.\\.|\\*\\*|[=+\\-*/<>!&|^~?@]',
      name: 'keyword.operator.source.sysml'
    },
    'qualified-names': {
      match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*::)',
      name: 'entity.name.namespace.source.sysml'
    },
    'quoted-names': {
      begin: "'",
      end: "'",
      name: 'entity.name.quoted.source.sysml',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.source.sysml'}
      ]
    },
    strings: {
      begin: '"',
      end: '"',
      name: 'string.quoted.double.source.sysml',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.source.sysml'}
      ]
    },
    'type-references': {
      captures: {
        1: {name: 'keyword.operator.source.sysml'},
        2: {name: 'entity.name.type.source.sysml'}
      },
      match:
        "(:>>|::>|:>|:)\\s*((?:[A-Za-z_][A-Za-z0-9_]*::)*(?:[A-Za-z_][A-Za-z0-9_]*|'[^']*'))"
    }
  },
  scopeName: 'source.sysml'
}

export default grammar
