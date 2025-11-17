import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject<Env> {

	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
	}

	async sayHello(name: string): Promise<string> {
		return `Hello, ${name}!`;
	}
}

export default {

	async fetch(request, env, ctx): Promise<Response> {
		const stub = env.MY_DURABLE_OBJECT.getByName("foo");

		const greeting = await stub.sayHello("world");

		// return new Response(greeting);

		return Response.json({ message: greeting });


		// writing different routing in cloudflare

		// console.log(request.body);
		// console.log(request.headers);

		// if (request.method === "GET") {
		// 	return Response.json({
		// 		message: "you sent a get request"
		// 	});
		// } else {
		// 	return Response.json({
		// 		message: "you did not send a get request"
		// 	});
		// }
	},
} satisfies ExportedHandler<Env>;
