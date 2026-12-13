import { createCanvasProxy } from "@/lib/proxy";
import { initSession } from "@/lib/auth";

initSession("ye-translate");

export const proxy = createCanvasProxy({
  appId: "ye-translate",
  publicRoutes: ["/api/translate/languages", "/embed/timeline/", "/embed/widget/"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons).*)"],
};
