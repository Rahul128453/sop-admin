import { cookies } from "next/headers";

import { COOKIE_CONFIG } from "@/lib/contants";

interface Cookie {
  name: string;
  value: string;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const cookieName = url.searchParams.get("cookieName");
  const cookieStore = cookies();

  if (!cookieName) {
    const allCookies = cookieStore.getAll();
    return new Response(JSON.stringify({ ...allCookies }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  const cookieValue = cookieStore.get(cookieName);

  if (!cookieValue) {
    return new Response(JSON.stringify({ message: "Cookie not found!" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } else {
    return new Response(JSON.stringify({ ...cookieValue }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function POST(request: Request) {
  const cookieStore = cookies();
  const { cookieToSet }: { cookieToSet: Cookie } = await request.json();

  cookieStore.set(cookieToSet?.name, cookieToSet?.value, {
    ...COOKIE_CONFIG,
  });

  return new Response(JSON.stringify({ message: "Cookies Set" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function DELETE() {
  const cookieStore = cookies();

  cookieStore.set("token", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });
  cookieStore.set("refreshToken", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });
  cookieStore.set("authUser", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });
  cookieStore.set("basket_id", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });
  cookieStore.set("tokenRefreshedAt", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });
    cookieStore.set("assessment_id", "", {
    ...COOKIE_CONFIG,
    maxAge: 0,
  });

  return new Response(JSON.stringify({ message: "Cookie Deleted" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
