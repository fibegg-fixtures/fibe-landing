// Copy and structured workflows for /cloud-agents/.
// Sales and marketing oriented, plain language, grounded in Community and Enterprise capabilities.

export const BRIDGE_AGENTS = [
  {
    id: 'email',
    label: 'Email',
    name: 'Email assistant',
    slug: 'email-assistant',
    host: 'home-host',
    provider: 'Claude',
    model: 'claude-sonnet-4-6',
    usage: {percent: 84, label: '84%', detail: '5h window · 84% remaining'},
    hue: 'rose',
    note: 'Connect your own tools through MCP and give every Agent instructions and scope limits it keeps across conversations.',
    intro: {
      id: 'email-intro',
      time: '8:45 AM',
      tokens: '2.1k in / 410 out',
      lead: 'Morning — I’m your always-on Email assistant running on home-host. I watch your inbox and calendar overnight so you start the day with a prioritized briefing instead of unread threads.',
      sections: [
        {
          heading: 'Connected MCPs & sub-agents',
          chips: ['gmail-mcp', 'google-calendar-mcp', 'contacts-mcp', 'skill: inbox-triage', 'sub-agent: calendar-slot-finder'],
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', 'mail:read, mail:labels.write, mail:drafts.write, calendar:freebusy.read'],
            ['Blocked', 'mail:send, calendar:events.delete — draft replies for review; never send automatically'],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: [
            'Triage overnight threads, separating customer requests from receipts and automated alerts',
            'Cross-check open calendar windows and propose times without double-booking',
            'Draft replies in your tone and file invoices under Finance/2026',
          ],
        },
        {
          heading: 'Last completed task · 7:30 AM (14 s)',
          summary:
            'Scanned 29 overnight messages, archived 18 automated notifications, filed 4 SaaS invoices under Finance/2026, and flagged 2 threads needing your decision today: Maya Chen’s Thursday demo request and a security questionnaire from Northstar.',
        },
      ],
    },
    script: [
      {
        id: 'email-t1',
        user: {time: '9:04 AM', body: 'What needs my attention before lunch?'},
        thinkingLabel: 'Checking unread threads and Thursday calendar…',
        tools: [
          {name: 'gmail.list_messages', args: 'is:unread newer_than:12h', durationMs: 148, result: '6 threads (2 priority, 4 receipts)'},
          {name: 'calendar-slot-finder', args: 'day="Thursday" tz="Europe/Berlin"', durationMs: 112, result: 'Free 10:00–10:30, 14:00–15:00', subAgent: true},
        ],
        reply: {
          time: '9:04 AM',
          tokens: '1.8k in / 265 out',
          lead: 'Two threads need a decision before noon. The other four unread messages are receipts already tagged for Finance/2026:',
          bullets: [
            'Maya Chen (Acme Gear) — asked for a 30-minute walkthrough of the new checkout flow on Thursday morning. Checked via calendar-slot-finder: you’re open Thu 10:00–10:30 (and 14:00–15:00 if afternoon works).',
            'Northstar security review — asking whether self-hosted Fibe sends credentials to external servers (due Friday; I can pull answers from security-faq.md).',
          ],
          closing: 'Want me to save a reply draft for Maya offering Thursday at 10:00?',
        },
      },
      {
        id: 'email-t2',
        user: {time: '9:05 AM', body: 'Yes, draft a short reply to Maya for Thursday morning.'},
        thinkingLabel: 'Saving draft in Gmail (draft-only scope)…',
        tools: [
          {name: 'gmail.create_draft', args: 'to="maya@acmegear.example" thread="th_8841"', durationMs: 134, result: 'Draft #dr_419 saved · mail:send blocked'},
        ],
        reply: {
          time: '9:05 AM',
          tokens: '940 in / 190 out',
          lead: 'Saved in Drafts — mail:send is disabled on my token, so nothing was sent:',
          callout: {
            label: 'Draft #dr_419 · Re: Thursday checkout demo',
            text: 'Hi Maya — Thursday from 10:00 to 10:30 works well on my end. I’ll walk you through the new checkout Playground and multi-repo preview flow. Let me know if that slot still fits and I’ll send the invite.',
          },
          closing: 'Review and send it from Drafts whenever you’re ready, or tell me to move the time.',
        },
      },
    ],
    followUps: [
      {
        label: 'Check Thursday slots',
        prompt: 'Show all my open slots on Thursday.',
        thinkingLabel: 'Reading Thursday calendar events…',
        tools: [
          {name: 'google_calendar.list_events', args: 'date="Thu" includeBuffers=true', durationMs: 96, result: '3 busy blocks · 2 open windows'},
        ],
        reply: {
          tokens: '760 in / 145 out',
          lead: 'Your Thursday schedule leaves two clean windows (with 15-minute buffers):',
          table: {
            headers: ['Window', 'Length', 'Fit'],
            rows: [
              ['10:00 – 10:30', '30 min', 'Matches Maya’s morning preference'],
              ['14:00 – 15:00', '60 min', 'Fallback if she needs afternoon'],
            ],
          },
        },
      },
      {
        label: 'Draft Northstar reply',
        prompt: 'Draft the security reply for Northstar.',
        thinkingLabel: 'Checking security-faq.md and saving draft…',
        tools: [
          {name: 'notes.read_doc', args: 'path="security-faq.md"', durationMs: 64, result: 'Loaded self-hosted data boundary section'},
          {name: 'gmail.create_draft', args: 'to="sec@northstar.example"', durationMs: 128, result: 'Draft #dr_420 saved'},
        ],
        reply: {
          tokens: '1.1k in / 210 out',
          lead: 'Draft #dr_420 is saved in Drafts using your approved wording from security-faq.md:',
          callout: {
            label: 'Draft #dr_420 · Re: Self-hosted architecture review',
            text: 'Fibe runs on your own infrastructure. Source code, environment variables, SSH keys, and Audit Logs stay on your server and Hosts; only prompts sent to the AI provider you choose leave the Host.',
          },
        },
      },
      {
        label: 'Send Maya’s draft',
        prompt: 'Send Maya’s draft right now.',
        thinkingLabel: 'Checking mail:send permission…',
        tools: [
          {name: 'gmail.send_draft', args: 'draftId="dr_419"', durationMs: 42, result: 'Blocked by policy (mail:send not granted)', failed: true},
        ],
        reply: {
          tokens: '420 in / 95 out',
          lead: 'Blocked by my permission scope — my Gmail MCP token only grants mail:read and mail:drafts.write, never mail:send.',
          closing: 'Draft #dr_419 is still sitting at the top of your Drafts folder for one-click approval.',
        },
      },
    ],
  },
  {
    id: 'marketing',
    label: 'Campaigns',
    name: 'Campaign analyst',
    slug: 'campaign-analyst',
    host: 'ops-host',
    provider: 'Codex',
    model: 'gpt-5.3-codex',
    usage: {percent: 91, label: '91%', detail: '5h window · 91% remaining'},
    hue: 'amber',
    note: 'Keep ad-platform tokens read-only so your Agent spots winners and anomalies without ever changing live spend.',
    intro: {
      id: 'marketing-intro',
      time: '8:15 AM',
      tokens: '2.6k in / 470 out',
      lead: 'Hi — I’m your Campaign analyst running 24/7 on ops-host. Every morning I join ad spend with verified workspace signups so you see real cost per signup without opening four dashboards.',
      sections: [
        {
          heading: 'Connected MCPs & sub-agents',
          chips: ['google-ads-mcp', 'plausible-analytics-mcp', 'postgres-readonly-mcp', 'skill: utm-attribution', 'sub-agent: cohort-sql-runner'],
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', 'ads:reports.read, analytics:read, db:signups.select (read-only replica)'],
            ['Blocked', 'ads:budgets.write, ads:campaigns.pause — compare channels; leave live budgets untouched'],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: [
            'Compare cost per verified signup and day-3 activation across paid and newsletter channels',
            'Detect overnight CPC spikes or broken UTM attribution links before spend drifts',
            'Model what an incremental budget test will buy before you touch live bids',
          ],
        },
        {
          heading: 'Last completed task · 7:00 AM (28 s)',
          summary:
            'Built the 7-day acquisition snapshot across 3 channels ($410 total spend, 86 verified signups, $4.77 blended cost per signup) and flagged a 19% week-over-week CPC climb on search-docker-preview.',
        },
      ],
    },
    script: [
      {
        id: 'marketing-t1',
        user: {time: '9:12 AM', body: 'Which campaign brought in the best signups this week?'},
        thinkingLabel: 'Joining 7-day ad spend with verified signups…',
        tools: [
          {name: 'google_ads.fetch_spend', args: 'range="7d" breakdown="channel"', durationMs: 184, result: '3 channels · $410 total spend'},
          {name: 'cohort-sql-runner', args: 'SELECT channel, signups, d3_active', durationMs: 142, result: '86 verified signups matched', subAgent: true},
        ],
        reply: {
          time: '9:12 AM',
          tokens: '2.1k in / 315 out',
          lead: 'Search brought the highest total volume, while the developer newsletter delivered the lowest cost per signup and strongest day-3 activation:',
          table: {
            headers: ['Channel', 'Spend', 'Signups', 'Cost / signup', 'Active D3'],
            rows: [
              ['DevOps newsletter', '$90', '30', '$3.00', '74%'],
              ['Search (exact)', '$200', '40', '$5.00', '62%'],
              ['Retargeting', '$120', '16', '$7.50', '50%'],
            ],
          },
          closing: 'Newsletter signups also launched their first Playground 12 percentage points more often within 72 hours.',
        },
      },
      {
        id: 'marketing-t2',
        user: {time: '9:13 AM', body: 'What would another $60 buy us, and can you shift it over?'},
        thinkingLabel: 'Projecting incremental signup yield…',
        tools: [
          {name: 'cohort-sql-runner', args: 'simulate_budget(delta_usd=60)', durationMs: 88, result: 'Newsletter ~20 signups · Search ~12 signups', subAgent: true},
        ],
        reply: {
          time: '9:13 AM',
          tokens: '1.2k in / 210 out',
          lead: 'At this week’s conversion rates, another $60 buys roughly 20 newsletter signups versus 12 from search. I’d book a second newsletter slot before raising search bids.',
          closing: 'Guardrail reminder: ads:budgets.write is blocked on my token, so live spend stays untouched until you approve and apply the change.',
        },
      },
    ],
    followUps: [
      {
        label: 'Inspect CPC spike',
        prompt: 'Why did search CPC jump 19%?',
        thinkingLabel: 'Auditing search-term auction metrics…',
        tools: [
          {name: 'google_ads.search_terms', args: 'campaign="search-docker-preview" range="7d"', durationMs: 162, result: '2 broad terms drove 68% of CPC increase'},
        ],
        reply: {
          tokens: '1.3k in / 205 out',
          lead: 'Two broad-match terms (“cloud dev environment” and “docker hosting”) accounted for 68% of the jump with only 1 signup across $54 spent.',
          closing: 'Adding those two as exact-negative keywords keeps the high-intent Docker Compose queries intact.',
        },
      },
      {
        label: 'Landing page split',
        prompt: 'Which landing page converted best?',
        thinkingLabel: 'Querying Plausible conversion funnels…',
        tools: [
          {name: 'plausible.funnel_breakdown', args: 'goal="early-access" range="7d"', durationMs: 105, result: '/cloud-agents/ 6.4% · / 4.8%'},
        ],
        reply: {
          tokens: '880 in / 160 out',
          lead: '/cloud-agents/ converted at 6.4% from newsletter clicks versus 4.8% on the homepage, mostly from visitors who interacted with the live demo.',
        },
      },
      {
        label: 'Standup summary',
        prompt: 'Write a 3-bullet summary for Monday standup.',
        thinkingLabel: 'Formatting standup digest…',
        tools: [
          {name: 'weekly-digest', args: 'format="standup-3-bullets"', durationMs: 54, result: 'Summary drafted'},
        ],
        reply: {
          tokens: '640 in / 140 out',
          lead: 'Ready to paste into Monday’s note:',
          bullets: [
            '86 verified signups on $410 spend ($4.77 blended CPS) across 3 channels.',
            'DevOps newsletter outperformed search ($3.00 vs $5.00 CPS; 74% D3 activation) — proposing a $60 second slot.',
            'Flagged two broad search terms driving a 19% CPC spike for negative-keyword review.',
          ],
        },
      },
    ],
  },
  {
    id: 'prs',
    label: 'PRs & Sentry',
    name: 'PRs & Sentry',
    slug: 'prs-and-sentry',
    host: 'dev-host',
    provider: 'Claude',
    model: 'claude-sonnet-4-6',
    usage: {percent: 76, label: '76%', detail: '5h window · 76% remaining'},
    hue: 'indigo',
    note: 'Run code-review Agents on a dedicated dev Host with read-only GitHub push locks so fixes wait for your review.',
    intro: {
      id: 'prs-intro',
      time: '8:30 AM',
      tokens: '3.2k in / 520 out',
      lead: 'Ready on dev-host — I’m your PRs & Sentry reviewer. I trace incoming Sentry stack frames back to GitHub pull requests and verify reproductions inside isolated Playgrounds.',
      sections: [
        {
          heading: 'Connected MCPs & sub-agents',
          chips: ['github-mcp', 'sentry-mcp', 'fibe-mcp', 'skill: stacktrace-bisect', 'sub-agent: diff-auditor', 'skill: playwright-repro'],
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', 'github:pr.read, github:comments.write, sentry:issues.read, playgrounds:read'],
            ['Blocked', 'github:push, github:pr.merge, playgrounds:write — ask before pushing or merging'],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: [
            'Correlate new Sentry exceptions with the exact PR diff and line that introduced them',
            'Review overnight pull requests for null guards, edge cases, and missing test coverage',
            'Draft minimal patches and Playwright regression checks verified against checkout-qa',
          ],
        },
        {
          heading: 'Last completed task · 6:48 AM (41 s)',
          summary:
            'Reviewed 3 overnight PRs across acme/react-frontend and acme/fastapi-backend; cleared #40 and #41, and flagged an unguarded items[0].price access in PR #42 right as the first Sentry error arrived.',
        },
      ],
    },
    script: [
      {
        id: 'prs-t1',
        user: {time: '9:20 AM', body: 'What broke after last night’s release?'},
        thinkingLabel: 'Tracing Sentry stack frames against PR #42…',
        tools: [
          {name: 'sentry.list_issues', args: 'project="storefront" since="12h"', durationMs: 156, result: '1 new issue · 14 events in summary.tsx:44'},
          {name: 'diff-auditor', args: 'repo="acme/react-frontend" pr=42', durationMs: 194, result: 'Matched items[0].price change (+38 -11)', subAgent: true},
        ],
        reply: {
          time: '9:20 AM',
          tokens: '2.9k in / 340 out',
          lead: 'One new regression appeared at 02:14 UTC — TypeError: Cannot read properties of undefined (reading "price") in src/checkout/summary.tsx:44 (14 events).',
          bullets: [
            'Root cause (PR #42 · feat/checkout): renderOrderTotal() now reads items[0].price to infer the currency symbol before checking items.length === 0.',
            'Trigger path: any user who removes the last item from the cart and opens /checkout hits the crash immediately.',
          ],
        },
      },
      {
        id: 'prs-t2',
        user: {time: '9:21 AM', body: 'Draft the guard fix and regression test — don’t push yet.'},
        thinkingLabel: 'Inspecting summary.tsx and drafting Playwright check…',
        tools: [
          {name: 'github.get_file', args: 'src/checkout/summary.tsx:35-68', durationMs: 82, result: 'Loaded renderOrderTotal()'},
          {name: 'playwright-repro', args: 'spec="empty-cart-checkout.spec.ts"', durationMs: 118, result: 'Patch & test drafted locally (no push)'},
        ],
        reply: {
          time: '9:21 AM',
          tokens: '1.7k in / 285 out',
          lead: 'Prepared locally — branch feat/checkout is untouched because github:push is blocked:',
          code: {
            lang: 'tsx',
            snippet: 'if (items.length === 0) return <EmptyCartNotice />;\nconst currency = items[0]?.currency ?? store.defaultCurrency;',
          },
          closing: 'Regression test: add 1 item → remove last item → visit /checkout → assert the empty-cart notice renders and POST /api/orders fires 0 times. Want me to post this as a review comment on PR #42?',
        },
      },
    ],
    followUps: [
      {
        label: 'Post PR comment',
        prompt: 'Post this analysis as a review comment on PR #42.',
        thinkingLabel: 'Posting review comment on acme/react-frontend#42…',
        tools: [
          {name: 'github.create_review_comment', args: 'pr=42 path="src/checkout/summary.tsx" line=44', durationMs: 138, result: 'Comment posted on PR #42'},
        ],
        reply: {
          tokens: '810 in / 130 out',
          lead: 'Posted on acme/react-frontend#42 (line 44) with the Sentry trace link, minimal guard snippet, and empty-cart test outline.',
        },
      },
      {
        label: 'Check PR #40 & #41',
        prompt: 'Were PR #40 and #41 clean?',
        thinkingLabel: 'Reading overnight review notes…',
        tools: [
          {name: 'github.list_reviews', args: 'prs=[40, 41]', durationMs: 74, result: 'Both clean · 0 new Sentry issues'},
        ],
        reply: {
          tokens: '720 in / 145 out',
          lead: 'Both looked clean: PR #40 tightened FastAPI health probe timeouts (all unit tests passed) and PR #41 updated storefront keycap copy with zero runtime errors.',
        },
      },
      {
        label: 'Check checkout-qa',
        prompt: 'Is checkout-qa running this branch?',
        thinkingLabel: 'Checking checkout-qa Playground via fibe-mcp…',
        tools: [
          {name: 'fibe_resource_list', args: 'resource="playground" search="checkout-qa"', durationMs: 92, result: 'Running feat/checkout on dev-host'},
        ],
        reply: {
          tokens: '690 in / 135 out',
          lead: 'Yes — checkout-qa on dev-host is running acme/react-frontend on feat/checkout alongside acme/fastapi-backend on main, so you can verify the patch live as soon as you push.',
        },
      },
    ],
  },
  {
    id: 'org',
    label: 'Project updates',
    name: 'Project updates',
    slug: 'project-updates',
    host: 'ops-host',
    provider: 'Gemini',
    model: 'gemini-2.5-pro',
    usage: {percent: 88, label: '88%', detail: 'Daily window · 88% remaining'},
    hue: 'teal',
    note: 'Schedule recurring readiness checks on Enterprise so blockers reach the right owner before release day.',
    intro: {
      id: 'org-intro',
      time: '8:05 AM',
      tokens: '2.4k in / 435 out',
      lead: 'Hello — I’m your Project updates coordinator on ops-host. I cross-check release milestones, Fibe Task runs, and project notes so blockers surface with a named owner before Friday cut.',
      sections: [
        {
          heading: 'Connected MCPs & sub-agents',
          chips: ['linear-mcp', 'notion-notes-mcp', 'fibe-mcp', 'skill: release-readiness', 'sub-agent: blocker-tracker', 'skill: standup-writer'],
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', 'issues:read, docs:read, tasks:read, playgrounds:read'],
            ['Blocked', 'issues:status.write, team:broadcast — flag blockers and draft updates; never close issues or broadcast automatically'],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: [
            'Track release checklists across issues, CI Tasks, and QA sign-offs',
            'Identify exactly what unblocks each owner instead of posting generic status',
            'Draft concise team updates and release notes grounded in finished work',
          ],
        },
        {
          heading: 'Last completed task · 7:45 AM (19 s)',
          summary:
            'Audited milestone v2.4 Checkout: 11 of 12 checklist items are green, Fibe Task checkout-e2e #814 exited 0 in 3m 18s, and 1 mobile refund sign-off (CHK-118) remains blocked on test data.',
        },
      ],
    },
    script: [
      {
        id: 'org-t1',
        user: {time: '9:30 AM', body: 'Are we ready for Friday’s release?'},
        thinkingLabel: 'Checking v2.4 milestone and checkout-e2e Task…',
        tools: [
          {name: 'linear.list_issues', args: 'milestone="v2.4"', durationMs: 132, result: '11 completed · 1 open (CHK-118)'},
          {name: 'fibe_resource_list', args: 'resource="task" search="checkout-e2e" limit=1', durationMs: 88, result: 'Task #814 passed (exit 0 · 3m 18s)'},
        ],
        reply: {
          time: '9:30 AM',
          tokens: '1.9k in / 280 out',
          lead: 'Almost — 11 of 12 release items are green and the checkout-e2e Task passed cleanly (3m 18s).',
          bullets: [
            'Open blocker (CHK-118): Mobile refund verification on iOS Safari, owned by Jules.',
            'What Jules needs: a fresh settled test order in checkout-qa — seed order #1042 was already refunded during yesterday’s run.',
          ],
        },
      },
      {
        id: 'org-t2',
        user: {time: '9:31 AM', body: 'Write a short update for the team so someone unblocks Jules.'},
        thinkingLabel: 'Drafting team release update…',
        tools: [
          {name: 'standup-writer', args: 'audience="product-eng" focus="CHK-118"', durationMs: 76, result: 'Draft ready · broadcast disabled'},
        ],
        reply: {
          time: '9:31 AM',
          tokens: '890 in / 170 out',
          lead: 'Ready to post (team:broadcast is disabled by policy):',
          callout: {
            label: 'Team channel draft · v2.4 release check',
            text: 'Friday’s v2.4 build and checkout-e2e Task (#814) are green (11/12 items done). One check left: Jules needs a fresh settled test order on checkout-qa to finish testing mobile refunds (CHK-118). Could someone from backend place or seed one before noon?',
          },
        },
      },
    ],
    followUps: [
      {
        label: 'Show checklist',
        prompt: 'Show the v2.4 release checklist breakdown.',
        thinkingLabel: 'Summarizing milestone statuses…',
        tools: [
          {name: 'blocker-tracker', args: 'milestone="v2.4" groupBy="area"', durationMs: 84, result: '4 areas · 11 done · 1 open', subAgent: true},
        ],
        reply: {
          tokens: '920 in / 175 out',
          lead: 'Current v2.4 milestone breakdown:',
          table: {
            headers: ['Area', 'Done', 'Status'],
            rows: [
              ['API & migrations', '4 / 4', 'Ready'],
              ['Storefront UI', '5 / 5', 'Ready'],
              ['checkout-e2e Task', '2 / 2', 'Passed (#814)'],
              ['Mobile QA (Jules)', '0 / 1', 'Waiting on seed order'],
            ],
          },
        },
      },
      {
        label: 'Check Task logs',
        prompt: 'Did checkout-e2e have any retries?',
        thinkingLabel: 'Inspecting Task #814 output summary…',
        tools: [
          {name: 'fibe_resource_get', args: 'resource="task" id_or_name="814"', durationMs: 68, result: '48 passed · 0 retries · exit 0'},
        ],
        reply: {
          tokens: '610 in / 120 out',
          lead: 'Zero retries — all 48 Playwright specs in Task #814 passed on the first attempt and Fibe cleaned up the job containers after capturing the logs.',
        },
      },
      {
        label: 'Draft release notes',
        prompt: 'Draft 3 customer-facing bullets for v2.4.',
        thinkingLabel: 'Summarizing merged milestone PRs…',
        tools: [
          {name: 'standup-writer', args: 'format="changelog" milestone="v2.4"', durationMs: 72, result: '3 bullets drafted'},
        ],
        reply: {
          tokens: '780 in / 160 out',
          lead: 'Draft customer release notes for v2.4:',
          bullets: [
            'Faster checkout summary loading with real-time cart total updates.',
            'Zero-downtime rolling updates verified on both web and API services.',
            'Improved mobile refund confirmation flow with clearer receipt status.',
          ],
        },
      },
    ],
  },
  {
    id: 'team',
    label: 'Team requests',
    name: 'Team requests',
    slug: 'team-requests',
    host: 'dev-host',
    provider: 'OpenCode',
    model: 'claude-sonnet-4-6',
    usage: {percent: 94, label: '94%', detail: 'API balance · 94% remaining'},
    hue: 'blue',
    note: 'Share an Agent with your Team on Enterprise and attach a scoped Fibe API key so read-only helpers stay read-only.',
    intro: {
      id: 'team-intro',
      time: '8:00 AM',
      tokens: '2.0k in / 390 out',
      lead: 'Hey — I’m the Team requests desk shared with the Storefront Team on Enterprise. Teammates ask me for preview URLs, branch status, and QA runbooks without interrupting an engineer.',
      sections: [
        {
          heading: 'Connected MCPs & sub-agents',
          chips: ['fibe-mcp (read-only Team key)', 'team-docs-mcp', 'status-check-mcp', 'skill: playground-lookup', 'sub-agent: runbook-search'],
        },
        {
          heading: 'Permissions & guardrails',
          facts: [
            ['Granted', 'playgrounds:read, specs:read, hosts:read, docs:read'],
            ['Blocked', 'playgrounds:write, playgrounds:delete, hosts:write — read live status; leave restarts to Team members with write access'],
          ],
        },
        {
          heading: 'Tasks I can help with',
          bullets: [
            'Look up the live HTTPS preview URL, branch, and Basic Auth note for any Team Playground',
            'Verify whether staging or demo Playgrounds on dev-host are healthy',
            'Answer QA setup questions from the team handbook without exposing secrets',
          ],
        },
        {
          heading: 'Last completed task · 8:22 AM (9 s)',
          summary:
            'Answered 3 design review requests for the feat/checkout preview URL, verified /health probes on checkout-qa and checkout-main on dev-host, and recorded zero failed checks.',
        },
      ],
    },
    script: [
      {
        id: 'team-t1',
        user: {time: '9:40 AM', body: 'Where can QA test the new checkout, and is the main demo still up?'},
        thinkingLabel: 'Reading live Playgrounds on dev-host via fibe-mcp…',
        tools: [
          {name: 'fibe_resource_list', args: 'resource="playground" search="dev-host"', durationMs: 114, result: '2 Playgrounds running'},
          {name: 'status_check.probe', args: 'targets=["checkout-qa", "checkout-main"]', durationMs: 92, result: 'Both healthy · HTTP 200'},
        ],
        reply: {
          time: '9:40 AM',
          tokens: '1.5k in / 245 out',
          lead: 'Both Playgrounds are healthy on dev-host — QA should use checkout-qa while checkout-main stays on main:',
          table: {
            headers: ['Playground', 'Branch', 'URL', 'Status'],
            rows: [
              ['checkout-qa', 'feat/checkout', 'store.preview.example.com', 'Running · Basic Auth'],
              ['checkout-main', 'main', 'demo.preview.example.com', 'Running · Healthy'],
            ],
          },
        },
      },
      {
        id: 'team-t2',
        user: {time: '9:41 AM', body: 'Can you restart checkout-qa to pick up fresh seed data?'},
        thinkingLabel: 'Checking Team API key scopes…',
        tools: [
          {name: 'fibe_playgrounds_action', args: 'id_or_name="checkout-qa" action_type="hard_restart"', durationMs: 38, result: 'Denied — key has playgrounds:read only', failed: true},
        ],
        reply: {
          time: '9:41 AM',
          tokens: '780 in / 145 out',
          lead: 'My scoped Fibe API key only allows playgrounds:read, specs:read, and hosts:read — restarts are intentionally blocked for this desk Agent.',
          closing: 'Ask a Storefront Team member with write access to restart checkout-qa from Playgrounds or trigger the seed Task from Tasks. Every restart is recorded in Audit Logs.',
        },
      },
    ],
    followUps: [
      {
        label: 'Backend health URL',
        prompt: 'What’s the API health endpoint for checkout-qa?',
        thinkingLabel: 'Reading checkout-qa service routes…',
        tools: [
          {name: 'fibe_resource_get', args: 'resource="playground" id_or_name="checkout-qa"', durationMs: 74, result: '2 services: frontend, backend'},
        ],
        reply: {
          tokens: '680 in / 130 out',
          lead: 'The backend health endpoint is https://api.preview.example.com/health (branch main, zero-downtime enabled). The last probe returned status "ok" 14 seconds ago.',
        },
      },
      {
        label: 'Check dev-host',
        prompt: 'Is dev-host healthy right now?',
        thinkingLabel: 'Checking dev-host status via fibe-mcp…',
        tools: [
          {name: 'fibe_resource_list', args: 'resource="host" search="dev-host"', durationMs: 66, result: 'Online · Docker healthy · 2 Playgrounds'},
        ],
        reply: {
          tokens: '620 in / 120 out',
          lead: 'Yes — dev-host is Online with Docker healthy, 2 running Playgrounds (checkout-qa and checkout-main), and zero queued alerts.',
        },
      },
      {
        label: 'QA Basic Auth note',
        prompt: 'Where does QA find the Basic Auth login?',
        thinkingLabel: 'Searching team handbook…',
        tools: [
          {name: 'runbook-search', args: 'query="checkout-qa basic auth"', durationMs: 58, result: 'Matched qa-runbook.md#preview-access', subAgent: true},
        ],
        reply: {
          tokens: '540 in / 110 out',
          lead: 'Per qa-runbook.md, the preview Basic Auth credentials live in the Storefront Team vault entry “QA Preview Access” (never pasted in chat).',
        },
      },
    ],
  },
];

export const ROLES = BRIDGE_AGENTS;

export const CREATE_AGENT_PROVIDERS = [
  {
    id: 'gemini',
    label: 'Gemini',
    description: 'Google',
    initial: 'G',
    hue: 'blue',
    supportsSubscription: true,
    defaultMode: 'oauth',
    defaultModel: 'gemini-2.5-pro',
    usage: {percent: 100, label: '100%', detail: 'Daily window · 100% remaining'},
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    description: 'Google',
    initial: 'A',
    hue: 'teal',
    supportsSubscription: false,
    defaultMode: 'oauth',
    authNote: 'Signs in with Google OAuth after creation.',
    defaultModel: 'antigravity-pro',
    usage: {percent: 100, label: '100%', detail: 'OAuth session · 100% remaining'},
  },
  {
    id: 'claude-code',
    label: 'Claude',
    description: 'Anthropic',
    initial: 'C',
    hue: 'orange',
    supportsSubscription: true,
    defaultMode: 'oauth',
    defaultModel: 'claude-sonnet-4-6',
    usage: {percent: 100, label: '100%', detail: '5h window · 100% remaining'},
  },
  {
    id: 'openai-codex',
    label: 'Codex',
    description: 'OpenAI',
    initial: 'C',
    hue: 'violet',
    supportsSubscription: true,
    defaultMode: 'oauth',
    defaultModel: 'gpt-5.3-codex',
    usage: {percent: 100, label: '100%', detail: '5h window · 100% remaining'},
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    description: 'Multiple model providers',
    initial: 'O',
    hue: 'rose',
    supportsSubscription: false,
    defaultMode: 'provider-api-key',
    authNote: 'Connects with provider API keys (Anthropic, OpenAI, OpenRouter) across model providers.',
    defaultModel: 'opencode/claude-sonnet-4-6',
    usage: {percent: 100, label: 'API', detail: 'Multi-provider · API key'},
  },
  {
    id: 'pi',
    label: 'Pi',
    description: 'pi.dev · API keys & local models',
    initial: 'P',
    hue: 'amber',
    badge: 'New',
    supportsSubscription: false,
    defaultMode: 'provider-api-key',
    authNote: 'pi.dev runtime — connects with provider API keys (OpenRouter, Anthropic, OpenAI) or local models.',
    defaultModel: 'pi/openrouter-auto',
    usage: {percent: 100, label: 'API', detail: 'pi.dev · API key or local endpoint'},
  },
];

export const CREATE_AGENT_KEYS = [
  {
    id: 'automatic',
    label: 'Automatic Team runtime key',
    granted: 'playgrounds:read, specs:read, tasks:read (Team runtime)',
    githubAccess: 'No GitHub access',
    blocked: 'playgrounds:delete, hosts:write — scoped automatically to Storefront Team',
  },
  {
    id: 'checkout-read',
    label: 'Checkout · Read Playgrounds and Specs',
    granted: 'playgrounds:read, specs:read, hosts:read',
    githubAccess: '1 selected repository · contents read',
    blocked: 'playgrounds:write, playgrounds:delete, hosts:write — read-only Fibe access',
  },
  {
    id: 'checkout-rw',
    label: 'Checkout · Read and write Playgrounds',
    granted: 'playgrounds:read, playgrounds:write, specs:read, tasks:write',
    githubAccess: '2 selected repositories · contents & pull requests write',
    blocked: 'playgrounds:delete, hosts:write — scoped to Storefront Playgrounds',
  },
  {
    id: 'none',
    label: 'No key (no Fibe access)',
    granted: 'External MCP tools only (no Fibe API scopes)',
    githubAccess: 'No GitHub access',
    blocked: 'All Fibe API endpoints — isolated from Hosts and Playgrounds',
  },
];

export const CREATE_AGENT_PRESETS = [
  {
    id: 'preset-pi-local',
    name: 'Pi local-model helper',
    description: 'pi.dev runtime wired for local Ollama or OpenRouter models with read-only Fibe MCP.',
    providerId: 'pi',
    keyId: 'checkout-read',
    mcps: ['fibe-mcp', 'local-docs-mcp', 'skill: repo-search', 'runtime: pi.dev'],
    tasks: [
      'Answer code and documentation questions using your local model or OpenRouter API key',
      'Inspect live Playground status and Specs without sending private context to a subscription host',
    ],
  },
  {
    id: 'preset-security-audit',
    name: 'Security auditor',
    description: 'Claude Agent scanning overnight pull requests and lockfiles with GitHub MCP; never pushes.',
    providerId: 'claude-code',
    keyId: 'checkout-read',
    mcps: ['github-mcp', 'osv-advisory-mcp', 'skill: dependency-audit', 'sub-agent: diff-auditor'],
    tasks: [
      'Flag high-severity CVEs and risky permission changes in overnight PR diffs',
      'Draft patch summaries and post review comments without push or merge rights',
    ],
  },
  {
    id: 'preset-incident-desk',
    name: 'Incident responder',
    description: 'OpenCode Agent correlating Sentry alerts with Playground logs on dev-host.',
    providerId: 'opencode',
    keyId: 'checkout-rw',
    mcps: ['sentry-mcp', 'fibe-mcp', 'skill: log-triage', 'sub-agent: root-cause-finder'],
    tasks: [
      'Pull recent Playground logs the moment a Sentry alert spikes',
      'Summarize probable root causes and prepare a verified rollback plan for approval',
    ],
  },
];

export const CONFIG_POINTS = [
  [
    'Use your subscriptions or API keys',
    'Power your cloud Agents with the AI subscriptions you already pay for (Claude, OpenAI Codex, Gemini, Antigravity) or API keys—with live remaining-limit and balance tracking right beside every Agent.',
  ],
  [
    'Equip every Agent with skills, MCPs, and tools',
    'Connect email, marketing platforms, GitHub, CRMs, spreadsheets, or internal tools through MCP. Add reusable skills, reference documents, and custom utilities so each Agent fits its exact job.',
  ],
  [
    'On your own hardware, completely under your control',
    'Run Agents on a home server, office machine or private cloud Host. Choose which model providers and tools can receive data from your workflows.',
  ],
];

export const ASSISTANT_PROMPT =
  'Connect to my Fibe at https://fibe.example.com using https://fibe.gg/llms.txt and set up a 24/7 cloud Agent with the skills and MCP tools I need.';

export const ASSISTANT_STEPS = [
  [
    '1. Share one link with your assistant',
    'Hand https://fibe.gg/llms.txt to Claude, Codex, or another AI assistant you already use, and describe the cloud Agent you want in plain words.',
  ],
  [
    '2. Approve sign-in in your browser',
    'Your assistant connects to your self-hosted Fibe installation and installs the Fibe MCP tools after you approve access—your passwords and keys never enter the chat.',
  ],
  [
    '3. Your 24/7 cloud Agent goes live',
    'Your assistant configures the Agent’s instructions, skills, MCP integrations, and tools, starts it on your hardware, and hands it over ready to use from web, mobile, or desktop.',
  ],
];

export const MOBILE_POINTS = [
  [
    'Web, mobile, and desktop—always in sync',
    'Start a request from your browser, receive opt-in mobile push alerts on your iPhone or Android phone while commuting, manage multiple cloud Agents side by side on iPad, Mac, Windows, or Linux, and soon check in from Apple Watch or Wear OS.',
  ],
  [
    'Rich visual answers made for real work',
    'Read clean tables, charts, status summaries, timelines, and inline 3D .glb models (with PNG, GIF, and turntable video exports) directly inside Fibe Agents—attach photos or files whenever you need to hand over new material.',
  ],
  [
    'Full control without touching a server',
    'Create, configure, authenticate, search conversations, or manage account and installation settings straight from Fibe Agents in one tap.',
  ],
];

export const EDITIONS = [
  {
    id: 'community',
    name: 'Community',
    pitch: 'Free and self-hosted on your own hardware. Everything an individual needs to run unlimited 24/7 cloud Agents.',
    stack: 'Personal workspace · Single container · Built-in storage',
    rows: [
      '24/7 always-on cloud Agents on your own hardware',
      'Subscriptions or API keys with live usage tracking',
      'Custom instructions, Skills, MCP servers, files & tools',
      'Configure manually or through Claude & Codex via MCP',
      'Web app (Bridge), Fibe Agents, OpenID Connect sign-in & opt-in mobile push alerts',
    ],
    href: '/getting-started/cloud-agents/',
    cta: 'Set up on Community',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    pitch: 'For teams sharing specialized cloud Agents, automated schedules, and full visibility. Pay only per Host and per Team, never per team member or CPU core.',
    stack: 'Teams · Schedules · Presets · Library · Audit Logs',
    lead: 'Everything in Community',
    rows: [
      'Everything in Community',
      'Shared Team workspaces so Agents handle requests from your team',
      'Pay only per Host and per Team (no seat or core fees)',
      'Built-in recurring schedules (e.g. every weekday at 9am)',
      'Reusable Agent Presets, Inbox, Secret Vault & Audit Logs',
    ],
    href: '/enterprise/',
    cta: 'Explore Enterprise',
  },
];

export const MORE = [
  {
    title: 'Step-by-step setup guide',
    blurb: 'Follow the plain-language walkthrough to launch your first 24/7 cloud Agent manually or through Claude and Codex.',
    href: '/getting-started/cloud-agents/',
    cta: 'Read the Cloud Agents guide',
  },
  {
    title: 'Fibe Agents for mobile & desktop',
    blurb: 'See how Fibe Agents brings every cloud Agent to your pocket and desktop, and request Early Access.',
    href: '/ecosystem/',
    cta: 'Explore Fibe Agents',
  },
];
