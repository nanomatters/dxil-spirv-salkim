#define NV_SHADER_EXTN_SLOT u127
#include "../nvHLSLExtns.h"

uint4 main(float4 position : SV_Position) : SV_Target
{
	int predicate = int(position.x) & 1;
	return uint4(NvGetLaneId(), NvAny(predicate), NvAll(predicate), NvBallot(predicate));
}
