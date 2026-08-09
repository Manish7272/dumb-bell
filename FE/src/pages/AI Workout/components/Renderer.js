import { drawSkeleton } from "./SkeletonDrawer";
import { drawJoints } from "./JointDrawer";
import { drawAngles } from "./AngleDrawer";
import { drawDashboard } from "./DashboardDrawer";

export function renderFrame(ctx, data) {

    if (!data) return;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    drawSkeleton(ctx, data.landmarks);

    drawJoints(ctx, data.landmarks);

    drawAngles(ctx, data.landmarks, data.angles);

    drawDashboard(ctx, data);

}