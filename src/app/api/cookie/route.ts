import type { RequestCookie } from "next/dist/compiled/@edge-runtime/cookies";
import { cookies } from "next/headers";

import type { Cookie } from "@/lib/types";

const COOKIE_CONFIG = {
  maxAge: 60 * 60 * 24 * 7, // 1 week // Need to check the value
  path: "/",
  domain: process.env.NEXT_PUBLIC_APP_DOMAIN ?? "localhost",
  httpOnly: true,
};

export type CookieGetResponse =
  | RequestCookie
  | {
      value: string;
      message: string;
    };

export type CookiesGetResponse = CookieGetResponse[];

export async function GET(request: Request) {
  const url = new URL(request.url);
  const cookieNames = url.searchParams.getAll("cookieName");

  if (!cookieNames.length) {
    return new Response(JSON.stringify({ message: "Cookie not found!" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const cookieStore = await cookies();

  const values = cookieNames.map((name) => {
    const cookie = cookieStore.get(name);
    return cookie ?? { value: "", message: "Cookie not found!" };
  });

  return new Response(
    JSON.stringify(values.length === 1 ? values[0] : values),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    },
  );
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const { cookieToSet }: { cookieToSet: Cookie | Cookie[] } =
    await request.json();

  if (cookieToSet && Array.isArray(cookieToSet)) {
    cookieToSet.forEach((d) => {
      cookieStore.set(d.name, d.value, COOKIE_CONFIG);
    });
  } else {
    cookieStore.set(cookieToSet.name, cookieToSet.value, COOKIE_CONFIG);
  }

  return new Response(JSON.stringify({ message: "Cookies Set" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function DELETE() {
  const cookieStore = await cookies();

  const cookiesToDelete = [
    "assessment_id",
    "authUser",
    "basket_id",
    "refreshToken",
    "token",
    "tokenRefreshedAt",
  ];

  cookiesToDelete.forEach((name) => {
    cookieStore.set(name, "", {
      ...COOKIE_CONFIG,
      maxAge: 0,
    });
  });

  return new Response(JSON.stringify({ message: "Cookie Deleted" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
