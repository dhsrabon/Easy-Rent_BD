import { auth } from "@/lib/auth-client";
import { toNextJsHandler } from "better-auth/next-js";

const authHandler = toNextJsHandler(auth);

export const GET = authHandler.GET;
export const POST = authHandler.POST;
export const PUT = authHandler.PUT;
export const PATCH = authHandler.PATCH;
export const DELETE = authHandler.DELETE;
