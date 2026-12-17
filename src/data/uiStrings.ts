import type { LocalizedString } from '../types/content'

export const ui = {
  brand: { en: 'CS Project Guide', my: 'CS Project Guide' },
  nav: {
    home: { en: 'Home', my: 'ပင်မ' },
    roadmap: { en: 'Roadmap', my: 'လမ်းပြမြေပုံ' },
    checklist: { en: 'Checklist', my: 'စစ်ဆေးစာရင်း' },
    glossary: { en: 'Glossary', my: 'ဝေါဟာရ' },
  },
  hero: {
    kicker: { en: 'A friendly guide for CS students', my: 'CS ကျောင်းသား/သူများအတွက် ဖော်ရွေသော လမ်းညွှန်' },
    title: {
      en: 'Building a project is a skill you can learn, step by step.',
      my: 'Project တစ်ခု တည်ဆောက်ခြင်းဟာ အဆင့်ဆင့် လေ့လာနိုင်တဲ့ ကျွမ်းကျင်မှုတစ်ခုပါ။',
    },
    subtitle: {
      en: "You don't need to know everything before you start. This guide walks you through one real mini-project so you can see how an idea becomes a working app — with clear reasons behind every step.",
      my: 'စမလုပ်ခင် အရာအားလုံးကို သိထားဖို့ မလိုပါဘူး။ ဒီလမ်းညွှန်က mini-project တစ်ခုကို အစအဆုံး လိုက်လုပ်ပြပေးမှာဖြစ်ပြီး idea တစ်ခုကနေ အလုပ်လုပ်တဲ့ app တစ်ခုဖြစ်လာပုံကို အဆင့်တိုင်းရဲ့ အကြောင်းရင်းနဲ့အတူ နားလည်စေမှာပါ။',
    },
    cta: { en: 'Start the roadmap', my: 'လမ်းပြမြေပုံကို စတင်ကြည့်မယ်' },
    ctaSecondary: { en: 'See the checklist', my: 'စစ်ဆေးစာရင်းကို ကြည့်မယ်' },
    note: { en: 'No backend. No pressure. Just clear thinking.', my: 'Backend မလို။ ဖိအားမရှိ။ ရှင်းလင်းတဲ့ တွေးခေါ်မှုသာ။' },
  },
  home: {
    miniProjectKicker: { en: 'The mini-project we will build', my: 'ငါတို့ လိုက်တည်ဆောက်မယ့် mini-project' },
    miniProjectTitle: { en: 'Student Task & Study Tracker', my: 'Student Task & Study Tracker' },
    miniProjectDesc: {
      en: 'A small web app where you can add study tasks, mark them as done, and see your progress. It is simple, relatable, and perfect for learning the full project journey.',
      my: 'လေ့လာစရာ task တွေ ထည့်နိုင်၊ ပြီးသွားတာတွေကို မှတ်နိုင်၊ တိုးတက်မှုကို ကြည့်နိုင်တဲ့ web app အသေးလေးတစ်ခုပါ။ ရိုးရှင်းပြီး ကိုယ်နဲ့ဆိုင်တာမို့ project တစ်ခုလုံးရဲ့ ခရီးစဉ်ကို လေ့လာဖို့ အကောင်းဆုံးပါ။',
    },
    howItWorks: { en: 'How this guide works', my: 'ဒီလမ်းညွှန်က ဘယ်လိုအလုပ်လုပ်လဲ' },
    howItWorksDesc: {
      en: 'Five clear stages. Each stage has small steps with explanations, pseudo-code, and real code.',
      my: 'ရှင်းလင်းတဲ့ အဆင့် ၅ ခု။ အဆင့်တိုင်းမှာ ရှင်းပြချက်၊ pseudo-code နဲ့ code အစစ်တို့ပါဝင်တဲ့ ခြေလှမ်းသေးများ ရှိပါတယ်။',
    },
    mindsetKicker: { en: 'Essential mindset', my: 'အရေးကြီးတဲ့ စိတ်ထား' },
    mindsetTitle: { en: 'The mindset that makes projects easier', my: 'Project တွေကို ပိုလွယ်ကူစေတဲ့ စိတ်ထား' },
    outcomesTitle: { en: 'What you will be able to do', my: 'ဒီလမ်းညွှန်ပြီးရင် သင်လုပ်နိုင်မယ့်အရာများ' },
    outcomes: [
      { en: 'Turn a vague idea into a clear, small project plan.', my: 'မရှင်းသေးတဲ့ idea တစ်ခုကို ရှင်းလင်းသေးငယ်တဲ့ project plan တစ်ခုအဖြစ် ပြောင်းလဲနိုင်မယ်။' },
      { en: 'Break work into steps you can actually finish.', my: 'အလုပ်ကို တကယ်ပြီးအောင် လုပ်နိုင်တဲ့ ခြေလှမ်းသေးများအဖြစ် ခွဲခြမ်းနိုင်မယ်။' },
      { en: 'Understand why code is written, not just copy it.', my: 'Code ကို ကူးချရုံမကဘဲ ဘာကြောင့် ရေးရတာလဲဆိုတာ နားလည်နိုင်မယ်။' },
      { en: 'Debug calmly and deploy your work with confidence.', my: 'အမှားတွေကို တည်ငြိမ်စွာ ရှာဖွေဖြေရှင်းပြီး သင့်အလုပ်ကို ယုံကြည်စွာ deploy လုပ်နိုင်မယ်။' },
    ] as LocalizedString[],
    startLearning: { en: 'Start learning', my: 'စတင်လေ့လာမယ်' },
  },
  roadmap: {
    kicker: { en: 'The learning roadmap', my: 'လေ့လာရေး လမ်းပြမြေပုံ' },
    title: { en: 'Your step-by-step project journey', my: 'အဆင့်ဆင့် Project ခရီးစဉ်' },
    subtitle: {
      en: 'Follow these 5 stages to build the Student Task & Study Tracker. Open any step to learn the "why" behind it.',
      my: 'Student Task & Study Tracker ကို တည်ဆောက်ဖို့ ဒီအဆင့် ၅ ခုကို လိုက်လုပ်ပါ။ အဆင့်တိုင်းရဲ့ "ဘာကြောင့်" ဆိုတာကို ဖတ်ကြည့်နိုင်ပါတယ်။',
    },
    stage: { en: 'Stage', my: 'အဆင့်' },
    step: { en: 'Step', my: 'ခြေလှမ်း' },
    steps: { en: 'steps', my: 'ခြေလှမ်း' },
    openStep: { en: 'Open step', my: 'ဖတ်ကြည့်မယ်' },
    completed: { en: 'Completed', my: 'ပြီးဆုံး' },
    progress: { en: 'Your progress', my: 'သင့်တိုးတက်မှု' },
  },
  lesson: {
    whyMatters: { en: 'Why this matters', my: 'ဒါက ဘာကြောင့် အရေးကြီးလဲ' },
    thinkingFirst: { en: 'Thinking first (pseudo-code)', my: 'အရင် တွေးကြည့်မယ် (pseudo-code)' },
    codeExplainer: { en: 'Code explainer', my: 'Code ရှင်းလင်းချက်' },
    whyWeWrite: { en: 'Why we write this', my: 'ဒါကို ဘာကြောင့် ရေးတာလဲ' },
    whatHappens: { en: 'What happens when it runs', my: 'Run လိုက်ရင် ဘာဖြစ်မလဲ' },
    remember: { en: 'What to remember', my: 'မှတ်ထားရမယ့်အချက်' },
    takeaways: { en: 'Key takeaways', my: 'အဓိက မှတ်သားစရာများ' },
    mentorTip: { en: 'Mentor tip', my: 'Mentor အကြံပြုချက်' },
    markDone: { en: 'Mark step as done', my: 'ဒီခြေလှမ်းကို ပြီးဆုံးဟု မှတ်မယ်' },
    markedDone: { en: 'Step completed', my: 'ပြီးဆုံးပါပြီ' },
    next: { en: 'Next step', my: 'နောက်ခြေလှမ်း' },
    prev: { en: 'Previous', my: 'အရင်ခြေလှမ်း' },
    backToRoadmap: { en: 'Back to roadmap', my: 'လမ်းပြမြေပုံသို့ ပြန်သွားမယ်' },
    goal: { en: 'Goal', my: 'ရည်မှန်းချက်' },
  },
  checklist: {
    kicker: { en: 'Project checklist', my: 'Project စစ်ဆေးစာရင်း' },
    title: { en: 'Track your own project', my: 'သင့်ကိုယ်ပိုင် project ကို ခြေရာခံပါ' },
    subtitle: {
      en: 'Use this checklist while building your own project. Small progress is still progress.',
      my: 'သင့်ကိုယ်ပိုင် project တည်ဆောက်နေချိန် ဒီစာရင်းကို သုံးပါ။ တိုးတက်မှုသေးသေးလေးတောင် တိုးတက်မှုပါပဲ။',
    },
    reset: { en: 'Reset checklist', my: 'စာရင်းကို ပြန်စမယ်' },
    resetConfirm: { en: 'Reset all checklist progress? This cannot be undone.', my: 'စစ်ဆေးစာရင်း တိုးတက်မှုအားလုံးကို ပြန်စမလား? ပြန်မရနိုင်ပါ။' },
    overall: { en: 'Overall progress', my: 'စုစုပေါင်း တိုးတက်မှု' },
    done: { en: 'done', my: 'ပြီး' },
    encouragement: {
      en: 'Small progress is still progress. Keep going.',
      my: 'တိုးတက်မှုသေးသေးလေးတောင် တိုးတက်မှုပါပဲ။ ဆက်လုပ်ပါ။',
    },
  },
  glossary: {
    kicker: { en: 'Essential glossary', my: 'အရေးကြီး ဝေါဟာရများ' },
    title: { en: 'Key terms, explained simply', my: 'အဓိက ဝေါဟာရများကို ရိုးရိုးရှင်းရှင်း ရှင်းပြထားပါတယ်' },
    subtitle: {
      en: 'Simple definitions with practical meaning. No jargon overload.',
      my: 'လက်တွေ့အဓိပ္ပာယ်နဲ့ ရိုးရှင်းတဲ့ အဓိပ္ပာယ်ဖွင့်ဆိုချက်များ။ ခက်ခဲတဲ့ စကားလုံးတွေ မများစေပါ။',
    },
    search: { en: 'Search terms...', my: 'ဝေါဟာရ ရှာပါ...' },
    whyItMatters: { en: 'Why it matters', my: 'ဘာကြောင့် အရေးကြီးလဲ' },
    example: { en: 'Example', my: 'ဥပမာ' },
    noResults: { en: 'No terms found. Try a different search.', my: 'ဝေါဟာရ မတွေ့ပါ။ အခြားစကားလုံးနဲ့ ရှာကြည့်ပါ။' },
  },
  footer: {
    note: { en: 'Built for CS students — one clear step at a time.', my: 'CS ကျောင်းသား/သူများအတွက် — ရှင်းလင်းတဲ့ ခြေလှမ်းတစ်ခုချင်းစီနဲ့။' },
    sub: { en: 'You can do this.', my: 'သင် လုပ်နိုင်ပါတယ်။' },
    creator: {
      en: 'Built by Siss Paing Phyoe (Su Mo Gyi)',
      my: 'Siss Paing Phyoe (Su Mo Gyi) မှ ဖန်တီးသည်',
    },
  },
  common: {
    minutes: { en: 'min', my: 'မိနစ်' },
    view: { en: 'View', my: 'ကြည့်မယ်' },
  },
} as const

export type UIStrings = typeof ui
