import { getDashboardMockData } from "@/lib/dashboard-mock-data";
import { isDashboardData } from "@/lib/dashboard-validation";

export async function GET() {
  const data = getDashboardMockData();

  if (!isDashboardData(data)) {
    return Response.json(
      { error: "Ogiltig dashboard-data i API-svaret." },
      { status: 500 },
    );
  }

  return Response.json(data);
}
