#version 460
#extension GL_EXT_shader_explicit_arithmetic_types_int16 : require
#extension GL_EXT_shader_16bit_storage : require
#if defined(GL_AMD_gpu_shader_half_float)
#extension GL_AMD_gpu_shader_half_float : require
#elif defined(GL_EXT_shader_explicit_arithmetic_types_float16)
#extension GL_EXT_shader_explicit_arithmetic_types_float16 : require
#else
#error No extension available for FP16.
#endif
#extension GL_EXT_buffer_reference2 : require
#extension GL_EXT_nonuniform_qualifier : require

layout(set = 15, binding = 0, std430) restrict readonly buffer SSBO_Offsets
{
    uvec2 _m0[];
} _13;

layout(set = 1, binding = 0, std430) restrict readonly buffer SSBO
{
    uint _m0[];
} _18[];

layout(set = 1, binding = 0, std430) restrict readonly buffer _22_25
{
    u16vec2 _m0[];
} _25[];

layout(set = 1, binding = 0, std430) restrict readonly buffer _28_31
{
    u16vec4 _m0[];
} _31[];

layout(set = 1, binding = 0, std430) restrict readonly buffer _34_37
{
    uvec4 _m0[];
} _37[];

layout(set = 4, binding = 0, std430) readonly buffer _39_42
{
    uint _m0[];
} _42[];

layout(set = 4, binding = 0, std430) readonly buffer _44_47
{
    u16vec2 _m0[];
} _47[];

layout(set = 4, binding = 0, std430) buffer _49_52
{
    u16vec4 _m0[];
} _52[];

layout(set = 4, binding = 0, std430) buffer _54_57
{
    uvec4 _m0[];
} _57[];

layout(push_constant, std430) uniform RootConstants
{
    uint _m0;
    uint _m1;
    uint _m2;
    uint _m3;
    uint _m4;
    uint _m5;
    uint _m6;
    uint _m7;
} registers;

layout(location = 0) flat in uint INDEX;
layout(location = 1) flat in ivec4 UV;
layout(location = 0) out vec4 SV_Target;

void main()
{
    uint _72 = uint(UV.x);
    uint _76 = uint(UV.y);
    uint _80 = uint(UV.z);
    uint _84 = uint(UV.w);
    uvec2 _93 = _13._m0[registers._m1] >> uvec2(2u);
    uint _108 = registers._m1 + 1u;
    uvec2 _113 = _13._m0[_108] >> uvec2(2u);
    f16vec2 _125 = uint16BitsToFloat16(_25[_108]._m0[(_76 < _113.y) ? (_76 + _113.x) : 1073741823u]);
    uint _133 = registers._m4 + 2u;
    uvec2 _138 = _13._m0[_133] >> uvec2(2u);
    uint _145 = _42[_133]._m0[(_80 < _138.y) ? (_80 + _138.x) : 1073741820u];
    uint _150 = registers._m4 + 3u;
    uvec2 _155 = _13._m0[_150] >> uvec2(2u);
    u16vec2 _162 = _47[_150]._m0[(_84 < _155.y) ? (_84 + _155.x) : 1073741823u];
    f16vec2 _163 = uint16BitsToFloat16(_162);
    uint _171 = registers._m1 + 4u;
    uvec2 _178 = _13._m0[_171] >> uvec2(3u);
    f16vec4 _190 = uint16BitsToFloat16(_31[_171]._m0[(1u < _178.y) ? (1u + _178.x) : 536870911u]);
    uvec2 _203 = _13._m0[_171] >> uvec2(4u);
    vec4 _214 = uintBitsToFloat(_37[_171]._m0[(1u < _203.y) ? (1u + _203.x) : 268435455u]);
    uint _225 = registers._m4 + 5u;
    uvec2 _233 = _13._m0[_225] >> uvec2(3u);
    u16vec4 _240 = _52[_225]._m0[(1u < _233.y) ? (1u + _233.x) : 536870911u];
    f16vec4 _241 = uint16BitsToFloat16(_240);
    float _250 = (((float(_163.y) + uintBitsToFloat(_18[registers._m1]._m0[(_72 < _93.y) ? (_72 + _93.x) : 1073741820u])) + float(_190.x)) + _214.x) + float(_241.x);
    float _251 = ((float(_190.y) + float(_125.x)) + _214.y) + float(_241.y);
    float _252 = (((uintBitsToFloat(_145) + float(_125.y)) + float(_190.z)) + _214.z) + float(_241.z);
    float _253 = ((float(_190.w) + float(_163.x)) + _214.w) + float(_241.w);
    uvec2 _254 = _13._m0[_225] >> uvec2(4u);
    _57[_225]._m0[(1u < _254.y) ? (1u + _254.x) : 268435455u] = uvec4(floatBitsToUint(_250), floatBitsToUint(_251), floatBitsToUint(_252), floatBitsToUint(_253));
    SV_Target.x = _250;
    SV_Target.y = _251;
    SV_Target.z = _252;
    SV_Target.w = _253;
}


#if 0
// SPIR-V disassembly
; SPIR-V
; Version: 1.6
; Generator: Unknown(30017); 21022
; Bound: 272
; Schema: 0
OpCapability Shader
OpCapability Float16
OpCapability Int16
OpCapability StorageBuffer16BitAccess
OpCapability DenormPreserve
OpCapability RuntimeDescriptorArray
OpCapability VulkanMemoryModel
OpCapability PhysicalStorageBufferAddresses
OpExtension "SPV_EXT_descriptor_indexing"
OpExtension "SPV_KHR_float_controls"
OpExtension "SPV_KHR_physical_storage_buffer"
OpMemoryModel PhysicalStorageBuffer64 Vulkan
OpEntryPoint Fragment %3 "main" %8 %13 %18 %25 %31 %37 %42 %47 %52 %57 %59 %63 %67
OpExecutionMode %3 OriginUpperLeft
OpExecutionMode %3 DenormPreserve 16
OpName %3 "main"
OpName %6 "RootConstants"
OpName %8 "registers"
OpName %11 "SSBO_Offsets"
OpName %15 "SSBO"
OpName %22 "SSBO"
OpName %28 "SSBO"
OpName %34 "SSBO"
OpName %39 "SSBO"
OpName %44 "SSBO"
OpName %49 "SSBO"
OpName %54 "SSBO"
OpName %59 "INDEX"
OpName %63 "UV"
OpName %67 "SV_Target"
OpDecorate %6 Block
OpMemberDecorate %6 0 Offset 0
OpMemberDecorate %6 1 Offset 4
OpMemberDecorate %6 2 Offset 8
OpMemberDecorate %6 3 Offset 12
OpMemberDecorate %6 4 Offset 16
OpMemberDecorate %6 5 Offset 20
OpMemberDecorate %6 6 Offset 24
OpMemberDecorate %6 7 Offset 28
OpDecorate %10 ArrayStride 8
OpMemberDecorate %11 0 Offset 0
OpDecorate %11 Block
OpDecorate %13 DescriptorSet 15
OpDecorate %13 Binding 0
OpDecorate %13 NonWritable
OpDecorate %13 Restrict
OpDecorate %14 ArrayStride 4
OpMemberDecorate %15 0 Offset 0
OpDecorate %15 Block
OpDecorate %18 DescriptorSet 1
OpDecorate %18 Binding 0
OpDecorate %18 NonWritable
OpDecorate %18 Restrict
OpDecorate %21 ArrayStride 4
OpMemberDecorate %22 0 Offset 0
OpDecorate %22 Block
OpDecorate %25 DescriptorSet 1
OpDecorate %25 Binding 0
OpDecorate %25 NonWritable
OpDecorate %25 Restrict
OpDecorate %27 ArrayStride 8
OpMemberDecorate %28 0 Offset 0
OpDecorate %28 Block
OpDecorate %31 DescriptorSet 1
OpDecorate %31 Binding 0
OpDecorate %31 NonWritable
OpDecorate %31 Restrict
OpDecorate %33 ArrayStride 16
OpMemberDecorate %34 0 Offset 0
OpDecorate %34 Block
OpDecorate %37 DescriptorSet 1
OpDecorate %37 Binding 0
OpDecorate %37 NonWritable
OpDecorate %37 Restrict
OpDecorate %38 ArrayStride 4
OpMemberDecorate %39 0 Offset 0
OpDecorate %39 Block
OpDecorate %42 DescriptorSet 4
OpDecorate %42 Binding 0
OpDecorate %42 NonWritable
OpDecorate %43 ArrayStride 4
OpMemberDecorate %44 0 Offset 0
OpDecorate %44 Block
OpDecorate %47 DescriptorSet 4
OpDecorate %47 Binding 0
OpDecorate %47 NonWritable
OpDecorate %48 ArrayStride 8
OpMemberDecorate %49 0 Offset 0
OpDecorate %49 Block
OpDecorate %52 DescriptorSet 4
OpDecorate %52 Binding 0
OpDecorate %52 Aliased
OpDecorate %53 ArrayStride 16
OpMemberDecorate %54 0 Offset 0
OpDecorate %54 Block
OpDecorate %57 DescriptorSet 4
OpDecorate %57 Binding 0
OpDecorate %57 Aliased
OpDecorate %59 Flat
OpDecorate %59 Location 0
OpDecorate %63 Flat
OpDecorate %63 Location 1
OpDecorate %67 Location 0
%1 = OpTypeVoid
%2 = OpTypeFunction %1
%5 = OpTypeInt 32 0
%6 = OpTypeStruct %5 %5 %5 %5 %5 %5 %5 %5
%7 = OpTypePointer PushConstant %6
%8 = OpVariable %7 PushConstant
%9 = OpTypeVector %5 2
%10 = OpTypeRuntimeArray %9
%11 = OpTypeStruct %10
%12 = OpTypePointer StorageBuffer %11
%13 = OpVariable %12 StorageBuffer
%14 = OpTypeRuntimeArray %5
%15 = OpTypeStruct %14
%16 = OpTypeRuntimeArray %15
%17 = OpTypePointer StorageBuffer %16
%18 = OpVariable %17 StorageBuffer
%19 = OpTypeInt 16 0
%20 = OpTypeVector %19 2
%21 = OpTypeRuntimeArray %20
%22 = OpTypeStruct %21
%23 = OpTypeRuntimeArray %22
%24 = OpTypePointer StorageBuffer %23
%25 = OpVariable %24 StorageBuffer
%26 = OpTypeVector %19 4
%27 = OpTypeRuntimeArray %26
%28 = OpTypeStruct %27
%29 = OpTypeRuntimeArray %28
%30 = OpTypePointer StorageBuffer %29
%31 = OpVariable %30 StorageBuffer
%32 = OpTypeVector %5 4
%33 = OpTypeRuntimeArray %32
%34 = OpTypeStruct %33
%35 = OpTypeRuntimeArray %34
%36 = OpTypePointer StorageBuffer %35
%37 = OpVariable %36 StorageBuffer
%38 = OpTypeRuntimeArray %5
%39 = OpTypeStruct %38
%40 = OpTypeRuntimeArray %39
%41 = OpTypePointer StorageBuffer %40
%42 = OpVariable %41 StorageBuffer
%43 = OpTypeRuntimeArray %20
%44 = OpTypeStruct %43
%45 = OpTypeRuntimeArray %44
%46 = OpTypePointer StorageBuffer %45
%47 = OpVariable %46 StorageBuffer
%48 = OpTypeRuntimeArray %26
%49 = OpTypeStruct %48
%50 = OpTypeRuntimeArray %49
%51 = OpTypePointer StorageBuffer %50
%52 = OpVariable %51 StorageBuffer
%53 = OpTypeRuntimeArray %32
%54 = OpTypeStruct %53
%55 = OpTypeRuntimeArray %54
%56 = OpTypePointer StorageBuffer %55
%57 = OpVariable %56 StorageBuffer
%58 = OpTypePointer Input %5
%59 = OpVariable %58 Input
%60 = OpTypeInt 32 1
%61 = OpTypeVector %60 4
%62 = OpTypePointer Input %61
%63 = OpVariable %62 Input
%64 = OpTypeFloat 32
%65 = OpTypeVector %64 4
%66 = OpTypePointer Output %65
%67 = OpVariable %66 Output
%68 = OpTypePointer Input %60
%70 = OpConstant %5 0
%74 = OpConstant %5 1
%78 = OpConstant %5 2
%82 = OpConstant %5 3
%85 = OpTypePointer PushConstant %5
%88 = OpTypePointer StorageBuffer %15
%90 = OpTypePointer StorageBuffer %9
%94 = OpConstantComposite %9 %78 %78
%98 = OpTypeBool
%101 = OpConstant %5 1073741820
%102 = OpTypePointer StorageBuffer %5
%109 = OpTypePointer StorageBuffer %22
%119 = OpConstant %5 1073741823
%120 = OpTypePointer StorageBuffer %20
%123 = OpTypeFloat 16
%124 = OpTypeVector %123 2
%131 = OpConstant %5 4
%134 = OpTypePointer StorageBuffer %39
%151 = OpTypePointer StorageBuffer %44
%172 = OpTypePointer StorageBuffer %28
%174 = OpTypePointer StorageBuffer %34
%179 = OpConstantComposite %9 %82 %82
%185 = OpConstant %5 536870911
%186 = OpTypePointer StorageBuffer %26
%189 = OpTypeVector %123 4
%204 = OpConstantComposite %9 %131 %131
%210 = OpConstant %5 268435455
%211 = OpTypePointer StorageBuffer %32
%226 = OpConstant %5 5
%227 = OpTypePointer StorageBuffer %49
%229 = OpTypePointer StorageBuffer %54
%266 = OpTypePointer Output %64
%3 = OpFunction %1 None %2
%4 = OpLabel
OpBranch %271
%271 = OpLabel
%69 = OpAccessChain %68 %63 %70
%71 = OpLoad %60 %69
%72 = OpBitcast %5 %71
%73 = OpAccessChain %68 %63 %74
%75 = OpLoad %60 %73
%76 = OpBitcast %5 %75
%77 = OpAccessChain %68 %63 %78
%79 = OpLoad %60 %77
%80 = OpBitcast %5 %79
%81 = OpAccessChain %68 %63 %82
%83 = OpLoad %60 %81
%84 = OpBitcast %5 %83
%86 = OpAccessChain %85 %8 %74
%87 = OpLoad %5 %86
%89 = OpAccessChain %88 %18 %87
%91 = OpAccessChain %90 %13 %70 %87
%92 = OpLoad %9 %91
%93 = OpShiftRightLogical %9 %92 %94
%95 = OpCompositeExtract %5 %93 0
%96 = OpCompositeExtract %5 %93 1
%97 = OpIAdd %5 %72 %95
%99 = OpULessThan %98 %72 %96
%100 = OpSelect %5 %99 %97 %101
%103 = OpAccessChain %102 %89 %70 %100
%104 = OpLoad %5 %103
%105 = OpBitcast %64 %104
%106 = OpAccessChain %85 %8 %74
%107 = OpLoad %5 %106
%108 = OpIAdd %5 %107 %74
%110 = OpAccessChain %109 %25 %108
%111 = OpAccessChain %90 %13 %70 %108
%112 = OpLoad %9 %111
%113 = OpShiftRightLogical %9 %112 %94
%114 = OpCompositeExtract %5 %113 0
%115 = OpCompositeExtract %5 %113 1
%116 = OpIAdd %5 %76 %114
%117 = OpULessThan %98 %76 %115
%118 = OpSelect %5 %117 %116 %119
%121 = OpAccessChain %120 %110 %70 %118
%122 = OpLoad %20 %121
%125 = OpBitcast %124 %122
%126 = OpCompositeExtract %123 %125 0
%127 = OpCompositeExtract %123 %125 1
%128 = OpFConvert %64 %126
%129 = OpFConvert %64 %127
%130 = OpAccessChain %85 %8 %131
%132 = OpLoad %5 %130
%133 = OpIAdd %5 %132 %78
%135 = OpAccessChain %134 %42 %133
%136 = OpAccessChain %90 %13 %70 %133
%137 = OpLoad %9 %136
%138 = OpShiftRightLogical %9 %137 %94
%139 = OpCompositeExtract %5 %138 0
%140 = OpCompositeExtract %5 %138 1
%141 = OpIAdd %5 %80 %139
%142 = OpULessThan %98 %80 %140
%143 = OpSelect %5 %142 %141 %101
%144 = OpAccessChain %102 %135 %70 %143
%145 = OpLoad %5 %144 NonPrivatePointer
%146 = OpBitcast %64 %145
%147 = OpFAdd %64 %146 %129
%148 = OpAccessChain %85 %8 %131
%149 = OpLoad %5 %148
%150 = OpIAdd %5 %149 %82
%152 = OpAccessChain %151 %47 %150
%153 = OpAccessChain %90 %13 %70 %150
%154 = OpLoad %9 %153
%155 = OpShiftRightLogical %9 %154 %94
%156 = OpCompositeExtract %5 %155 0
%157 = OpCompositeExtract %5 %155 1
%158 = OpIAdd %5 %84 %156
%159 = OpULessThan %98 %84 %157
%160 = OpSelect %5 %159 %158 %119
%161 = OpAccessChain %120 %152 %70 %160
%162 = OpLoad %20 %161 NonPrivatePointer
%163 = OpBitcast %124 %162
%164 = OpCompositeExtract %123 %163 0
%165 = OpCompositeExtract %123 %163 1
%166 = OpFConvert %64 %164
%167 = OpFConvert %64 %165
%168 = OpFAdd %64 %167 %105
%169 = OpAccessChain %85 %8 %74
%170 = OpLoad %5 %169
%171 = OpIAdd %5 %170 %131
%173 = OpAccessChain %172 %31 %171
%175 = OpAccessChain %174 %37 %171
%176 = OpAccessChain %90 %13 %70 %171
%177 = OpLoad %9 %176
%178 = OpShiftRightLogical %9 %177 %179
%180 = OpCompositeExtract %5 %178 0
%181 = OpCompositeExtract %5 %178 1
%182 = OpIAdd %5 %74 %180
%183 = OpULessThan %98 %74 %181
%184 = OpSelect %5 %183 %182 %185
%187 = OpAccessChain %186 %173 %70 %184
%188 = OpLoad %26 %187
%190 = OpBitcast %189 %188
%191 = OpCompositeExtract %123 %190 0
%192 = OpCompositeExtract %123 %190 1
%193 = OpCompositeExtract %123 %190 2
%194 = OpCompositeExtract %123 %190 3
%195 = OpFConvert %64 %191
%196 = OpFConvert %64 %192
%197 = OpFConvert %64 %193
%198 = OpFConvert %64 %194
%199 = OpFAdd %64 %168 %195
%200 = OpFAdd %64 %196 %128
%201 = OpFAdd %64 %147 %197
%202 = OpFAdd %64 %198 %166
%203 = OpShiftRightLogical %9 %177 %204
%205 = OpCompositeExtract %5 %203 0
%206 = OpCompositeExtract %5 %203 1
%207 = OpIAdd %5 %74 %205
%208 = OpULessThan %98 %74 %206
%209 = OpSelect %5 %208 %207 %210
%212 = OpAccessChain %211 %175 %70 %209
%213 = OpLoad %32 %212
%214 = OpBitcast %65 %213
%215 = OpCompositeExtract %64 %214 0
%216 = OpCompositeExtract %64 %214 1
%217 = OpCompositeExtract %64 %214 2
%218 = OpCompositeExtract %64 %214 3
%219 = OpFAdd %64 %199 %215
%220 = OpFAdd %64 %200 %216
%221 = OpFAdd %64 %201 %217
%222 = OpFAdd %64 %202 %218
%223 = OpAccessChain %85 %8 %131
%224 = OpLoad %5 %223
%225 = OpIAdd %5 %224 %226
%228 = OpAccessChain %227 %52 %225
%230 = OpAccessChain %229 %57 %225
%231 = OpAccessChain %90 %13 %70 %225
%232 = OpLoad %9 %231
%233 = OpShiftRightLogical %9 %232 %179
%234 = OpCompositeExtract %5 %233 0
%235 = OpCompositeExtract %5 %233 1
%236 = OpIAdd %5 %74 %234
%237 = OpULessThan %98 %74 %235
%238 = OpSelect %5 %237 %236 %185
%239 = OpAccessChain %186 %228 %70 %238
%240 = OpLoad %26 %239 NonPrivatePointer
%241 = OpBitcast %189 %240
%242 = OpCompositeExtract %123 %241 0
%243 = OpCompositeExtract %123 %241 1
%244 = OpCompositeExtract %123 %241 2
%245 = OpCompositeExtract %123 %241 3
%246 = OpFConvert %64 %242
%247 = OpFConvert %64 %243
%248 = OpFConvert %64 %244
%249 = OpFConvert %64 %245
%250 = OpFAdd %64 %219 %246
%251 = OpFAdd %64 %220 %247
%252 = OpFAdd %64 %221 %248
%253 = OpFAdd %64 %222 %249
%254 = OpShiftRightLogical %9 %232 %204
%255 = OpCompositeExtract %5 %254 0
%256 = OpCompositeExtract %5 %254 1
%257 = OpIAdd %5 %74 %255
%258 = OpULessThan %98 %74 %256
%259 = OpSelect %5 %258 %257 %210
%260 = OpBitcast %5 %250
%261 = OpBitcast %5 %251
%262 = OpBitcast %5 %252
%263 = OpBitcast %5 %253
%264 = OpCompositeConstruct %32 %260 %261 %262 %263
%265 = OpAccessChain %211 %230 %70 %259
OpStore %265 %264 NonPrivatePointer
%267 = OpAccessChain %266 %67 %70
OpStore %267 %250
%268 = OpAccessChain %266 %67 %74
OpStore %268 %251
%269 = OpAccessChain %266 %67 %78
OpStore %269 %252
%270 = OpAccessChain %266 %67 %82
OpStore %270 %253
OpReturn
OpFunctionEnd
#endif
