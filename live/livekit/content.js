/* OWNER'S CIRCLE LIVE KIT: THE ONLY FILE TO EDIT
   Change words, numbers, links and section order here. Never edit the design folder.
   - Totals and chart bars are calculated from "accounts" and "guests". Do not type totals.
   - Numbers have no commas: 77584, not 77,584.
   - These fill in by themselves inside any text: {views} {posts} {followers} {episodes} {from} {to} {checked}
   - To hide a section, delete its name from the "sections" list. To move it, reorder the list. */
window.KIT = {

  stats: {
    from: "September 1",
    to: "December 23, 2026",
    checked: "December 23, 2026",
    followers: 2372,
    episodes: 8,
    accounts: [
      { platform: "Instagram", handle: "@owners.circle",     url: "https://www.instagram.com/owners.circle",       views: 77584, posts: 60 },
      { platform: "YouTube",   handle: "@ownerscircletalk", url: "https://www.youtube.com/@ownerscircletalk",    views: 23636, posts: 66 },
      { platform: "TikTok",    handle: "@jacolaflare",      url: "https://www.tiktok.com/@jacolaflare",          views: 12959, posts: 51 },
      { platform: "TikTok",    handle: "@owners.circle",    url: "https://www.tiktok.com/@owners.circle",        views: 11481, posts: 51 },
      { platform: "Instagram", handle: "@jaco.iv",          url: "https://www.instagram.com/jaco.iv/",           views: 1907,  posts: 1, noteOnly: true }
    ]
  },

  /* Sorted by views automatically. */
  guests: [
    { name: "Jodieous",          posts: 17, views: 19939 },
    { name: "G. Pack",           posts: 24, views: 17707 },
    { name: "Riz Tha Great",     posts: 21, views: 15094 },
    { name: "LaShonda DeVaughn", posts: 23, views: 14215 },
    { name: "Champ Powell",      posts: 17, views: 6606 },
    { name: "Boss Beez",         posts: 6,  views: 5507 },
    { name: "Eclectic",          posts: 22, views: 5422 }
  ],

  sponsor: {
    headline: "What should your brand\nbe remembered for?",
    intro: "Owner’s Circle is a DMV interview podcast, hosted by Jaco, where founders, operators and creatives tell the story behind their businesses.",
    photo: "sponsor_collage.jpg",
    button: { text: "Plan a pilot with Jaco", url: "https://ig.me/m/owners.circle" },
    sections: ["stats", "watch", "partner", "terms"],
    stats: {
      label: "cumulative views",
      detail: "{posts} posts across five accounts since launch, {from} to {to}",
      note: "Source: Zernio, checked {checked}. Lifetime views, not unique viewers. Cross-posts count separately. Owner’s Circle posts only, on the show’s and Jaco’s accounts. Guest totals below cover every episode and clip matched to that guest."
    },
    watch: {
      title: "Watch the work",
      /* "guest" must match a name in the guests list. Views and posts come from there. */
      items: [
        { title: "Product or name?",   guest: "Riz Tha Great",     image: "r_brand.jpg", url: "https://www.instagram.com/reel/DhNpS54iw_1/", text: "Riz Tha Great on what customers pay for. A fit for ecommerce platforms." },
        { title: "Read the contract",  guest: "LaShonda DeVaughn", image: "r_book.jpg",  url: "https://www.instagram.com/reel/DgSa83bvuD9/", text: "LaShonda DeVaughn on advances and royalties. A fit for legal services." },
        { title: "From Hooks to Hits", guest: "Jodieous",          image: "r_jod.jpg",   url: "https://www.youtube.com/watch?v=pwChjt8ecOY", text: "Jodieous on craft and repetition. A fit for audio gear." }
      ]
    },
    partner: {
      title: "Ways to partner",
      items: [
        { title: "Host read",        text: "Jaco introduces your brand in his own words, tied to the guest’s story." },
        { title: "Branded question", text: "“What is one decision that changed your business?” asked in your name." },
        { title: "Clip series",      text: "One theme, like landing a first customer, cut for every channel." }
      ]
    },
    terms: "Rates, exclusivity, usage rights, volume and timing are open for discussion."
  },

  guest: {
    headline: "Pull up a chair.",
    intro: "You built something. Come tell the story behind it, in a long-form, unrushed conversation.",
    photo: "guest_collage.jpg",
    button: { text: "Pitch yourself or a guest", url: "https://ig.me/m/owners.circle" },
    sections: ["format", "results", "episodes"],
    format: {
      title: "How the conversation runs",
      items: [
        { title: "Your story",      text: "Where you grew up, what shaped you, and how you got to the starting line." },
        { title: "Your business",   text: "How you built it, and what it took to get there." },
        { title: "What comes next", text: "Where you see your work and your industry heading." }
      ],
      closer: "Then the question every guest gets:",
      question: "“What do you want to be remembered for?”"
    },
    results: {
      title: "What one sitting becomes",
      prepTitle: "Before you come",
      prep: [
        "Dress formal and come camera ready.",
        "Send your links and any projects you want mentioned.",
        "Think about your answer to the last question."
      ],
      note: "Lifetime views on episodes and clips matched to each guest, on the show’s and Jaco’s accounts, {from} to {to}. Source: Zernio, checked {checked}. Not unique viewers. Results vary by guest and are not a promise."
    },
    episodes: {
      title: "Who has sat in the chair",
      /* Up to 8 fit in one row. For a new episode, use its YouTube thumbnail and drop the oldest. */
      items: [
        { name: "Boss Beez",         image: "ep1.jpg", url: "https://www.youtube.com/watch?v=ampuBdNQ2Ao" },
        { name: "LaShonda DeVaughn", image: "ep2.jpg", url: "https://www.youtube.com/watch?v=TxRIcqLHmy4" },
        { name: "G. Pack",           image: "ep3.jpg", url: "https://www.youtube.com/watch?v=1qZTEoDdIg0" },
        { name: "Eclectic",          image: "ep4.jpg", url: "https://www.youtube.com/watch?v=c0nzVO9jPK8" },
        { name: "Jodieous",          image: "ep5.jpg", url: "https://www.youtube.com/watch?v=pwChjt8ecOY" },
        { name: "Champ Powell",      image: "ep6.jpg", url: "https://www.youtube.com/watch?v=5YnRv_YfU5E" },
        { name: "Jaco",              image: "ep7.jpg", url: "https://www.youtube.com/watch?v=EwMJ1-6F_CA" },
        { name: "Riz Tha Great",     image: "ep8.jpg", url: "https://www.youtube.com/watch?v=TbPTeoAuCu0" }
      ],
      note: "Tap any episode to watch. Full episodes so far run from 32 minutes to 1 hour 28 minutes. Clips go to every channel."
    }
  },

  /* Page 2 of both kits. */
  jaco: {
    name: "Jaco",
    tagline: "Host. Studio owner. Builder.",
    introForSponsors: "He interviews owners because he is one. For press, panels, speaking and creator partnerships.",
    introForGuests: "Your host. He interviews owners because he is one, so expect a real conversation.",
    photo: "jaco_set.jpg",
    buttonForSponsors: { text: "Book or feature Jaco", url: "https://ig.me/m/owners.circle" },
    buttonForGuests: { text: "Pitch yourself or a guest", url: "https://ig.me/m/owners.circle" },
    sections: ["story", "topics", "reach", "video"],
    story: {
      title: "The story",
      text: "Jaco came to America from Nepal at five and grew up in Gaithersburg, Maryland. He saw that his community needed a professional podcast studio, so he built one. Today he is co-founder and CEO of HighLife Studios in Washington, DC, founder of SingleCity.ai, and host of Owner’s Circle.",
      factsTitle: "At a glance",
      facts: [
        { bold: "$250K ARR", text: "scaled in his own business with AI" },
        { bold: "{episodes} episodes", text: "in Season 01" },
        { bold: "HighLife credits:", text: "Adobe, The Washington Post, CNN" }
      ]
    },
    topics: {
      title: "Ask him about",
      items: [
        { title: "The immigrant mindset", text: "What 80-hour weeks and a Nepali childhood teach you." },
        { title: "Building the room",     text: "Turning a gap in the local scene into a working studio." },
        { title: "AI for owners",         text: "Where it earns a small business time and money." }
      ]
    },
    reach: {
      title: "Where he shows up",
      label: "Owner’s Circle views, five accounts",
      followersNote: "followers and subscribers, 2,032 of them on @jaco.iv",
      note: "Lifetime views on {posts} Owner’s Circle posts since launch, {from} to {to}. Cross-posts count separately. Not unique viewers. Source: Zernio, checked {checked}."
    },
    video: {
      title: "Watch him in the guest chair",
      url: "https://www.youtube.com/watch?v=EwMJ1-6F_CA",
      image: "ep7.jpg",
      text: "Episode 7, Behind the Business Mask. 32 minutes on his immigrant mindset, entrepreneurship and AI."
    }
  }
};
