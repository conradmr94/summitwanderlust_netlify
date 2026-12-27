// Workers static assets answer a Range request with the whole file, and Safari
// won't play a video from a server that does that. This turns the whole file
// into the 206 the browser asked for.
export async function withByteRange(request, response) {
	if (response.status !== 200) return response
	const headers = new Headers(response.headers)
	headers.set("Accept-Ranges", "bytes")

	const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "")
	// If-Range asks for the whole file when it changed; sending the whole file is always allowed.
	if (request.method !== "GET" || request.headers.has("If-Range") || !match || (!match[1] && !match[2])) {
		return new Response(response.body, { status: 200, headers })
	}

	const file = await response.arrayBuffer()
	const size = file.byteLength
	const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
	const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
	headers.delete("Content-Length")
	if (start > end) {
		headers.set("Content-Range", `bytes */${size}`)
		return new Response(null, { status: 416, headers })
	}
	headers.set("Content-Range", `bytes ${start}-${end}/${size}`)
	return new Response(file.slice(start, end + 1), { status: 206, headers })
}
