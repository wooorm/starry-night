// This is a TextMate grammar distributed by `starry-night`.
// This grammar is developed at
// <https://github.com/sonnyfalk/vscode-dataflex>
// and licensed `mit`.
// See <https://github.com/wooorm/starry-night> for more info.
/**
 * @import {Grammar} from '@wooorm/starry-night'
 */

/** @type {Grammar} */
const grammar = {
  extensions: ['.pkg'],
  names: ['dataflex'],
  patterns: [
    {include: '#keywords'},
    {include: '#types'},
    {include: '#strings'},
    {include: '#numbers'},
    {include: '#comments'},
    {include: '#constants'}
  ],
  repository: {
    comments: {
      patterns: [
        {match: '(//).*$', name: 'comment.line.double-slash.dataflex'},
        {match: '/\\*\\*/', name: 'comment.block.dataflex'},
        {begin: '/\\*(?!\\*)', end: '\\*/', name: 'comment.block.dataflex'}
      ]
    },
    constants: {
      patterns: [
        {
          match: '(?i)(?<![a-z0-9_@#$])(True|False)(?![a-z0-9_@#$])',
          name: 'constant.language.dataflex'
        }
      ]
    },
    keywords: {
      patterns: [
        {
          match:
            '(?i)(?<![a-z0-9_@#$])(Begin|Begin_Row|Begin_Transaction|Case Begin|Cd_Popup_Object|Class|Deferred_View|DFBeginHeader|DFCreate_Menu|Enum_List|Enumeration_List|For|For_All|Function|Object|Composite|Procedure|Procedure_Section|Repeat|Struct|Entity|While|#HEADER|End|Loop|Until|End_Row|End_Transaction|Case End|Cd_End_Object|End_Class|DFEndHeader|End_Pull_Down|End_Menu|End_Enum_List|End_Enumeration_List|End_For_All|End_Function|End_Object|End_Composite|End_Procedure|End_Struct|End_Entity|#ENDHEADER)(?![a-z0-9_@#$])',
          name: 'keyword.control.structure.dataflex'
        },
        {
          match:
            '(?i)(?<![a-z0-9_@#$])(Abort|Abort_Transaction|Activate_View|Add|Add_Index|Add_Relation|All|AmbiguousFunctions|Append|Append_Output|Attach|Between|Break|Broadcast|Broadcast_Focus|by|ByRef|Call_Driver|CallStackDump|Case|channel|Clear|Close|Close_Input|Close_Output|CompilerWarnings|CompilerLevelWarning|Constrain|Constrained_Clear|Constrained_Find|Constraint_Set|Constraint_Validate|Copy_db|Copy_Records|CopyFile|Create_Field|Create_Index|Declare_Datafile|Decrement|Define|Delegate|Delete|Delete_db|Delete_Field|Delete_Index|Do|DFFont|DFFontSize|DFHeaderFrame|DFHeaderLineCheck|DFHeaderMargin|DFHeaderPos|DFHeaderWrap|DFLineCheck|DFTopMargin|DFBottomMargin|DFLeftMargin|DFRightMargin|DFWrite|DFWriteBMP|DFWriteEllip|DFWriteLine|DFWriteLn|DFWriteLnPos|DFWritePos|DFWriteRect|DFWriteXYLine|Direct_Input|Direct_Output|Diskfree|Else|Entry_Item|EraseFile|Error|External_Function|Field|Field_Map|File_Exist|File_Field|Fill_Field|Find|Flush_Output|for|Forward|Found|from|Function_Return|General|Get|Get_Argument_Size|Get_Attribute|Get_Channel_Position|Get_Channel_Size|Get_Current_Directory|Get_Current_Input_Channel|Get_Current_Output_Channel|Get_Current_User_Count|Get_Date_Attribute|Get_Directory|Get_Environment|Get_FieldNumber|Get_Field_Value|Get_FileNumber|Get_File_Mod_Time|Get_File_Path|Get_Icon_Count|Get_Licensed_Max_Users|Get_StrictEval|Get_Transaction_Retry|Get_Windows_Directory|GetDskInfo|Global|Global_Variable|Goto|If|IfExp|IfLine|Import_Class_Protocol|Include_Resource|Include_Text|Increment|Index|Item|Load_Def|Load_Driver|Lock|Login|Logout|Make_Directory|Make_File|Make_Temp_File|Move|NewRecord|Nothing|On_Item|On_Key|Open|Output|Output_Aux_File|Output_Wrap|Overloaded|Playwave|Print|Print_Wrap|Procedure_Return|Property|Read|Read_Block|Read_Hex|Readln|Recursive|Register_Function|Register_Object|Register_Procedure|Registration|Relate|Remove_Directory|RenameFile|Report_Breaks|Reread|Returns|Runprogram|Save|SaveRecord|Self|Send|SeqEof|SeqEol|Set|Set_Argument_Size|Set_Attribute|Set_Channel_Position|Set_Date_Attribute|Set_Directory|Set_Field_Value|Set_File_Mod_Time|Set_Relate|Set_StrictEval|Set_Transaction_Retry|Show|Showln|Sleep|Sort|Start_UI|Structure_Abort|Structure_Copy|Structure_End|Structure_Start|Subtract|Sysdate|Unicode|Unload_Driver|Unlock|Use|Include|Valid_Drive|Vconstrain|Version_Information|Vfind|Wait|WebGet|WebPublishFunction|WebPublishProcedure|WebSet|WebSetResponsive|WebRegisterPath|Write|Write_Hex|Writeln|ZeroFile|ZeroString|#COMMAND|#ENDCOMMAND|#Replace|#Include|#CHKSUB|#IF|#IFSUB|#IFDEF|#IFNDEF|#ELSE|#ENDIF|#Warning)(?![a-z0-9_@#$])',
          name: 'keyword.control.commands.dataflex'
        },
        {
          match: '(?i)(?<![a-z0-9_@#$])(to|of|is a|is an)(?![a-z0-9_@#$])',
          name: 'keyword.control.preposition.dataflex'
        }
      ]
    },
    numbers: {
      patterns: [
        {
          match: '(?<![a-z0-9_@#$])[0-9]+(\\.[0-9]+)?',
          name: 'constant.numeric.decimal.dataflex'
        },
        {
          match: '(?<![a-zA-Z0-9_@#])\\$[0-9a-fA-F]+',
          name: 'constant.numeric.hexadecimal.dataflex'
        },
        {
          match: '(?<![a-zA-Z0-9_@#])\\|CI\\$[0-9a-fA-F]+',
          name: 'constant.numeric.hexadecimal.dataflex'
        }
      ]
    },
    strings: {
      patterns: [
        {begin: '"""', end: '"""', name: 'string.quoted.triple.dataflex'},
        {begin: '@"', end: '"', name: 'string.quoted.multiline.dataflex'},
        {match: '"[^"]*"', name: 'string.quoted.double.dataflex'},
        {match: "'[^']*'", name: 'string.quoted.single.dataflex'}
      ]
    },
    types: {
      patterns: [
        {
          match:
            '(?i)(?<![a-z0-9_@#$])(Boolean|Date|Integer|Number|Real|RowID|String|Address|BigInt|Char|Currency|DateTime|Decimal|DWord|Float|Handle|LongPtr|Pointer|Short|Time|Timespan|UBigInt|UChar|UInteger|ULongPtr|UShort|WString|Variant)(?![a-z0-9_@#$])',
          name: 'storage.type.dataflex'
        }
      ]
    }
  },
  scopeName: 'source.dataflex'
}

export default grammar
