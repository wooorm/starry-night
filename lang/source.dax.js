// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/andrjohns/dax-grammar>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.dax'],
  names: ['dax', 'data-analysis-expressions'],
  patterns: [
    {include: '#comment-doc'},
    {include: '#comment-line'},
    {include: '#comment-block'},
    {include: '#literal-datetime'},
    {include: '#string'},
    {include: '#literal-number'},
    {include: '#constant'},
    {include: '#definition-function'},
    {include: '#definition-var'},
    {include: '#definition-mparameter'},
    {include: '#statement-visual-shape'},
    {include: '#statement'},
    {include: '#definition-model'},
    {include: '#operator-word'},
    {include: '#table-constructor'},
    {include: '#function-builtin'},
    {include: '#function-call'},
    {include: '#sort-direction'},
    {include: '#enum-argument'},
    {include: '#table-quoted'},
    {include: '#table-unquoted'},
    {include: '#column'},
    {include: '#xmla-parameter'},
    {include: '#operator'},
    {include: '#punctuation'},
    {include: '#identifier'},
    {include: '#sort-direction'}
  ],
  repository: {
    column: {
      applyEndPatternLast: true,
      begin: '\\[',
      beginCaptures: {0: {name: 'punctuation.definition.column.begin.dax'}},
      end: '\\]',
      endCaptures: {0: {name: 'punctuation.definition.column.end.dax'}},
      name: 'variable.other.column.dax',
      patterns: [{match: '\\]\\]', name: 'constant.character.escape.dax'}]
    },
    'comment-block': {
      begin: '/\\*',
      captures: {0: {name: 'punctuation.definition.comment.dax'}},
      end: '\\*/',
      name: 'comment.block.dax'
    },
    'comment-doc': {
      begin: '(?<!/)///(?!/)',
      beginCaptures: {0: {name: 'punctuation.definition.comment.dax'}},
      end: '$',
      name: 'comment.block.documentation.dax',
      patterns: [
        {
          captures: {
            1: {name: 'storage.type.class.jsdoc'},
            2: {name: 'entity.name.type.instance.jsdoc'},
            3: {name: 'variable.other.jsdoc'}
          },
          match:
            '(@param)\\s*(\\{[^}]*\\})?\\s*(\\[?[\\p{L}_][\\p{L}\\p{N}_]*\\]?)?'
        },
        {match: '@returns?\\b', name: 'storage.type.class.jsdoc'}
      ]
    },
    'comment-line': {
      patterns: [
        {
          begin: '//',
          beginCaptures: {0: {name: 'punctuation.definition.comment.dax'}},
          end: '$',
          name: 'comment.line.double-slash.dax'
        },
        {
          begin: '--',
          beginCaptures: {0: {name: 'punctuation.definition.comment.dax'}},
          end: '$',
          name: 'comment.line.double-dash.dax'
        }
      ]
    },
    constant: {
      captures: {
        1: {name: 'constant.language.dax'},
        2: {name: 'constant.language.dax'}
      },
      match: '(?i)\\b(TRUE|FALSE|BLANK)\\b(\\s*\\(\\s*\\))?'
    },
    'definition-function': {
      begin:
        '(?i)\\b(FUNCTION)\\s+([\\p{L}_][\\p{L}\\p{N}_.]*)\\s*(=)\\s*(\\()',
      beginCaptures: {
        1: {name: 'keyword.control.statement.dax'},
        2: {name: 'entity.name.function.definition.dax'},
        3: {name: 'keyword.operator.assignment.dax'},
        4: {name: 'punctuation.definition.parameters.begin.dax'}
      },
      end: '(\\))\\s*(=>)',
      endCaptures: {
        1: {name: 'punctuation.definition.parameters.end.dax'},
        2: {name: 'keyword.operator.arrow.dax'}
      },
      name: 'meta.function.definition.dax',
      patterns: [
        {include: '#comment-line'},
        {include: '#comment-block'},
        {
          match:
            '(?i)(?<=[:\\s])(ANYVAL|SCALAR|TABLE|ANYREF|CALENDARREF|COLUMNREF|MEASUREREF|TABLEREF)\\b',
          name: 'storage.type.dax'
        },
        {
          match:
            '(?i)\\b(BOOLEAN|DATETIME|DECIMAL|DOUBLE|INT64|NUMERIC|STRING|VARIANT)\\b',
          name: 'storage.type.primitive.dax'
        },
        {match: '(?i)\\b(VAL|EXPR)\\b', name: 'storage.modifier.dax'},
        {
          match: '\\b([\\p{L}_][\\p{L}\\p{N}_]*)\\b(?=\\s*[:,=)])',
          name: 'variable.parameter.dax'
        },
        {match: ':', name: 'punctuation.separator.type.dax'},
        {match: ',', name: 'punctuation.separator.comma.dax'},
        {
          begin: '=',
          beginCaptures: {0: {name: 'keyword.operator.assignment.default.dax'}},
          end: '(?=[,)])',
          patterns: [{include: '#parens'}, {include: '$self'}]
        }
      ]
    },
    'definition-model': {
      patterns: [
        {
          captures: {
            1: {name: 'entity.name.measure.dax'},
            2: {name: 'keyword.operator.assignment.dax'}
          },
          match: '^\\s*(\\[?[^\\[\\]:=\\n]+?\\]?)\\s*(:=)'
        }
      ]
    },
    'definition-mparameter': {
      captures: {
        1: {name: 'keyword.control.statement.dax'},
        2: {name: 'variable.other.declaration.dax'}
      },
      match: '(?i)\\b(MPARAMETER)\\s+([\\p{L}_][\\p{L}\\p{N}_]*)?'
    },
    'definition-var': {
      captures: {
        1: {name: 'keyword.control.statement.dax'},
        2: {name: 'variable.other.declaration.dax'}
      },
      match: '(?i)\\b(VAR)\\s+([\\p{L}_][\\p{L}\\p{N}_]*)'
    },
    'enum-argument': {
      captures: {1: {name: 'constant.language.enum.dax'}},
      match:
        '(?i)\\b((?:ROWPAGES|COLUMNS|ROWS)(?:\\s+(?:ROWPAGES|COLUMNS|ROWS)){0,2}|BLANKS\\s+DEFAULT|BLANKS\\s+FIRST|BLANKS\\s+LAST|ONEWAY_LEFTFILTERSRIGHT|ONEWAY_RIGHTFILTERSLEFT|MINIMALLYESCAPED|PHRASEMATCHING|FUZZYMATCHING|HIGHESTPARENT|ALPHABETICAL|LOWESTPARENT|TEXTMATCHING|ENDALIGNED|EXTENDING|UNESCAPED|ANCHORED|CALENDAR|CURRENCY|DATETIME|EXPLICIT|INFERRED|ROWPAGES|BOOLEAN|COLUMNS|DECIMAL|DEFAULT|ESCAPED|INTEGER|LOGICAL|MEASURE|PRECISE|QUARTER|VARIANT|BLANKS|COLUMN|DOUBLE|MINUTE|ONEWAY|PARENT|SECOND|STRING|DENSE|FIRST|INT64|MONTH|TABLE|BOTH|DESC|FULL|HOUR|LAST|NONE|ROWS|SELF|SKIP|TEXT|WEEK|YEAR|ABS|ASC|DAY|REL)\\b(?=\\s*[,)])'
    },
    'function-builtin': {
      captures: {1: {name: 'support.function.dax'}},
      match:
        '(?i)(?<![\\p{L}\\p{N}_.])(INFO\\.GENERALSEGMENTMAPSEGMENTMETADATASTORAGES|INFO\\.ATTRIBUTEHIERARCHYSTORAGES|INFO\\.DELTATABLEMETADATASTORAGES|INFO\\.STORAGETABLECOLUMNSEGMENTS|INFO\\.RELATIONSHIPINDEXSTORAGES|INFO\\.CALENDARCOLUMNREFERENCES|INFO\\.COLUMNPARTITIONSTORAGES|INFO\\.DATACOVERAGEDEFINITIONS|INFO\\.FORMATSTRINGDEFINITIONS|SAMPLECARTESIANPOINTSBYCOVER|INFO\\.ALTERNATEOFDEFINITIONS|INFO\\.PERSPECTIVEHIERARCHIES|SELECTEDMEASUREFORMATSTRING|INFO\\.DETAILROWSDEFINITIONS|INFO\\.ATTRIBUTEHIERARCHIES|INFO\\.CALENDARCOLUMNGROUPS|INFO\\.RELATEDCOLUMNDETAILS|INFO\\.RELATIONSHIPSTORAGES|INFO\\.USERDEFINEDFUNCTIONS|SAMPLEAXISWITHLOCALMINMAX|APPROXIMATEDISTINCTCOUNT|INFO\\.PARQUETFILESTORAGES|INFO\\.PERSPECTIVEMEASURES|INFO\\.STORAGETABLECOLUMNS|INFO\\.DICTIONARYSTORAGES|INFO\\.EXTENDEDPROPERTIES|INFO\\.LINGUISTICMETADATA|INFO\\.OBJECTTRANSLATIONS|INFO\\.PERSPECTIVECOLUMNS|INFO\\.SEGMENTMAPSTORAGES|INFO\\.VIEW\\.RELATIONSHIPS|INFO\\.CALCULATIONGROUPS|INFO\\.CHANGEDPROPERTIES|INFO\\.COLUMNPERMISSIONS|INFO\\.EXCLUDEDARTIFACTS|INFO\\.HIERARCHYSTORAGES|INFO\\.PARTITIONSTORAGES|INFO\\.PERSPECTIVETABLES|CLOSINGBALANCEQUARTER|INFO\\.CALCULATIONITEMS|INFO\\.TABLEPERMISSIONS|OPENINGBALANCEQUARTER|DISTINCTCOUNTNOBLANK|GROUPCROSSAPPLYTABLE|INFO\\.REFRESHPOLICIES|INFO\\.ROLEMEMBERSHIPS|INFO\\.SEGMENTSTORAGES|NATURALLEFTOUTERJOIN|CLOSINGBALANCEMONTH|CONTAINSSTRINGEXACT|INFO\\.CALCDEPENDENCY|INFO\\.COLUMNSTORAGES|INFO\\.GROUPBYCOLUMNS|INFO\\.STORAGEFOLDERS|OPENINGBALANCEMONTH|ROLLUPADDISSUBTOTAL|SELECTEDMEASURENAME|SUBSTITUTEWITHINDEX|CLOSINGBALANCEWEEK|CLOSINGBALANCEYEAR|FIRSTNONBLANKVALUE|INFO\\.RELATIONSHIPS|INFO\\.STORAGETABLES|INFO\\.TABLESTORAGES|INFO\\.VIEW\\.MEASURES|OPENINGBALANCEWEEK|OPENINGBALANCEYEAR|SAMEPERIODLASTYEAR|ALLSELECTEDREMOVE|INFO\\.CSDLMETADATA|INFO\\.DEPENDENCIES|INFO\\.PERSPECTIVES|INFO\\.STORAGEFILES|INFO\\.VIEW\\.COLUMNS|ISSELECTEDMEASURE|LASTNONBLANKVALUE|USERPRINCIPALNAME|ALLCROSSFILTERED|ALLSELECTEDAPPLY|COLUMNSTATISTICS|INFO\\.ANNOTATIONS|INFO\\.DATASOURCES|INFO\\.EXPRESSIONS|INFO\\.HIERARCHIES|INFO\\.QUERYGROUPS|INFO\\.VIEW\\.TABLES|LOOKUPWITHTOTALS|NATURALINNERJOIN|NATURALJOINUSAGE|ROLLUPISSUBTOTAL|SUMMARIZECOLUMNS|ADDMISSINGITEMS|CONFIDENCE\\.NORM|EXTERNALMEASURE|GROUPCROSSAPPLY|INFO\\.PARTITIONS|INFO\\.PROPERTIES|INFO\\.VARIATIONS|ISCROSSFILTERED|PATHITEMREVERSE|PERCENTILEX\\.EXC|PERCENTILEX\\.INC|PREVIOUSQUARTER|SELECTEDMEASURE|USERELATIONSHIP|CALCULATETABLE|CONTAINSSTRING|EVALUATEANDLOG|GENERATESERIES|INFO\\.CALENDARS|INFO\\.FUNCTIONS|PARALLELPERIOD|PERCENTILE\\.EXC|PERCENTILE\\.INC|STARTOFQUARTER|TEXTSIMILARITY|ALLNOBLANKROW|CHISQ\\.DIST\\.RT|COMBINEVALUES|DATESINPERIOD|DISTINCTCOUNT|FILTERCLUSTER|FIRSTNONBLANK|INFO\\.CATALOGS|INFO\\.CULTURES|INFO\\.MEASURES|MOVINGAVERAGE|PREVIOUSMONTH|REMOVEFILTERS|SELECTCOLUMNS|SELECTEDVALUE|SHADOWCLUSTER|CALENDARAUTO|CHISQ\\.INV\\.RT|CONCATENATEX|CONFIDENCE\\.T|CURRENTGROUP|DATESBETWEEN|ENDOFQUARTER|HASONEFILTER|INFO\\.COLUMNS|KEYWORDMATCH|LASTNONBLANK|PATHCONTAINS|POISSON\\.DIST|PREVIOUSWEEK|PREVIOUSYEAR|RELATEDTABLE|STARTOFMONTH|TEXTCONTAINS|TOPNPERLEVEL|USEROBJECTID|ALLSELECTED|ALWAYSAPPLY|COLLAPSEALL|CONCATENATE|CONTAINSROW|CROSSFILTER|GENERATEALL|HASONEVALUE|INFO\\.LEVELS|INFO\\.TABLES|ISO\\.CEILING|ISONORAFTER|KEEPFILTERS|LOOKUPVALUE|NETWORKDAYS|NEXTQUARTER|NORM\\.S\\.DIST|PARTITIONBY|PREVIOUSDAY|RANDBETWEEN|ROLLUPGROUP|STARTOFWEEK|STARTOFYEAR|USERCULTURE|ADDCOLUMNS|CHISQ\\.DIST|COUNTBLANK|COUPDAYSNC|CUSTOMDATA|DETAILROWS|ENDOFMONTH|EXPON\\.DIST|INFO\\.MODEL|INFO\\.ROLES|ISCURRENCY|ISDATETIME|ISFILTERED|ISSUBTOTAL|NORM\\.S\\.INV|PATHLENGTH|RUNNINGSUM|SUBSTITUTE|TBILLPRICE|TBILLYIELD|ALLEXCEPT|AMORDEGRC|BETA\\.DIST|BITLSHIFT|BITRSHIFT|CALCULATE|CHISQ\\.INV|COUNTROWS|COUPDAYBS|CROSSJOIN|DATATABLE|DATEVALUE|ENDOFWEEK|ENDOFYEAR|EXPANDALL|FIRSTDATE|INFO\\.KPIS|INTERSECT|ISATLEVEL|ISBOOLEAN|ISDECIMAL|ISINSCOPE|ISINTEGER|ISLOGICAL|ISNONTEXT|ISNUMERIC|MDURATION|NEXTMONTH|NONFILTER|NONVISUAL|NORM\\.DIST|ODDFPRICE|ODDFYIELD|ODDLPRICE|ODDLYIELD|PDURATION|PRICEDISC|ROUNDDOWN|ROWNUMBER|SUMMARIZE|T\\.DIST\\.2T|T\\.DIST\\.RT|TIMEVALUE|YIELDDISC|ACCRINTM|AMORLINC|AVERAGEA|AVERAGEX|BETA\\.INV|CALENDAR|COALESCE|COLLAPSE|CONTAINS|COUPDAYS|CUMPRINC|CURRENCY|DATEDIFF|DATESMTD|DATESQTD|DATESWTD|DATESYTD|DISTINCT|DOLLARDE|DOLLARFR|DURATION|EARLIEST|GENERATE|GEOMEANX|IF\\.EAGER|ISDOUBLE|ISNUMBER|ISSTRING|LASTDATE|NEXTWEEK|NEXTYEAR|NORM\\.INV|PATHITEM|PREVIOUS|PRICEMAT|PRODUCTX|QUOTIENT|RECEIVED|STDEVX\\.P|STDEVX\\.S|T\\.INV\\.2T|TOPNSKIP|TOTALMTD|TOTALQTD|TOTALWTD|TOTALYTD|USERNAME|UTCTODAY|YEARFRAC|YIELDMAT|ACCRINT|AVERAGE|CEILING|COMBINA|CONVERT|COUNTAX|COUPNCD|COUPNUM|COUPPCD|CUMIPMT|DATEADD|DEGREES|EARLIER|EOMONTH|FILTERS|GEOMEAN|GROUPBY|IFERROR|INTRATE|ISAFTER|ISBLANK|ISEMPTY|ISERROR|ISINT64|LINESTX|MATCHBY|MEDIANX|NEXTDAY|NOMINAL|ORDERBY|PRODUCT|QUARTER|RADIANS|RANK\\.EQ|RELATED|REPLACE|ROUNDUP|STDEV\\.P|STDEV\\.S|TABLEOF|TBILLEQ|TREATAS|UNICHAR|UNICODE|WEEKDAY|WEEKNUM|BITAND|BITXOR|COMBIN|COUNTA|COUNTX|DIVIDE|EFFECT|EXCEPT|EXPAND|FILTER|FORMAT|IGNORE|ISEVEN|ISTEXT|LINEST|LOOKUP|MEDIAN|MINUTE|MROUND|NAMEOF|OFFSET|PERMUT|ROLLUP|SAMPLE|SEARCH|SECOND|SQRTPI|SWITCH|T\\.DIST|TOJSON|UTCNOW|VALUES|VARX\\.P|VARX\\.S|WINDOW|ACOSH|ACOTH|ASINH|ATANH|BITOR|COUNT|EDATE|ERROR|EXACT|FIRST|FIXED|FLOOR|INDEX|ISODD|ISPMT|LOG10|LOWER|MONTH|POWER|PRICE|RANGE|RANKX|RIGHT|ROUND|T\\.INV|TOCSV|TODAY|TRUNC|UNION|UPPER|VALUE|VAR\\.P|VAR\\.S|YIELD|ACOS|ACOT|ASIN|ATAN|COSH|COTH|DATE|DISC|EVEN|FACT|FIND|HASH|HOUR|IPMT|LAST|LEFT|MAXA|MAXX|MINA|MINX|NEXT|NPER|PATH|PPMT|RAND|RANK|RATE|REPT|SIGN|SINH|SQRT|SUMX|TANH|TIME|TOPN|TRIM|XIRR|XNPV|YEAR|ABS|ALL|AND|COS|COT|DAY|DDB|EXP|GCD|INT|LCM|LEN|LOG|MAX|MID|MIN|MOD|NOT|NOW|ODD|PMT|ROW|RRI|SIN|SLN|SUM|SYD|TAN|VDB|DB|FV|IF|LN|OR|PI|PV)(?![\\p{L}\\p{N}_.])(?=\\s*\\()'
    },
    'function-call': {
      match: '\\b[\\p{L}_][\\p{L}\\p{N}_.]*(?=\\s*\\()',
      name: 'entity.name.function.dax'
    },
    identifier: {
      match: '\\b[\\p{L}_][\\p{L}\\p{N}_]*\\b',
      name: 'variable.other.dax'
    },
    'literal-datetime': {
      captures: {
        1: {name: 'storage.type.datetime.dax'},
        2: {name: 'punctuation.definition.string.begin.dax'},
        3: {name: 'constant.other.datetime.dax'},
        4: {name: 'punctuation.definition.string.end.dax'}
      },
      match: '(?i)\\b(dt)(")([^"]*)(")',
      name: 'meta.literal.datetime.dax'
    },
    'literal-number': {
      match:
        '(?<![\\p{L}\\p{N}_.])(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?(?![\\p{L}\\p{N}_])',
      name: 'constant.numeric.dax'
    },
    operator: {
      patterns: [
        {match: ':=', name: 'keyword.operator.assignment.dax'},
        {match: '=>', name: 'keyword.operator.arrow.dax'},
        {match: '<>|<=|>=|==|=|<|>', name: 'keyword.operator.comparison.dax'},
        {match: '&&|\\|\\|', name: 'keyword.operator.logical.dax'},
        {match: '&', name: 'keyword.operator.concatenation.dax'},
        {match: '[-+*/^]', name: 'keyword.operator.arithmetic.dax'}
      ]
    },
    'operator-word': {
      match: '(?i)\\b(IN|NOT)\\b(?!\\s*\\()',
      name: 'keyword.operator.logical.word.dax'
    },
    parens: {
      begin: '\\(',
      beginCaptures: {0: {name: 'meta.brace.round.begin.dax'}},
      end: '\\)',
      endCaptures: {0: {name: 'meta.brace.round.end.dax'}},
      patterns: [{include: '#parens'}, {include: '$self'}]
    },
    punctuation: {
      patterns: [
        {match: '\\.(?=\\[)', name: 'punctuation.accessor.dax'},
        {match: ',', name: 'punctuation.separator.comma.dax'},
        {match: '\\(', name: 'meta.brace.round.begin.dax'},
        {match: '\\)', name: 'meta.brace.round.end.dax'},
        {match: ':', name: 'punctuation.separator.type.dax'}
      ]
    },
    'sort-direction': {
      match: '(?i)\\b(ASC|DESC)\\b(?=\\s*(?:[,)]|$|BLANKS\\b))',
      name: 'constant.language.enum.dax'
    },
    statement: {
      match:
        '(?i)(?<![\\p{L}\\p{N}_.])(DEFINE|EVALUATE|MEASURE|COLUMN|TABLE|VAR|RETURN|FUNCTION|MPARAMETER|ORDER\\s+BY|START\\s+AT)(?![\\p{L}\\p{N}_.])',
      name: 'keyword.control.statement.dax'
    },
    'statement-visual-shape': {
      patterns: [
        {
          captures: {1: {name: 'keyword.control.statement.visual-shape.dax'}},
          match:
            '(?i)^\\s*(WITH\\s+VISUAL\\s+SHAPE|AXIS\\s+(?:ROWS|COLUMNS)|DENSIFY)\\b'
        },
        {
          begin: '(?i)^\\s*(GROUP)\\b',
          beginCaptures: {
            1: {name: 'keyword.control.statement.visual-shape.dax'}
          },
          end: '$',
          patterns: [
            {
              match: '(?i)\\b(TOTAL)\\b',
              name: 'keyword.control.statement.visual-shape.dax'
            },
            {include: '$self'}
          ]
        }
      ]
    },
    string: {
      applyEndPatternLast: true,
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.dax'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.dax'}},
      name: 'string.quoted.double.dax',
      patterns: [{match: '""', name: 'constant.character.escape.dax'}]
    },
    'table-constructor': {
      begin: '\\{',
      beginCaptures: {
        0: {name: 'punctuation.definition.table-constructor.begin.dax'}
      },
      end: '\\}',
      endCaptures: {
        0: {name: 'punctuation.definition.table-constructor.end.dax'}
      },
      name: 'meta.table-constructor.dax',
      patterns: [{include: '$self'}]
    },
    'table-quoted': {
      applyEndPatternLast: true,
      begin: "'",
      beginCaptures: {0: {name: 'punctuation.definition.table.begin.dax'}},
      end: "'",
      endCaptures: {0: {name: 'punctuation.definition.table.end.dax'}},
      name: 'entity.name.table.dax',
      patterns: [{match: "''", name: 'constant.character.escape.dax'}]
    },
    'table-unquoted': {
      match: '\\b[\\p{L}_][\\p{L}\\p{N}_]*(?=\\s*\\[)',
      name: 'entity.name.table.dax'
    },
    'xmla-parameter': {
      match: '@[\\p{L}_][\\p{L}\\p{N}_]*',
      name: 'variable.parameter.xmla.dax'
    }
  },
  scopeName: 'source.dax'
}

export default grammar
