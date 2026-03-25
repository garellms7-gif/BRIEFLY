export const SAMPLE_TRANSCRIPT = `Q3 Product Roadmap Planning Meeting
Date: March 25, 2026
Attendees: Sarah Chen (PM), Marcus Rivera (Engineering Lead), Priya Patel (Design), Tom Walsh (Sales), Jamie Liu (Marketing)

Sarah: Okay let's get started. We have a lot to cover today. Marcus, can you give us a quick update on where we are with the API redesign?

Marcus: Sure. We finished the authentication layer last week, we're about 60% done with the endpoint refactoring. Main blocker right now is the legacy data migration script — Derek's been working on it but it's more complex than we estimated. I'd push our original June 1st deadline to June 15th at the earliest.

Sarah: Got it. Tom, does that affect any customer commitments?

Tom: Yes, actually. We have Acme Corp expecting the new API by June 5th. I promised them demo access. Can we do a partial release? Just the endpoints they need?

Marcus: I can look into that. If we scope it to just the /users and /projects endpoints, we could hit June 5th for those. I'll confirm by EOD Friday.

Sarah: Perfect. Let's flag that as a decision — we'll do a scoped early release for Acme if Marcus confirms feasibility by Friday.

Priya: While we're on API, I wanted to bring up the developer portal redesign. I've got mockups ready but I need engineering time to review them. Marcus, can someone on your team schedule a design review this week?

Marcus: Yeah, I'll have Lisa or Derek look at them. How about Thursday afternoon?

Priya: Works for me. I'll send the Figma link.

Sarah: Good. Now the big topic — Q3 priorities. Jamie, what's marketing saying we need?

Jamie: We really need the analytics dashboard. Every competitor has one and we keep losing deals because of it. Sales agrees, right Tom?

Tom: Absolutely. It comes up in literally every demo. Prospects want to see their usage data before they commit.

Sarah: Priya, how much design work is left on the dashboard?

Priya: The core views are done. I still need to finalize the export functionality designs and the date range picker edge cases. Maybe two more weeks.

Marcus: Engineering-wise we're looking at 6-8 weeks after design is locked. So if Priya wraps design by April 8th, we could ship by late May.

Sarah: That timeline works. Let's formally prioritize the analytics dashboard as our top Q3 feature.

Jamie: One more thing — we need to decide on the pricing page update. Legal approved the new pricing model last week but marketing and product haven't aligned on the messaging yet. I don't want to delay the page launch but we can't go live without product sign-off.

Sarah: I haven't had a chance to review Jamie's messaging doc. I'll do it by Wednesday. If there are no major issues, we can greenlight it then.

Jamie: Great. I'll plan for a launch the week of March 31st assuming your approval.

Marcus: Before we close — I need a decision on the infrastructure upgrade. AWS is deprecating our current instance types in August. We need to migrate by July 31st or we're looking at forced migration with potential downtime. The upgrade will cost roughly $2,400/month more but gives us 40% better performance.

Sarah: That's not optional then. Let's approve the infrastructure upgrade. Marcus, can you put together a migration plan with milestones?

Marcus: I'll have a draft plan by April 1st.

Sarah: Okay, we're out of time. Quick summary — API scoped release decision pending Marcus's Friday confirmation, dashboard is top Q3 priority, infra upgrade approved. One thing we didn't resolve: we still haven't decided whether to build the mobile app in-house or go with a third-party SDK. Tom, can you get customer input on their mobile needs before our next meeting?

Tom: On it.

Sarah: Great. Same time next week everyone.`;
