/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: [],
  patterns: [{include: '#markup'}],
  repository: {
    braces: {
      patterns: [
        {
          begin: '(?<!\\\\){',
          end: '(?<!\\\\)\\}',
          patterns: [{include: '#braces'}]
        }
      ]
    },
    lighttable: {
      patterns: [
        {include: '#markup'},
        {
          match: '\\||(\\-\\-\\-+)|(:\\-\\-\\-+:)|(:\\-\\-+)|(\\-\\-+:)',
          name: 'punctuation.definition.list.begin.markdown.tableheader.tablechars.ocamldoc'
        }
      ]
    },
    lists: {
      patterns: [
        {
          begin: '((?<!\\\\){(\\-|li)[[:space:]])',
          beginCaptures: {
            1: {name: 'punctuation.definition.list.begin.markdown.ocamldoc'}
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {name: 'punctuation.definition.list.begin.markdown.ocamldoc'}
          },
          patterns: [{include: '#markup'}]
        }
      ]
    },
    markup: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.doc-tag.ocamldoc'},
            2: {
              name: 'markup.inline.raw.ocamldoc source.embedded.ocamldoc constant.language.capital-identifier.ocaml'
            }
          },
          match: '(@raises?)[[:space:]]+([^[:space:]]+)'
        },
        {
          captures: {
            1: {name: 'keyword.doc-tag.ocamldoc'},
            2: {name: 'markup.inline.raw.ocamldoc source.embedded.ocamldoc'}
          },
          match: '(@param)[[:space:]]+([^[:space:]]+)'
        },
        {
          captures: {
            1: {name: 'keyword.doc-tag.ocamldoc'},
            2: {name: 'markup.underline.link.ocamldoc meta.link.ocamldoc'}
          },
          match: '(@see)[[:space:]]+(<.*?>|".*?"|\'.*?\')'
        },
        {match: '@[[:lower:]]+', name: 'keyword.doc-tag.ocamldoc'},
        {
          begin: '(?<!\\\\)\\[',
          contentName: 'source.embedded.ocamldoc',
          end: '(?<!\\\\)\\]',
          name: 'markup.inline.raw.ocamldoc',
          patterns: [{include: 'source.ocaml'}]
        },
        {
          begin: '(?<!\\\\)\\{(@ocaml([[:space:]].*?)?)?\\[',
          contentName: 'source.embedded.ocamldoc',
          end: '(?<!\\\\)\\]\\}',
          name: 'markup.inline.raw.ocamldoc',
          patterns: [{include: 'source.ocaml'}]
        },
        {
          begin: '(?<!\\\\)\\{@.+?\\[',
          contentName: 'source.embedded.odoc',
          end: '(?<!\\\\)\\]\\}',
          name: 'markup.inline.raw.odoc'
        },
        {
          begin:
            '(?<!\\\\)\\{!((modules?|modtype|module-type|class|classtype|class-type|val|value|type|exception|exn|attribute|method|section|const|recfield|field|extension|extension-decl|instance-variable|label|page):)?',
          contentName: 'source.embedded.ocamldoc',
          end: '(?<!\\\\)\\}',
          name: 'markup.inline.raw.ocamldoc',
          patterns: [{include: 'source.ocaml'}]
        },
        {
          begin:
            '(?<!\\\\)\\{(\\{!((module|modtype|module-type|class|classtype|class-type|val|value|type|exception|exn|attribute|method|section|const|recfield|field|extension|extension-decl|instance-variable|label|page):)?)',
          beginCaptures: {1: {name: 'markup.inline.raw.ocamldoc'}},
          contentName: 'markup.inline.raw.ocamldoc source.embedded.ocamldoc',
          end: '(\\}).*?(?<!\\\\)\\}',
          endCaptures: {1: {name: 'markup.inline.raw.ocamldoc'}},
          name: 'markup.underline.link.ocamldoc meta.link.ocamldoc',
          patterns: [{include: 'source.ocaml'}]
        },
        {
          begin: '(?<!\\\\){[[:digit:]]+(:[^[:space:]]*)?[[:space:]]',
          beginCaptures: {1: {name: 'meta.link.label.ocamldoc'}},
          end: '(?<!\\\\)}',
          name: 'markup.heading.ocamldoc',
          patterns: [{include: '#markup'}]
        },
        {
          begin: '(?<!\\\\){b[[:space:]]',
          end: '(?<!\\\\)}',
          name: 'markup.bold.ocamldoc',
          patterns: [{include: '#markup'}]
        },
        {
          begin: '(?<!\\\\){(i|e)[[:space:]]',
          end: '(?<!\\\\)}',
          name: 'markup.italic.ocamldoc',
          patterns: [{include: '#markup'}]
        },
        {
          begin: '(?<!\\\\){v[[:space:]]',
          end: '\\bv}',
          name: 'markup.inline.raw.ocamldoc'
        },
        {
          begin: '(?<!\\\\){(\\^|\\_)[[:space:]]',
          end: '(?<!\\\\)}',
          name: 'markup.exponent.ocamldoc',
          patterns: [{include: '#markup'}]
        },
        {
          begin: '(?<!\\\\){m[[:space:]]',
          end: '(?<!\\\\)\\}',
          name: 'support.class.math.odoc markup.math.inline.odoc meta.math.inline.odoc',
          patterns: [{include: '#braces'}]
        },
        {
          begin: '(?<!\\\\){math[[:space:]]',
          end: '(?<!\\\\)\\}',
          name: 'support.class.math.odoc markup.math.block.odoc meta.math.block.odoc',
          patterns: [{include: '#braces'}]
        },
        {
          match: '^[[:space:]]*(\\-|\\+)',
          name: 'punctuation.definition.list.begin.markdown.ocamldoc'
        },
        {
          begin: '((?<!\\\\){(ul|ol)[[:space:]])',
          beginCaptures: {
            1: {name: 'punctuation.definition.list.begin.markdown.ocamldoc'}
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {name: 'punctuation.definition.list.begin.markdown.ocamldoc'}
          },
          patterns: [{include: '#lists'}]
        },
        {
          begin: '((?<!\\\\){table[[:space:]])',
          beginCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.ocamldoc'
            }
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.ocamldoc'
            }
          },
          patterns: [{include: '#table'}]
        },
        {
          begin: '((?<!\\\\){t[[:space:]])',
          beginCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.light.ocamldoc'
            }
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.light.ocamldoc'
            }
          },
          patterns: [{include: '#lighttable'}]
        },
        {
          begin: '(?<!\\\\){({:.*?})',
          beginCaptures: {
            1: {name: 'string.other.link.title.markdown.ocamldoc'}
          },
          end: '(?<!\\\\)\\}',
          name: 'markup.underline.link.ocamldoc meta.link.ocamldoc',
          patterns: [{include: '#markup'}]
        },
        {
          captures: {1: {name: 'string.other.link.title.markdown.ocamldoc'}},
          match: '(?<!\\\\)({:.*?})'
        },
        {
          begin: '(?<!\\\\){\\%([[:space:]]|latex:)',
          end: '\\%}',
          name: 'markup.inline.raw.ocamldoc',
          patterns: [{include: 'text.tex.latex'}]
        },
        {
          begin: '(?<!\\\\){\\%html:',
          end: '\\%}',
          name: 'markup.inline.raw.ocamldoc',
          patterns: [{include: 'text.html.basic'}]
        }
      ]
    },
    table: {
      patterns: [
        {
          begin: '((?<!\\\\){tr[[:space:]])',
          beginCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.row.ocamldoc'
            }
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.row.ocamldoc'
            }
          },
          patterns: [{include: '#tablerow'}]
        }
      ]
    },
    tablerow: {
      patterns: [
        {
          begin: '((?<!\\\\){td[[:space:]])',
          beginCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.cell.ocamldoc'
            }
          },
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.table.cell.ocamldoc'
            }
          },
          patterns: [{include: '#markup'}]
        },
        {
          begin: '((?<!\\\\){th[[:space:]])',
          beginCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.tableheader.ocamldoc'
            }
          },
          contentName: 'markup.bold.tableheader.ocamldoc',
          end: '((?<!\\\\)})',
          endCaptures: {
            1: {
              name: 'punctuation.definition.list.begin.markdown.tableheader.ocamldoc'
            }
          },
          patterns: [{include: '#markup'}]
        }
      ]
    }
  },
  scopeName: 'source.ocaml.ocamldoc'
}

export default grammar
