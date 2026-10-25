import { NextRequest } from "next/server";
import { POST as enquiriesPost, GET as enquiriesGet } from "@/app/api/enquiries/route";

export async function POST(request: NextRequest) {
  return enquiriesPost(request);
}

export async function GET(request: NextRequest) {
  return enquiriesGet(request);
}
