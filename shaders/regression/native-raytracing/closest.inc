struct [raypayload] Payload
{
	uint id : read(caller) : write(closesthit);
};

[shader("closesthit")]
void main(inout Payload payload, BuiltInTriangleIntersectionAttributes attributes)
{
	payload.id = ClusterID();
}
