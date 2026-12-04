/** @type {Record<string, {homepage?: string, license?: string, dependencies?: ReadonlyArray<string>}>} */
export const info = {
  'source.al': {
    homepage: 'https://github.com/microsoft/AL',
    license: 'mit'
  },
  'source.alloy': {
    homepage: 'https://github.com/macekond/Alloy.tmbundle',
    license: 'apache-2.0'
  },
  'source.x86': {
    homepage: 'https://github.com/calculuswhiz/Assembly-Syntax-Definition',
    license: 'mit'
  },
  'source.postscript': {
    homepage: 'https://github.com/Alhadis/Atom-PostScript',
    license: 'isc'
  },
  'source.velocity': {
    homepage: 'https://github.com/animecyc/AtomLanguageVelocity',
    license: 'mit'
  },
  'source.ahk': {
    homepage: 'https://github.com/ahkscript/SublimeAutoHotkey',
    license: 'unlicense'
  },
  'source.bird2': {
    homepage:
      'https://github.com/bird-chinese-community/BIRD-tm-language-grammar',
    license: 'mpl-2.0'
  },
  'source.cuesheet': {
    homepage: 'https://github.com/relikd/CUE-Sheet_sublime',
    license: 'mit'
  },
  'source.clue': {
    homepage: 'https://github.com/ClueLang/Clue-for-VSCode',
    license: 'mit'
  },
  'source.gsc': {
    homepage: 'https://github.com/Jake-NotTheMuss/CoDT7-Sublime',
    license: 'unlicense'
  },
  'source.cfscript': {
    dependencies: ['source.sql'],
    license: 'mit'
  },
  'text.cfml.basic': {
    license: 'mit'
  },
  'text.html.cfm': {
    dependencies: ['source.cfscript', 'text.cfml.basic'],
    license: 'mit'
  },
  'source.cooklang': {
    homepage: 'https://github.com/cooklang/CookVSCode',
    license: 'mit'
  },
  'source.cylc': {
    homepage: 'https://github.com/cylc/Cylc.tmbundle',
    license: 'bsd-3-clause'
  },
  'text.dfy.dafny': {
    homepage: 'https://github.com/DafnyVSCode/Dafny-VSCode',
    license: 'mit'
  },
  'source.dockerfile': {
    homepage: 'https://github.com/asbjornenge/Docker.tmbundle',
    license: 'mit'
  },
  'source.elm': {
    homepage: 'https://github.com/elm-community/Elm.tmLanguage',
    license: 'mit'
  },
  'text.html.ftl': {
    dependencies: ['text.html.basic'],
    license: 'mit'
  },
  'source.genero-4gl': {
    homepage: 'https://github.com/FourjsGenero/GeneroFgl.tmbundle',
    license: 'unlicense'
  },
  'source.genero-per': {
    homepage: 'https://github.com/FourjsGenero/GeneroFgl.tmbundle',
    license: 'unlicense'
  },
  'text.html.handlebars': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/daaain/Handlebars',
    license: 'mit'
  },
  'source.webidl': {
    homepage: 'https://github.com/andik/IDL-Syntax',
    license: 'mit'
  },
  'source.isabelle.root': {
    homepage: 'https://github.com/lsf37/Isabelle.tmbundle',
    license: 'bsd-2-clause'
  },
  'source.isabelle.theory': {
    homepage: 'https://github.com/lsf37/Isabelle.tmbundle',
    license: 'bsd-2-clause'
  },
  'source.j': {
    homepage: 'https://github.com/tikkanz/JSyntax',
    license: 'mit'
  },
  'source.jai': {
    homepage: 'https://github.com/SogoCZE/Jails',
    license: 'mit'
  },
  'text.k': {
    homepage: 'https://github.com/LucianCumpata/K-VSCode',
    license: 'mit'
  },
  'source.lolcode': {
    homepage: 'https://github.com/KrazIvan/LOLCODE-grammar-vscode',
    license: 'mit'
  },
  'source.ligo': {
    homepage: 'https://github.com/pewulfman/Ligo-grammar',
    license: 'mit'
  },
  'source.mligo': {
    homepage: 'https://github.com/pewulfman/Ligo-grammar',
    license: 'mit'
  },
  'source.religo': {
    homepage: 'https://github.com/pewulfman/Ligo-grammar',
    license: 'mit'
  },
  'source.c.linker': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/donno2048/Linker.tmLanguage',
    license: 'mit'
  },
  'source.luau': {
    homepage: 'https://github.com/JohnnyMorganz/Luau.tmLanguage',
    license: 'mit'
  },
  'source.matlab': {
    homepage: 'https://github.com/mathworks/MATLAB-Language-grammar',
    license: 'bsd-2-clause'
  },
  'text.html.pfm': {
    dependencies: ['source.css', 'source.ts'],
    homepage: 'https://github.com/pngwn/MDsveX',
    license: 'mit'
  },
  'source.mql5': {
    license: 'mit'
  },
  'source.python': {
    homepage: 'https://github.com/MagicStack/MagicPython',
    license: 'mit'
  },
  'source.regexp.python': {
    homepage: 'https://github.com/MagicStack/MagicPython',
    license: 'mit'
  },
  'text.python.console': {
    dependencies: ['source.python'],
    homepage: 'https://github.com/MagicStack/MagicPython',
    license: 'mit'
  },
  'text.python.traceback': {
    dependencies: ['source.python'],
    homepage: 'https://github.com/MagicStack/MagicPython',
    license: 'mit'
  },
  'source.modelica': {
    homepage: 'https://github.com/BorisChumichev/modelicaSublimeTextPackage',
    license: 'mit'
  },
  'source.nsis': {
    license: 'apache-2.0'
  },
  'source.nasal': {
    homepage: 'https://github.com/BobDotCom/Nasal.tmbundle',
    license: 'mit'
  },
  'source.nim': {
    homepage: 'https://github.com/nim-lang/NimLime',
    license: 'mit'
  },
  'source.git-revlist': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.json': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.keyvalues': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.redirects': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.solution': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.win32-messages': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'text.git-commit': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'text.robots-txt': {
    homepage: 'https://github.com/Nixinova/NovaGrammars',
    license: 'isc'
  },
  'source.objectscript': {
    dependencies: ['source.objectscript_macros'],
    license: 'mit'
  },
  'source.objectscript_macros': {
    dependencies: ['source.objectscript'],
    license: 'mit'
  },
  'text.html.twig': {
    homepage: 'https://github.com/Anomareh/PHP-Twig.tmbundle',
    license: 'bsd-3-clause'
  },
  'source.pl': {
    homepage: 'https://github.com/WerWolv/PatternLanguage-Grammar',
    license: 'mit'
  },
  'source.pogoscript': {
    license: 'mit'
  },
  'source.powerbuilder': {
    homepage: 'https://github.com/informaticon/PowerBuilder.tmbundle',
    license: 'mit'
  },
  'text.rdoc': {
    license: 'mit'
  },
  'source.racket': {
    license: 'mit'
  },
  'source.smt': {
    license: 'unlicense'
  },
  'source.scaml': {
    dependencies: ['source.scala'],
    homepage: 'https://github.com/scalate/Scalate.tmbundle',
    license: 'apache-2.0'
  },
  'source.scenic': {
    homepage: 'https://github.com/UCSCFormalMethods/Scenic-tmLanguage',
    license: 'mit'
  },
  'text.html.slash': {
    dependencies: ['text.html.basic'],
    license: 'mit'
  },
  'source.stata': {
    homepage: 'https://github.com/pschumm/Stata.tmbundle',
    license: 'mit'
  },
  'source.stylus': {
    license: 'mit'
  },
  'source.coq': {
    license: 'mit'
  },
  'source.httpspec': {
    dependencies: ['source.json'],
    homepage: 'https://github.com/samsalisbury/Sublime-HTTP',
    license: 'mit'
  },
  'file.lasso': {
    license: 'public domain'
  },
  'source.loomscript': {
    license: 'mit'
  },
  'source.modula2': {
    homepage: 'https://github.com/harogaston/Sublime-Modula-2',
    license: 'mit'
  },
  'source.nit': {
    license: 'wtfpl'
  },
  'source.pep8': {
    license: 'wtfpl'
  },
  'source.qml': {
    dependencies: ['source.js'],
    license: 'mit'
  },
  'source.rebol': {
    homepage: 'https://github.com/Oldes/Sublime-REBOL',
    license: 'mit'
  },
  'source.red': {
    homepage: 'https://github.com/Oldes/Sublime-Red',
    license: 'mit'
  },
  'source.sqf': {
    homepage: 'https://github.com/JonBons/Sublime-SQF-Language',
    license: 'apache-2.0'
  },
  'source.bf': {
    homepage: 'https://github.com/Drako/SublimeBrainfuck',
    license: 'mit'
  },
  'source.clarion': {
    homepage: 'https://github.com/fushnisoft/SublimeClarion',
    license: 'mit'
  },
  'source.solidity': {
    homepage: 'https://github.com/davidhq/SublimeEthereum',
    license: 'mit'
  },
  'source.vyper': {
    homepage: 'https://github.com/davidhq/SublimeEthereum',
    license: 'mit'
  },
  'source.yul': {
    homepage: 'https://github.com/davidhq/SublimeEthereum',
    license: 'mit'
  },
  'source.gdb': {
    homepage: 'https://github.com/quarnster/SublimeGDB',
    license: 'zlib'
  },
  'source.papyrus.skyrim': {
    license: 'mit'
  },
  'source.puppet': {
    homepage: 'https://github.com/russCloak/SublimePuppet',
    license: 'mit'
  },
  'source.xtend': {
    license: 'mit'
  },
  'source.css.postcss.sugarss': {
    license: 'mit'
  },
  'source.postcss': {
    license: 'mit'
  },
  'source.systemverilog': {
    homepage: 'https://github.com/TheClams/SystemVerilog',
    license: 'apache-2.0'
  },
  'source.tla': {
    license: 'mit'
  },
  'source.txl': {
    homepage: 'https://github.com/MikeHoffert/Sublime-Text-TXL-syntax',
    license: 'apache-2.0'
  },
  'source.gosu.2': {
    homepage: 'https://github.com/jpcamara/Textmate-Gosu-Bundle',
    license: 'apache-2.0'
  },
  'source.ts': {
    homepage: 'https://github.com/Microsoft/TypeScript-TmLanguage',
    license: 'mit'
  },
  'source.tsx': {
    homepage: 'https://github.com/Microsoft/TypeScript-TmLanguage',
    license: 'mit'
  },
  'source.ur': {
    license: 'mit'
  },
  'source.vbnet': {
    homepage: 'https://github.com/angryant0007/VBDotNetSyntax',
    license: 'apache-2.0'
  },
  'text.bbcode': {
    homepage: 'https://github.com/ModiLogist/VSC-BBCode',
    license: 'mit'
  },
  'source.maple': {
    homepage: 'https://github.com/yu961549745/VSCodeHighlightForMaple',
    license: 'apache-2.0'
  },
  'source.vala': {
    homepage: 'https://github.com/technosophos/Vala-TMBundle',
    license: 'mit'
  },
  'text.adblock': {
    homepage: 'https://github.com/AdguardTeam/VscodeAdblockSyntax',
    license: 'mit'
  },
  'source.whiley': {
    homepage: 'https://github.com/Whiley/WhileySyntaxBundle',
    license: 'apache-2.0'
  },
  'source.x10': {
    license: 'apache-2.0'
  },
  'source.xojo': {
    homepage: 'https://github.com/jimmckay/XojoSyntaxTM',
    license: 'apache-2.0'
  },
  'source.zenscript': {
    homepage: 'https://github.com/CraftTweaker/ZenScript-tmLanguage',
    license: 'mit'
  },
  'source.abapcds': {
    homepage: 'https://github.com/FreHu/abap-cds-grammar',
    license: 'unlicense'
  },
  'source.abap': {
    homepage: 'https://github.com/pvl/abap.tmbundle'
  },
  'source.abl': {
    homepage: 'https://github.com/chriscamicas/abl-tmlanguage',
    license: 'mit'
  },
  'source.actionscript.3': {
    dependencies: ['text.html.asdoc', 'text.xml'],
    homepage: 'https://github.com/simongregory/actionscript3-tmbundle',
    license: 'mit'
  },
  'text.html.asdoc': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/simongregory/actionscript3-tmbundle',
    license: 'mit'
  },
  'source.ada': {},
  'source.agda': {
    homepage: 'https://github.com/agda/agda-github-syntax-highlighting',
    license: 'mit'
  },
  'source.aidl': {
    homepage: 'https://github.com/google/aidl-language',
    license: 'apache-2.0'
  },
  'source.aleo': {
    homepage: 'https://github.com/ProvableHQ/aleo-linguist',
    license: 'apache-2.0'
  },
  'source.ampl': {
    homepage: 'https://github.com/ampl/ampl-plugin-official',
    license: 'mit'
  },
  'source.bp': {
    homepage: 'https://github.com/flimberger/android-system-tools',
    license: 'mit'
  },
  'text.xml.ant': {
    dependencies: ['text.xml'],
    license: 'mit'
  },
  'source.antlr': {},
  'source.apex': {
    homepage: 'https://github.com/forcedotcom/apex-tmLanguage',
    license: 'bsd-3-clause'
  },
  'text.html.markdown.source.gfm.apib': {
    dependencies: ['source.js', 'text.html.markdown.source.gfm.mson'],
    homepage: 'https://github.com/apiaryio/api-blueprint-sublime-plugin',
    license: 'mit'
  },
  'text.html.markdown.source.gfm.mson': {
    homepage: 'https://github.com/apiaryio/api-blueprint-sublime-plugin',
    license: 'mit'
  },
  'source.applescript': {},
  'source.ets': {
    dependencies: ['source.ts'],
    homepage: 'https://github.com/ohosvscode/arkTS',
    license: 'mit'
  },
  'text.html.asciidoc': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/zuckschwerdt/asciidoc.tmbundle',
    license: 'mit'
  },
  'source.answersetprogramming': {
    homepage: 'https://github.com/nickswalker/asp-syntax-highlight',
    license: 'mit'
  },
  'source.asp': {},
  'text.html.asp': {
    dependencies: ['source.asp', 'text.html.basic']
  },
  'objdump.x86asm': {
    dependencies: ['source.c', 'source.c++', 'source.x86asm'],
    license: 'mit'
  },
  'source.x86asm': {
    license: 'mit'
  },
  'source.astro': {
    dependencies: ['source.js', 'source.ts', 'source.tsx'],
    homepage: 'https://github.com/withastro/astro',
    license: 'mit'
  },
  'source.editorconfig': {
    homepage: 'https://github.com/sindresorhus/atom-editorconfig',
    license: 'mit'
  },
  'source.firestore': {
    license: 'mit'
  },
  'source.fstar': {
    homepage: 'https://github.com/FStarLang/atom-fstar',
    license: 'apache-2.0'
  },
  'source.clean': {
    license: 'mit'
  },
  'source.haproxy-config': {
    license: 'mit'
  },
  'source.inno': {
    dependencies: ['source.pascal'],
    homepage: 'https://github.com/idleberg/atom-language-innosetup',
    license: 'mit'
  },
  'source.julia': {
    homepage: 'https://github.com/JuliaEditorSupport/atom-language-julia',
    license: 'mit'
  },
  'source.julia.console': {
    dependencies: ['source.julia', 'source.shell'],
    homepage: 'https://github.com/JuliaEditorSupport/atom-language-julia',
    license: 'mit'
  },
  'source.p4': {
    license: 'mit'
  },
  'source.quoting.raku': {
    dependencies: ['source.raku'],
    homepage: 'https://github.com/perl6/atom-language-perl6'
  },
  'source.raku': {
    dependencies: ['source.quoting.raku'],
    homepage: 'https://github.com/perl6/atom-language-perl6'
  },
  'source.purescript': {
    homepage: 'https://github.com/purescript-contrib/atom-language-purescript',
    license: 'mit'
  },
  'source.stan': {
    homepage: 'https://github.com/stan-dev/atom-language-stan',
    license: 'mit'
  },
  'source.miniyaml': {
    homepage: 'https://github.com/OpenRA/atom-miniyaml',
    license: 'mit'
  },
  'source.yaml.salt': {
    homepage: 'https://github.com/saltstack-contrib/atom-salt',
    license: 'mit'
  },
  'text.html.ss': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/gorriecoe/atom-silverstripe',
    license: 'bsd-3-clause'
  },
  'source.ats': {
    license: 'mit'
  },
  'source.avisynth': {
    homepage: 'https://github.com/Purfview/avisynth-textmate',
    license: 'mit'
  },
  'source.avro': {
    homepage: 'https://github.com/Jason3S/avro.tmLanguage',
    license: 'mit'
  },
  'source.awk': {
    license: 'mit'
  },
  'source.b': {
    homepage: 'https://github.com/JJWRoeloffs/b-vscode',
    license: 'mit'
  },
  'source.ballerina': {
    homepage: 'https://github.com/ballerina-platform/ballerina-grammar',
    license: 'apache-2.0'
  },
  'source.bend': {
    homepage: 'https://github.com/gouveags/bend-grammar',
    license: 'mit'
  },
  'source.berry': {
    homepage: 'https://github.com/berry-lang/berry-grammar',
    license: 'mit'
  },
  'source.bicep': {
    homepage: 'https://github.com/azure/bicep',
    license: 'mit'
  },
  'source.csswg': {
    homepage: 'https://github.com/tabatkins/bikeshed',
    license: 'cc0-1.0'
  },
  'source.blitzmax': {},
  'source.blueprint': {
    homepage: 'https://github.com/kaypes/blueprint-grammar',
    license: 'mit'
  },
  'source.boogie': {
    homepage: 'https://github.com/boogie-org/boogie-vscode',
    license: 'mit'
  },
  'source.bqn': {
    homepage: 'https://github.com/razetime/bqn-vscode',
    license: 'mit'
  },
  'text.browserslist': {
    homepage: 'https://github.com/browserslist/browserslist-vscode',
    license: 'mit'
  },
  'source.bru': {
    homepage: 'https://github.com/usebruno/bruno-ide-extensions',
    license: 'mit'
  },
  'source.bst': {
    homepage: 'https://github.com/zyoshoka/bst.tmLanguage',
    license: 'mit'
  },
  'source.c': {
    homepage: 'https://github.com/mikomikotaishi/c.tmbundle'
  },
  'source.c++': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/mikomikotaishi/c.tmbundle'
  },
  'source.cairo': {
    homepage: 'https://github.com/software-mansion-labs/cairo-tm-grammar',
    license: 'apache-2.0'
  },
  'source.cairo0': {
    homepage: 'https://github.com/software-mansion-labs/cairo-tm-grammar',
    license: 'apache-2.0'
  },
  'source.capnp': {},
  'source.carbon': {
    homepage: 'https://github.com/carbon-language/carbon.tmbundle',
    license: 'apache-2.0'
  },
  'source.css.mss': {
    license: 'mit'
  },
  'source.cds': {
    homepage: 'https://github.com/SAP/cds-textmate-grammar',
    license: 'apache-2.0'
  },
  'source.cedar': {
    homepage: 'https://github.com/dekopon-agents/cedar-tm-grammar',
    license: 'apache-2.0'
  },
  'source.ceylon': {
    license: 'apache-2.0'
  },
  'source.chapel': {
    homepage: 'https://github.com/chapel-lang/chapel-tmbundle',
    license: 'apache-2.0'
  },
  'source.circom': {
    homepage: 'https://github.com/iden3/circom-highlighting-vscode',
    license: 'mit'
  },
  'source.clar': {
    homepage: 'https://github.com/hirosystems/clarity.tmbundle',
    license: 'mit'
  },
  'source.peggy': {
    dependencies: ['source.js'],
    homepage: 'https://github.com/peggyjs/code-peggy-language',
    license: 'mit'
  },
  'source.commonlisp': {
    homepage: 'https://github.com/qingpeng9802/common-lisp-tmlanguage',
    license: 'mit'
  },
  'source.compact': {
    homepage: 'https://github.com/LFDT-Minokawa/compact',
    license: 'apache-2.0'
  },
  'text.conllu': {
    license: 'apache-2.0'
  },
  'source.cool': {
    license: 'mit'
  },
  'source.qmake': {},
  'source.cql': {
    homepage: 'https://github.com/Akzestia/cqlTextMate',
    license: 'apache-2.0'
  },
  'text.html.creole': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/Siddley/Creole',
    license: 'mit'
  },
  'text.crontab': {},
  'source.cs': {
    homepage: 'https://github.com/dotnet/csharp-tmLanguage',
    license: 'mit'
  },
  'text.gherkin.feature': {
    homepage: 'https://github.com/cucumber/cucumber-tmbundle',
    license: 'mit'
  },
  'source.cython': {
    dependencies: ['source.regexp.python']
  },
  'source.d': {
    dependencies: ['text.html.javadoc'],
    homepage: 'https://github.com/textmate/d.tmbundle'
  },
  'source.d2': {
    dependencies: ['text.html.markdown.d2'],
    homepage: 'https://github.com/terrastruct/d2-vscode',
    license: 'bsd-3-clause'
  },
  'text.html.markdown.d2': {
    homepage: 'https://github.com/terrastruct/d2-vscode',
    license: 'bsd-3-clause'
  },
  'source.dart': {
    homepage: 'https://github.com/dart-lang/dart-syntax-highlight',
    license: 'bsd-3-clause'
  },
  'source.daslang': {
    homepage: 'https://github.com/moleium/daslang-grammar',
    license: 'mit'
  },
  'source.data-weave': {
    homepage: 'https://github.com/mulesoft-labs/data-weave-tmLanguage',
    license: 'mit'
  },
  'source.dax': {
    homepage: 'https://github.com/andrjohns/dax-grammar',
    license: 'mit'
  },
  'source.denizenscript': {
    homepage: 'https://github.com/DenizenScript/denizenscript-grammar',
    license: 'mit'
  },
  'source.desktop': {},
  'source.dml': {
    homepage: 'https://github.com/intel/device-modeling-language',
    license: 'mpl-2.0'
  },
  'source.diff': {},
  'source.dm': {
    homepage: 'https://github.com/spacestation13/dm-syntax',
    license: 'mit'
  },
  'source.dylan': {},
  'source.earthfile': {
    homepage: 'https://github.com/earthly/earthfile-grammar',
    license: 'mpl-2.0'
  },
  'source.easycrypt': {
    homepage: 'https://github.com/nirapod-labs/easycrypt-vscode',
    license: 'mit'
  },
  'source.c.ec': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/ecere/ec.tmbundle',
    license: 'unlicense'
  },
  'source.ecl': {
    homepage: 'https://github.com/hpcc-systems/ecl-tmLanguage',
    license: 'apache-2.0'
  },
  'text.html.edge': {
    homepage: 'https://github.com/edge-js/edge-vscode',
    license: 'mit'
  },
  'source.edgeql': {
    homepage: 'https://github.com/edgedb/edgedb-editor-plugin',
    license: 'mit'
  },
  'source.eiffel': {},
  'text.html.js': {
    dependencies: ['text.html.basic'],
    license: 'mit'
  },
  'source.elixir': {
    dependencies: ['text.elixir'],
    homepage: 'https://github.com/elixir-lang/elixir-tmbundle',
    license: 'apache-2.0'
  },
  'text.elixir': {
    dependencies: ['source.elixir'],
    homepage: 'https://github.com/elixir-lang/elixir-tmbundle',
    license: 'apache-2.0'
  },
  'text.html.elixir': {
    dependencies: ['text.elixir', 'text.html.basic'],
    homepage: 'https://github.com/elixir-lang/elixir-tmbundle',
    license: 'apache-2.0'
  },
  'source.elvish': {
    homepage: 'https://github.com/elves/elvish',
    license: 'bsd-2-clause'
  },
  'source.elvish-transcript': {
    dependencies: ['source.elvish'],
    homepage: 'https://github.com/elves/elvish',
    license: 'bsd-2-clause'
  },
  'source.factor': {
    license: 'bsd-2-clause'
  },
  'source.fancy': {
    homepage: 'https://github.com/fancy-lang/fancy-tmbundle',
    license: 'bsd-3-clause'
  },
  'source.firrtl': {
    homepage: 'https://github.com/chipsalliance/firrtl-syntax',
    license: 'apache-2.0'
  },
  'source.fish': {
    license: 'mit'
  },
  'source.forth': {},
  'source.fortran': {},
  'source.fortran.modern': {
    dependencies: ['source.fortran']
  },
  'source.fpp': {
    homepage: 'https://github.com/fprime-community/fpp-tools',
    license: 'apache-2.0'
  },
  'source.gap': {
    homepage: 'https://github.com/dhowden/gap-tmbundle'
  },
  'source.gemfile-lock': {
    homepage: 'https://github.com/hmarr/gemfile-lock-tmlanguage',
    license: 'mit'
  },
  'source.gemini': {
    homepage: 'https://github.com/printfn/gemini-vscode',
    license: 'mit'
  },
  'source.po': {},
  'source.gnuplot': {
    license: 'mit'
  },
  'source.go': {
    homepage: 'https://github.com/AlanQuatermain/go-tmbundle',
    license: 'bsd-3-clause'
  },
  'source.gdresource': {
    homepage: 'https://github.com/godotengine/godot-vscode-plugin',
    license: 'mit'
  },
  'source.gdscript': {
    homepage: 'https://github.com/godotengine/godot-vscode-plugin',
    license: 'mit'
  },
  'source.gdshader': {
    homepage: 'https://github.com/godotengine/godot-vscode-plugin',
    license: 'mit'
  },
  'source.goose': {
    homepage: 'https://github.com/aardappel/goose',
    license: 'apache-2.0'
  },
  'source.grace': {
    license: 'mit'
  },
  'source.groovy.gradle': {
    dependencies: ['source.groovy'],
    license: 'apache-2.0'
  },
  'source.erlang': {
    homepage: 'https://github.com/erlang-ls/grammar',
    license: 'apache-2.0'
  },
  'source.graphql': {
    homepage: 'https://github.com/graphql/graphiql',
    license: 'mit'
  },
  'source.dot': {},
  'source.groovy': {},
  'source.hx': {
    homepage: 'https://github.com/vshaxe/haxe-TmLanguage',
    license: 'mit'
  },
  'source.hxml': {
    dependencies: ['source.hx'],
    homepage: 'https://github.com/vshaxe/haxe-TmLanguage',
    license: 'mit'
  },
  'source.hc': {
    license: 'unlicense'
  },
  'source.hoon': {
    homepage: 'https://github.com/pkova/hoon-grammar',
    license: 'mit'
  },
  'source.iCalendar': {
    homepage: 'https://github.com/kimsey0/iCalendar-sublime',
    license: 'mit'
  },
  'source.toit': {
    homepage: 'https://github.com/toitware/ide-tools',
    license: 'mit'
  },
  'source.idl': {
    homepage: 'https://github.com/mgalloy/idl.tmbundle',
    license: 'bsd-3-clause'
  },
  'source.idris': {
    homepage: 'https://github.com/idris-hackers/idris-sublime',
    license: 'mit'
  },
  'source.il': {
    homepage: 'https://github.com/mg0x7BE/il-assembly-grammar',
    license: 'unlicense'
  },
  'source.imba': {
    homepage: 'https://github.com/imba/imba-linguist-grammar',
    license: 'mit'
  },
  'source.ini': {},
  'source.ink': {
    homepage: 'https://github.com/inkle/ink-tmlanguage',
    license: 'mit'
  },
  'source.io': {},
  'source.ioke': {
    license: 'mit'
  },
  'source.fsharp': {
    homepage: 'https://github.com/ionide/ionide-fsgrammar',
    license: 'mit'
  },
  'source.ispc': {
    homepage: 'https://github.com/ispc/ispc.syntax',
    license: 'bsd-3-clause'
  },
  'source.jac': {
    homepage: 'https://github.com/jaseci-labs/jac-vscode',
    license: 'mit'
  },
  'text.jade': {
    dependencies: ['source.js', 'text.html.basic'],
    license: 'mit'
  },
  'source.jasmin': {
    homepage: 'https://github.com/atmarksharp/jasmin-sublime',
    license: 'wtfpl'
  },
  'source.java': {
    homepage: 'https://github.com/textmate/java.tmbundle'
  },
  'source.java-properties': {
    homepage: 'https://github.com/textmate/java.tmbundle'
  },
  'text.html.jsp': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/textmate/java.tmbundle'
  },
  'text.html.javadoc': {},
  'source.js.objj': {
    dependencies: ['source.js']
  },
  'source.jflex': {
    dependencies: ['source.java'],
    homepage: 'https://github.com/jflex-de/jflex.tmbundle',
    license: 'bsd-2-clause'
  },
  'text.html.jte': {
    dependencies: ['source.java', 'text.html.basic'],
    homepage: 'https://github.com/maj2c/jte-template-syntax-highlight',
    license: 'apache-2.0'
  },
  'source.python.kivy': {
    dependencies: ['source.python'],
    homepage: 'https://github.com/p0lygun/kivy-language-grammer',
    license: 'mit'
  },
  'source.koka': {
    homepage: 'https://github.com/koka-community/koka-textmate-grammar',
    license: 'apache-2.0'
  },
  'source.kusto': {
    homepage: 'https://github.com/mmanela/kusto-sublime',
    license: 'apache-2.0'
  },
  'source.4dm': {
    homepage: 'https://github.com/4d/language-4d',
    license: 'mit'
  },
  'source.agc': {
    license: 'isc'
  },
  'source.algol60': {
    homepage: 'https://github.com/PolariTOON/language-algol60',
    license: 'mit'
  },
  'source.apl': {
    homepage: 'https://github.com/Alhadis/language-apl',
    license: 'isc'
  },
  'source.asl': {
    homepage: 'https://github.com/sebadur/language-asl',
    license: 'mit'
  },
  'source.asn': {
    homepage: 'https://github.com/ajlangley/language-asn1',
    license: 'mit'
  },
  'source.basic': {
    homepage: 'https://github.com/telnet23/language-basic',
    license: 'apache-2.0'
  },
  'source.batchfile': {
    homepage: 'https://github.com/mmims/language-batchfile',
    license: 'mit'
  },
  'source.bh': {
    homepage: 'https://github.com/B-Lang-org/language-bh',
    license: 'bsd-3-clause'
  },
  'text.html.php.blade': {
    dependencies: ['text.html.basic'],
    license: 'mit'
  },
  'source.click': {
    license: 'mit'
  },
  'source.clojure': {
    homepage: 'https://github.com/atom/language-clojure',
    license: 'mit'
  },
  'text.html.soy': {
    dependencies: ['text.html.basic'],
    license: 'mit'
  },
  'source.coffee': {
    dependencies: ['source.js', 'source.js.regexp'],
    homepage: 'https://github.com/atom/language-coffee-script',
    license: 'mit'
  },
  'source.litcoffee': {
    dependencies: ['source.coffee', 'text.html.basic'],
    homepage: 'https://github.com/atom/language-coffee-script',
    license: 'mit'
  },
  'source.crystal': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/atom-crystal/language-crystal',
    license: 'mit'
  },
  'text.html.ecr': {
    dependencies: ['source.crystal', 'text.html.basic'],
    homepage: 'https://github.com/atom-crystal/language-crystal',
    license: 'mit'
  },
  'source.csound': {
    homepage: 'https://github.com/nwhetsell/language-csound',
    license: 'mit'
  },
  'source.csound-document': {
    dependencies: ['source.csound', 'text.xml'],
    homepage: 'https://github.com/nwhetsell/language-csound',
    license: 'mit'
  },
  'source.csound-score': {
    dependencies: ['source.csound'],
    homepage: 'https://github.com/nwhetsell/language-csound',
    license: 'mit'
  },
  'source.css': {
    homepage: 'https://github.com/atom/language-css',
    license: 'mit'
  },
  'source.cwl': {
    license: 'mit'
  },
  'source.deb-control': {
    homepage: 'https://github.com/tsbarnes/language-debian',
    license: 'mit'
  },
  'source.dircolors': {
    license: 'mit'
  },
  'source.csv': {
    homepage: 'https://github.com/Alhadis/language-dsv',
    license: 'isc'
  },
  'source.tsv': {
    homepage: 'https://github.com/Alhadis/language-dsv',
    license: 'isc'
  },
  'source.emacs.lisp': {
    homepage: 'https://github.com/Alhadis/language-emacs-lisp',
    license: 'isc'
  },
  'source.yasnippet': {
    dependencies: ['source.emacs.lisp'],
    homepage: 'https://github.com/Alhadis/language-emacs-lisp',
    license: 'isc'
  },
  'text.muse': {
    homepage: 'https://github.com/Alhadis/language-emacs-lisp',
    license: 'isc'
  },
  'text.eml.basic': {
    homepage: 'https://github.com/mariozaizar/language-eml',
    license: 'mit'
  },
  etc: {
    dependencies: ['source.regexp.posix'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'injections.etc': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.2da': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.astylerc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.c.nwscript': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.curlrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.dotenv': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.futhark': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.gitattributes': {
    dependencies: ['etc', 'source.gitignore'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.gitconfig': {
    dependencies: ['etc', 'source.shell'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.gitignore': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.gtkrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.hosts': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.indent-profile': {
    dependencies: ['source.c'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.ini.npmrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.inputrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.m3u': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.m4': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.nanorc': {
    dependencies: ['etc', 'injections.etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.neon': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.odin-ehr': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.opts': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.pkgconf': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.record-jar': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.sfv': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.shellcheckrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.sieve': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.smpl': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.ssh-config': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.star': {
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.stl': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.string-template': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.torrc': {
    dependencies: ['etc', 'source.hosts'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.wgetrc': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'text.checksums': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'text.codeowners': {
    dependencies: ['etc'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'text.html.ecmarkup': {
    dependencies: [
      'etc',
      'source.yaml',
      'text.grammarkdown',
      'text.html.basic'
    ],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'text.xml.svg': {
    dependencies: ['text.xml'],
    homepage: 'https://github.com/Alhadis/language-etc',
    license: 'isc'
  },
  'source.faust': {
    license: 'mit'
  },
  'source.afm': {
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.bdf': {
    dependencies: ['source.xlfd'],
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.figfont': {
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.fontdir': {
    dependencies: ['source.xlfd'],
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.fontforge': {
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.opentype': {
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.xlfd': {
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'text.sfd': {
    dependencies: ['source.fontforge'],
    homepage: 'https://github.com/Alhadis/language-fontforge',
    license: 'isc'
  },
  'source.gf': {
    homepage: 'https://github.com/johnjcamilleri/language-gf',
    license: 'mit'
  },
  'source.gn': {
    homepage: 'https://github.com/devoncarew/language-gn',
    license: 'bsd-3-clause'
  },
  'source.abnf': {
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'source.ebnf': {
    dependencies: ['source.lex.regexp'],
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'source.lark': {
    dependencies: ['source.regexp.python'],
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'source.lex': {
    dependencies: ['source.c++', 'source.jflex', 'source.lex.regexp'],
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'source.lex.regexp': {
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'source.yacc': {
    dependencies: ['source.c++', 'source.java'],
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'text.grammarkdown': {
    homepage: 'https://github.com/Alhadis/language-grammars',
    license: 'isc'
  },
  'text.haml': {
    dependencies: ['source.ruby'],
    license: 'mit'
  },
  'source.cabal': {
    homepage: 'https://github.com/atom-haskell/language-haskell',
    license: 'mit'
  },
  'source.haskell': {
    homepage: 'https://github.com/atom-haskell/language-haskell',
    license: 'mit'
  },
  'text.tex.latex.haskell': {
    dependencies: ['source.haskell', 'text.tex.latex'],
    homepage: 'https://github.com/atom-haskell/language-haskell',
    license: 'mit'
  },
  'source.hocon': {
    homepage: 'https://github.com/jacobwgillespie/language-hocon',
    license: 'mit'
  },
  'source.hql': {
    license: 'mit'
  },
  'text.html.basic': {
    homepage: 'https://github.com/atom/language-html',
    license: 'mit'
  },
  'source.hurl': {
    homepage: 'https://github.com/nikeee/language-hurl',
    license: 'mit'
  },
  'source.igor': {
    homepage: 'https://github.com/byte-physics/language-igor',
    license: 'bsd-3-clause'
  },
  'source.inform7': {
    homepage: 'https://github.com/erkyrath/language-inform7',
    license: 'mit'
  },
  'source.jass': {
    homepage: 'https://github.com/Drake53/language-jass',
    license: 'mit'
  },
  'source.js': {
    dependencies: ['source.js.regexp'],
    homepage: 'https://github.com/atom/language-javascript',
    license: 'mit'
  },
  'source.js.regexp': {
    homepage: 'https://github.com/atom/language-javascript',
    license: 'mit'
  },
  'source.jison': {
    dependencies: ['source.jisonlex', 'source.js'],
    license: 'mit'
  },
  'source.jisonlex': {
    dependencies: ['source.jison', 'source.js'],
    license: 'mit'
  },
  'source.jolie': {
    license: 'mit'
  },
  'source.jq': {
    homepage: 'https://github.com/wader/language-jq',
    license: 'mit'
  },
  'source.jsoniq': {
    homepage: 'https://github.com/wcandillon/language-jsoniq',
    license: 'apache-2.0'
  },
  'source.xq': {
    homepage: 'https://github.com/wcandillon/language-jsoniq',
    license: 'apache-2.0'
  },
  'source.jsonnet': {
    homepage: 'https://github.com/google/language-jsonnet',
    license: 'apache-2.0'
  },
  'source.kakscript': {
    homepage: 'https://github.com/kakoune-editor/language-kak',
    license: 'unlicense'
  },
  'source.kerboscript': {
    homepage: 'https://github.com/KSP-KOS/language-kerboscript',
    license: 'mit'
  },
  'source.kickstart': {
    homepage: 'https://github.com/wgwoods/language-kickstart',
    license: 'mit'
  },
  'source.kotlin': {
    homepage: 'https://github.com/nishtahir/language-kotlin',
    license: 'apache-2.0'
  },
  'source.langium': {
    homepage: 'https://github.com/eclipse-langium/language-langium',
    license: 'mit'
  },
  'source.css.less': {
    dependencies: ['source.css'],
    homepage: 'https://github.com/atom/language-less',
    license: 'mit'
  },
  'source.m68k': {
    license: 'mit'
  },
  'source.m2': {
    homepage: 'https://github.com/Macaulay2/language-macaulay2',
    license: 'mit'
  },
  'source.maxscript': {
    license: 'isc'
  },
  'source.mermaid': {
    dependencies: [
      'source.mermaid.c4c-diagram',
      'source.mermaid.class-diagram',
      'source.mermaid.er-diagram',
      'source.mermaid.flowchart',
      'source.mermaid.gantt',
      'source.mermaid.gitgraph',
      'source.mermaid.mindmap',
      'source.mermaid.pie-chart',
      'source.mermaid.quad-chart',
      'source.mermaid.requirement-diagram',
      'source.mermaid.sankey',
      'source.mermaid.sequence-diagram',
      'source.mermaid.state-diagram',
      'source.mermaid.timeline',
      'source.mermaid.user-journey',
      'source.mermaid.zenuml'
    ],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.c4c-diagram': {
    dependencies: ['source.mermaid', 'source.wsd'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.class-diagram': {
    dependencies: ['source.mermaid', 'source.mermaid.flowchart'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.er-diagram': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.flowchart': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.gantt': {
    dependencies: ['source.mermaid', 'source.mermaid.flowchart'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.gitgraph': {
    dependencies: ['source.json', 'source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.mindmap': {
    dependencies: ['source.mermaid', 'source.mermaid.flowchart'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.pie-chart': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.quad-chart': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.requirement-diagram': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.sankey': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.sequence-diagram': {
    dependencies: ['source.json', 'source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.state-diagram': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.timeline': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.user-journey': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.mermaid.zenuml': {
    dependencies: ['source.mermaid'],
    homepage: 'https://github.com/Alhadis/language-mermaid',
    license: 'isc'
  },
  'source.meson': {
    homepage: 'https://github.com/TingPing/language-meson',
    license: 'apache-2.0'
  },
  'source.msl': {
    homepage: 'https://github.com/gen-angry/language-msl',
    license: 'mit'
  },
  'source.ncl': {
    license: 'mit'
  },
  'source.ninja': {
    license: 'mit'
  },
  'source.nunjucks': {
    license: 'mit'
  },
  'text.html.nunjucks': {
    dependencies: ['source.nunjucks', 'text.html.basic'],
    license: 'mit'
  },
  'source.pan': {
    license: 'mit'
  },
  'source.gerber': {
    homepage: 'https://github.com/Alhadis/language-pcb',
    license: 'isc'
  },
  'source.ltspice.symbol': {
    homepage: 'https://github.com/Alhadis/language-pcb',
    license: 'isc'
  },
  'source.pcb.board': {
    dependencies: ['source.pcb.sexp'],
    homepage: 'https://github.com/Alhadis/language-pcb',
    license: 'isc'
  },
  'source.pcb.schematic': {
    dependencies: ['source.pcb.sexp', 'source.scheme'],
    homepage: 'https://github.com/Alhadis/language-pcb',
    license: 'isc'
  },
  'source.pcb.sexp': {
    homepage: 'https://github.com/Alhadis/language-pcb',
    license: 'isc'
  },
  'source.pov-ray sdl': {
    license: 'mit'
  },
  'source.plist': {
    homepage: 'https://github.com/atom/language-property-list',
    license: 'mit'
  },
  'text.xml.plist': {
    dependencies: ['text.xml'],
    homepage: 'https://github.com/atom/language-property-list',
    license: 'mit'
  },
  'source.arr': {
    homepage: 'https://github.com/samuela/language-pyret',
    license: 'mit'
  },
  'source.qasm': {
    license: 'mit'
  },
  'source.reg': {
    license: 'mit'
  },
  'source.regexp': {
    dependencies: [
      'source.regexp.extended',
      'source.regexp.posix',
      'source.sy'
    ],
    homepage: 'https://github.com/Alhadis/language-regexp',
    license: 'isc'
  },
  'source.regexp.extended': {
    dependencies: ['source.regexp'],
    homepage: 'https://github.com/Alhadis/language-regexp',
    license: 'isc'
  },
  'source.regexp.posix': {
    dependencies: ['source.regexp'],
    homepage: 'https://github.com/Alhadis/language-regexp',
    license: 'isc'
  },
  'source.sy': {
    dependencies: ['source.regexp'],
    homepage: 'https://github.com/Alhadis/language-regexp',
    license: 'isc'
  },
  'source.renpy': {
    dependencies: ['source.regexp.python'],
    homepage: 'https://github.com/williamd1k0/language-renpy',
    license: 'mit'
  },
  'text.restructuredtext': {
    homepage: 'https://github.com/Lukasa/language-restructuredtext',
    license: 'mit'
  },
  'source.ring': {
    license: 'mit'
  },
  'source.armasm': {
    license: 'mit'
  },
  'source.bbcbasic': {
    license: 'mit'
  },
  'source.ditroff': {
    dependencies: ['source.ditroff.desc', 'text.roff'],
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'source.ditroff.desc': {
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'source.gremlin': {
    dependencies: ['text.roff'],
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'source.ideal': {
    dependencies: ['source.pic', 'text.roff'],
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'source.pic': {
    dependencies: ['source.shell', 'text.html.basic', 'text.roff'],
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'text.roff': {
    dependencies: [
      'source.ditroff',
      'source.gremlin',
      'source.ideal',
      'source.pic'
    ],
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'text.runoff': {
    homepage: 'https://github.com/Alhadis/language-roff',
    license: 'isc'
  },
  'source.changelogs.rpm-spec': {
    homepage: 'https://github.com/waveclaw/language-rpm-spec',
    license: 'mit'
  },
  'source.rpm-spec': {
    dependencies: ['source.changelogs.rpm-spec', 'source.shell'],
    homepage: 'https://github.com/waveclaw/language-rpm-spec',
    license: 'mit'
  },
  'text.rtf': {
    homepage: 'https://github.com/nwhetsell/language-rtf',
    license: 'mit'
  },
  'source.ruby': {
    homepage: 'https://github.com/atom/language-ruby',
    license: 'mit'
  },
  'text.html.erb': {
    dependencies: ['source.ruby', 'text.html.basic'],
    homepage: 'https://github.com/atom/language-ruby',
    license: 'mit'
  },
  'source.css.scss': {
    dependencies: ['source.css'],
    homepage: 'https://github.com/atom/language-sass',
    license: 'mit'
  },
  'source.sass': {
    dependencies: ['source.css'],
    homepage: 'https://github.com/atom/language-sass',
    license: 'mit'
  },
  'source.sed': {
    homepage: 'https://github.com/Alhadis/language-sed',
    license: 'isc'
  },
  'source.shell': {
    homepage: 'https://github.com/atom/language-shellscript',
    license: 'mit'
  },
  'text.shell-session': {
    dependencies: ['source.shell'],
    homepage: 'https://github.com/atom/language-shellscript',
    license: 'mit'
  },
  'text.srt': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/Alhadis/language-subtitles',
    license: 'isc'
  },
  'text.vtt': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/Alhadis/language-subtitles',
    license: 'isc'
  },
  'source.supercollider': {
    homepage: 'https://github.com/supercollider/language-supercollider',
    license: 'mit'
  },
  'text.texinfo': {
    homepage: 'https://github.com/Alhadis/language-texinfo',
    license: 'isc'
  },
  'source.8xp': {
    homepage: 'https://github.com/TIny-Hacker/language-ti-basic',
    license: 'bsd-3-clause'
  },
  'source.toc': {
    homepage: 'https://github.com/nebularg/language-toc-wow',
    license: 'unlicense'
  },
  'source.tsql': {
    homepage: 'https://github.com/beau-witter/language-tsql',
    license: 'mit'
  },
  'source.turing': {
    homepage: 'https://github.com/Alhadis/language-turing',
    license: 'isc'
  },
  'source.tl': {
    license: 'mit'
  },
  'source.vim9': {
    homepage: 'https://github.com/DanBradbury/language-vim9',
    license: 'mit'
  },
  'source.vim-snippet': {
    homepage: 'https://github.com/Alhadis/language-viml',
    license: 'mit'
  },
  'source.viml': {
    homepage: 'https://github.com/Alhadis/language-viml',
    license: 'mit'
  },
  'text.vim-help': {
    dependencies: ['source.viml'],
    homepage: 'https://github.com/Alhadis/language-viml',
    license: 'mit'
  },
  'source.wavefront.mtl': {
    homepage: 'https://github.com/Alhadis/language-wavefront',
    license: 'isc'
  },
  'source.wavefront.obj': {
    homepage: 'https://github.com/Alhadis/language-wavefront',
    license: 'isc'
  },
  'source.webassembly': {
    homepage: 'https://github.com/Alhadis/language-webassembly',
    license: 'isc'
  },
  'source.harbour': {
    homepage: 'https://github.com/hernad/atom-language-harbour',
    license: 'mit'
  },
  'config.xcompose': {
    license: 'mit'
  },
  'source.yaml': {
    homepage: 'https://github.com/atom/language-yaml',
    license: 'mit'
  },
  'source.yang': {
    license: 'mit'
  },
  'text.bibtex': {
    homepage: 'https://github.com/textmate/latex.tmbundle'
  },
  'text.tex': {
    dependencies: ['source.r'],
    homepage: 'https://github.com/textmate/latex.tmbundle'
  },
  'text.tex.latex': {
    dependencies: ['text.tex'],
    homepage: 'https://github.com/textmate/latex.tmbundle'
  },
  'source.leo': {
    homepage: 'https://github.com/ProvableHQ/leo-linguist',
    license: 'apache-2.0'
  },
  'source.lilypond': {
    dependencies: ['source.lisp'],
    homepage: 'https://github.com/nwhetsell/linter-lilypond',
    license: 'mit'
  },
  'text.html.liquid': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/Shopify/liquid-tm-grammar',
    license: 'mit'
  },
  'source.lisp': {},
  'source.livescript': {
    homepage: 'https://github.com/sharktide/livescript-vscode',
    license: 'apache-2.0'
  },
  'source.tablegen': {
    homepage: 'https://github.com/nos1dot618/llvm-tablegen-grammar',
    license: 'apache-2.0'
  },
  'source.llvm': {
    homepage: 'https://github.com/whitequark/llvm.tmbundle',
    license: 'mit'
  },
  'source.lobster': {
    homepage: 'https://github.com/inferrna/lobster_ling',
    license: 'apache-2.0'
  },
  'source.logos': {
    dependencies: ['source.c++', 'source.objc'],
    homepage: 'https://github.com/Cykey/Sublime-Logos',
    license: 'mit'
  },
  'source.logtalk': {},
  'source.lsf': {
    homepage: 'https://github.com/lsfusion/lsfusion-grammar',
    license: 'apache-2.0'
  },
  'source.lua': {
    homepage: 'https://github.com/LuaLS/lua.tmbundle',
    license: 'mit'
  },
  'source.lumscript': {
    homepage: 'https://github.com/ErwenL/lumerical-script-language',
    license: 'mit'
  },
  'source.modula-3': {
    homepage: 'https://github.com/newgrammars/m3',
    license: 'bsd-3-clause'
  },
  'source.makefile': {
    dependencies: ['source.shell'],
    homepage: 'https://github.com/textmate/make.tmbundle'
  },
  'text.html.mako': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/marconi/mako-tmbundle',
    license: 'mit'
  },
  'source.mdx': {
    dependencies: ['source.tsx'],
    homepage: 'https://github.com/wooorm/markdown-tm-language',
    license: 'mit'
  },
  'text.md': {
    homepage: 'https://github.com/wooorm/markdown-tm-language',
    license: 'mit'
  },
  'text.marko': {
    dependencies: ['source.ts'],
    homepage: 'https://github.com/marko-js/marko-tmbundle',
    license: 'mit'
  },
  'source.mathematica': {
    homepage: 'https://github.com/shadanan/mathematica-tmbundle',
    license: 'apache-2.0'
  },
  'text.xml.pom': {
    dependencies: ['source.groovy', 'text.xml']
  },
  'text.html.mediawiki': {},
  'source.mercury': {
    license: 'mit'
  },
  'source.metafont': {
    dependencies: ['source.metapost'],
    homepage: 'https://github.com/sigilante/metapost-plugin',
    license: 'mit'
  },
  'source.metapost': {
    homepage: 'https://github.com/sigilante/metapost-plugin',
    license: 'mit'
  },
  'source.metta': {
    license: 'mit'
  },
  'source.ms': {
    homepage: 'https://github.com/ayecue/miniscript-textmate-linguist',
    license: 'mit'
  },
  'source.mint': {
    dependencies: ['source.css', 'source.css.scss', 'source.js'],
    homepage: 'https://github.com/mint-lang/mint-vscode',
    license: 'mit'
  },
  'source.mlir': {
    homepage: 'https://github.com/jpienaar/mlir-grammar',
    license: 'apache-2.0'
  },
  'source.monkey': {
    license: 'mit'
  },
  'source.moonbit': {
    homepage: 'https://github.com/moonbitlang/moonbit-tmLanguage',
    license: 'apache-2.0'
  },
  'source.moonscript': {
    license: 'mit'
  },
  'text.source.mps': {
    homepage: 'https://github.com/sharktide/mps-vscode',
    license: 'apache-2.0'
  },
  'source.nemerle': {},
  'source.nesc': {
    dependencies: ['source.c'],
    license: 'mit'
  },
  'source.nickel': {
    homepage: 'https://github.com/tweag/nickel',
    license: 'mit'
  },
  'source.nix': {
    homepage: 'https://github.com/sambacha/nix-linguist',
    license: 'mit'
  },
  'source.nushell': {
    homepage: 'https://github.com/hustcer/nu-grammar',
    license: 'mit'
  },
  'source.nu': {
    license: 'apache-2.0'
  },
  'source.objc': {
    dependencies: ['source.c', 'source.objc.platform']
  },
  'source.objc++': {
    dependencies: ['source.c++', 'source.objc']
  },
  'source.objc.platform': {},
  'source.msg': {
    homepage: 'https://github.com/omnetpp/omnetpp-textmate-msg',
    license: 'mit'
  },
  'source.ned': {
    homepage: 'https://github.com/omnetpp/omnetpp-textmate-ned',
    license: 'mit'
  },
  'source.ooc': {
    license: 'bsd-2-clause'
  },
  'source.opa': {
    homepage: 'https://github.com/mads379/opa.tmbundle',
    license: 'mit'
  },
  'source.scad': {
    homepage: 'https://github.com/tbuser/openscad.tmbundle',
    license: 'mit'
  },
  'source.overpassql': {
    homepage: 'https://github.com/nickswalker/overpassql-tmlanguage',
    license: 'mpl-2.0'
  },
  'source.opy': {
    homepage: 'https://github.com/Zezombye/overpy-grammar',
    license: 'mit'
  },
  'source.oz': {
    license: 'mit'
  },
  'source.pact': {
    homepage: 'https://github.com/kadena-io/pact-atom',
    license: 'bsd-3-clause'
  },
  'source.parrot.pir': {},
  'source.pascal': {},
  'source.pawn': {
    license: 'mit'
  },
  'source.perl': {
    homepage: 'https://github.com/textmate/perl.tmbundle'
  },
  'text.html.smarty': {
    dependencies: ['text.html.basic']
  },
  'text.html.php': {
    dependencies: ['text.html.basic']
  },
  'source.pig_latin': {
    license: 'mit'
  },
  'source.pike': {
    license: 'unlicense'
  },
  'source.pkl': {
    homepage: 'https://github.com/apple/pkl.tmbundle',
    license: 'apache-2.0'
  },
  'source.cj': {
    homepage: 'https://github.com/Zxilly/playground-cj',
    license: 'apache-2.0'
  },
  'source.polar': {
    homepage: 'https://github.com/osohq/polar-grammar',
    license: 'apache-2.0'
  },
  'source.portugol': {
    homepage: 'https://github.com/luisgbr1el/portugol-grammar',
    license: 'mit'
  },
  'source.powerquery': {
    homepage: 'https://github.com/microsoft/powerquery-language',
    license: 'mit'
  },
  'source.powershell': {
    homepage: 'https://github.com/PowerShell/EditorSyntax',
    license: 'mit'
  },
  'source.praat': {
    homepage: 'https://github.com/orhunulusahin/praatvscode',
    license: 'mit'
  },
  'source.textgrid': {
    homepage: 'https://github.com/orhunulusahin/praatvscode',
    license: 'mit'
  },
  'source.processing': {},
  'text.html.django': {
    dependencies: ['text.html.basic']
  },
  'source.qsharp': {
    homepage: 'https://github.com/microsoft/qsharp',
    license: 'mit'
  },
  'source.quake': {
    license: 'bsd-3-clause'
  },
  'source.quakec': {
    homepage: 'https://github.com/4LT/quakec-syntax',
    license: 'mit'
  },
  'source.quint': {
    homepage: 'https://github.com/informalsystems/quint-grammars',
    license: 'mit'
  },
  'source.r': {},
  'source.rascal': {
    homepage: 'https://github.com/usethesource/rascal-syntax-highlighting',
    license: 'bsd-2-clause'
  },
  'source.rascript': {
    homepage: 'https://github.com/joshraphael/rascript-syntax',
    license: 'mit'
  },
  'text.html.cshtml': {
    dependencies: ['source.cs', 'text.html.basic'],
    homepage: 'https://github.com/github-linguist/razor-plus',
    license: 'mit'
  },
  'source.redscript': {
    homepage: 'https://github.com/jackhumbert/redscript-syntax-highlighting',
    license: 'mit'
  },
  'source.rescript': {
    homepage: 'https://github.com/rescript-lang/rescript-vscode',
    license: 'mit'
  },
  'source.rez': {
    homepage: 'https://github.com/textmate/rez.tmbundle'
  },
  'text.html.riot': {
    dependencies: ['source.js'],
    homepage: 'https://github.com/riot/syntax-highlight',
    license: 'mit'
  },
  'source.roc': {
    homepage: 'https://github.com/roc-lang/roc-vscode',
    license: 'mit'
  },
  'source.rosmsg': {
    homepage: 'https://github.com/jtbandes/ros-tmlanguage',
    license: 'mit'
  },
  'source.rust': {
    homepage: 'https://github.com/dustypomerleau/rust-syntax',
    license: 'mit'
  },
  'source.vhdl': {
    homepage: 'https://github.com/VHDL-LS/rust_hdl_vscode',
    license: 'mit'
  },
  'source.sail': {
    homepage: 'https://github.com/Timmmm/sail_vscode',
    license: 'mit'
  },
  'source.sas': {
    homepage: 'https://github.com/rpardee/sas.tmbundle',
    license: 'mit'
  },
  'source.scheme': {},
  'source.scilab': {},
  'source.lsl': {},
  'source.cil': {
    homepage: 'https://github.com/google/selinux-policy-languages',
    license: 'apache-2.0'
  },
  'source.sepolicy': {
    homepage: 'https://github.com/google/selinux-policy-languages',
    license: 'apache-2.0'
  },
  'source.hlsl': {
    license: 'mit'
  },
  'source.shaderlab': {
    license: 'mit'
  },
  'source.skript': {
    homepage: 'https://github.com/SkriptLang/skript-grammar',
    license: 'mit'
  },
  'source.slang': {
    homepage: 'https://github.com/shader-slang/slang-vscode-extension',
    license: 'apache-2.0'
  },
  'source.ice': {
    homepage: 'https://github.com/zeroc-ice/slice-tools',
    license: 'bsd-3-clause'
  },
  'source.slint': {
    homepage: 'https://github.com/slint-ui/slint-tmLanguage',
    license: 'mit'
  },
  'source.smali': {
    homepage: 'https://github.com/ShaneWilton/sublime-smali',
    license: 'mit'
  },
  'source.smalltalk': {
    license: 'mit'
  },
  'source.smithy': {
    homepage: 'https://github.com/awslabs/smithy-vscode',
    license: 'apache-2.0'
  },
  'source.sourcepawn': {
    homepage: 'https://github.com/Sarrus1/sourcepawn-vscode',
    license: 'mit'
  },
  'source.cel': {
    homepage: 'https://github.com/authzed/spicedb-vscode',
    license: 'apache-2.0'
  },
  'source.spicedb': {
    dependencies: ['source.cel'],
    homepage: 'https://github.com/authzed/spicedb-vscode',
    license: 'apache-2.0'
  },
  'source.wdl': {
    homepage: 'https://github.com/stjude-rust-labs/sprocket-vscode',
    license: 'apache-2.0'
  },
  'source.sql': {},
  'source.nut': {
    license: 'mit'
  },
  'text.zone_file': {
    homepage: 'https://github.com/sixty4k/st2-zonefile',
    license: 'mit'
  },
  'source.ml': {
    homepage: 'https://github.com/textmate/standard-ml.tmbundle'
  },
  'source.mupad': {
    homepage: 'https://github.com/ccreutzig/sublime-MuPAD',
    license: 'mit'
  },
  'source.angelscript': {
    homepage: 'https://github.com/wronex/sublime-angelscript',
    license: 'unlicense'
  },
  'source.aspectj': {
    license: 'mit'
  },
  'source.autoit': {
    license: 'mit'
  },
  'source.befunge': {
    license: 'mit'
  },
  'source.boo': {
    homepage: 'https://github.com/drslump/sublime-boo',
    license: 'mit'
  },
  'source.bsv': {
    license: 'mit'
  },
  'source.cirru': {
    homepage: 'https://github.com/Cirru/sublime-cirru',
    license: 'mit'
  },
  'source.clips': {
    license: 'mit'
  },
  'source.cypher': {
    homepage: 'https://github.com/fredbenenson/sublime-cypher',
    license: 'apache-2.0'
  },
  'source.fan': {
    license: 'mit'
  },
  'source.glsl': {
    homepage: 'https://github.com/euler0/sublime-glsl',
    license: 'unlicense'
  },
  'source.golo': {
    homepage: 'https://github.com/TypeUnsafe/sublime-golo',
    license: 'mit'
  },
  'source.lp': {
    homepage: 'https://github.com/Deducteam/sublime-lambdapi',
    license: 'mit'
  },
  'source.mask': {
    dependencies: ['source.js', 'text.html.basic'],
    license: 'mit'
  },
  'source.ne': {
    homepage: 'https://github.com/Hardmath123/sublime-nearley',
    license: 'unlicense'
  },
  'source.netlinx': {
    license: 'mit'
  },
  'source.netlinx.erb': {
    dependencies: ['source.netlinx', 'source.ruby'],
    license: 'mit'
  },
  'source.odin': {
    homepage: 'https://github.com/odin-lang/sublime-odin',
    license: 'mit'
  },
  'source.opal': {
    homepage: 'https://github.com/artifactz/sublime-opal',
    license: 'mit'
  },
  'source.pony': {
    homepage: 'https://github.com/CausalityLtd/sublime-pony',
    license: 'bsd-2-clause'
  },
  'source.promela': {
    homepage: 'https://github.com/corbanmailloux/sublime-promela-spin',
    license: 'mit'
  },
  'source.q': {
    homepage: 'https://github.com/komsit37/sublime-q',
    license: 'mit'
  },
  'source.rexx': {
    homepage: 'https://github.com/mblocker/rexx-sublime',
    license: 'mit'
  },
  'text.robot': {
    homepage: 'https://github.com/shellderp/sublime-robot-plugin',
    license: 'apache-2.0'
  },
  'source.shen': {
    license: 'bsd-3-clause'
  },
  'source.spin': {
    homepage: 'https://github.com/bitbased/sublime-spintools',
    license: 'zlib'
  },
  'source.tea': {
    dependencies: ['source.js', 'text.html.basic', 'text.xml'],
    license: 'apache-2.0'
  },
  'source.terra': {
    license: 'bsd-3-clause'
  },
  'source.ox': {
    license: 'mit'
  },
  'source.zig': {
    homepage: 'https://github.com/ziglang/sublime-zig-language',
    license: 'mit'
  },
  'source.assembly': {
    homepage: 'https://github.com/Nessphoro/sublimeassembly',
    license: 'bsd-3-clause'
  },
  'source.prolog': {
    license: 'mpl-2.0'
  },
  'source.prolog.eclipse': {
    dependencies: ['source.prolog'],
    license: 'mpl-2.0'
  },
  'source.cuda-c++': {
    dependencies: ['source.c++'],
    homepage: 'https://github.com/harrism/sublimetext-cuda-cpp',
    license: 'bsd-3-clause'
  },
  'source.nasl': {
    homepage: 'https://github.com/tenable/sublimetext-nasl',
    license: 'mit'
  },
  'source.surrealql': {
    homepage: 'https://github.com/surrealdb/surrealql-grammar',
    license: 'apache-2.0'
  },
  'source.svelte': {
    dependencies: ['source.css', 'source.js', 'source.ts'],
    homepage: 'https://github.com/sebastinez/svelte-atom',
    license: 'mit'
  },
  'source.sway': {
    homepage: 'https://github.com/FuelLabs/sway-vscode-plugin',
    license: 'apache-2.0'
  },
  'text.tex.latex.sweave': {
    dependencies: ['source.r', 'text.tex.latex'],
    homepage: 'https://github.com/textmate/sweave.tmbundle'
  },
  'source.swift': {
    homepage: 'https://github.com/jtbandes/swift-tmlanguage',
    license: 'mit'
  },
  'source.hcl': {
    homepage: 'https://github.com/hashicorp/syntax',
    license: 'mpl-2.0'
  },
  'source.hcl.terraform': {
    homepage: 'https://github.com/hashicorp/syntax',
    license: 'mpl-2.0'
  },
  'source.mcfunction': {
    homepage: 'https://github.com/MinecraftCommands/syntax-mcfunction',
    license: 'mit'
  },
  'source.kerml': {
    homepage: 'https://github.com/Open-MBEE/sysml-v2-textmate',
    license: 'apache-2.0'
  },
  'source.sysml': {
    homepage: 'https://github.com/Open-MBEE/sysml-v2-textmate',
    license: 'apache-2.0'
  },
  'source.tact': {
    homepage: 'https://github.com/tact-lang/tact-sublime',
    license: 'mit'
  },
  'source.tcl': {},
  'source.templ': {
    dependencies: ['source.go'],
    homepage: 'https://github.com/templ-go/templ-vscode',
    license: 'mit'
  },
  'source.baml': {
    homepage: 'https://github.com/boundaryml/textMate-baml',
    license: 'apache-2.0'
  },
  'source.flix': {
    homepage: 'https://github.com/flix/textmate',
    license: 'apache-2.0'
  },
  'source.tm-properties': {
    homepage: 'https://github.com/textmate/textmate.tmbundle'
  },
  'source.textproto': {
    homepage: 'https://github.com/thejustinwalsh/textproto-grammar',
    license: 'mit'
  },
  'source.thrift': {},
  'source.tlverilog': {
    homepage: 'https://github.com/adamint/tlv-vscode',
    license: 'mit'
  },
  'source.toml': {
    homepage: 'https://github.com/textmate/toml.tmbundle'
  },
  'source.tolk': {
    homepage: 'https://github.com/ton-blockchain/ton-language-server',
    license: 'mit'
  },
  'source.tsrx': {
    homepage: 'https://github.com/tsrx-org/tsrx',
    license: 'mit'
  },
  'source.sparql': {
    dependencies: ['source.turtle'],
    homepage: 'https://github.com/peta/turtle.tmbundle',
    license: 'mit'
  },
  'source.turtle': {
    homepage: 'https://github.com/peta/turtle.tmbundle',
    license: 'mit'
  },
  'source.tsp': {
    homepage: 'https://github.com/microsoft/typespec',
    license: 'mit'
  },
  'source.typst': {
    homepage: 'https://github.com/michidk/typst-grammar',
    license: 'apache-2.0'
  },
  'source.ucode': {
    homepage: 'https://github.com/NoahBPeterson/ucode-lsp',
    license: 'mit'
  },
  'source.uiua': {
    homepage: 'https://github.com/uiua-lang/uiua-vscode',
    license: 'mit'
  },
  'source.env-spec': {
    homepage: 'https://github.com/dmno-dev/varlock',
    license: 'mit'
  },
  'source.verilog': {},
  'source.verse': {
    homepage: 'https://github.com/simnJS/verse-grammar',
    license: 'mit'
  },
  'source.veryl': {
    homepage: 'https://github.com/veryl-lang/veryl',
    license: 'apache-2.0'
  },
  'source.vespaSchema': {
    homepage: 'https://github.com/vespa-engine/vespa',
    license: 'apache-2.0'
  },
  'source.gjs': {
    dependencies: ['source.js'],
    homepage: 'https://github.com/lifeart/vsc-ember-syntax',
    license: 'mit'
  },
  'source.gts': {
    dependencies: ['source.ts'],
    homepage: 'https://github.com/lifeart/vsc-ember-syntax',
    license: 'mit'
  },
  'source.fnl': {
    homepage: 'https://github.com/kongeor/vsc-fennel',
    license: 'mit'
  },
  'source.bsl': {
    dependencies: ['source.sdbl'],
    homepage: 'https://github.com/1c-syntax/vsc-language-1c-bsl',
    license: 'mit'
  },
  'source.sdbl': {
    homepage: 'https://github.com/1c-syntax/vsc-language-1c-bsl',
    license: 'mit'
  },
  'source.QB64': {
    homepage: 'https://github.com/QB64Official/vscode',
    license: 'mit'
  },
  'source.talon': {
    homepage: 'https://github.com/mrob95/vscode-TalonScript',
    license: 'mit'
  },
  'source.aiken': {
    homepage: 'https://github.com/aiken-lang/vscode-aiken',
    license: 'apache-2.0'
  },
  'source.uplc': {
    homepage: 'https://github.com/aiken-lang/vscode-aiken',
    license: 'apache-2.0'
  },
  'text.html.statamic': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/Stillat/vscode-antlers-language-server',
    license: 'mit'
  },
  'source.apacheconf': {
    homepage: 'https://github.com/mrmlnc/vscode-apache',
    license: 'mit'
  },
  'source.bb': {
    homepage: 'https://github.com/yoctoproject/vscode-bitbake',
    license: 'mit'
  },
  'source.brs': {
    homepage: 'https://github.com/rokucommunity/vscode-brightscript-language',
    license: 'mit'
  },
  'source.c3': {
    homepage: 'https://github.com/c3lang/vscode-c3',
    license: 'mit'
  },
  'source.Caddyfile': {
    homepage: 'https://github.com/caddyserver/vscode-caddyfile',
    license: 'mit'
  },
  'source.cadence': {
    homepage: 'https://github.com/onflow/vscode-cadence',
    license: 'apache-2.0'
  },
  'source.cmake': {
    homepage: 'https://github.com/microsoft/vscode-cmake-tools',
    license: 'mit'
  },
  'source.ql': {
    homepage: 'https://github.com/github/vscode-codeql',
    license: 'mit'
  },
  'source.cue': {
    homepage: 'https://github.com/cue-sh/vscode-cue',
    license: 'mit'
  },
  'source.curry': {
    homepage: 'https://github.com/fwcd/vscode-curry',
    license: 'mit'
  },
  'source.dataflex': {
    homepage: 'https://github.com/sonnyfalk/vscode-dataflex',
    license: 'mit'
  },
  'source.euphoria': {
    homepage: 'https://github.com/OpenEuphoria/vscode-euphoria',
    license: 'mit'
  },
  'source.vcl': {
    homepage: 'https://github.com/fastly/vscode-fastly-vcl',
    license: 'mit'
  },
  'source.flatbuffers': {
    homepage: 'https://github.com/floxay/vscode-flatbuffers',
    license: 'mit'
  },
  'source.ftl': {
    homepage: 'https://github.com/macabeus/vscode-fluent',
    license: 'mit'
  },
  'source.gcode': {
    homepage: 'https://github.com/appliedengdesign/vscode-gcode-syntax',
    license: 'mit'
  },
  'source.gedcom': {
    homepage: 'https://github.com/fguitton/vscode-gedcom',
    license: 'apache-2.0'
  },
  'source.gleam': {
    homepage: 'https://github.com/gleam-lang/vscode-gleam',
    license: 'apache-2.0'
  },
  'source.gno': {
    homepage: 'https://github.com/gnoverse/vscode-gno',
    license: 'apache-2.0'
  },
  'go.mod': {
    homepage: 'https://github.com/golang/vscode-go',
    license: 'mit'
  },
  'go.sum': {
    homepage: 'https://github.com/golang/vscode-go',
    license: 'mit'
  },
  'source.go-template': {
    homepage: 'https://github.com/jinliming2/vscode-go-template',
    license: 'mit'
  },
  'source.hack': {
    dependencies: ['text.html.basic'],
    homepage: 'https://github.com/slackhq/vscode-hack',
    license: 'mit'
  },
  'source.hy': {
    homepage: 'https://github.com/tshakalekholoane/vscode-hy',
    license: 'mit'
  },
  'source.cl': {
    homepage: 'https://github.com/barrettotte/vscode-ibmi-languages',
    license: 'mit'
  },
  'source.rpgle': {
    dependencies: ['source.sql'],
    homepage: 'https://github.com/barrettotte/vscode-ibmi-languages',
    license: 'mit'
  },
  'source.ifc': {
    homepage: 'https://github.com/NepomukWolf/vscode-ifc',
    license: 'mit'
  },
  'source.janet': {
    homepage: 'https://github.com/janet-lang/vscode-janet',
    license: 'mit'
  },
  'source.jest.snap': {
    homepage: 'https://github.com/jest-community/vscode-jest',
    license: 'mit'
  },
  'source.json.comments': {
    homepage: 'https://github.com/DecimalTurn/vscode-jsonc-syntax-highlighting',
    license: 'mit'
  },
  'source.just': {
    homepage: 'https://github.com/nefrob/vscode-just',
    license: 'mit'
  },
  'source.kcl': {
    homepage: 'https://github.com/kcl-lang/vscode-kcl',
    license: 'apache-2.0'
  },
  'source.kdl': {
    homepage: 'https://github.com/kdl-org/vscode-kdl',
    license: 'apache-2.0'
  },
  'source.ash': {
    homepage: 'https://github.com/midgleyc/vscode-kolmafia-ash',
    license: 'bsd-2-clause'
  },
  'source.nextflow': {
    dependencies: ['source.nextflow-groovy'],
    homepage: 'https://github.com/nextflow-io/vscode-language-nextflow',
    license: 'mit'
  },
  'source.nextflow-groovy': {
    homepage: 'https://github.com/nextflow-io/vscode-language-nextflow',
    license: 'mit'
  },
  'source.lean': {
    dependencies: ['source.lean.markdown'],
    homepage: 'https://github.com/leanprover/vscode-lean',
    license: 'apache-2.0'
  },
  'source.lean.markdown': {
    homepage: 'https://github.com/leanprover/vscode-lean',
    license: 'apache-2.0'
  },
  'source.lean4': {
    dependencies: ['source.lean4.markdown'],
    homepage: 'https://github.com/leanprover/vscode-lean4',
    license: 'apache-2.0'
  },
  'source.lean4.markdown': {
    homepage: 'https://github.com/leanprover/vscode-lean4',
    license: 'apache-2.0'
  },
  'source.liquidsoap': {
    homepage: 'https://github.com/savonet/vscode-liquidsoap',
    license: 'mit'
  },
  'source.livecodescript': {
    homepage: 'https://github.com/Ferruslogic/vscode-livecodescript',
    license: 'bsd-3-clause'
  },
  'source.mzn': {
    homepage: 'https://github.com/Dekker1/vscode-minizinc',
    license: 'mpl-2.0'
  },
  'source.mojo': {
    homepage: 'https://github.com/modular/vscode-mojo',
    license: 'apache-2.0'
  },
  'source.mc': {
    homepage: 'https://github.com/ghisguth/vscode-monkey-c',
    license: 'mit'
  },
  'source.mo': {
    homepage: 'https://github.com/caffeinelabs/vscode-motoko',
    license: 'apache-2.0'
  },
  'source.move': {
    homepage: 'https://github.com/damirka/vscode-move-syntax',
    license: 'mit'
  },
  'source.nginx': {
    homepage: 'https://github.com/william-voyek/vscode-nginx',
    license: 'mit'
  },
  'source.nr': {
    homepage: 'https://github.com/noir-lang/vscode-noir',
    license: 'apache-2.0'
  },
  'source.dune': {
    homepage: 'https://github.com/ocamllabs/vscode-ocaml-platform',
    license: 'isc'
  },
  'source.ocaml': {
    dependencies: ['source.ocaml.interface'],
    homepage: 'https://github.com/ocamllabs/vscode-ocaml-platform',
    license: 'isc'
  },
  'source.ocaml.interface': {
    dependencies: ['source.ocaml'],
    homepage: 'https://github.com/ocamllabs/vscode-ocaml-platform',
    license: 'isc'
  },
  'source.reason': {
    homepage: 'https://github.com/ocamllabs/vscode-ocaml-platform',
    license: 'isc'
  },
  'source.rego': {
    homepage: 'https://github.com/open-policy-agent/vscode-opa',
    license: 'apache-2.0'
  },
  'source.pddl': {
    homepage: 'https://github.com/jan-dolejsi/vscode-pddl',
    license: 'mit'
  },
  'source.wsd': {
    homepage: 'https://github.com/qjebbs/vscode-plantuml',
    license: 'mit'
  },
  'source.prisma': {
    homepage: 'https://github.com/prisma/vscode-prisma',
    license: 'apache-2.0'
  },
  'source.procfile': {
    dependencies: ['source.shell'],
    homepage: 'https://github.com/benspaulding/vscode-procfile',
    license: 'bsd-3-clause'
  },
  'source.proto': {
    homepage: 'https://github.com/zxh0/vscode-proto3',
    license: 'mit'
  },
  'source.pip-requirements': {
    homepage: 'https://github.com/microsoft/vscode-python',
    license: 'mit'
  },
  'source.rbs': {
    homepage: 'https://github.com/soutaro/vscode-rbs-syntax',
    license: 'mit'
  },
  'source.rhai': {
    homepage: 'https://github.com/rhaiscript/vscode-rhai',
    license: 'mpl-2.0'
  },
  'source.ron': {
    homepage: 'https://github.com/a5huynh/vscode-ron',
    license: 'mit'
  },
  'text.slim': {
    dependencies: ['source.ruby', 'text.html.basic'],
    homepage: 'https://github.com/borama/vscode-ruby-slim',
    license: 'mit'
  },
  'source.scala': {
    homepage: 'https://github.com/scala/vscode-scala-syntax',
    license: 'mit'
  },
  'source.singularity': {
    homepage: 'https://github.com/onnovalkering/vscode-singularity',
    license: 'mit'
  },
  'source.skip': {
    homepage: 'https://github.com/SkipLabs/vscode-skip',
    license: 'mit'
  },
  'source.teal': {
    homepage: 'https://github.com/teal-language/vscode-teal',
    license: 'mit'
  },
  'source.tmdl': {
    homepage: 'https://github.com/microsoft/vscode-tmdl',
    license: 'mit'
  },
  'source.tsq': {
    homepage: 'https://github.com/mkatychev/vscode-tree-sitter-query',
    license: 'mit'
  },
  'source.vb6': {
    homepage: 'https://github.com/serkonda7/vscode-vba',
    license: 'mpl-2.0'
  },
  'source.vba': {
    dependencies: ['source.vb6'],
    homepage: 'https://github.com/serkonda7/vscode-vba',
    license: 'mpl-2.0'
  },
  'source.vcard': {
    homepage: 'https://github.com/cstrachan88/vscode-vcard',
    license: 'mit'
  },
  'source.vento': {
    dependencies: ['source.js'],
    homepage: 'https://github.com/ventojs/vscode-vento',
    license: 'mit'
  },
  'source.vhs': {
    homepage: 'https://github.com/griimick/vscode-vhs',
    license: 'mit'
  },
  'source.v': {
    homepage: 'https://github.com/0x9ef/vscode-vlang',
    license: 'mit'
  },
  'source.wit': {
    homepage: 'https://github.com/bytecodealliance/vscode-wit',
    license: 'apache-2.0'
  },
  'source.wren': {
    homepage: 'https://github.com/Nelarius/vscode-wren',
    license: 'mit'
  },
  'source.yara': {
    homepage: 'https://github.com/infosec-intern/vscode-yara',
    license: 'mit'
  },
  'source.zap': {},
  'source.zil': {},
  'source.cobol': {
    homepage: 'https://github.com/spgennard/vscode_cobol',
    license: 'mit'
  },
  'source.hlasm': {
    homepage: 'https://github.com/spgennard/vscode_cobol',
    license: 'mit'
  },
  'source.jcl': {
    homepage: 'https://github.com/spgennard/vscode_cobol',
    license: 'mit'
  },
  'source.pli': {
    homepage: 'https://github.com/spgennard/vscode_cobol',
    license: 'mit'
  },
  'source.wesl': {
    dependencies: ['source.wgsl'],
    homepage: 'https://github.com/wgsl-analyzer/wgsl-analyzer',
    license: 'mit'
  },
  'source.wgsl': {
    homepage: 'https://github.com/wgsl-analyzer/wgsl-analyzer',
    license: 'mit'
  },
  'source.witcherscript': {
    homepage: 'https://github.com/ADawesomeguy/witcherscript-grammar',
    license: 'mit'
  },
  'source.wollok': {
    license: 'mit'
  },
  'source.xc': {
    dependencies: ['source.c']
  },
  'source.xmake': {
    homepage: 'https://github.com/xmake-io/xmake-lua.tmbundle',
    license: 'mit'
  },
  'text.xml': {},
  'text.xml.xsl': {
    dependencies: ['text.xml']
  },
  'source.zeek': {
    homepage: 'https://github.com/zeek/zeek-sublime',
    license: 'bsd-3-clause'
  },
  'source.zmodel': {
    homepage: 'https://github.com/zenstackhq/zenstack',
    license: 'mit'
  },
  'source.php.zephir': {
    homepage: 'https://github.com/phalcon/zephir-sublime'
  }
}
