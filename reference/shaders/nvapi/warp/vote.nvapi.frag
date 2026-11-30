#version 460
#extension GL_KHR_shader_subgroup_basic : require
#extension GL_EXT_demote_to_helper_invocation : require
#extension GL_KHR_shader_subgroup_ballot : require

layout(location = 0) out uvec4 SV_Target;

void main()
{
    uint _19 = uint(int(gl_FragCoord.x)) & 1u;
    bool _28 = helperInvocationEXT();
    uvec4 _31 = subgroupBallot((_19 != 0u) && (!_28));
    bool _41 = helperInvocationEXT();
    uvec4 _44 = subgroupBallot((_19 == 0u) && (!_41));
    bool _51 = helperInvocationEXT();
    SV_Target.x = gl_SubgroupInvocationID & 31u;
    SV_Target.y = (_31[gl_SubgroupInvocationID >> 5u] != 0u) ? 4294967295u : 0u;
    SV_Target.z = (_44[gl_SubgroupInvocationID >> 5u] == 0u) ? 4294967295u : 0u;
    SV_Target.w = subgroupBallot((_19 != 0u) && (!_51))[gl_SubgroupInvocationID >> 5u];
}


#if 0
// SPIR-V disassembly
// HeuristicWaveSizeMin(32)
; SPIR-V
; Version: 1.6
; Generator: Unknown(30017); 21022
; Bound: 65
; Schema: 0
OpCapability Shader
OpCapability GroupNonUniform
OpCapability GroupNonUniformBallot
OpCapability VulkanMemoryModel
OpCapability DemoteToHelperInvocation
OpExtension "SPV_EXT_demote_to_helper_invocation"
OpMemoryModel Logical Vulkan
OpEntryPoint Fragment %3 "main" %8 %12 %23
OpExecutionMode %3 OriginUpperLeft
OpName %3 "main"
OpName %8 "SV_Position"
OpName %12 "SV_Target"
OpDecorate %8 BuiltIn FragCoord
OpDecorate %12 Location 0
OpDecorate %23 BuiltIn SubgroupLocalInvocationId
OpDecorate %23 Flat
%1 = OpTypeVoid
%2 = OpTypeFunction %1
%5 = OpTypeFloat 32
%6 = OpTypeVector %5 4
%7 = OpTypePointer Input %6
%8 = OpVariable %7 Input
%9 = OpTypeInt 32 0
%10 = OpTypeVector %9 4
%11 = OpTypePointer Output %10
%12 = OpVariable %11 Output
%14 = OpTypePointer Input %5
%16 = OpConstant %9 0
%20 = OpConstant %9 1
%22 = OpTypePointer Input %9
%23 = OpVariable %22 Input
%25 = OpConstant %9 31
%26 = OpTypeBool
%32 = OpConstant %9 3
%35 = OpConstant %9 5
%39 = OpConstant %9 4294967295
%58 = OpTypePointer Output %9
%62 = OpConstant %9 2
%3 = OpFunction %1 None %2
%4 = OpLabel
OpBranch %64
%64 = OpLabel
%15 = OpAccessChain %14 %8 %16
%17 = OpLoad %5 %15
%18 = OpConvertFToS %9 %17
%19 = OpBitwiseAnd %9 %18 %20
%21 = OpLoad %9 %23
%24 = OpBitwiseAnd %9 %21 %25
%27 = OpINotEqual %26 %19 %16
%28 = OpIsHelperInvocationEXT %26
%29 = OpLogicalNot %26 %28
%30 = OpLogicalAnd %26 %27 %29
%31 = OpGroupNonUniformBallot %10 %32 %30
%34 = OpLoad %9 %23
%33 = OpShiftRightLogical %9 %34 %35
%36 = OpVectorExtractDynamic %9 %31 %33
%37 = OpINotEqual %26 %36 %16
%38 = OpSelect %9 %37 %39 %16
%40 = OpIEqual %26 %19 %16
%41 = OpIsHelperInvocationEXT %26
%42 = OpLogicalNot %26 %41
%43 = OpLogicalAnd %26 %40 %42
%44 = OpGroupNonUniformBallot %10 %32 %43
%46 = OpLoad %9 %23
%45 = OpShiftRightLogical %9 %46 %35
%47 = OpVectorExtractDynamic %9 %44 %45
%48 = OpIEqual %26 %47 %16
%49 = OpSelect %9 %48 %39 %16
%50 = OpINotEqual %26 %19 %16
%51 = OpIsHelperInvocationEXT %26
%52 = OpLogicalNot %26 %51
%53 = OpLogicalAnd %26 %50 %52
%54 = OpGroupNonUniformBallot %10 %32 %53
%56 = OpLoad %9 %23
%55 = OpShiftRightLogical %9 %56 %35
%57 = OpVectorExtractDynamic %9 %54 %55
%59 = OpAccessChain %58 %12 %16
OpStore %59 %24
%60 = OpAccessChain %58 %12 %20
OpStore %60 %38
%61 = OpAccessChain %58 %12 %62
OpStore %61 %49
%63 = OpAccessChain %58 %12 %32
OpStore %63 %57
OpReturn
OpFunctionEnd
#endif
