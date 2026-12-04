// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/DanBradbury/language-vim9>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.vim9'],
  names: ['vim9-script', 'vim9', 'vim9script'],
  patterns: [
    {include: '#vim9script-declaration'},
    {include: '#scriptencoding'},
    {include: '#comments'},
    {include: '#import-statement'},
    {include: '#export-statement'},
    {include: '#classes'},
    {include: '#interfaces'},
    {include: '#enums'},
    {include: '#autocommands'},
    {include: '#commands'},
    {include: '#heredoc'},
    {include: '#dictionaries'},
    {include: '#strings'},
    {include: '#numbers'},
    {include: '#booleans'},
    {include: '#control-keywords'},
    {include: '#declaration-keywords'},
    {include: '#module-keywords'},
    {include: '#functions'},
    {include: '#mappings'},
    {include: '#builtin-functions'},
    {include: '#function-calls'},
    {include: '#operators'},
    {include: '#variables'}
  ],
  repository: {
    'autocmd-clear': {
      patterns: [
        {match: '\\b(autocmd!)\\b', name: 'keyword.control.autocmd.clear.vim9'}
      ]
    },
    'autocmd-command': {
      patterns: [
        {include: '#autocmd-statement'},
        {include: '#builtin-functions'},
        {include: '#function-calls'},
        {include: '#ex-commands'},
        {include: '#strings'},
        {include: '#vim-expansions'}
      ]
    },
    'autocmd-events': {
      patterns: [
        {
          match:
            '\\b(BufNewFile|BufReadPre|BufRead|BufReadPost|BufReadCmd|FileReadPre|FileReadPost|FileReadCmd|FilterReadPre|FilterReadPost|StdinReadPre|StdinReadPost|BufWrite|BufWritePre|BufWritePost|BufWriteCmd|FileWritePre|FileWritePost|FileWriteCmd|FileAppendPre|FileAppendPost|FileAppendCmd|FilterWritePre|FilterWritePost|BufAdd|BufCreate|BufDelete|BufWipeout|BufFilePre|BufFilePost|BufEnter|BufLeave|BufWinEnter|BufWinLeave|BufUnload|BufHidden|BufNew|SwapExists|FileType|Syntax|EncodingChanged|TermChanged|VimEnter|GUIEnter|GUIFailed|TermResponse|QuitPre|ExitPre|VimLeavePre|VimLeave|VimResized|FocusGained|FocusLost|CursorHold|CursorHoldI|CursorMoved|CursorMovedI|WinNew|WinEnter|WinLeave|TabEnter|TabLeave|TabNew|TabNewEntered|TabClosed|CmdwinEnter|CmdwinLeave|CmdlineChanged|CmdlineEnter|CmdlineLeave|InsertEnter|InsertChange|InsertLeave|InsertLeavePre|InsertCharPre|TextChanged|TextChangedI|TextChangedP|TextChangedT|TextYankPost|ColorScheme|ColorSchemePre|RemoteReply|QuickFixCmdPre|QuickFixCmdPost|SessionLoadPost|MenuPopup|CompleteDone|CompleteChanged|User|SourcePre|SourcePost|SourceCmd|FileChangedShell|FileChangedShellPost|FileChangedRO|DiffUpdated|DirChanged|DirChangedPre|ShellCmdPost|ShellFilterPost|CmdUndefined|FuncUndefined|SpellFileMissing|TerminalOpen|TerminalWinOpen|SafeState|SafeStateAgain|ModeChanged|WinResized|WinScrolled|OptionSet|Signal|VimSuspend|VimResume)\\b',
          name: 'entity.name.event.vim9'
        }
      ]
    },
    'autocmd-pattern': {
      patterns: [
        {match: '<buffer>', name: 'constant.language.buffer.vim9'},
        {
          match: '\\*\\.[a-zA-Z0-9_]+|\\*|[a-zA-Z0-9_./]+\\*[a-zA-Z0-9_./]*',
          name: 'string.unquoted.pattern.vim9'
        }
      ]
    },
    'autocmd-statement': {
      patterns: [
        {
          begin: '\\b(autocmd)\\b',
          beginCaptures: {1: {name: 'keyword.control.autocmd.vim9'}},
          end: '$',
          name: 'meta.autocmd.vim9',
          patterns: [
            {include: '#autocmd-events'},
            {include: '#autocmd-pattern'},
            {include: '#autocmd-command'},
            {include: '#comments'}
          ]
        }
      ]
    },
    autocommands: {
      patterns: [
        {
          begin: '\\b(augroup)\\s+([A-Za-z_][A-Za-z0-9_]*)',
          beginCaptures: {
            1: {name: 'keyword.control.augroup.vim9'},
            2: {name: 'entity.name.augroup.vim9'}
          },
          end: '\\b(augroup)\\s+(END)\\b',
          endCaptures: {
            1: {name: 'keyword.control.augroup.vim9'},
            2: {name: 'constant.language.augroup-end.vim9'}
          },
          name: 'meta.augroup.vim9',
          patterns: [
            {include: '#autocmd-clear'},
            {include: '#autocmd-statement'},
            {include: '#control-flow'},
            {include: '#comments'}
          ]
        },
        {include: '#autocmd-statement'}
      ]
    },
    booleans: {
      match: '\\b(true|false|v:true|v:false|v:null|v:none)\\b',
      name: 'constant.language.boolean.vim9'
    },
    'builtin-functions': {
      patterns: [
        {
          match: '\\b(echo|echomsg|echon|echoerr|echoraw)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(execute|eval|exists|exists_compiled|expand|expandcmd)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(range|len|empty|get|has|has_key|type|typename)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(add|extend|extendnew|remove|insert|reverse|sort|uniq|filter|map|mapnew|reduce|flatten|flattennew|slice)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(join|split|repeat|substitute|trim|tolower|toupper|tr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(strlen|strcharlen|strwidth|strdisplaywidth|strchars|strpart|strcharpart|stridx|strridx|strgetchar|strutf16len|charidx|byteidx|byteidxcomp|utf16idx)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(string|str2nr|str2float|str2list|list2str|char2nr|nr2char|blob2list|list2blob|float2nr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(abs|acos|asin|atan|atan2|ceil|cos|cosh|exp|floor|fmod|log|log10|pow|round|sin|sinh|sqrt|tan|tanh|trunc)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(and|or|xor|invert)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(min|max|count|index|indexof|match|matchend|matchlist|matchstr|matchstrpos|matchfuzzy|matchfuzzypos)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(keys|values|items|copy|deepcopy)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(bufadd|bufexists|buflisted|bufload|bufloaded|bufname|bufnr|bufwinid|bufwinnr|getbufinfo|getbufline|getbufoneline|getbufvar|setbufvar|setbufline|deletebufline|appendbufline)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(winnr|winheight|winwidth|wincol|winline|winrestcmd|winsaveview|winrestview|win_execute|win_findbuf|win_getid|win_gettype|win_gotoid|win_id2tabwin|win_id2win|win_move_separator|win_move_statusline|win_screenpos|win_splitmove|winbufnr|winlayout|getwininfo|getwinpos|getwinposx|getwinposy|getwinvar|setwinvar)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(tabpagenr|tabpagebuflist|tabpagewinnr|gettabinfo|gettabvar|settabvar|gettabwinvar|settabwinvar)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(line|col|virtcol|virtcol2col|charcol|byte2line|line2byte|cursor|setpos|getpos|setcharpos|getcharpos|setcursorcharpos|getcurpos|getcursorcharpos|screenrow|screencol|screenpos|screenchar|screenstring|screenchars|screenattr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(search|searchpos|searchpair|searchpairpos|searchdecl|searchcount)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(getline|setline|append|getchangelist|nextnonblank|prevnonblank|indent|cindent|lispindent|shiftwidth)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(filereadable|filewritable|isdirectory|isabsolutepath|executable|exepath|glob|globpath|finddir|findfile|readfile|writefile|readdir|readdirex|readblob|delete|mkdir|rename)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(fnamemodify|fnameescape|simplify|resolve|pathshorten|expand|getfperm|setfperm|getfsize|getftime|getftype)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(getcwd|chdir|haslocaldir)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(system|systemlist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(getenv|setenv|environ)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(localtime|strftime|strptime|reltime|reltimefloat|reltimestr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(timer_start|timer_stop|timer_stopall|timer_pause|timer_info)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(getchar|getcharstr|getcharmod|nr2char|char2nr|keytrans)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(input|inputdialog|inputlist|inputsave|inputrestore|inputsecret|confirm)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(complete|complete_add|complete_check|complete_info|pumvisible|pum_getpos|getcompletion)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(getcmdline|getcmdpos|getcmdscreenpos|getcmdtype|getcmdwintype|setcmdline|setcmdpos|getcmdcompltype)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(getreg|setreg|getregtype|getreginfo|reg_recording|reg_executing)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(getmarklist)\\b', name: 'support.function.builtin.vim9'},
        {
          match: '\\b(argc|argidx|arglistid|argv)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(getqflist|setqflist|getloclist|setloclist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(taglist|tagfiles|gettagstack|settagstack)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(getjumplist)\\b', name: 'support.function.builtin.vim9'},
        {
          match: '\\b(getcharsearch|setcharsearch)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(foldclosed|foldclosedend|foldlevel|foldtext|foldtextresult)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(synID|synIDattr|synIDtrans|synstack|synconcealed|diff_filler|diff_hlID)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(hlID|hlexists|hlget|hlset|matchadd|matchaddpos|matcharg|matchdelete|getmatches|setmatches|clearmatches)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(spellbadword|spellsuggest|soundfold)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(mode|state|visualmode)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(feedkeys|eventhandler)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(autocmd_add|autocmd_delete|autocmd_get)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(listener_add|listener_flush|listener_remove)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(did_filetype)\\b', name: 'support.function.builtin.vim9'},
        {
          match: '\\b(histadd|histdel|histget|histnr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(maparg|mapcheck|maplist|mapset|hasmapto)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(menu_info)\\b', name: 'support.function.builtin.vim9'},
        {
          match:
            '\\b(sign_define|sign_getdefined|sign_getplaced|sign_jump|sign_place|sign_placelist|sign_undefine|sign_unplace|sign_unplacelist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(prop_add|prop_add_list|prop_clear|prop_find|prop_list|prop_remove|prop_type_add|prop_type_change|prop_type_delete|prop_type_get|prop_type_list)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(popup_atcursor|popup_beval|popup_clear|popup_close|popup_create|popup_dialog|popup_filter_menu|popup_filter_yesno|popup_findecho|popup_findinfo|popup_findpreview|popup_getoptions|popup_getpos|popup_hide|popup_list|popup_locate|popup_menu|popup_move|popup_notification|popup_setoptions|popup_settext|popup_show)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(balloon_gettext|balloon_show|balloon_split)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(prompt_getprompt|prompt_setcallback|prompt_setinterrupt|prompt_setprompt)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(term_dumpdiff|term_dumpload|term_dumpwrite|term_getaltscreen|term_getansicolors|term_getattr|term_getcursor|term_getjob|term_getline|term_getscrolled|term_getsize|term_getstatus|term_gettitle|term_gettty|term_list|term_scrape|term_sendkeys|term_setansicolors|term_setapi|term_setkill|term_setrestore|term_setsize|term_start|term_wait|terminalprops)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(job_getchannel|job_info|job_setoptions|job_start|job_status|job_stop)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(ch_canread|ch_close|ch_close_in|ch_evalexpr|ch_evalraw|ch_getbufnr|ch_getjob|ch_info|ch_log|ch_logfile|ch_open|ch_read|ch_readblob|ch_readraw|ch_sendexpr|ch_sendraw|ch_setoptions|ch_status)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(sound_clear|sound_playevent|sound_playfile|sound_stop)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(json_encode|json_decode|js_encode|js_decode)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(funcref|function|call)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(garbagecollect)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(getscriptinfo|fullcommand)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(undofile|undotree|changenr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(swapname|swapinfo|swapfilelist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(sha256|iconv|escape)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(browse|browsedir)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(foreground|getfontname|getimstatus|getmousepos|getmouseshape|wildmenumode|windowsversion)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(hostname|getpid)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(remote_expr|remote_foreground|remote_peek|remote_read|remote_send|remote_startserver|server2client|serverlist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(cscope_connection)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(digraph_get|digraph_getlist|digraph_set|digraph_setlist)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(gettext)\\b', name: 'support.function.builtin.vim9'},
        {
          match: '\\b(getcellwidths|setcellwidths|charclass|strtrans)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(glob2regpat|shellescape|fnameescape)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(wordcount)\\b', name: 'support.function.builtin.vim9'},
        {
          match: '\\b(debugbreak|interrupt)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(rand|srand|isinf|isnan|islocked|instanceof)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(luaeval|mzeval|perleval|pyeval|py3eval|pyxeval|rubyeval)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(libcall|libcallnr)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match: '\\b(printf|submatch)\\b',
          name: 'support.function.builtin.vim9'
        },
        {match: '\\b(tempname)\\b', name: 'support.function.builtin.vim9'},
        {match: '\\b(err_teapot)\\b', name: 'support.function.builtin.vim9'},
        {
          match:
            '\\b(assert_beeps|assert_equal|assert_equalfile|assert_exception|assert_fails|assert_false|assert_inrange|assert_match|assert_nobeep|assert_notequal|assert_notmatch|assert_report|assert_true)\\b',
          name: 'support.function.builtin.vim9'
        },
        {
          match:
            '\\b(test_alloc_fail|test_autochdir|test_feedinput|test_garbagecollect_now|test_garbagecollect_soon|test_getvalue|test_gui_event|test_ignore_error|test_mswin_event|test_null_blob|test_null_channel|test_null_dict|test_null_function|test_null_job|test_null_list|test_null_partial|test_null_string|test_option_not_set|test_override|test_refcount|test_setmouse|test_settime|test_srand_seed|test_unknown|test_void)\\b',
          name: 'support.function.builtin.vim9'
        }
      ]
    },
    'class-body': {
      patterns: [
        {include: '#comments'},
        {include: '#class-methods'},
        {include: '#class-members'},
        {include: '#declaration-keywords'},
        {include: '#type-annotation'}
      ]
    },
    'class-members': {
      patterns: [
        {
          captures: {
            1: {name: 'storage.modifier.vim9'},
            2: {name: 'variable.other.member.vim9'},
            3: {name: 'meta.type.annotation.vim9'},
            4: {name: 'storage.type.vim9'}
          },
          match:
            '\\b(public|static|const|final|var)\\s+([a-zA-Z_][a-zA-Z0-9_]*)\\s*(:\\s*([a-zA-Z_][a-zA-Z0-9_<>,\\s]*))?'
        },
        {match: '\\bthis\\b', name: 'variable.language.this.vim9'}
      ]
    },
    'class-methods': {
      patterns: [
        {
          begin: '\\b(def)\\s+(new)\\s*\\(',
          beginCaptures: {
            1: {name: 'keyword.control.def.vim9'},
            2: {name: 'entity.name.function.constructor.vim9'}
          },
          end: '\\b(enddef)\\b',
          endCaptures: {1: {name: 'keyword.control.enddef.vim9'}},
          name: 'meta.constructor.vim9',
          patterns: [
            {include: '#comments'},
            {include: '#strings'},
            {include: '#dictionaries'},
            {include: '#numbers'},
            {include: '#booleans'},
            {include: '#control-keywords'},
            {include: '#declaration-keywords'},
            {include: '#builtin-functions'},
            {include: '#function-calls'},
            {include: '#operators'},
            {include: '#variables'}
          ]
        },
        {
          begin:
            '\\b(public\\s+)?(static\\s+)?(abstract\\s+)?(def)\\s+([a-zA-Z_][a-zA-Z0-9_]*|<[^>]+>)',
          beginCaptures: {
            1: {name: 'storage.modifier.public.vim9'},
            2: {name: 'storage.modifier.static.vim9'},
            3: {name: 'storage.modifier.abstract.vim9'},
            4: {name: 'keyword.control.def.vim9'},
            5: {name: 'entity.name.function.method.vim9'}
          },
          end: '\\b(enddef)\\b',
          endCaptures: {1: {name: 'keyword.control.enddef.vim9'}},
          name: 'meta.method.vim9',
          patterns: [
            {include: '#comments'},
            {include: '#strings'},
            {include: '#dictionaries'},
            {include: '#numbers'},
            {include: '#booleans'},
            {include: '#control-keywords'},
            {include: '#declaration-keywords'},
            {include: '#builtin-functions'},
            {include: '#function-calls'},
            {include: '#operators'},
            {include: '#variables'}
          ]
        }
      ]
    },
    classes: {
      patterns: [
        {
          begin:
            '\\b(export\\s+)?(abstract\\s+)?(class)\\s+([A-Z][a-zA-Z0-9_]*)',
          beginCaptures: {
            1: {name: 'keyword.control.export.vim9'},
            2: {name: 'storage.modifier.abstract.vim9'},
            3: {name: 'keyword.control.class.vim9'},
            4: {name: 'entity.name.type.class.vim9'}
          },
          end: '\\bendclass\\b',
          endCaptures: {0: {name: 'keyword.control.endclass.vim9'}},
          name: 'meta.class.vim9',
          patterns: [
            {include: '#comments'},
            {
              begin:
                '\\b(public\\s+)?(static\\s+)?(abstract\\s+)?(def)\\s+([a-zA-Z_][a-zA-Z0-9_]*)',
              beginCaptures: {
                1: {name: 'storage.modifier.public.vim9'},
                2: {name: 'storage.modifier.static.vim9'},
                3: {name: 'storage.modifier.abstract.vim9'},
                4: {name: 'keyword.control.def.vim9'},
                5: {name: 'entity.name.function.method.vim9'}
              },
              end: '\\benddef\\b',
              endCaptures: {0: {name: 'keyword.control.enddef.vim9'}},
              name: 'meta.method.vim9',
              patterns: [
                {include: '#comments'},
                {include: '#strings'},
                {include: '#numbers'},
                {include: '#booleans'},
                {include: '#builtin-functions'},
                {include: '#function-calls'},
                {include: '#operators'},
                {include: '#variables'}
              ]
            },
            {
              captures: {
                1: {name: 'storage.modifier.vim9'},
                2: {name: 'storage.modifier.vim9'},
                3: {name: 'storage.type.vim9'},
                4: {name: 'variable.other.member.vim9'},
                6: {name: 'storage.type.vim9'}
              },
              match:
                '\\b(public\\s+)?(static\\s+)?(const|final|var)\\s+([a-zA-Z_][a-zA-Z0-9_]*)\\s*(:\\s*([a-zA-Z_][a-zA-Z0-9_<>,\\s]*))?'
            },
            {match: '\\bthis\\b', name: 'variable.language.this.vim9'},
            {include: '#strings'},
            {include: '#numbers'},
            {include: '#builtin-functions'},
            {include: '#function-calls'},
            {include: '#operators'}
          ]
        }
      ]
    },
    'command-attribute-values': {
      patterns: [
        {match: '^[?*+01]$', name: 'constant.numeric.nargs.vim9'},
        {
          captures: {
            1: {name: 'constant.language.complete.vim9'},
            2: {name: 'punctuation.separator.vim9'},
            3: {patterns: [{include: '#function-reference'}]}
          },
          match: '^(customlist|custom)(,)(.+)$'
        },
        {
          match:
            '\\b(augroup|buffer|behave|color|command|compiler|cscope|dir|environment|event|expression|file|file_in_path|filetype|function|help|highlight|history|locale|mapclear|mapping|menu|option|packadd|shellcmd|sign|syntax|syntime|tag|tag_listfiles|user|var)\\b',
          name: 'constant.language.complete.vim9'
        },
        {match: '^%$|^\\d+$', name: 'constant.numeric.range.vim9'},
        {match: '.+', name: 'string.unquoted.attribute.vim9'}
      ]
    },
    'command-attributes': {
      patterns: [
        {
          captures: {
            1: {name: 'punctuation.definition.attribute.vim9'},
            2: {name: 'entity.other.attribute-name.command.vim9'},
            3: {name: 'keyword.operator.assignment.vim9'},
            4: {patterns: [{include: '#command-attribute-values'}]}
          },
          match:
            '(-)(nargs|complete|range|count|addr|bang|bar|register|buffer|replace)(=)([^\\s]+)'
        },
        {
          captures: {
            1: {name: 'punctuation.definition.attribute.vim9'},
            2: {name: 'entity.other.attribute-name.command.vim9'}
          },
          match: '(-)(bang|bar|buffer|register)'
        }
      ]
    },
    'command-implementation': {
      patterns: [
        {include: '#builtin-functions'},
        {include: '#function-calls'},
        {include: '#vim-expansions'},
        {include: '#strings'},
        {include: '#operators'}
      ]
    },
    'command-name': {
      patterns: [
        {match: '\\b[A-Z][a-zA-Z0-9_]*\\b', name: 'entity.name.command.vim9'}
      ]
    },
    commands: {
      patterns: [
        {
          begin: '\\b(command!)\\s+',
          beginCaptures: {1: {name: 'keyword.control.command.vim9'}},
          end: '$',
          name: 'meta.command.vim9',
          patterns: [
            {include: '#command-attributes'},
            {include: '#command-name'},
            {include: '#command-implementation'}
          ]
        }
      ]
    },
    comments: {
      patterns: [
        {match: '#.*$', name: 'comment.line.number-sign.vim9'},
        {match: '^\\s*".*$', name: 'invalid.deprecated.comment.vim9'}
      ]
    },
    'control-flow': {
      patterns: [
        {
          match: '\\b(if|elseif|else|endif)\\b',
          name: 'keyword.control.conditional.vim9'
        },
        {
          captures: {1: {name: 'support.function.builtin.vim9'}},
          match: '\\b(has)\\s*\\('
        }
      ]
    },
    'control-keywords': {
      match:
        '\\b(if|elseif|else|endif|for|in|endfor|while|endwhile|try|catch|finally|endtry|return|break|continue|throw|class|endclass|interface|endinterface|enum|endenum|def|enddef)\\b',
      name: 'keyword.control.vim9'
    },
    'declaration-keywords': {
      match: '\\b(var|const|final|public|static|abstract)\\b',
      name: 'storage.type.vim9'
    },
    dictionaries: {
      patterns: [
        {
          begin: '\\{',
          end: '\\}',
          name: 'meta.dictionary.vim9',
          patterns: [
            {include: '#dictionary-key'},
            {include: '#comments'},
            {include: '#strings'},
            {include: '#numbers'},
            {include: '#booleans'},
            {include: '#operators'},
            {include: '#builtin-functions'},
            {include: '#function-calls'},
            {include: '#variables'},
            {include: '$self'}
          ]
        }
      ]
    },
    'dictionary-key': {
      patterns: [
        {
          captures: {0: {name: 'string.quoted.single.dictionary-key.vim9'}},
          match: "'([^']+)'\\s*:",
          name: 'meta.dictionary-key.single-quoted.vim9'
        },
        {
          captures: {0: {name: 'string.quoted.double.dictionary-key.vim9'}},
          match: '"([^"]+)"\\s*:',
          name: 'meta.dictionary-key.double-quoted.vim9'
        },
        {
          captures: {1: {name: 'entity.name.property.vim9'}},
          match: '\\b([a-zA-Z_][a-zA-Z0-9_]*)\\s*:',
          name: 'meta.dictionary-key.unquoted.vim9'
        }
      ]
    },
    enums: {
      patterns: [
        {
          begin: '\\b(export\\s+)?(enum)\\s+([A-Z][a-zA-Z0-9_]*)',
          beginCaptures: {
            1: {name: 'keyword.control.export.vim9'},
            2: {name: 'keyword.control.enum.vim9'},
            3: {name: 'entity.name.type.enum.vim9'}
          },
          end: '\\b(endenum)\\b',
          endCaptures: {1: {name: 'keyword.control.endenum.vim9'}},
          name: 'meta.enum.vim9',
          patterns: [
            {include: '#comments'},
            {
              match: '\\b[A-Z][a-zA-Z0-9_]*\\b',
              name: 'constant.other.enum.vim9'
            }
          ]
        }
      ]
    },
    'ex-commands': {
      patterns: [
        {
          match:
            '\\b(call|echo|echon|echomsg|echoerr|execute|normal|return|throw)\\b',
          name: 'keyword.control.ex.vim9'
        },
        {match: '<C-u>', name: 'constant.character.key.vim9'}
      ]
    },
    'export-statement': {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.export.vim9'},
            2: {name: 'storage.type.vim9'}
          },
          match: '\\b(export)\\s+(var|const|final|class|interface)\\b',
          name: 'meta.export.vim9'
        },
        {match: '\\b(export)\\b', name: 'keyword.control.export.vim9'}
      ]
    },
    'function-body': {
      patterns: [
        {include: '#comments'},
        {include: '#strings'},
        {include: '#numbers'},
        {include: '#booleans'},
        {include: '#control-keywords'},
        {include: '#declaration-keywords'},
        {include: '#dictionaries'},
        {include: '#builtin-functions'},
        {include: '#function-calls'},
        {include: '#operators'},
        {include: '#variables'}
      ]
    },
    'function-calls': {
      patterns: [
        {
          captures: {1: {name: 'entity.name.function.method.vim9'}},
          match: '->([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\(',
          name: 'meta.method-call.arrow.vim9'
        },
        {
          captures: {1: {name: 'entity.name.function.method.vim9'}},
          match: '\\.([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\(',
          name: 'meta.method-call.dot.vim9'
        },
        {
          captures: {1: {name: 'entity.name.function.call.vim9'}},
          match: '\\b([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\(',
          name: 'meta.function-call.vim9'
        }
      ]
    },
    'function-reference': {
      patterns: [
        {
          captures: {
            1: {name: 'variable.other.object.vim9'},
            3: {name: 'entity.name.function.vim9'}
          },
          match: '([a-zA-Z_][a-zA-Z0-9_#]*)(\\.([a-zA-Z_][a-zA-Z0-9_]*))?'
        },
        {match: '[a-zA-Z_][a-zA-Z0-9_]*', name: 'entity.name.function.vim9'}
      ]
    },
    'function-signature': {
      patterns: [
        {
          begin: '(?<=\\()(?!.*\\benddef\\b)',
          end: '\\)',
          name: 'meta.function.parameters.vim9',
          patterns: [
            {include: '#type-annotation'},
            {
              match: '\\b[a-zA-Z_][a-zA-Z0-9_]*\\b',
              name: 'variable.parameter.vim9'
            },
            {match: ',', name: 'punctuation.separator.parameter.vim9'},
            {include: '#comments'}
          ]
        },
        {include: '#type-annotation'}
      ]
    },
    functions: {
      patterns: [
        {
          begin:
            '\\b(export\\s+)?(abstract\\s+)?(static\\s+)?(def)\\s+([a-zA-Z_][a-zA-Z0-9_]*|<[^>]+>)',
          beginCaptures: {
            1: {name: 'keyword.control.export.vim9'},
            2: {name: 'storage.modifier.abstract.vim9'},
            3: {name: 'storage.modifier.static.vim9'},
            4: {name: 'keyword.control.def.vim9'},
            5: {name: 'entity.name.function.vim9'}
          },
          end: '\\b(enddef)\\b',
          endCaptures: {1: {name: 'keyword.control.enddef.vim9'}},
          name: 'meta.function.vim9',
          patterns: [
            {include: '#comments'},
            {include: '#strings'},
            {include: '#dictionaries'},
            {include: '#numbers'},
            {include: '#booleans'},
            {include: '#control-keywords'},
            {include: '#declaration-keywords'},
            {include: '#builtin-functions'},
            {include: '#function-calls'},
            {include: '#operators'},
            {include: '#variables'}
          ]
        }
      ]
    },
    heredoc: {
      patterns: [
        {
          begin: '=<<\\s*(trim\\s+)?eval\\s+([A-Z_][A-Z0-9_]*)',
          beginCaptures: {
            0: {
              patterns: [{match: 'eval', name: 'storage.modifier.eval.vim9'}]
            },
            1: {name: 'storage.modifier.trim.vim9'},
            2: {name: 'keyword.control.heredoc.vim9'}
          },
          end: '^\\2$',
          endCaptures: {0: {name: 'keyword.control.heredoc.vim9'}},
          name: 'string.unquoted.heredoc.eval.vim9',
          patterns: [
            {
              begin: '\\{',
              beginCaptures: {
                0: {name: 'punctuation.definition.interpolation.begin.vim9'}
              },
              end: '\\}',
              endCaptures: {
                0: {name: 'punctuation.definition.interpolation.end.vim9'}
              },
              name: 'meta.interpolation.vim9',
              patterns: [
                {include: '#builtin-functions'},
                {include: '#function-calls'},
                {include: '#operators'},
                {include: '#numbers'},
                {include: '#variables'}
              ]
            }
          ]
        },
        {
          begin: '=<<\\s*(trim\\s+)?([A-Z_][A-Z0-9_]*)',
          beginCaptures: {
            1: {name: 'storage.modifier.trim.vim9'},
            2: {name: 'keyword.control.heredoc.vim9'}
          },
          end: '^\\2$',
          endCaptures: {0: {name: 'keyword.control.heredoc.vim9'}},
          name: 'string.unquoted.heredoc.vim9'
        }
      ]
    },
    'import-statement': {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.import.vim9'},
            2: {name: 'storage.modifier.autoload.vim9'},
            3: {name: 'punctuation.definition.string.begin.vim9'},
            4: {name: 'string.quoted.import.path.vim9'},
            5: {name: 'keyword.control.as.vim9'},
            6: {name: 'variable.other.alias.vim9'}
          },
          match:
            '\\b(import)\\s+(autoload)?\\s*([\'"])(.*?)\\3(?:\\s+(as)\\s+([a-zA-Z_][a-zA-Z0-9_]*))?',
          name: 'meta.import.vim9'
        }
      ]
    },
    interfaces: {
      patterns: [
        {
          begin: '\\b(export\\s+)?(interface)\\s+([A-Z][a-zA-Z0-9_]*)',
          beginCaptures: {
            1: {name: 'keyword.control.export.vim9'},
            2: {name: 'keyword.control.interface.vim9'},
            3: {name: 'entity.name.type.interface.vim9'}
          },
          end: '\\bendinterface\\b',
          endCaptures: {0: {name: 'keyword.control.endinterface.vim9'}},
          name: 'meta.interface.vim9',
          patterns: [
            {include: '#comments'},
            {
              captures: {
                1: {name: 'keyword.control.def.vim9'},
                2: {name: 'entity.name.function.vim9'},
                3: {
                  patterns: [
                    {include: '#type-annotation'},
                    {
                      match: '\\b[a-zA-Z_][a-zA-Z0-9_]*\\b',
                      name: 'variable.parameter.vim9'
                    }
                  ]
                },
                5: {name: 'storage.type.vim9'}
              },
              match:
                '\\b(def)\\s+([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\(([^)]*)\\)\\s*(:\\s*([a-zA-Z_][a-zA-Z0-9_<>,\\s]*))?'
            }
          ]
        }
      ]
    },
    'mapping-lhs': {
      patterns: [
        {
          match: '<([A-Za-z0-9_-]+|[CMS]-[A-Za-z0-9_-]+)>',
          name: 'constant.character.key.vim9'
        },
        {
          match: '<Plug>\\(?[A-Za-z0-9_#]+\\)?',
          name: 'entity.name.function.plug.vim9'
        },
        {match: '<[Ll]eader>', name: 'constant.character.leader.vim9'},
        {match: '<[Ll]ocal[Ll]eader>', name: 'constant.character.leader.vim9'}
      ]
    },
    'mapping-modifiers': {
      patterns: [
        {
          match: '<(silent|buffer|nowait|script|expr|unique)>',
          name: 'storage.modifier.mapping.vim9'
        }
      ]
    },
    'mapping-rhs': {
      patterns: [
        {match: '"[^"]*"', name: 'string.quoted.double.vim9'},
        {
          begin: ':',
          end: '(?=<CR>|<Esc>|$)',
          name: 'meta.mapping.command.vim9',
          patterns: [
            {include: '#strings'},
            {include: '#ex-commands'},
            {include: '#builtin-functions'},
            {include: '#function-calls'}
          ]
        },
        {include: '#mapping-lhs'}
      ]
    },
    mappings: {
      patterns: [
        {
          begin:
            '\\b(nore)?(map|noremap|nmap|vmap|xmap|smap|imap|cmap|omap|tmap|lmap|nnoremap|vnoremap|xnoremap|snoremap|inoremap|cnoremap|onoremap|tnoremap|lnoremap)\\b',
          beginCaptures: {0: {name: 'keyword.control.mapping.vim9'}},
          end: '$',
          name: 'meta.mapping.vim9',
          patterns: [
            {include: '#mapping-modifiers'},
            {include: '#mapping-lhs'},
            {include: '#mapping-rhs'}
          ]
        },
        {
          match:
            '\\b(unmap|nunmap|vunmap|xunmap|sunmap|iunmap|cunmap|ounmap|tunmap|lunmap|mapclear|nmapclear|vmapclear|xmapclear|smapclear|imapclear|cmapclear|omapclear|tmapclear|lmapclear)\\b',
          name: 'keyword.control.mapping.vim9'
        }
      ]
    },
    'module-keywords': {
      match: '\\b(export)\\b',
      name: 'keyword.control.import.vim9'
    },
    numbers: {
      patterns: [
        {match: '\\b0[xX][0-9a-fA-F]+\\b', name: 'constant.numeric.hex.vim9'},
        {match: '\\b0[bB][01]+\\b', name: 'constant.numeric.binary.vim9'},
        {
          match: '\\b[0-9]+\\.[0-9]+([eE][+-]?[0-9]+)?\\b',
          name: 'constant.numeric.float.vim9'
        },
        {match: '\\b[0-9]+\\b', name: 'constant.numeric.integer.vim9'}
      ]
    },
    operators: {
      patterns: [
        {
          match: '(?<!=)=(?!=)|\\+=|-=|\\*=|/=|%=|\\.\\.|\\.\\.=',
          name: 'keyword.operator.assignment.vim9'
        },
        {match: '->', name: 'keyword.operator.method-call.vim9'},
        {
          match:
            '\\b(is|isnot)([#?])?\\b|[!=]=([#?])?|[><]=?([#?])?|[=!]~([#?])?',
          name: 'keyword.operator.comparison.vim9'
        },
        {match: '&&|\\|\\||!(?![~=])', name: 'keyword.operator.logical.vim9'},
        {
          match: '\\+(?!=)|-(?!=)|\\*(?!=)|/(?!=)|%(?!=)',
          name: 'keyword.operator.arithmetic.vim9'
        },
        {match: '=>', name: 'keyword.operator.lambda.vim9'},
        {match: '\\?|:', name: 'keyword.operator.ternary.vim9'}
      ]
    },
    scriptencoding: {
      patterns: [
        {
          captures: {
            1: {name: 'keyword.control.scriptencoding.vim9'},
            2: {name: 'string.unquoted.encoding.vim9'}
          },
          match: '^\\s*\\b(scripte(?:ncoding)?)\\s+([a-zA-Z0-9_-]+)',
          name: 'meta.scriptencoding.vim9'
        }
      ]
    },
    strings: {
      patterns: [
        {
          begin: "'",
          end: "'",
          name: 'string.quoted.single.vim9',
          patterns: [{match: "''", name: 'constant.character.escape.vim9'}]
        },
        {
          begin: '"',
          end: '"',
          name: 'string.quoted.double.vim9',
          patterns: [
            {match: '\\\\[\\\\"nrtb]', name: 'constant.character.escape.vim9'}
          ]
        },
        {
          begin: '\\$"',
          end: '"',
          name: 'string.interpolated.vim9',
          patterns: [
            {match: '\\{[^}]+\\}', name: 'variable.other.interpolated.vim9'},
            {match: '\\\\[\\\\"nrtb]', name: 'constant.character.escape.vim9'}
          ]
        }
      ]
    },
    'type-annotation': {
      patterns: [
        {
          captures: {1: {name: 'storage.type.vim9'}},
          match:
            ':\\s*(number|string|bool|void|any|list<[^>]+>|dict<[^>]+>|func\\([^)]*\\)(:\\s*\\w+)?|blob|channel|job)',
          name: 'meta.type.annotation.vim9'
        }
      ]
    },
    variables: {
      patterns: [
        {
          match: '\\b(g:|b:|w:|t:|v:)[a-zA-Z_][a-zA-Z0-9_]*\\b',
          name: 'variable.language.vim9'
        },
        {match: '\\b[a-z_][a-zA-Z0-9_]*\\b', name: 'variable.other.vim9'}
      ]
    },
    'vim-expansions': {
      patterns: [
        {
          match:
            '<(abuf|afile|amatch|sfile|slnum|cword|cWORD|cfile|cexpr|q-args|f-args|args|bang|line1|line2|range|count|reg|mods|client)>',
          name: 'constant.character.expansion.vim9'
        }
      ]
    },
    'vim9script-declaration': {
      match: '^\\s*\\b(vim9script)\\b',
      name: 'keyword.control.declaration.vim9script'
    }
  },
  scopeName: 'source.vim9'
}

export default grammar
