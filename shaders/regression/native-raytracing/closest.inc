struct [raypayload] Payload
{
	uint4 data : read(caller) : write(closesthit);
};

[shader("closesthit")]
void main(inout Payload payload, BuiltInTriangleIntersectionAttributes attributes)
{
	BuiltInTrianglePositions vertices = TriangleObjectPositions();
	payload.data = uint4(ClusterID(), asuint(dot(vertices.p0, vertices.p2)),
	                     asuint(vertices.p1.y), asuint(dot(vertices.p1.xzy, vertices.p0.zyx)));
}
