// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/ocamllabs/vscode-ocaml-platform>
// and licensed `isc`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: [],
  names: ['dune'],
  patterns: [{include: '#stanzas'}, {include: '#general'}],
  repository: {
    action: {
      patterns: [
        {
          begin:
            '\\([[:space:]]*(with-stdout-to|with-stdin-from|with-stderr-to|with-outputs-to)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin:
            '\\([[:space:]]*(ignore-stdout-to|ignore-stderr-to|ignore-outputs-to)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(run|dynamic_run)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(with-accepted-exit-codes)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(chdir|setenv)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(progn|echo|write-file|cat|copy|copy\\#)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(system|bash|diff|diff\\?|cmp|no-infer)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(pipe-stdout|pipe-stderr|pipe-outputs)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {include: '#general'}
      ]
    },
    ctypes: {
      patterns: [
        {
          begin: '\\([[:space:]]*(ctypes)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(external_library_name)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(type_description)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(instance)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(functor)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                }
              ]
            },
            {
              begin: '\\([[:space:]]*(function_description)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(instance)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(functor)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(concurrency)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      match:
                        '\\b(sequential|unlocked|lwt_jobs|lwt_preemptive)\\b',
                      name: 'variable.other.declaration.dune'
                    }
                  ]
                },
                {
                  begin: '\\([[:space:]]*(errno_policy)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      match: '\\b(ignore_errno|return_errno)\\b',
                      name: 'variable.other.declaration.dune'
                    }
                  ]
                }
              ]
            },
            {
              begin: '\\([[:space:]]*(build_flags_resolver)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  match: '\\b(pkg_config)\\b',
                  name: 'variable.other.declaration.dune'
                },
                {
                  begin: '\\([[:space:]]*(vendored)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      begin: '\\([[:space:]]*(c_flags|c_library_flags)\\b',
                      beginCaptures: {1: {name: 'keyword.language.dune'}},
                      end: '\\)',
                      patterns: [{include: '#general'}]
                    }
                  ]
                }
              ]
            },
            {
              begin: '\\([[:space:]]*(generated_types)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)'
            },
            {
              begin: '\\([[:space:]]*(generated_entry_point)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)'
            },
            {
              begin: '\\([[:space:]]*(headers)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(include)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(preamble)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                }
              ]
            },
            {
              begin: '\\([[:space:]]*(deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {include: '#general'}
          ]
        }
      ]
    },
    dependencies: {
      patterns: [
        {
          begin: '\\([[:space:]]*(:[[:word:]]+\\b)',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#deps'}, {include: '#general'}]
        },
        {include: '#deps'}
      ]
    },
    deps: {
      patterns: [
        {
          begin: '\\([[:space:]]*(file)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(alias)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(alias_rec)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(glob_files)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(source_tree)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(universe)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(package)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          contentName: 'variable.other.declaration.dune',
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(env_var)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(sandbox)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              match: '\\b(always|none|preserve_file_kind)\\b',
              name: 'constant.language.dune'
            },
            {include: '#general'}
          ]
        },
        {include: '#general'}
      ]
    },
    general: {
      patterns: [
        {begin: ';', end: '$', name: 'comment.line.dune'},
        {
          begin: '"\\\\\\|',
          end: '$',
          name: 'string.quoted.line.dune',
          patterns: [{include: '#escape-characters'}]
        },
        {begin: '"\\\\>', end: '$', name: 'string.quoted.line.dune'},
        {
          begin: '"',
          end: '"',
          name: 'string.quoted.double.dune',
          patterns: [{include: '#escape-characters'}]
        },
        {
          match: '(:[[:word:]_-]+)\\b',
          name: 'entity.name.function.action.dune'
        },
        {
          match: '\\b([[:digit:]](\\.[[:digit:]]+)+)\\b',
          name: 'constant.numeric.dune'
        },
        {match: '\\b(true|false)\\b', name: 'constant.language.dune'},
        {
          begin: '%\\{',
          beginCaptures: {0: {name: 'keyword.operator.dune'}},
          end: '\\}',
          endCaptures: {0: {name: 'keyword.operator.dune'}},
          patterns: [{include: '#variables'}]
        },
        {
          begin: '\\([[:space:]]*(=|<>|>=|<=|<|>)',
          beginCaptures: {1: {name: 'keyword.operator.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(and|or|not)\\b',
          beginCaptures: {1: {name: 'entity.name.function.action.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\(',
          end: '\\)',
          patterns: [
            {match: '/', name: 'keyword.operator.dune'},
            {include: '#general'}
          ]
        }
      ],
      repository: {
        'escape-characters': {
          patterns: [
            {match: '\\\\$', name: 'constant.character.escape.dune'},
            {
              match: '\\\\(n|r|b|t|\\\\|")',
              name: 'constant.character.escape.dune'
            },
            {
              match: '\\\\[[:digit:]]{3}',
              name: 'constant.character.escape.dune'
            },
            {
              match: '\\\\x[[:xdigit:]]{2}',
              name: 'constant.character.escape.dune'
            },
            {
              begin: '(\\%\\{)',
              beginCaptures: {0: {name: 'constant.character.escape.dune'}},
              end: '(\\})',
              endCaptures: {0: {name: 'constant.character.escape.dune'}},
              patterns: [{include: '#variables'}]
            }
          ]
        },
        variables: {
          patterns: [
            {match: ':', name: 'keyword.operator.variable.dune'},
            {match: '=', name: 'keyword.operator.variable.dune'},
            {match: '\\^', name: 'constant.language.variable.action.dune'},
            {
              match:
                '(?<=\\{)(project_root|workspace_root|profile|context_name)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(CC|CXX)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match:
                '(?<=\\{)(ocaml_bin|ocaml|ocamlc|ocamlopt|ocaml_version|ocaml_where)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match:
                '(?<=\\{)(ext_obj|ext_asm|ext_lib|ext_dll|ext_exe|ext_plugin)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match:
                '(?<=\\{)(arch_sixtyfour|architecture|os_type|model|system)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(target|targets|deps)(?=\\})',
              name: 'constant.language.variable.action.dune'
            },
            {
              match: '(?<=\\{)(null)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(ignoring_promoted_rule)(?=\\})',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(ocaml-config)(?=:)',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(env)(?=:)',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(version)(?=:)',
              name: 'constant.language.variable.dune'
            },
            {
              match: '(?<=\\{)(cmo|cmi|cma|cmx|cmxa)(?=:)',
              name: 'constant.language.variable.dune'
            },
            {
              match:
                '(?<=\\{)(dep|exe|bin|bin-available|lib|lib-private|libexec|libexec-private|lib-available)(?=:)',
              name: 'constant.language.variable.action.dune'
            },
            {
              match: '(?<=\\{)(read|read-lines|read-strings)(?=:)',
              name: 'constant.language.variable.action.dune'
            }
          ]
        }
      }
    },
    js_of_ocaml: {
      begin: '\\([[:space:]]*(js_of_ocaml)\\b',
      beginCaptures: {1: {name: 'keyword.language.dune'}},
      end: '\\)',
      patterns: [
        {
          begin:
            '\\([[:space:]]*(javascript_files|wasm_files|flags|build_runtime_flags|link_flags|enabled_if|compilation_mode|sourcemap)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {include: '#general'}
      ]
    },
    library: {
      patterns: [
        {
          begin: '\\([[:space:]]*(name|public_name|package)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          contentName: 'variable.other.declaration.dune',
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(synopsis)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(modules)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(libraries)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#library_dependencies'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(parameters)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(implements)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(default_implementation)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(virtual_modules)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(self_build_stubs_archive)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(library_flags)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(wrapped)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(transition)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(preprocess)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#preprocessing_specs'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(preprocessor_deps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#dependencies'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(deps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((runtime_deps))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#dependencies'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((libraries))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#library_dependencies'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((modules))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((ppx_runtime_libraries))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((preprocessor_deps))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#dependencies'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((preprocess))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [{include: '#preprocessing_specs'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(optional)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)'
        },
        {
          begin: '\\([[:space:]]*(empty_module_interface_if_absent)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)'
        },
        {
          begin: '\\([[:space:]]*(public_headers)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(allow_unused_libraries)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(lint)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#preprocessing_specs'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(instrumentation)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(backend)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(flags|deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(extra_objects)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(files|archives)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(stdlib)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin:
                '\\([[:space:]]*(modules_before_stdlib|exit_module|internal_modules|experimental_building_ocaml_compiler_with_dune)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(special_builtin_support)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              match: '\\b(findlib_dynload)\\b',
              name: 'variable.other.declaration.dune'
            },
            {
              begin: '\\([[:space:]]*(build_info|configurator|dune_site)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(data_module|api_version|plugins)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(foreign_archives)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          contentName: 'variable.other.declaration.dune',
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(foreign_stubs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(names)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(language)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(c|cxx)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(flags)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(c_flags|cxx_flags)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(include_dirs)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(extra_deps)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            }
          ]
        },
        {
          begin:
            '\\([[:space:]]*(c_names|c_flags|cxx_names|cxx_flags|install_c_headers)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(modes)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              match: '\\b(byte|native|best|melange)\\b',
              name: 'variable.other.declaration.dune'
            },
            {
              begin: '\\([[:space:]]*(byte|native|best)\\b',
              beginCaptures: {1: {name: 'variable.other.declaration.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(no_dynlink)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(kind)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              match:
                '\\b(normal|parameter|virtual|ppx_rewriter|ppx_deriver)\\b',
              name: 'variable.other.declaration.dune'
            },
            {
              begin:
                '\\([[:space:]]*(normal|ppx_rewriter|ppx_deriver|cookies)\\b',
              beginCaptures: {1: {name: 'variable.other.declaration.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(ppx_runtime_libraries)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(virtual_deps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(flags)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(private_modules)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(allow_overlapping_dependencies)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(enabled_if)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {include: '#js_of_ocaml'},
        {include: '#wasm_of_ocaml'},
        {
          begin: '\\([[:space:]]*(inline_tests)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(executable)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(flags)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(preprocess)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {include: '#preprocessing_specs'},
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(backend|flags|libraries)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(flags)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(root_module)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {include: '#ctypes'},
        {
          begin: '\\([[:space:]]*(ocamlopt_flags)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(ocamlc_flags)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(c_library_flags|library_flags)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(modules_without_implementation|)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {include: '#general'}
      ]
    },
    library_dependencies: {
      patterns: [
        {
          begin: '\\([[:space:]]*(instantiate)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {match: ':as\\b', name: 'keyword.language.dune'},
            {include: '#general'}
          ]
        },
        {
          patterns: [
            {
              contentName: 'variable.other.declaration.dune',
              match: '\\b(select|from)\\b',
              name: 'constant.language.dune',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          patterns: [
            {
              begin: '\\([[:space:]]*(re-export)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#library'}, {include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {include: '#general'}
      ]
    },
    menhir: {
      patterns: [
        {
          begin: '\\([[:space:]]*(menhir)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin:
                '\\([[:space:]]*(modules|merge_into|flags|infer|explain)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        }
      ]
    },
    preprocessing_specs: {
      patterns: [
        {
          match: '\\b(no_preprocessing)\\b',
          name: 'constant.language.dune',
          patterns: [{include: '#general'}]
        },
        {
          match: '\\b(future_syntax)\\b',
          name: 'constant.language.dune',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(pps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(action)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#action'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(staged_pps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        }
      ]
    },
    stanzas: {
      patterns: [
        {
          begin: '\\([[:space:]]*(jbuild_version)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          contentName: 'constant.language.dune',
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(library)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#library'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(library_parameter)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#library'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(foreign_library)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(names)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin:
                '\\([[:space:]]*(archive_name|language|include_dir|enabled_if)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(deprecated_library_name)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(old_public_name|new_public_name)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            }
          ]
        },
        {
          begin: '\\([[:space:]]*(executable)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#library'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(executables)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(names|public_names)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#library'},
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(rule)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(target|targets)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(action)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#action'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(mode)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(standard|fallback)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(promote)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      begin: '\\([[:space:]]*(until_clean|into|only)\\b',
                      beginCaptures: {1: {name: 'keyword.language.dune'}},
                      end: '\\)',
                      patterns: [{include: '#general'}]
                    },
                    {
                      begin: '\\([[:space:]]*(only)\\b',
                      beginCaptures: {1: {name: 'keyword.language.dune'}},
                      end: '\\)',
                      patterns: [{include: '#general'}]
                    }
                  ]
                },
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(fallback)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(locks)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(alias|aliases)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(enabled_if)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#action'},
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(ocamllex)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(modules|mode)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(ocamlyacc)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(modules|mode)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {include: '#menhir'},
        {
          begin: '\\([[:space:]]*(cinaps)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(files|libraries)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(documentation)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(mld_files)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            }
          ]
        },
        {
          begin: '\\([[:space:]]*(alias)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(name)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(action)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#action'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(enabled_if)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#action'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(locks)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(install)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(files)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(section)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  match:
                    '\\b(lib|lib_root|libexec|libexec_root|bin|sbin|toplevel|share|share_root|etc|stublibs|doc|man|misc)\\b',
                  name: 'variable.other.declaration.dune'
                },
                {
                  begin: '\\([[:space:]]*(site)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                }
              ]
            },
            {
              begin: '\\([[:space:]]*(package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)'
            }
          ]
        },
        {
          begin: '\\([[:space:]]*(copy_files|copy_files#)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin:
                '\\([[:space:]]*(files|alias|mode|enabled_if|only_sources)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            }
          ]
        },
        {
          begin: '\\([[:space:]]*(env)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*([[:word:]]+)\\b',
              beginCaptures: {1: {name: 'variable.other.declaration.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(flags)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin:
                    '\\([[:space:]]*(ocamlc_flags|ocamlopt_flags|c_flags|cxx_flags|menhir_flags|link_flags)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(env-vars)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  contentName: 'variable.other.declaration.dune',
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#menhir'},
                {include: '#js_of_ocaml'},
                {
                  begin: '\\([[:space:]]*(binaries)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(inline_tests|odoc)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {
                  begin: '\\([[:space:]]*(coq|rocq)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      begin: '\\([[:space:]]*(flags)\\b',
                      beginCaptures: {1: {name: 'keyword.language.dune'}},
                      end: '\\)',
                      patterns: [{include: '#general'}]
                    },
                    {include: '#general'}
                  ]
                },
                {
                  begin: '\\([[:space:]]*(formatting)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [
                    {
                      begin: '\\([[:space:]]*(enabled_for)\\b',
                      beginCaptures: {1: {name: 'keyword.language.dune'}},
                      end: '\\)',
                      patterns: [{include: '#general'}]
                    },
                    {include: '#general'}
                  ]
                },
                {
                  begin: '\\([[:space:]]*(bin_annot)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(include)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(test)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(action)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#action'}, {include: '#general'}]
            },
            {include: '#library'},
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(tests)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(names)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(action)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#action'}, {include: '#general'}]
            },
            {include: '#library'},
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(cram)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(applies_to)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(enabled_if)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(alias)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(locks)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(runtest_alias)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(timeout)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(dirs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(data_only_dirs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(ignored_subdirs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(vendored_dirs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(include_subdirs)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              match: '\\b(no|qualified|unqualified)\\b',
              name: 'variable.other.declaration.dune',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(toplevel)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(name)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(preprocess)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {include: '#preprocessing_specs'},
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(libraries)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(subdir)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '$self'}, {include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(dynamic_include)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*(using)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {
          begin: '\\([[:space:]]*((coq|rocq).theory)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(name|package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(generate_project_file)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)'
            },
            {
              begin:
                '\\([[:space:]]*(synopsis|modules|libraries|flags|mode|theories|plugins|modules_flags|rocqdep_flags|rocqdoc_flags|rocqdoc_header|rocqdoc_footer)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(stdlib)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {match: '\\b(yes|no)\\b', name: 'constant.language.dune'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*((coq|rocq).pp)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(modules)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*((coq|rocq).extraction)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin:
                '\\([[:space:]]*(prelude|extracted_modules|libraries|flags|theories|mode|public_name)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(mdx)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(packages)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin:
                '\\([[:space:]]*(files|preludes|deps|libraries|enabled_if|package|locks)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(plugin)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(name|package)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(libraries|optional)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(site)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(package)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  contentName: 'variable.other.declaration.dune',
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(generate_sites_module)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(module)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(sourceroot)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(relocatable)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(sites)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(plugins)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(package)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  contentName: 'variable.other.declaration.dune',
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {include: '#general'}
          ]
        },
        {
          begin: '\\([[:space:]]*(melange)(\\.)((emit))\\b',
          beginCaptures: {
            1: {name: 'keyword.language.dune'},
            2: {name: 'keyword.operator.dune'},
            3: {name: 'keyword.language.dune'}
          },
          end: '\\)',
          patterns: [
            {
              begin: '\\([[:space:]]*(target)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              contentName: 'variable.other.declaration.dune',
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(alias)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(module_systems)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  match: '\\b(es6|commonjs)\\b',
                  name: 'variable.other.declaration.dune'
                },
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(runtime_deps)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#dependencies'}, {include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(emit_stdlib)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {
              begin: '\\([[:space:]]*(promote)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [
                {
                  begin: '\\([[:space:]]*(until-clean|into|only)\\b',
                  beginCaptures: {1: {name: 'keyword.language.dune'}},
                  end: '\\)',
                  patterns: [{include: '#general'}]
                },
                {include: '#general'}
              ]
            },
            {
              begin: '\\([[:space:]]*(compile_flags)\\b',
              beginCaptures: {1: {name: 'keyword.language.dune'}},
              end: '\\)',
              patterns: [{include: '#general'}]
            },
            {include: '#library'},
            {include: '#general'}
          ]
        },
        {include: '#general'}
      ]
    },
    wasm_of_ocaml: {
      begin: '\\([[:space:]]*(wasm_of_ocaml)\\b',
      beginCaptures: {1: {name: 'keyword.language.dune'}},
      end: '\\)',
      patterns: [
        {
          begin:
            '\\([[:space:]]*(javascript_files|wasm_files|flags|build_runtime_flags|link_flags|enabled_if|compilation_mode|sourcemap)\\b',
          beginCaptures: {1: {name: 'keyword.language.dune'}},
          end: '\\)',
          patterns: [{include: '#general'}]
        },
        {include: '#general'}
      ]
    }
  },
  scopeName: 'source.dune'
}

export default grammar
