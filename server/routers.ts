import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createAppointment, getAppointments } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  appointments: router({
    create: publicProcedure
      .input(z.object({
        patientName: z.string().min(1, "Patient name is required"),
        phone: z.string().min(1, "Phone is required"),
        email: z.string().email("Valid email is required"),
        reasonForVisit: z.string().min(1, "Reason for visit is required"),
        preferredDate: z.string().min(1, "Preferred date is required"),
        preferredTime: z.string().min(1, "Preferred time is required"),
      }))
      .mutation(async ({ input }) => {
        return await createAppointment({
          patientName: input.patientName,
          phone: input.phone,
          email: input.email,
          reasonForVisit: input.reasonForVisit,
          preferredDate: input.preferredDate,
          preferredTime: input.preferredTime,
          status: "pending",
        });
      }),
    list: publicProcedure.query(async () => {
      return await getAppointments();
    }),
  }),
});

export type AppRouter = typeof appRouter;
