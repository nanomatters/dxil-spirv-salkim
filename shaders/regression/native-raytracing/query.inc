RaytracingAccelerationStructure scene : register(t0);
RWStructuredBuffer<uint4> output : register(u0);

[numthreads(1, 1, 1)]
void main(uint3 index : SV_DispatchThreadID)
{
	RayDesc ray = {float3(index.x, index.y, 0), 0, float3(0, 0, 1), 100};
	// RAYQUERY_FLAG_ALLOW_CLUSTERED_GEOMETRY in the DXR preview.
	RayQuery<RAY_FLAG_FORCE_NON_OPAQUE, 0x02> query;
	query.TraceRayInline(scene, RAY_FLAG_NONE, 255, ray);
	while (query.Proceed())
	{
		if (query.CandidateType() == CANDIDATE_NON_OPAQUE_TRIANGLE)
		{
			BuiltInTrianglePositions vertices = query.CandidateTriangleObjectPositions();
			output[index.x * 2] = uint4(query.CandidateClusterID(), asuint(vertices.p0.x),
			                            asuint(vertices.p1.y), asuint(vertices.p2.z));
			query.CommitNonOpaqueTriangleHit();
		}
	}
	if (query.CommittedStatus() == COMMITTED_TRIANGLE_HIT)
	{
		BuiltInTrianglePositions vertices = query.CommittedTriangleObjectPositions();
		output[index.x * 2 + 1] = uint4(query.CommittedClusterID(), asuint(vertices.p2.x),
		                                asuint(vertices.p1.y), asuint(vertices.p0.z));
	}
}
