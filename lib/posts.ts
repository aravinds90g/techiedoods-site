export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  read: string;
  featured?: boolean;
  blocks: PostBlock[];
};

export const POSTS: Post[] = [
  {
    slug: "design-the-handoff",
    title: "Design the handoff before you design the homepage",
    excerpt:
      "The last ten percent of a project is where most of the value leaks. A handoff is a product decision, not a zip file.",
    category: "Delivery",
    date: "2026-11-18",
    read: "6 min",
    featured: true,
    blocks: [
      {
        type: "p",
        text: "Most projects have a launch date and a vague idea of what happens on day two. The site goes live, the sprint closes, the invoice clears, and then someone asks who owns the thing.",
      },
      { type: "h2", text: "The handoff is a product surface" },
      {
        type: "p",
        text: "A handoff is not a folder of files. It is the moment your team stops being the operator and someone else becomes one. If that person cannot answer basic questions without calling you, the work is not done.",
      },
      {
        type: "quote",
        text: "If the team that runs it cannot explain why it works, it is not finished.",
      },
      { type: "h2", text: "What we put in the handoff" },
      {
        type: "list",
        items: [
          "A runbook for the jobs that must happen at 2 a.m.",
          "An architecture map with the tradeoffs written down, not just the boxes.",
          "Tests at the seams where a change is most likely to break something.",
          "A decision log: what we chose, what we rejected, and why.",
          "Named ownership for every credential, dashboard, and alert.",
        ],
      },
      {
        type: "p",
        text: "None of this is glamorous. All of it is cheaper than the first incident call.",
      },
      { type: "h2", text: "Start with the end" },
      {
        type: "p",
        text: "We now write the handoff plan during discovery. It changes the architecture while change is still cheap. It also gives the client a concrete way to judge whether the project is actually finished.",
      },
    ],
  },
  {
    slug: "ai-features-that-survive",
    title: "A small team's guide to AI features that survive",
    excerpt:
      "Demo quality is not product quality. The difference is an evaluation loop, a failure plan, and a budget that includes the boring parts.",
    category: "AI",
    date: "2026-10-07",
    read: "8 min",
    blocks: [
      {
        type: "p",
        text: "It is easy to make an AI feature look good in a conference room. A curated prompt, a friendly example, and a confident answer can carry a demo. Production is less forgiving.",
      },
      { type: "h2", text: "Demo quality is not product quality" },
      {
        type: "p",
        text: "A real user brings messy input, an unusual edge case, and a reason to care about the answer. The feature has to fail in a way the product can absorb.",
      },
      { type: "h2", text: "Build the eval before the UI" },
      {
        type: "p",
        text: "Before we design a chat surface, we collect a small set of real tasks and the answers a domain expert would accept. That set becomes the contract. It is also the first thing we run after every prompt or model change.",
      },
      {
        type: "list",
        items: [
          "A task set drawn from real work, not synthetic examples.",
          "A failure taxonomy: wrong, incomplete, unsafe, or slow.",
          "A human review path for the cases the model should not decide alone.",
          "A cost and latency budget per request, written down.",
        ],
      },
      {
        type: "quote",
        text: "The model is a component. The evaluation is the product decision.",
      },
      {
        type: "p",
        text: "The teams that ship AI features well are not the ones with the most impressive model. They are the ones that know exactly when to stop, when to ask, and when to hand the decision back to a person.",
      },
      {
        type: "p",
        text: "That is less exciting to demo and much better to operate.",
      },
    ],
  },
  {
    slug: "boring-infrastructure",
    title: "The case for boring infrastructure",
    excerpt:
      "Spend invention on the thing that differentiates you. Choose proven infrastructure for everything that must not fail.",
    category: "Cloud",
    date: "2026-09-02",
    read: "5 min",
    blocks: [
      {
        type: "p",
        text: "Every architecture decision is a trade. Novel infrastructure buys you attention, a learning curve, and a new failure mode. Sometimes that is the right trade. Usually it is not.",
      },
      { type: "h2", text: "Boring is a feature" },
      {
        type: "p",
        text: "A managed database, a conventional queue, and a deployment pipeline your team already understands are not embarrassing. They are leverage. They let you spend your best thinking on the product.",
      },
      {
        type: "quote",
        text: "Use the new thing where it creates an advantage. Use the proven thing where it prevents a 3 a.m. page.",
      },
      { type: "h2", text: "What we optimize for" },
      {
        type: "list",
        items: [
          "A new engineer can deploy in their first week.",
          "The failure modes are documented and observable.",
          "The bill is predictable at 10x the current load.",
          "Recovery is a runbook, not an archaeology project.",
        ],
      },
      {
        type: "p",
        text: "There is a time for invention: a workflow that is genuinely new, a performance ceiling that off-the-shelf tools cannot clear, a cost curve that changes the business. Be specific about which one you are solving.",
      },
      { type: "p", text: "The rest of the stack can be pleasantly dull." },
    ],
  },
  {
    slug: "return-claims-agent",
    title: "What a return-claims agent taught us about escalation",
    excerpt:
      "The most important part of an agent is not what it automates. It is how it recognizes the moment a human should take over.",
    category: "Automation",
    date: "2026-08-11",
    read: "7 min",
    blocks: [
      {
        type: "p",
        text: "We built an agent to process return claims. It read the order, checked the policy, and drafted a decision. The first version was accurate on the easy cases and confidently wrong on the hard ones.",
      },
      { type: "h2", text: "The agent should know when to stop" },
      {
        type: "p",
        text: "The fix was not a better prompt. It was a clearer boundary. We defined the conditions that made a claim unusual — high value, repeated returns, conflicting evidence, a policy edge case — and routed those to a person with a summary.",
      },
      {
        type: "quote",
        text: "Automation is not the goal. A decision that holds up is the goal.",
      },
      { type: "h2", text: "What made escalation work" },
      {
        type: "list",
        items: [
          "A short, structured summary for the human reviewer.",
          "The evidence attached, not just the recommendation.",
          "A reason code the operations team could track over time.",
          "A feedback path so the agent improved from the decisions people made.",
        ],
      },
      {
        type: "p",
        text: "The result was a system that handled the routine volume and made the hard cases faster to review. The agent did not replace judgment. It protected the time judgment needs.",
      },
      {
        type: "p",
        text: "That is the pattern we look for in every automation project: remove the copy-paste, keep the accountability.",
      },
    ],
  },
  {
    slug: "performance-is-design",
    title: "Performance is a design decision",
    excerpt:
      "Speed is not a cleanup task at the end. It is a constraint that belongs in the brief, the prototype, and the review.",
    category: "Web",
    date: "2026-07-15",
    read: "4 min",
    blocks: [
      {
        type: "p",
        text: "A page can look finished and still feel wrong. The delay before the first useful paint, the jolt when a font loads, the button that waits for a script — these are design decisions wearing engineering clothes.",
      },
      { type: "h2", text: "The budget belongs in the brief" },
      {
        type: "p",
        text: "We set a performance budget before the first layout: what must be interactive, how quickly, and on what device. That budget shapes the imagery, the type, the third-party scripts, and the amount of motion.",
      },
      {
        type: "list",
        items: [
          "A target for the first meaningful interaction on a mid-range phone.",
          "A weight budget for fonts, images, and client JavaScript.",
          "A rule for what may load late and what must be there immediately.",
          "A review step that measures the real page, not the laptop.",
        ],
      },
      {
        type: "quote",
        text: "If speed is only tested at the end, it is already a redesign.",
      },
      {
        type: "p",
        text: "The most effective performance work is unglamorous: fewer fonts, fewer scripts, smaller images, and a layout that does not wait for the network. Design it in, then keep measuring.",
      },
    ],
  },
  {
    slug: "engagement-models-compared",
    title: "Three engagement models, honestly compared",
    excerpt:
      "Project, dedicated team, or staff augmentation. The right model depends on how much is defined and who needs to own the outcome.",
    category: "Partners",
    date: "2026-06-03",
    read: "9 min",
    blocks: [
      {
        type: "p",
        text: "Clients often ask for a team before they have decided what kind of help they need. The engagement model is not an administrative detail. It changes who makes decisions, how risk is shared, and what the finish line looks like.",
      },
      { type: "h2", text: "Project delivery" },
      {
        type: "p",
        text: "Best when the outcome is defined and the deadline is real. We scope the work, commit to milestones, and hand over a running product. The trade is flexibility: changes are possible, but they go through a written change process.",
      },
      { type: "h2", text: "Dedicated team" },
      {
        type: "p",
        text: "Best when the product is evolving and you need sustained capacity. A cross-functional squad works in your tools and rituals, with a roadmap you steer. The trade is that you carry more of the product-direction work.",
      },
      { type: "h2", text: "Staff augmentation" },
      {
        type: "p",
        text: "Best when you have a specific gap and a strong internal lead. A senior specialist joins your team and follows your process. The trade is that you own the integration and the outcome.",
      },
      {
        type: "quote",
        text: "The cheapest model is the one that matches how decisions actually get made.",
      },
      {
        type: "p",
        text: "We will recommend the model that fits, even when it is the smaller engagement. A mismatch here is expensive in a way that no rate card can fix.",
      },
      {
        type: "p",
        text: "The fit call is mostly about one question: who is accountable when the work gets hard? Start there and the rest follows.",
      },
    ],
  },
  {
    slug: "interview-question",
    title: "The interview question we actually care about",
    excerpt:
      "We are less interested in whether you know a framework than in how you explain a tradeoff you have lived through.",
    category: "Careers",
    date: "2026-05-20",
    read: "3 min",
    blocks: [
      {
        type: "p",
        text: "Interviews are good at testing recall and bad at testing judgment. We try to spend most of the time on the second one.",
      },
      { type: "h2", text: "The question" },
      {
        type: "p",
        text: "Tell us about a decision you made that you would make differently now. Not a failure story with a tidy ending. A real tradeoff, with the information you had at the time.",
      },
      {
        type: "p",
        text: "The answer tells us how you think: whether you can separate the decision from the outcome, whether you can name what you did not know, and whether you are honest about the cost.",
      },
      {
        type: "quote",
        text: "We hire people who can hold a problem end to end and explain their choices.",
      },
      { type: "h2", text: "What we listen for" },
      {
        type: "list",
        items: [
          "A specific situation, not a philosophy.",
          "The constraints that made the choice hard.",
          "What you would do differently, and why.",
          "How you brought other people along.",
        ],
      },
      {
        type: "p",
        text: "Tools can be learned. Judgment compounds. That is the bet.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00Z`));
}
