// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/ampl/ampl-plugin-official>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.ampl', '.mod'],
  names: ['ampl'],
  patterns: [
    {include: '#general'},
    {include: '#argumentcurly'},
    {include: '#argumentbracket'},
    {include: '#indexing_set'}
  ],
  repository: {
    amploption: {
      captures: {
        1: {name: 'keyword.control.ampl'},
        3: {name: 'constant.language'}
      },
      match:
        '(?<![\\w.])\\b(options?)([ \t]+)(display|display_1col|display_eps|display_max_2d_cols|display_precision|display_round|display_set_1col|display_transpose|display_width|gutter_width|omit_zero_cols|omit_zero_rows|csvdisplay_header|csvdisplay_precision|csvdisplay_restrict|csvdisplay_round|expand_precision|expand_round|format_range_errmsg|MD_precision|print_precision|print_round|print_separator|constraint_drop_tol|infeas_clear|presolve|presolve_assoc|presolve_eps|presolve_epsmax|presolve_fixeps|presolve_fixepsmax|presolve_inteps|presolve_intepsmax|presolve_logfile|presolve_warnings|project_fixed_vars|show_presolve_messages|var_bounds|auxfiles|(?:[a-zA-Z0-9_]+_)?auxfiles|dual_initial_guesses|linelim|nl_comments|nl_permute|outopt|output_precision|pl_bigM|pl_linearize|relax_integrality|reset_initial_guesses|send_statuses|send_suffixes|solver|substout|bad_subscripts|compl_warn|gentimes|show_stats|show_write_files|solver_msg|strict_ineq_warn|times|abs_boundtol|rel_boundtol|boundtol_max|show_boundtol|objective_precision|solution_precision|solution_round|allow_NaN|ampl_include|Cautions|cmdtrace|eexit|shell_exitcode_max|shell_exitignore|single_step|single_step_cmdno|solve_exitcode_max|stdin_offset|log_data|log_file|log_model|OPTIONS_IN|OPTIONS_INOUT|OPTIONS_OUT|shell_env_file|TMPDIR|AMPLFUNC|ampl_funclibs|ampl_libpath|libmap_32_64|load_funcdcl|cmdprompt1|cmdprompt2|dataprompt1|dataprompt2|insertprompt|prompt1|prompt2|convert_logical_to_algebraic|integer_markers|lazy|mpsfile_numwidth|outarg_warn|randparam_warn|randseed|table_debug|table_debug_template|table_errbreak|version|mp_options|gurobi_options|xpress_options|cplex_options|copt_options|cuopt_options|mosek_options|highs_options|scip_options|gcg_options|cbc_options|knitro_options|baron_options|snopt_options|loqo_options|minos_options|conopt_options|lgo_options|lindoglobal_options|octeract_options|raposa_options|ipopt_options|bonmin_options|couenne_options|ilogcp_options|kestrel_options)\\b'
    },
    argumentbracket: {
      begin: '\\[',
      end: '\\]',
      patterns: [
        {include: '#general'},
        {match: '\\w', name: 'meta.function-call.arguments.ampl'}
      ]
    },
    argumentcurly: {
      begin: '\\{',
      end: '\\}',
      patterns: [
        {include: '#general'},
        {match: '.', name: 'meta.function-call.arguments.ampl'}
      ]
    },
    blockcomment: {
      begin: '/\\*',
      contentName: 'comment.block.documentation.ampl',
      end: '\\*/',
      name: 'comment.slashstar.ampl'
    },
    doublequotestring: {
      begin: '"',
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.ampl'}},
      end: '"',
      endCaptures: {0: {name: 'punctuation.definition.string.end.ampl'}},
      name: 'string.quoted.double.ampl',
      patterns: [{match: '%(\\w+%|\\d+)', name: 'entity.name.class.ampl'}]
    },
    general: {
      patterns: [
        {include: '#linecomment'},
        {include: '#blockcomment'},
        {include: '#singlequotestring'},
        {include: '#doublequotestring'},
        {include: '#number'},
        {include: '#amploption'},
        {include: '#statement'},
        {match: '\\bdisplay\\b', name: 'keyword.control.ampl'},
        {include: '#keyword'},
        {include: '#keywordlogical'},
        {include: '#suffix'},
        {
          match: '(?<![\\w.])\\b(?:Reals|Integers|ASCII|EBCDIC|Display)\\b',
          name: 'constant.language.ampl'
        },
        {include: '#math'},
        {include: '#operator'},
        {match: '\\b([a-zA-Z_][a-zA-Z0-9_]*)\\b', name: 'variable.other.ampl'}
      ]
    },
    indexing_set: {
      begin: '\\{',
      beginCaptures: {0: {name: 'punctuation.section.indexing.begin.ampl'}},
      end: '\\}',
      endCaptures: {0: {name: 'punctuation.section.indexing.end.ampl'}},
      name: 'meta.indexing.ampl',
      patterns: [
        {match: '\\b(in)\\b', name: 'keyword.operator.set.ampl'},
        {match: ',', name: 'punctuation.separator.indexing.ampl'},
        {include: '#general'}
      ]
    },
    keyword: {
      patterns: [
        {match: '\\bs\\.t\\.(?=\\s|$)', name: 'keyword.control.ampl'},
        {
          match:
            '(?<![\\w.])\\b(?:_display|_readtable|_solexpand|_writetable|and|arc|binary|break|by|call|card|check|continue|csvdisplay|delete|diff|difference|inter|intersect|intersection|purge|redeclare|reload|unload|xref|circular|close|coef|coeff|commands|cover|cross|data|default|dimen|dimension|drop|else|end|environ|expand|first|fix|for|foreach|format|from|function|if|in|include|integer|last|let|maximize|member|minimize|max|min|model|net_in|net_out|next|nextw|node|not|obj|objective|option|options|or|ord|ord0|ordered|param|pipe|problem|prev|prevw|print|printf|product|prod|quit|repeat|reset|restore|reversed|set|shell|solution|solve|sovle|subject to|subj to|snapshot|solexpand|suffix|sum|symbolic|symdiff|table|then|to|to_come|unfix|union|until|update|var|while|within|write)\\b',
          name: 'keyword.control.ampl'
        }
      ]
    },
    keywordlogical: {
      match:
        '(?<![\\w.])\\b(?:count|atleast|atmost|exactly|forall|setof|exists|numberof|alldiff|complements)\\b',
      name: 'keyword.control.ampl'
    },
    linecomment: {
      captures: {1: {name: 'punctuation.definition.comment.gms'}},
      match: '(#.*)(?!\\[\\[).*$\\n?',
      name: 'comment.line.sharp.ampl'
    },
    math: {
      match:
        '(?<!\\.)\\b(less|mod|ctime|time|div|abs|acos|acosh|alias|asin|asinh|atan|atan2|atanh|ceil|cos|cosh|exp|floor|log|log10|precision|round|sin|sinh|sqrt|tan|tanh|trunc|Beta|Cauchy|Exponential|Gamma|Irand224|Normal|Poisson|Uniform|Uniform01|match|num|num0|ichar|char|length|substr|sprintf|sub|gsub)\\b',
      name: 'support.function.builtin.ampl'
    },
    number: {
      match:
        '\\b\\d+(\\.\\d+)?([eE]-?\\d+)?|\\.\\d+([eE]-?\\d+)?|(?i)\\b[+-]?infinity\\b',
      name: 'constant.numeric.ampl'
    },
    operator: {
      match:
        '(\\+|-|\\*|\\/|\\*\\*|=|<=?|>=?|==|\\||\\^|<|>|!|\\.\\.|:=|&|!=|:|/|==>|<==|<==>|\\bor\\b|\\band\\b)',
      name: 'keyword.operator.ampl'
    },
    singlequotestring: {
      begin: "'",
      beginCaptures: {0: {name: 'punctuation.definition.string.begin.ampl'}},
      end: "'",
      endCaptures: {0: {name: 'punctuation.definition.string.end.ampl'}},
      name: 'string.quoted.single.ampl',
      patterns: [{match: '%(\\w+%|\\d+)', name: 'entity.name.class.ampl'}]
    },
    statement: {
      patterns: [
        {
          captures: {1: {name: 'keyword.control.ampl'}},
          match:
            '^[ \t]*(add|cd|cont|help|load|read|remove|show|skip|sleep|step|version|what)\\b'
        },
        {
          captures: {1: {name: 'keyword.control.ampl'}},
          match:
            '(?<=;)[ \t]*(add|cd|cont|help|load|read|remove|show|skip|sleep|step|version|what)\\b'
        },
        {
          captures: {1: {name: 'keyword.control.ampl'}},
          match: '^[ \t]*(exit|q)\\b(?=[ \t]*(?:;|#|\\d|$))'
        },
        {
          captures: {1: {name: 'keyword.control.ampl'}},
          match: '(?<=;)[ \t]*(exit|q)\\b(?=[ \t]*(?:;|#|\\d|$))'
        }
      ]
    },
    suffix: {
      match:
        '\\.(?:[as]?status|defeqn|defvar|exitcode|message|result|lb[012s]?|ub[012s]?|[ul]?rc|val|init0?|body|dinit0?|[ul]?dual|[ul]?slack|suffix|slack|dual|rc|basis|message|exitcode|Initial|Reals|Integers|ASCII|EBCDIC|Display)',
      name: 'support.function.builtin.ampl'
    }
  },
  scopeName: 'source.ampl'
}

export default grammar
