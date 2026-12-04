// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/lsfusion/lsfusion-grammar>
// and licensed `apache-2.0`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: ['lsfusion', 'lsf'],
  patterns: [
    {include: '#comments'},
    {include: '#code-literal'},
    {include: '#raw-strings'},
    {include: '#string'},
    {include: '#module-header'},
    {include: '#declarations'},
    {include: '#meta-usage'},
    {include: '#constants'},
    {include: '#types'},
    {include: '#keywords'},
    {include: '#literals'},
    {include: '#operators'}
  ],
  repository: {
    'code-literal': {
      begin: '<\\{',
      beginCaptures: {0: {name: 'punctuation.section.embedded.begin.lsf'}},
      contentName: 'source.java',
      end: '\\}>',
      endCaptures: {0: {name: 'punctuation.section.embedded.end.lsf'}},
      name: 'meta.embedded.block.java.lsf',
      patterns: [{include: 'source.java'}]
    },
    comments: {
      patterns: [
        {
          captures: {1: {name: 'punctuation.definition.comment.lsf'}},
          match: '(//).*$',
          name: 'comment.line.double-slash.lsf'
        },
        {
          begin: '/\\*',
          beginCaptures: {
            0: {name: 'punctuation.definition.comment.begin.lsf'}
          },
          end: '\\*/',
          endCaptures: {0: {name: 'punctuation.definition.comment.end.lsf'}},
          name: 'comment.block.lsf'
        }
      ]
    },
    constants: {
      match: '\\b(?:FALSE|NULL|TFALSE|TRUE|TTRUE)\\b',
      name: 'constant.language.lsf'
    },
    declarations: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.other.lsf'},
            2: {name: 'keyword.other.lsf'},
            3: {name: 'keyword.other.lsf'},
            4: {name: 'entity.name.type.class.lsf'}
          },
          match:
            '^\\s*(?:(EXTEND)\\s+)?(CLASS)\\s+(?:(ABSTRACT|NATIVE)\\s+)?([A-Za-z]\\w*)'
        },
        {
          captures: {
            1: {name: 'keyword.other.lsf'},
            2: {name: 'keyword.other.lsf'},
            3: {name: 'entity.name.type.form.lsf'}
          },
          match:
            '^\\s*(?:(EXTEND)\\s+)?(FORM)\\s+([A-Za-z]\\w*(?:\\.[A-Za-z]\\w*)?)'
        },
        {
          captures: {
            1: {name: 'keyword.other.lsf'},
            2: {name: 'entity.name.function.meta.lsf'}
          },
          match: '^\\s*(META)\\s+([A-Za-z]\\w*)'
        }
      ]
    },
    'interpolation-content': {
      patterns: [
        {
          begin: '\\{',
          end: '\\}',
          patterns: [{include: '#interpolation-content'}]
        },
        {include: '$self'}
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            '\\b(?:BREAK|CASE|CATCH|CONTINUE|DO|ELSE|FINALLY|FOR|IF|RETURN|THEN|TRY|WHEN|WHILE)\\b',
          name: 'keyword.control.lsf'
        },
        {
          match: '\\b(?:AND|NOT|OR|XOR)\\b',
          name: 'keyword.operator.logical.lsf'
        },
        {
          match:
            '\\b(?:ABSTRACT|ACTION|ACTIONS|ACTIVATE|ACTIVE|AFTER|AGGR|ALL|APPEND|APPLY|AS|ASK|ASON|ASYNCUPDATE|ATTACH|ATTR|AUTO|AUTOREFRESH|AUTOSET|AUTOSIZE|BACKGROUND|BCC|BEFORE|BODY|BODYPARAMHEADERS|BODYPARAMNAMES|BODYURL|BOTTOM|BOX|BY|CALENDAR|CANCEL|CANONICALNAME|CC|CENTER|CHANGE|CHANGEABLE|CHANGECLASS|CHANGED|CHANGEKEY|CHANGEMOUSE|CHANGEWYS|CHARSET|CHARWIDTH|CHECK|CHECKED|CLASS|CLASSCHOOSER|CLASSES|CLIENT|CLOSE|COLLAPSE|COLUMN|COLUMNS|COMPLEX|CONCAT|CONFIG|CONFIRM|CONNECTION|CONSTRAINT|CONSTRAINTFILTER|CONTAINER|CONTAINERH|CONTAINERV|CONTEXTMENU|COOKIES|COOKIESTO|CSV|CUSTOM|CUSTOMS|CYCLES|DATA|DB|DBF|DEFAULT|DEFAULTCOMPARE|DELAY|DELETE|DESC|DESIGN|DIALOG|DISABLE|DISABLEIF|DOC|DOCKED|DOCX|DOWN|DRAW|DRAWROOT|DRILLDOWN|DROP|DROPCHANGED|DROPPED|ECHO|EDIT|EMAIL|EMBEDDED|END|EQUAL|ERROR|ESCAPE|EVAL|EVENTID|EVENTS|EXCEPTLAST|EXCLUSIVE|EXEC|EXPAND|EXPORT|EXTEND|EXTERNAL|EXTID|EXTKEY|EXTNULL|FIELDS|FILTER|FILTERBOX|FILTERCONTROLS|FILTERGROUP|FILTERGROUPS|FILTERS|FIRST|FIXED|FLEX|FLOAT|FOCUSED|FOLDER|FOOTER|FOREGROUND|FORM|FORMEXTID|FORMS|FORMULA|FROM|FULL|GET|GLOBAL|GOAFTER|GRID|GRIDBOX|GROUP|GROUPCHANGE|HALIGN|HEADER|HEADERS|HEADERSTO|HIDE|HIDESCROLLBARS|HIDETITLE|HINT|HINTNOUPDATE|HINTTABLE|HORIZONTAL|HOVER|HTTP|IMAGE|IMPORT|IMPOSSIBLE|IN|INDEX|INDEXED|INFO|INIT|INLINE|INPUT|INTERNAL|IS|ISCLASS|JAVA|JOIN|KEY|KEYPRESS|LAST|LAZY|LEFT|LIKE|LIMIT|LIST|LOCAL|LOCALASYNC|LOG|LOGGABLE|LSF|MANAGESESSION|MAP|MATCH|MATERIALIZED|MAX|MEASURE|MEASURES|MEMO|MENU|MESSAGE|META|MIN|MODULE|MOUSE|MOVE|MS|MULTI|NAGGR|NAME|NAMESPACE|NATIVE|NAVIGATOR|NESTED|NESTEDSESSION|NEW|NEWCONNECTION|NEWEDIT|NEWEXECUTOR|NEWSESSION|NEWSQL|NEWTHREAD|NO|NOCANCEL|NOCHANGE|NOCLASSES|NOCLOSE|NOCOMPLEX|NOCONSTRAINTFILTER|NOCUSTOM|NODEFAULT|NOENCODE|NOESCAPE|NOEXTID|NOFLEX|NOHEADER|NOHINT|NOIMAGE|NOINLINE|NOMANAGESESSION|NONULL|NOPREVIEW|NOREPLACE|NOSELECT|NOSETTINGS|NOSTICKY|NOTABBED|NOWAIT|OBJECT|OBJECTS|OFFSET|OK|ON|OPTIMISTICASYNC|OPTIONS|ORDER|ORDERS|OVERRIDE|PAGESIZE|PANEL|PARAMS|PARENT|PARTITION|PASSWORD|PATCH|PATTERN|PDF|PERIOD|PG|PIVOT|POPUP|POSITION|POST|PREREAD|PREV|PREVIEW|PRINT|PRIORITY|PROPERTIES|PROPERTY|PROPERTYDRAW|PROPORTION|PUT|QUERYCLOSE|QUERYOK|QUICKFILTER|READ|READONLY|READONLYIF|RECALCULATE|RECURSION|REFLECTION|REGEXP|REMOVE|REPLACE|REPORT|REPORTFILES|REPORTS|REQUEST|REQUIRE|RESOLVE|RGB|RIGHT|ROOT|ROUND|ROW|ROWS|RTF|SCHEDULE|SCREENSHOT|SCROLL|SEEK|SELECT|SELECTED|SELECTOR|SERIALIZABLE|SERVER|SET|SETCHANGED|SETDROPPED|SETTINGS|SHEET|SHOW|SHOWDEP|SHOWIF|SHOWREC|SHOWTYPE|SINGLE|SPLITH|SPLITV|SQL|START|STEP|STICKY|STRETCH|STRICT|STRONG|STRUCT|SUBJECT|SUBREPORT|SUCCESS|SUM|TAB|TABBED|TABLE|TAG|TCP|TEXTHALIGN|TEXTVALIGN|THISSESSION|THREADS|TO|TOOLBAR|TOOLBARBOX|TOOLBARLEFT|TOOLBARRIGHT|TOOLBARSYSTEM|TOP|TREE|UDP|UNGROUP|UP|USER|USERFILTER|USERFILTERS|VALIGN|VALUE|VERTICAL|VIEW|VIEWTYPE|WAIT|WARN|WEAK|WHERE|WINDOW|WITHIN|WRITE|XLS|XLSX|YES|YESNO)\\b',
          name: 'keyword.other.lsf'
        }
      ]
    },
    literals: {
      patterns: [
        {match: '###?', name: 'keyword.operator.meta.lsf'},
        {match: '#[0-9a-fA-F]{6}\\b', name: 'constant.other.color.lsf'},
        {
          match: '\\b\\d{4}_\\d\\d_\\d\\d_\\d\\d:\\d\\d(?::\\d\\d)?\\b',
          name: 'constant.numeric.datetime.lsf'
        },
        {
          match: '\\b\\d{4}_\\d\\d_\\d\\d\\b',
          name: 'constant.numeric.date.lsf'
        },
        {
          match: '\\b\\d\\d:\\d\\d(?::\\d\\d)?\\b',
          name: 'constant.numeric.time.lsf'
        },
        {match: '\\b\\d+(?:\\.\\d*[dD]?|[lL])?', name: 'constant.numeric.lsf'},
        {match: '\\$[A-Za-z]\\w*', name: 'variable.parameter.recursive.lsf'}
      ]
    },
    'meta-usage': {
      captures: {
        1: {name: 'punctuation.definition.meta.lsf'},
        2: {name: 'entity.name.function.meta.lsf'}
      },
      match: '(@)([A-Za-z]\\w*(?:\\.[A-Za-z]\\w*)?)'
    },
    'module-header': {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.other.lsf'},
            2: {name: 'entity.name.type.module.lsf'}
          },
          match: '\\b(MODULE)\\s+([A-Za-z]\\w*)'
        },
        {
          captures: {
            1: {name: 'keyword.other.lsf'},
            2: {name: 'entity.name.namespace.lsf'}
          },
          match: '\\b(NAMESPACE)\\s+([A-Za-z]\\w*)'
        },
        {
          begin: '\\b(REQUIRE)\\b',
          beginCaptures: {1: {name: 'keyword.other.lsf'}},
          end: ';',
          patterns: [
            {include: '#comments'},
            {match: '[A-Za-z]\\w*', name: 'entity.name.type.module.lsf'}
          ]
        }
      ]
    },
    operators: {
      match: '<-|=>|==|!=|<=|>=|\\(\\+\\)|\\(-\\)|[-+*/=<>]',
      name: 'keyword.operator.lsf'
    },
    'raw-strings': {
      patterns: [
        {
          begin: "(?<![\\w'])[rR]([^\\w\\s'+*,=<>()\\[\\]{}#])'",
          beginCaptures: {0: {name: 'punctuation.definition.string.begin.lsf'}},
          end: "'\\1",
          endCaptures: {0: {name: 'punctuation.definition.string.end.lsf'}},
          name: 'string.quoted.other.raw.lsf'
        },
        {
          begin: "(?<![\\w'])[rR]'",
          beginCaptures: {0: {name: 'punctuation.definition.string.begin.lsf'}},
          end: "'",
          endCaptures: {0: {name: 'punctuation.definition.string.end.lsf'}},
          name: 'string.quoted.other.raw.lsf'
        }
      ]
    },
    string: {
      begin: "'",
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.lsf'}},
      end: "'",
      endCaptures: {0: {name: 'punctuation.definition.string.end.lsf'}},
      name: 'string.quoted.single.lsf',
      patterns: [
        {match: '\\\\.', name: 'constant.character.escape.lsf'},
        {
          begin: '\\$\\{',
          beginCaptures: {
            0: {name: 'punctuation.section.interpolation.begin.lsf'}
          },
          contentName: 'source.lsf.embedded',
          end: '\\}',
          endCaptures: {0: {name: 'punctuation.section.interpolation.end.lsf'}},
          name: 'meta.interpolation.lsf',
          patterns: [{include: '#interpolation-content'}]
        },
        {match: '\\$[IRM]\\{[^{}]*\\}', name: 'variable.other.inline.lsf'},
        {match: '\\{[^{}]*\\}', name: 'variable.other.localization.lsf'}
      ]
    },
    types: {
      match:
        '\\b(?:BOOLEAN|BPISTRING|BPSTRING|COLOR|CSVFILE|CSVLINK|DATE|DATETIME|DBFFILE|DBFLINK|DOUBLE|EXCELFILE|EXCELLINK|FILE|HTML|HTMLFILE|HTMLLINK|HTMLTEXT|IMAGEFILE|IMAGELINK|INTEGER|INTERVAL|ISTRING|JSON|JSONFILE|JSONLINK|JSONTEXT|LINK|LONG|NAMEDFILE|NUMERIC|PDFFILE|PDFLINK|RAWFILE|RAWLINK|RICHTEXT|STRING|TABLEFILE|TABLELINK|TBOOLEAN|TEXT|TEXTFILE|TEXTLINK|TIME|TSQUERY|TSVECTOR|VIDEOFILE|VIDEOLINK|WORDFILE|WORDLINK|XML|XMLFILE|XMLLINK|YEAR|ZDATETIME)\\b',
      name: 'storage.type.lsf'
    }
  },
  scopeName: 'source.lsf'
}

export default grammar
