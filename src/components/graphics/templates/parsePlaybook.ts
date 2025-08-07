
import type { GraphicContent } from "@/types/graphic";

export function parsePlaybook(content: GraphicContent) {
  const lines = (content.bodyText || "").split("\n");
  let playbook: { title: string; body: string }[] = [];
  let regex = /^(\d+)\.\s*(.+)/;
  let current: { title: string; body: string } | null = null;

  for (let i = 0; i < lines.length; ++i) {
    const m = lines[i].match(regex);
    if (m) {
      if (current) playbook.push(current);
      current = { title: m[0], body: "" };
    } else if (current && lines[i]?.trim()) {
      current.body += (current.body ? "\n" : "") + lines[i];
    }
  }
  if (current) playbook.push(current);

  if (playbook.length === 0) return [
    {
      title: "1. Optimise Your Profile",
      body:
        "• Headline: Clearly explain who you are and how you help target audience get from X to Y.\n" +
        "• Profile Picture: A professional photo presenting you in the manner you wish to be perceived.\n" +
        "• Banner: Clear and easy to follow driving your audience to where you want them to go.\n" +
        "• Settings: Ensure your Public Visibility and creator mode are on and you have a custom URL.\n" +
        "• About Section: Keep this short, and a clear structure of hook – story – value proposition – CTA.\n" +
        "• Experience Section: Make it compelling and highlight the key skills you've built up.\n" +
        "• Featured Section: Have where you want your audience to go or your best content to show credibility.\n" +
        "• Hashtags: 3–5 hashtags on your profile related with your expertise."
    },
    {
      title: "2. Understand Your Funnel",
      body:
        "Top of Funnel (TOFU): Ideas which will drive up your following, reach & engagement.\n" +
        "Middle of Funnel (MOFU): Ideas that will boost trust and authority.\n" +
        "Bottom of Funnel (BOFU): Ideas that will convert followers into customers."
    },
    {
      title: "3. The Perfect LinkedIn Post",
      body:
        "• Consistency Wins: Train your audience to expect your post daily at a specific time.\n" +
        "• Hook: Use controversy, mystery, urgency, scarcity, and emotion.\n" +
        "• Visual: Visualise part of your post, use a trail image, catch their attention in the feed.\n" +
        "• Easy To Read: Format your post for info to be easily read and digested.\n" +
        "• Size Matters: The longer someone spends on your post, the more likely it will perform well.\n" +
        "• Call To Action: Ask for a repost or a follow; repost results in most traction and follow is the aim."
    },
    {
      title: "4. Pre-Validated Content",
      body:
        "This doesn't mean copying content. This means looking at ideas and themes that are resonating, and putting your spin on it.\n" +
        "[callout]Start following as many big creators as possible and learn from all of them."
    },
    {
      title: "5. Posting 101",
      body:
        "1. Links are allowed and positively received when using LinkedIn's short links LINK.\n" +
        "2. Hashtags do not deliver the reach they used to.\n" +
        "3. Repurpose high-performing content with a new hook and a rewrite.\n" +
        "4. Post at the same time every day.\n" +
        "5. Do not post more than once a day.\n" +
        "6. Stack high impression posts and high follower posts.\n" +
        "7. Repost 8-12 hours later for additional (limited views)."
    },
    {
      title: "6. Content Strategy",
      body:
        "• Post Ideation: Find creators who are growing in your niche.\n" +
        "• Engagement: 30/30/30/10 Rule (30% big creators, 30% clients/customers, 30% others, 10% smaller creators/friends).\n" +
        "• Comment Strategy: Reply to all comments and reposts within the first hour.\n" +
        "• Scheduling: Schedule posts in advance to maintain consistency."
    },
  ];
  return playbook.slice(0, 6);
}
