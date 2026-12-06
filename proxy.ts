import { NextRequest, NextResponse } from "next/server";
import {
  Experiment,
  EXPERIMENT_COOKIE,
  EXPERIMENT_HEADER,
  isExperiment,
  pickExperiment,
} from "./lib/experiments";

const proxy = (request: NextRequest) => {
  const override = request.nextUrl.searchParams.get("exp");
  const existing = request.cookies.get(EXPERIMENT_COOKIE)?.value;

  const experiment: Experiment = isExperiment(override)
    ? override
    : isExperiment(existing)
      ? existing
      : pickExperiment();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(EXPERIMENT_HEADER, experiment);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (existing !== experiment) {
    response.cookies.set(EXPERIMENT_COOKIE, experiment, {
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
    });
  }
  return response;
};

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export default proxy;
