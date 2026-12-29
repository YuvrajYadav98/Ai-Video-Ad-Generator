// import { Request, Response } from 'express';
// import { verifyWebhook } from '@clerk/express/webhooks';
// import { prisma } from '../configs/prisma.js';
// import * as Sentry from "@sentry/node"

// const clerkWebhooks = async (req: Request, res: Response) => {
//     try {
//         const evt: any = await verifyWebhook(req);
//         const { data, type } = evt;

//         switch (type) {
//             case "user.created": {
//                 await prisma.user.create({
//                     data: {
//                         id: data.id,
//                         email: data?.email_addresses?.[0]?.email_address,
//                         name: data?.first_name + " " + data?.last_name,
//                         image: data?.image_url,
//                     }
//                 });
//                 break;
//             }

//             case "user.updated": {
//                 await prisma.user.update({
//                     where: { id: data.id },
//                     data: {
//                         email: data?.email_addresses?.[0]?.email_address,
//                         name: data?.first_name + " " + data?.last_name,
//                         image: data?.image_url,
//                     }
//                 });
//                 break;
//             }

//             case "user.deleted": {
//                 await prisma.user.delete({
//                     where: { id: data.id }
//                 });
//                 break;
//             }

//             case "paymentAttempt.updated": {
//                 if (
//                     (data.charge_type === "recurring" || data.charge_type === "checkout") &&
//                     data.status === "paid"
//                 ) {
//                     const credits = { pro: 80, premium: 240 };
//                     const clerkUserId = data?.payer?.user_id;
//                     const planId = data?.subscription_items?.[0]?.plan?.slug as keyof typeof credits;

//                     if (planId !== "pro" && planId !== "premium") {
//                         return res.status(400).json({ message: "Invalid plan" });
//                     }

//                     await prisma.user.update({
//                         where: { id: clerkUserId },
//                         data: {
//                             credits: { increment: credits[planId] }
//                         }
//                     });
//                 }
//                 break;
//             }

//             default:
//                 break;
//         }

//         return res.json({ message: "Webhook Received: " + type });

//     } catch (error) {
//         Sentry.captureException(error)
//         const message = error instanceof Error ? error.message : "Unknown error";
//         return res.status(500).json({ message });
//     }
// };

// export default clerkWebhooks












import { Request, Response } from "express";
import { verifyWebhook } from "@clerk/express/webhooks";
import { prisma } from "../configs/prisma.js";
import * as Sentry from "@sentry/node";

const clerkWebhooks = async (req: Request, res: Response) => {
    console.log("🔥 WEBHOOK FUNCTION STARTED");
  try {
    const evt: any = await verifyWebhook(req);
     console.log("✅ WEBHOOK VERIFIED");
        console.log("TYPE:", evt.type);

    const { data, type } = evt;

    console.log("==================================");
    console.log("🔥 WEBHOOK HIT");
    console.log("TYPE:", type);
    console.log("==================================");

    // USER CREATED
    if (type === "user.created") {
      const fullName = [data?.first_name, data?.last_name]
        .filter(Boolean)
        .join(" ");

      await prisma.user.upsert({
        where: { id: data.id },
        update: {
          email: data?.email_addresses?.[0]?.email_address || "",
          name: fullName,
          image: data?.image_url || "",
        },
        create: {
          id: data.id,
          email: data?.email_addresses?.[0]?.email_address || "",
          name: fullName,
          image: data?.image_url || "",
          credits: 0,
        },
      });

      console.log("✅ USER CREATED/UPDATED");
    }

    // USER UPDATED
    if (type === "user.updated") {
      const fullName = [data?.first_name, data?.last_name]
        .filter(Boolean)
        .join(" ");

      await prisma.user.update({
        where: { id: data.id },
        data: {
          email: data?.email_addresses?.[0]?.email_address || "",
          name: fullName,
          image: data?.image_url || "",
        },
      });

      console.log("✅ USER UPDATED");
    }

    // USER DELETED
    if (type === "user.deleted" && data?.id) {
      await prisma.user.delete({
        where: { id: data.id },
      });

      console.log("✅ USER DELETED");
    }

   // PAYMENT EVENTS
if (
  type === "paymentAttempt.updated" ||
  type === "checkout.completed" ||
  type === "subscription.created" ||
  type === "subscription.updated" ||
  type === "subscription.active"
) {
  console.log("💰 PAYMENT EVENT");

  const clerkUserId =
    data?.payer?.user_id ||
    data?.user_id ||
    data?.user?.id;

  const planSlug =
    data?.subscription_items?.[0]?.plan?.slug ||
    data?.plan?.slug;

  console.log("👉 USER:", clerkUserId);
  console.log("👉 PLAN:", planSlug);

  const creditsMap: Record<string, number> = {
    pro: 80,
    premium: 240,
    preminium: 240,
  };

  console.log("👉 CREDITS:", creditsMap[planSlug]);

  if (!clerkUserId) {
    console.log("❌ USER ID NOT FOUND");
    return res.status(400).json({
      success: false,
      message: "User ID not found",
    });
  }

  if (!planSlug || !creditsMap[planSlug]) {
    console.log("❌ INVALID PLAN:", planSlug);
    return res.status(400).json({
      success: false,
      message: "Invalid plan",
    });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: clerkUserId },
    });

    console.log("👉 DB USER:", user);

  if (!user) {
  console.log("⚠️ USER NOT FOUND - CREATING USER");

  const newUser = await prisma.user.create({
    data: {
      id: clerkUserId,
      email: data?.payer?.email || "unknown@example.com",
      name:
        `${data?.payer?.first_name || ""} ${data?.payer?.last_name || ""}`.trim() ||
        "Unknown User",
      image: data?.payer?.image_url || "",
      credits: creditsMap[planSlug],
    },
  });

  console.log("✅ USER CREATED:", newUser);

  return res.status(200).json({
    success: true,
    message: "User created and credits added",
  });
}

    const updatedUser = await prisma.user.update({
      where: { id: clerkUserId },
      data: {
        credits: {
          increment: creditsMap[planSlug],
        },
      },
    });

       console.log("✅ CREDITS ADDED SUCCESSFULLY");
    console.log("✅ UPDATED USER:", updatedUser);

  } catch (err) {
    console.error("❌ DATABASE ERROR:", err);
  }
}

return res.status(200).json({
  success: true,
  message: `Webhook processed: ${type}`,
});

} catch (error) {
  Sentry.captureException(error);

  console.error("❌ WEBHOOK ERROR:", error);

  return res.status(500).json({
    success: false,
    message:
      error instanceof Error
        ? error.message
        : "Unknown error",
  });
}
};

export default clerkWebhooks;