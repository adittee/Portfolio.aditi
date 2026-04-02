import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-96a147f5/health", (c) => {
  return c.json({ status: "ok" });
});

// Contact form submission endpoint
app.post("/make-server-96a147f5/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return c.json({ error: "All fields are required" }, 400);
    }

    // Generate unique ID for this submission
    const submissionId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Store in database
    const submissionData = {
      id: submissionId,
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };

    await kv.set(submissionId, submissionData);

    // Send email notification using Resend API
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (resendApiKey && resendApiKey.startsWith('re_')) {
      try {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Aditi's Protocol <onboarding@resend.dev>",
            to: ["officialaditisaxena@gmail.com"],
            subject: `New Contact Form Submission from ${name}`,
            html: `
              <div style="font-family: monospace; background: #0d0d1a; color: #00ffd1; padding: 20px; border: 2px solid #7b5cfb;">
                <h2 style="color: #7b5cfb; text-shadow: 0 0 10px rgba(123, 92, 251, 0.6);">
                  NEW MESSAGE RECEIVED
                </h2>
                <div style="margin: 20px 0; padding: 15px; background: #1a1a2e; border-left: 4px solid #00ffd1;">
                  <p><strong style="color: #7b5cfb;">From:</strong> ${name}</p>
                  <p><strong style="color: #7b5cfb;">Email:</strong> ${email}</p>
                  <p><strong style="color: #7b5cfb;">Message:</strong></p>
                  <p style="white-space: pre-wrap;">${message}</p>
                </div>
                <p style="color: #5a5a7a; font-size: 12px;">
                  Submitted at: ${new Date().toLocaleString()}
                </p>
              </div>
            `,
          }),
        });

        if (!emailResponse.ok) {
          const errorData = await emailResponse.text();
          console.log("Email notification skipped - invalid or missing Resend API key");
        } else {
          console.log("Email notification sent successfully");
        }
      } catch (emailError) {
        console.log("Email notification skipped - Resend API not configured");
      }
    } else {
      console.log("Email notification skipped - valid Resend API key not configured (must start with 're_')");
    }

    return c.json({ 
      success: true, 
      message: "Message received successfully!",
      id: submissionId 
    });

  } catch (error) {
    console.error("Error processing contact form submission:", error);
    return c.json({ 
      error: "Failed to process submission", 
      details: error.message 
    }, 500);
  }
});

// Get all contact submissions (for admin view)
app.get("/make-server-96a147f5/contact/all", async (c) => {
  try {
    const submissions = await kv.getByPrefix("contact_");
    // Sort by timestamp, newest first
    submissions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return c.json({ submissions });
  } catch (error) {
    console.error("Error fetching contact submissions:", error);
    return c.json({ 
      error: "Failed to fetch submissions", 
      details: error.message 
    }, 500);
  }
});

Deno.serve(app.fetch);