import type { Stage } from '../types/content'

export const stages: Stage[] = [
  {
    id: 'idea',
    order: 1,
    title: { en: 'Idea & Thinking', my: 'Idea & စဉ်းစားခြင်း' },
    description: {
      en: 'Turn a vague wish into a clear problem and a small, doable idea.',
      my: 'မရှင်းသေးတဲ့ ဆန္ဒတစ်ခုကို ရှင်းလင်းတဲ့ ပြဿနာနဲ့ လုပ်နိုင်မယ့် idea သေးသေးလေးအဖြစ် ပြောင်းလဲပါ။',
    },
    icon: 'Lightbulb',
    steps: [
      {
        id: 'idea-problem',
        title: { en: 'Find a real problem', my: 'တကယ့်ပြဿနာတစ်ခုကို ရှာပါ' },
        goal: {
          en: 'Identify a real problem you personally feel, so your project has a clear purpose.',
          my: 'သင်ကိုယ်တိုင် ခံစားရတဲ့ တကယ့်ပြဿနာကို ရှာဖွေပြီး project အတွက် ရှင်းလင်းတဲ့ ရည်ရွယ်ချက် ရယူပါ။',
        },
        whyItMatters: {
          en: 'Good projects start with a real problem, not a random feature list. When the problem is real, it is easier to decide what to build and what to skip.',
          my: 'Project ကောင်းတွေဟာ ကျပန်း feature စာရင်းကနေ မစဘူး — တကယ့်ပြဿနာကနေ စတယ်။ ပြဿနာက တကယ်ဖြစ်နေတော့ ဘာလုပ်ရမလဲ၊ ဘာချန်ထားရမလဲ ဆုံးဖြတ်ရတာ ပိုလွယ်ပါတယ်။',
        },
        estimatedMinutes: 5,
        thinking: {
          en: 'Before code, write the problem in one or two sentences. A clear problem is like a compass for your project.',
          my: 'Code မရေးခင် ပြဿနာကို စာကြောင်း ၁-၂ ကြောင်းနဲ့ ရေးပါ။ ရှင်းလင်းတဲ့ ပြဿနာဟာ project အတွက် သံလိုက်အိမ်မြှောင်လိုပါပဲ။',
        },
        snippets: [
          {
            id: 'problem-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (thinking)', my: 'Pseudo-code (တွေးခေါ်မှု)' },
            code: `PROBLEM:
  "I forget my study tasks and deadlines."

WHO HAS THIS PROBLEM:
  - Me (a CS student)

WHAT WOULD HELP:
  - A simple place to write tasks
  - A way to mark tasks as done
  - A way to see my progress

SUCCESS LOOKS LIKE:
  "I can open the app, see my tasks, and know what to do next."`,
            why: {
              en: 'We write the problem in plain words first so we are solving something real, not just practicing syntax.',
              my: 'တကယ်ရှိတဲ့ ပြဿနာကို ဖြေရှင်းနေတာဖြစ်ဖို့ syntax လေ့ကျင့်ရုံမကဘဲ ပြဿနာကို ရိုးရိုးစကားနဲ့ အရင်ရေးပါတယ်။',
            },
            whatHappens: {
              en: 'Nothing "runs" yet — and that is okay. This text becomes your guide. Every later decision (features, screens, data) will point back to this problem.',
              my: 'ဒီအဆင့်မှာ ဘာမှ "run" သေးတာ မဟုတ်ပါဘူး — ဒါက ပုံမှန်ပါပဲ။ ဒီစာသားက သင့်လမ်းညွှန်ဖြစ်လာမယ်။ နောက်ပိုင်း ဆုံးဖြတ်ချက်တိုင်း (feature, screen, data) က ဒီပြဿနာကို ပြန်ညွှန်းမှာပါ။',
            },
            remember: [
              { en: 'Start with a problem you understand.', my: 'သင်နားလည်တဲ့ ပြဿနာကနေ စပါ။' },
              { en: 'One clear sentence is better than a big vague idea.', my: 'မရှင်းတဲ့ idea ကြီးတစ်ခုထက် ရှင်းလင်းတဲ့ စာကြောင်းတစ်ကြောင်းက ပိုကောင်းပါတယ်။' },
            ],
          },
          {
            id: 'problem-type',
            language: 'ts',
            label: { en: 'TypeScript (describe the data)', my: 'TypeScript (data ကို ဖော်ပြခြင်း)' },
            code: `// We turn our idea into a simple data shape.
// This describes what ONE task looks like.

type Task = {
  id: string;
  title: string;
  done: boolean;
};`,
            why: {
              en: 'This code translates our real-world idea ("a task") into a structure the program can understand. Writing it down early prevents confusion later.',
              my: 'ဒီ code က လက်တွေ့ idea ("task တစ်ခု") ကို program နားလည်နိုင်တဲ့ ပုံစံအဖြစ် ပြောင်းပေးပါတယ်။ စောစောရေးထားရင် နောက်ပိုင်း ရှုပ်ထွေးမှုတွေ လျော့သွားပါတယ်။',
            },
            whatHappens: {
              en: 'TypeScript uses this `Task` type to check our code. If we forget a field (like `title`) or use the wrong type, the editor warns us before the app even runs.',
              my: 'TypeScript က ဒီ `Task` type ကို သုံးပြီး ကျွန်ုပ်တို့ code ကို စစ်ပေးပါတယ်။ `title` လို field မေ့သွားရင် သို့မဟုတ် type မှားသုံးရင် app မ run ခင် editor က သတိပေးပါလိမ့်မယ်။',
            },
            remember: [
              { en: 'A type is a clear description of your data.', my: 'Type ဆိုတာ သင့် data ရဲ့ ရှင်းလင်းတဲ့ ဖော်ပြချက်ပါ။' },
              { en: 'Good data shape makes the rest of the project simpler.', my: 'Data ပုံစံ ကောင်းက project ရဲ့ ကျန်အပိုင်းကို ပိုရိုးရှင်းစေပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'A real problem gives your project direction.', my: 'တကယ့်ပြဿနာက သင့် project ကို ဦးတည်ချက်ပေးပါတယ်။' },
          { en: 'Describe the problem in plain words before touching code.', my: 'Code မကိုင်ခင် ပြဿနာကို ရိုးရိုးစကားနဲ့ ဖော်ပြပါ။' },
        ],
        mentorTip: {
          en: 'Pick a problem you feel yourself. When you care about the problem, you will naturally stay motivated to finish the project.',
          my: 'သင်ကိုယ်တိုင် ခံစားရတဲ့ ပြဿနာကို ရွေးပါ။ ပြဿနာကို ဂရုစိုက်မိတဲ့အခါ project ကို ပြီးအောင်လုပ်ဖို့ စိတ်အားထက်သန်မှုက သဘာဝကျကျ ရလာပါလိမ့်မယ်။',
        },
      },
      {
        id: 'idea-mvp',
        title: { en: 'Define the MVP', my: 'MVP ကို သတ်မှတ်ပါ' },
        goal: {
          en: 'Choose the smallest version of your project that is still useful.',
          my: 'အသုံးဝင်နေသေးတဲ့ အငယ်ဆုံး project ဗားရှင်းကို ရွေးချယ်ပါ။',
        },
        whyItMatters: {
          en: 'Many students get stuck because they try to build everything at once. An MVP keeps you focused and helps you finish.',
          my: 'ကျောင်းသား/သူများစွာက အရာအားလုံးကို တပြိုင်နက်တည်း တည်ဆောက်ဖို့ ကြိုးစားလို့ ပိတ်မိတတ်ပါတယ်။ MVP က သင့်ကို အာရုံစူးစိုက်စေပြီး ပြီးအောင် လုပ်နိုင်အောင် ကူညီပေးပါတယ်။',
        },
        estimatedMinutes: 5,
        thinking: {
          en: 'Split ideas into "Must have now" and "Later". Your MVP is only the "Must have now" list.',
          my: 'Idea တွေကို "အခု လိုအပ်တယ်" နဲ့ "နောက်မှ" ဆိုပြီး ခွဲပါ။ သင့် MVP က "အခု လိုအပ်တယ်" စာရင်းသာ ဖြစ်ပါတယ်။',
        },
        snippets: [
          {
            id: 'mvp-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (thinking)', my: 'Pseudo-code (တွေးခေါ်မှု)' },
            code: `MVP (must have now):
  - Add a study task
  - See all tasks in a list
  - Mark a task as done
  - See how many tasks are done

NOT NOW (later):
  - Login / accounts
  - Reminders / notifications
  - Categories, tags, filters
  - Cloud sync

RULE:
  "If it is not needed to solve the core problem, it waits."`,
            why: {
              en: 'This boundary protects your time and energy. It gives you a finish line you can actually reach.',
              my: 'ဒီနယ်နိမိတ်က သင့်အချိန်နဲ့ စွမ်းအင်ကို ကာကွယ်ပေးပါတယ်။ တကယ်ရောက်နိုင်တဲ့ ပန်းတိုင်တစ်ခု ပေးပါတယ်။',
            },
            whatHappens: {
              en: 'You now have a clear scope. When a new idea appears, you can calmly ask: "Is this needed for the MVP?" If not, it goes to the Later list.',
              my: 'အခု သင့်မှာ ရှင်းလင်းတဲ့ နယ်ပယ် (scope) ရှိပါပြီ။ Idea အသစ်ပေါ်လာရင် "ဒါ MVP အတွက် လိုလား?" လို့ တည်ငြိမ်စွာ မေးနိုင်ပါပြီ။ မလိုရင် Later စာရင်းထဲ ထည့်လိုက်ပါ။',
            },
            remember: [
              { en: 'Small and finished beats big and unfinished.', my: 'သေးပေမယ့် ပြီးသွားတာက ကြီးပေမယ့် မပြီးတာထက် ကောင်းပါတယ်။' },
              { en: 'You can always improve after version 1 works.', my: 'Version 1 အလုပ်လုပ်ပြီးမှ နောက်ပိုင်းမှာ အမြဲတိုးတက်အောင် လုပ်နိုင်ပါတယ်။' },
            ],
          },
          {
            id: 'mvp-interface',
            language: 'ts',
            label: { en: 'TypeScript (MVP data)', my: 'TypeScript (MVP data)' },
            code: `// Our MVP only needs a few fields.
// Keep it small on purpose.

export interface Task {
  id: string;      // unique name for each task
  title: string;   // what the student needs to do
  done: boolean;   // finished or not
}

// Example of one task:
const exampleTask: Task = {
  id: "t1",
  title: "Read chapter 3 notes",
  done: false,
};`,
            why: {
              en: 'We define exactly what a task needs for the MVP — no more, no less. Extra fields can be added later when they are truly needed.',
              my: 'MVP အတွက် task တစ်ခုမှာ ဘာလိုတယ်ဆိုတာ တိတိကျကျ သတ်မှတ်ပါတယ် — မပိုမလို။ တကယ်လိုအပ်တဲ့အခါမှ field အသစ်တွေ ထပ်ထည့်နိုင်ပါတယ်။',
            },
            whatHappens: {
              en: 'TypeScript now "knows" the shape of a Task. When we create or update tasks, it will help us avoid mistakes like misspelling `done` or forgetting `id`.',
              my: 'အခု TypeScript က Task ရဲ့ ပုံစံကို "သိ" သွားပါပြီ။ Task တွေ ဖန်တီး/ပြင်ဆင်တဲ့အခါ `done` ကို စာလုံးပေါင်းမှားတာ၊ `id` မေ့တာမျိုးတွေကို ကာကွယ်ပေးပါလိမ့်မယ်။',
            },
            remember: [
              { en: 'Design your data to match your MVP.', my: 'သင့် data ကို MVP နဲ့ ကိုက်အောင် ဒီဇိုင်းဆွဲပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'An MVP is the smallest useful version.', my: 'MVP ဆိုတာ အသုံးဝင်တဲ့ အငယ်ဆုံး ဗားရှင်းပါ။' },
          { en: 'A clear "not now" list protects your focus.', my: 'ရှင်းလင်းတဲ့ "အခု မလုပ်သေး" စာရင်းက သင့်အာရုံကို ကာကွယ်ပေးပါတယ်။' },
        ],
        mentorTip: {
          en: 'If you feel embarrassed by how small your MVP is, that is usually a good sign. Small means finishable.',
          my: 'သင့် MVP က သေးလွန်းတယ်လို့ ခံစားရရင် ဒါက လက္ခဏာကောင်းတစ်ခုပဲ။ သေးတယ်ဆိုတာ ပြီးနိုင်တယ်ဆိုတဲ့ အဓိပ္ပာယ်ပါ။',
        },
      },
      {
        id: 'idea-flow',
        title: { en: 'Imagine the user flow', my: 'User flow ကို စိတ်ကူးကြည့်ပါ' },
        goal: {
          en: 'Map the simple steps a user takes to solve the problem.',
          my: 'ပြဿနာကို ဖြေရှင်းဖို့ user လုပ်ဆောင်မယ့် ရိုးရှင်းတဲ့ ခြေလှမ်းတွေကို မြေပုံဆွဲပါ။',
        },
        whyItMatters: {
          en: 'A user flow turns your idea into a story. It helps you design the screen and the code in a logical order.',
          my: 'User flow က သင့် idea ကို ဇာတ်လမ်းတစ်ပုဒ်အဖြစ် ပြောင်းပေးပါတယ်။ Screen နဲ့ code ကို ယုတ္တိရှိတဲ့ အစီအစဉ်နဲ့ ဒီဇိုင်းဆွဲဖို့ ကူညီပါတယ်။',
        },
        estimatedMinutes: 5,
        thinking: {
          en: 'Think like the user. What do they see first? What do they do next? What changes on screen?',
          my: 'User လို စဉ်းစားပါ။ သူတို့ ဘာကို အရင်မြင်လဲ? နောက်ဘာလုပ်လဲ? Screen ပေါ်မှာ ဘာပြောင်းလဲသွားလဲ?',
        },
        snippets: [
          {
            id: 'flow-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (user flow)', my: 'Pseudo-code (user flow)' },
            code: `USER FLOW:
  1. User opens the app
  2. User sees a list of study tasks (or an empty message)
  3. User types a new task and clicks "Add"
  4. The new task appears in the list
  5. User clicks a task to mark it done
  6. The app shows progress (e.g., "2 of 3 done")

THIS FLOW TELLS US WE NEED:
  - an input + button
  - a task list
  - a done/undone action
  - a small progress summary`,
            why: {
              en: 'Writing the flow makes the app feel real before we build it. It also reveals exactly which UI pieces we need.',
              my: 'Flow ကို ရေးထားရင် app ကို မတည်ဆောက်ခင်တည်းက တကယ်ဖြစ်တယ်လို့ ခံစားရစေပါတယ်။ ဘယ် UI အပိုင်းတွေ လိုတယ်ဆိုတာလည်း တိတိကျကျ ပြပေးပါတယ်။',
            },
            whatHappens: {
              en: 'This becomes a checklist for building. Each step in the flow will map to a piece of UI or a small piece of code.',
              my: 'ဒါက တည်ဆောက်ဖို့ စစ်ဆေးစာရင်း ဖြစ်လာပါတယ်။ Flow ထဲက ခြေလှမ်းတိုင်းဟာ UI အပိုင်းတစ်ခု သို့မဟုတ် code အပိုင်းသေးတစ်ခုနဲ့ ကိုက်ညီသွားမှာပါ။',
            },
            remember: [
              { en: 'Design the flow before the pixels.', my: 'Pixel မစီခင် flow ကို အရင်စဉ်းစားပါ။' },
            ],
          },
          {
            id: 'flow-skeleton',
            language: 'tsx',
            label: { en: 'React (screen skeleton)', my: 'React (screen skeleton)' },
            code: `// A skeleton shows the SHAPE of the screen.
// No real logic yet — just the sections.

function App() {
  return (
    <main>
      <h1>Study Task Tracker</h1>

      {/* 1) Add a new task */}
      <TaskInput />

      {/* 2) Show progress */}
      <ProgressSummary />

      {/* 3) Show the list */}
      <TaskList />
    </main>
  );
}`,
            why: {
              en: 'We sketch the screen structure in code. This keeps us calm because we can see the big picture before filling in details.',
              my: 'Screen ရဲ့ ဖွဲ့စည်းပုံကို code နဲ့ ပုံကြမ်းဆွဲပါတယ်။ အသေးစိတ်မဖြည့်ခင် ပုံကြီးကို မြင်ရတဲ့အတွက် စိတ်အေးအေးနေနိုင်ပါတယ်။',
            },
            whatHappens: {
              en: 'This code will not fully work yet because `TaskInput`, `ProgressSummary`, and `TaskList` are not built. That is expected. We are planning the layout first.',
              my: 'ဒီ code က အခုချက်ချင်း အပြည့်အဝ အလုပ်မလုပ်သေးပါဘူး — `TaskInput`, `ProgressSummary`, `TaskList` တွေ မတည်ဆောက်ရသေးလို့ပါ။ ဒါက မျှော်လင့်ထားတာပါ။ Layout ကို အရင် စီစဉ်နေတာပါ။',
            },
            remember: [
              { en: 'A skeleton is a plan, not a finished app.', my: 'Skeleton ဆိုတာ အစီအစဉ်တစ်ခုပါ၊ ပြီးသွားတဲ့ app မဟုတ်ပါဘူး။' },
              { en: 'Breaking the screen into sections makes coding easier.', my: 'Screen ကို အပိုင်းများခွဲထားရင် coding ပိုလွယ်ပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'A user flow connects the problem to the screen.', my: 'User flow က ပြဿနာကို screen နဲ့ ချိတ်ဆက်ပေးပါတယ်။' },
          { en: 'Knowing the sections first makes coding calmer.', my: 'အပိုင်းတွေကို အရင်သိထားရင် coding လုပ်တဲ့အခါ ပိုတည်ငြိမ်ပါတယ်။' },
        ],
        mentorTip: {
          en: 'If you can explain the flow to a friend in 30 seconds, your idea is clear enough to build.',
          my: 'သင့် flow ကို သူငယ်ချင်းတစ်ယောက်ကို ၃၀ စက္ကန့်အတွင်း ရှင်းပြနိုင်ရင် သင့် idea က တည်ဆောက်ဖို့ လုံလောက်တဲ့အထိ ရှင်းနေပါပြီ။',
        },
      },
    ],
  },
  {
    id: 'planning',
    order: 2,
    title: { en: 'Planning & Structure', my: 'အစီအစဉ် & ဖွဲ့စည်းပုံ' },
    description: {
      en: 'Break the idea into pieces and plan the data before you code.',
      my: 'Code မရေးခင် idea ကို အပိုင်းများခွဲပြီး data ကို ကြိုတင်စီစဉ်ပါ။',
    },
    icon: 'Map',
    steps: [
      {
        id: 'planning-pieces',
        title: { en: 'Break the project into pieces', my: 'Project ကို အပိုင်းများခွဲပါ' },
        goal: {
          en: 'Split the screen into small components so each part has one clear job.',
          my: 'Screen ကို component သေးများအဖြစ် ခွဲပြီး အပိုင်းတိုင်းမှာ တာဝန်တစ်ခုတည်း ရှင်းရှင်းလင်းလင်း ရှိစေပါ။',
        },
        whyItMatters: {
          en: 'Big problems feel scary. Small pieces feel doable. Components let you build and fix one piece at a time.',
          my: 'ပြဿနာကြီးတွေက ကြောက်ဖို့ကောင်းတယ်။ အပိုင်းသေးတွေက လုပ်နိုင်တယ်လို့ ခံစားရစေတယ်။ Component တွေက တစ်ကြိမ်မှာ တစ်ပိုင်းစီ တည်ဆောက်ပြီး ပြင်နိုင်အောင် ကူညီပေးပါတယ်။',
        },
        estimatedMinutes: 6,
        thinking: {
          en: 'Look at your user flow and circle the "nouns" and "actions". They often become components and functions.',
          my: 'သင့် user flow ကို ကြည့်ပြီး "နာမ်" တွေ၊ "လုပ်ဆောင်ချက်" တွေကို မှတ်ပါ။ သူတို့က component နဲ့ function တွေ ဖြစ်လာတတ်ပါတယ်။',
        },
        snippets: [
          {
            id: 'pieces-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (component tree)', my: 'Pseudo-code (component tree)' },
            code: `APP
  - Header (title)
  - TaskInput (text box + "Add" button)
  - ProgressSummary ("2 of 3 done")
  - TaskList
      - TaskItem (one row)
      - TaskItem
      - TaskItem

EACH PIECE HAS ONE JOB:
  TaskInput      -> collects a new task
  ProgressSummary-> shows progress
  TaskList       -> shows all tasks
  TaskItem       -> shows one task + toggle done`,
            why: {
              en: 'A component tree gives you a map. When something breaks, you know which piece to look at.',
              my: 'Component tree က သင့်ကို မြေပုံတစ်ခုပေးပါတယ်။ တစ်ခုခု မှားသွားရင် ဘယ်အပိုင်းကို ကြည့်ရမလဲ သိပါတယ်။',
            },
            whatHappens: {
              en: 'This plan guides how we create files and components. Instead of one giant file, we get small, understandable parts.',
              my: 'ဒီအစီအစဉ်က file နဲ့ component တွေ ဘယ်လိုဖန်တီးမလဲဆိုတာကို လမ်းညွှန်ပေးပါတယ်။ ဖိုင်ကြီးတစ်ခုတည်းအစား နားလည်လွယ်တဲ့ အပိုင်းသေးများ ရလာပါတယ်။',
            },
            remember: [
              { en: 'One component, one clear job.', my: 'Component တစ်ခု၊ တာဝန်တစ်ခု ရှင်းရှင်းလင်းလင်း။' },
            ],
          },
          {
            id: 'pieces-shell',
            language: 'tsx',
            label: { en: 'React (component shells)', my: 'React (component shells)' },
            code: `// Small component "shells" — empty but clear.

function TaskInput() {
  return <div>Task input will go here</div>;
}

function ProgressSummary() {
  return <p>Progress will go here</p>;
}

function TaskList() {
  return <ul>Task list will go here</ul>;
}

export default function App() {
  return (
    <main>
      <h1>Study Task Tracker</h1>
      <TaskInput />
      <ProgressSummary />
      <TaskList />
    </main>
  );
}`,
            why: {
              en: 'We create simple shells first so the structure exists. Filling in logic becomes much easier when the shape is already there.',
              my: 'ဖွဲ့စည်းပုံရှိသွားအောင် shell သေးများကို အရင်ဖန်တီးပါတယ်။ ပုံစံရှိပြီးသားဆိုရင် logic ဖြည့်တာ ပိုလွယ်သွားပါတယ်။',
            },
            whatHappens: {
              en: 'React renders this component tree. You will see the headings and placeholder text on screen. Nothing interactive yet — but the structure is real and working.',
              my: 'React က ဒီ component tree ကို ပြသပေးပါတယ်။ Screen ပေါ်မှာ ခေါင်းစဉ်နဲ့ နေရာယူစာသားတွေ မြင်ရပါမယ်။ Interactive မဖြစ်သေးပေမယ့် ဖွဲ့စည်းပုံက တကယ်ရှိပြီး အလုပ်လုပ်နေပါပြီ။',
            },
            remember: [
              { en: 'It is okay to build the shape before the behavior.', my: 'အပြုအမူ (behavior) မထည့်ခင် ပုံစံကို အရင်တည်ဆောက်တာ အဆင်ပြေပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Break big UI into small named pieces.', my: 'UI ကြီးကို နာမည်ပေးထားတဲ့ အပိုင်းသေးများအဖြစ် ခွဲပါ။' },
          { en: 'Small pieces are easier to build, test, and fix.', my: 'အပိုင်းသေးများက တည်ဆောက်ရ၊ စစ်ရ၊ ပြင်ရ ပိုလွယ်ပါတယ်။' },
        ],
        mentorTip: {
          en: 'If a component feels hard to explain in one sentence, it is probably doing too much. Split it.',
          my: 'Component တစ်ခုကို စာကြောင်းတစ်ကြောင်းနဲ့ ရှင်းပြရခက်နေရင် ဒါက တာဝန်များနေလို့ ဖြစ်နိုင်ပါတယ်။ ခွဲလိုက်ပါ။',
        },
      },
      {
        id: 'planning-data',
        title: { en: 'Plan the data (state)', my: 'Data (state) ကို စီစဉ်ပါ' },
        goal: {
          en: 'Decide what data the app needs to remember and where it will live.',
          my: 'App က ဘယ် data တွေကို မှတ်ထားရမလဲ၊ ဘယ်မှာ သိမ်းထားမလဲ ဆုံးဖြတ်ပါ။',
        },
        whyItMatters: {
          en: 'UI is a reflection of data. When you know your data clearly, building the UI becomes much simpler.',
          my: 'UI ဆိုတာ data ရဲ့ ပုံရိပ်ပါပဲ။ Data ကို ရှင်းရှင်းလင်းလင်း သိထားရင် UI တည်ဆောက်တာ အများကြီး ပိုရိုးရှင်းသွားပါတယ်။',
        },
        estimatedMinutes: 6,
        thinking: {
          en: 'Ask: what can change while the app is running? Things that change belong in "state".',
          my: 'မေးကြည့်ပါ: app run နေချိန် ဘာတွေပြောင်းလဲနိုင်လဲ? ပြောင်းလဲနိုင်တဲ့ အရာတွေက "state" ထဲမှာ ရှိသင့်ပါတယ်။',
        },
        snippets: [
          {
            id: 'state-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (state plan)', my: 'Pseudo-code (state plan)' },
            code: `STATE (data that can change):
  tasks = [
    { id: "t1", title: "Read chapter 3", done: false },
    { id: "t2", title: "Practice loops",  done: true }
  ]
  inputText = ""   (what the user is typing)

DERIVED (calculated from state):
  totalDone = number of tasks where done is true
  totalTasks = number of tasks

WE DO NOT STORE DERIVED VALUES SEPARATELY
  -> we calculate them from tasks`,
            why: {
              en: 'Planning state prevents messy code. We also separate "stored data" from "calculated data" to avoid bugs.',
              my: 'State ကို ကြိုစီစဉ်ထားရင် code ရှုပ်သွားတာကို ကာကွယ်နိုင်ပါတယ်။ Bug တွေ မဖြစ်အောင် "သိမ်းထားတဲ့ data" နဲ့ "တွက်ထုတ်တဲ့ data" ကို ခွဲထားပါတယ်။',
            },
            whatHappens: {
              en: 'When state changes (add/toggle), React will re-render the UI to match the new data. That is the core idea of React.',
              my: 'State ပြောင်းလဲတဲ့အခါ (add/toggle) React က UI ကို data အသစ်နဲ့ ကိုက်အောင် ပြန်ပြသပေးပါမယ်။ ဒါက React ရဲ့ အဓိက သဘောတရားပါ။',
            },
            remember: [
              { en: 'Store the source of truth; calculate the rest.', my: 'အမှန်တရားအရင်းအမြစ် (source of truth) ကို သိမ်းပါ၊ ကျန်တာကို တွက်ထုတ်ပါ။' },
              { en: 'If it changes on screen, it is probably state.', my: 'Screen ပေါ်မှာ ပြောင်းလဲနေတယ်ဆိုရင် ဒါက state ဖြစ်နိုင်ခြေများပါတယ်။' },
            ],
          },
          {
            id: 'state-code',
            language: 'tsx',
            label: { en: 'React + TypeScript (useState)', my: 'React + TypeScript (useState)' },
            code: `import { useState } from "react";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function App() {
  // "tasks" is our state. "setTasks" is how we update it.
  const [tasks, setTasks] = useState<Task[]>([
    { id: "t1", title: "Read chapter 3 notes", done: false },
    { id: "t2", title: "Practice for quiz", done: false },
  ]);

  // Derived value: we calculate it, we don't store it separately.
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <main>
      <h1>Study Task Tracker</h1>
      <p>{doneCount} of {tasks.length} done</p>
    </main>
  );
}`,
            why: {
              en: 'We use `useState` to hold the list of tasks because the list will change. The type `<Task[]>` tells TypeScript this is a list of Task objects.',
              my: 'Task စာရင်းက ပြောင်းလဲမှာမို့ `useState` ကို သုံးပါတယ်။ `<Task[]>` ဆိုတဲ့ type က ဒါဟာ Task object တွေရဲ့ စာရင်းဖြစ်တယ်လို့ TypeScript ကို ပြောပေးပါတယ်။',
            },
            whatHappens: {
              en: 'On the first render, React uses the initial array (2 tasks). It calculates `doneCount` (0). The screen shows "0 of 2 done". Later, when we call `setTasks`, React will re-run this component and update the screen.',
              my: 'ပထမဆုံး render မှာ React က အစောပိုင်း array (task ၂ ခု) ကို သုံးပါတယ်။ `doneCount` (0) ကို တွက်ပါတယ်။ Screen မှာ "0 of 2 done" လို့ ပြပါမယ်။ နောက်ပိုင်း `setTasks` ကို ခေါ်တဲ့အခါ React က ဒီ component ကို ပြန် run ပြီး screen ကို update လုပ်ပါမယ်။',
            },
            remember: [
              { en: '`useState` gives you (current value, update function).', my: '`useState` က (လက်ရှိတန်ဖိုး, update function) ကို ပေးပါတယ်။' },
              { en: 'Never change state directly; use the setter function.', my: 'State ကို တိုက်ရိုက် မပြင်ပါနဲ့; setter function ကို သုံးပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Clear state makes UI predictable.', my: 'ရှင်းလင်းတဲ့ state က UI ကို ခန့်မှန်းနိုင်စေပါတယ်။' },
          { en: 'Calculate derived values instead of storing duplicates.', my: 'ထပ်နေတဲ့ data တွေ သိမ်းမယ့်အစား တွက်ထုတ်ပါ။' },
        ],
        mentorTip: {
          en: 'When you feel confused, write down: "What data do I have?" and "What does the screen show?" The gap between them is your next step.',
          my: 'ရှုပ်ထွေးလာရင် "ငါ့မှာ ဘယ် data ရှိလဲ?" နဲ့ "Screen မှာ ဘာပြရမလဲ?" လို့ ချရေးပါ။ သူတို့ကြားက ကွာဟချက်က သင့်နောက်ခြေလှမ်းပါပဲ။',
        },
      },
      {
        id: 'planning-roadmap',
        title: { en: 'Plan the steps for yourself', my: 'ကိုယ့်အတွက် ခြေလှမ်းတွေ စီစဉ်ပါ' },
        goal: {
          en: 'Turn the project into small, ordered tasks you can finish one by one.',
          my: 'Project ကို တစ်ခုချင်းစီ ပြီးနိုင်မယ့် အစီအစဉ်ရှိတဲ့ task သေးများအဖြစ် ပြောင်းပါ။',
        },
        whyItMatters: {
          en: 'A personal roadmap reduces overwhelm. You always know what to do next.',
          my: 'ကိုယ်ပိုင် roadmap က စိတ်ဖိစီးမှုကို လျှော့ပေးပါတယ်။ နောက်ဘာလုပ်ရမလဲ အမြဲသိနေပါတယ်။',
        },
        estimatedMinutes: 4,
        thinking: {
          en: 'Order tasks so you can see progress early. Show something on screen as soon as possible.',
          my: 'တိုးတက်မှုကို စောစောမြင်ရအောင် task တွေကို စီပါ။ ဖြစ်နိုင်သမျှ စောစော screen ပေါ်မှာ တစ်ခုခု ပြနိုင်အောင် လုပ်ပါ။',
        },
        snippets: [
          {
            id: 'plan-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (build order)', my: 'Pseudo-code (တည်ဆောက်မယ့် အစီအစဉ်)' },
            code: `MY BUILD ORDER:
  [1] Show a static list of tasks (hardcoded)
  [2] Show progress count
  [3] Add a new task from an input
  [4] Mark a task as done/undone
  [5] Handle empty input
  [6] Save tasks to localStorage (nice to have)

WHY THIS ORDER:
  - Step 1 gives me something visible fast
  - Each step adds one behavior
  - I can stop at step 4 and still have a useful app`,
            why: {
              en: 'A good build order gives you quick wins. Seeing something work early builds confidence.',
              my: 'တည်ဆောက်မှုအစီအစဉ် ကောင်းက အောင်မြင်မှုသေးများကို မြန်မြန်ပေးပါတယ်။ စောစော အလုပ်လုပ်တာကို မြင်ရရင် ယုံကြည်မှု တိုးလာပါတယ်။',
            },
            whatHappens: {
              en: 'You follow this list like a map. After each step, you run the app and confirm it works before moving on.',
              my: 'ဒီစာရင်းကို မြေပုံလို လိုက်လုပ်ပါ။ ခြေလှမ်းတိုင်းပြီးတိုင်း app ကို run ကြည့်ပြီး အလုပ်လုပ်မှ နောက်တစ်ဆင့် ဆက်သွားပါ။',
            },
            remember: [
              { en: 'Make it visible, then make it interactive, then make it nicer.', my: 'အရင်မြင်ရအောင်လုပ်၊ ပြီးရင် interactive ဖြစ်အောင်လုပ်၊ ပြီးမှ ပိုကောင်းအောင်လုပ်။' },
            ],
          },
          {
            id: 'plan-data',
            language: 'tsx',
            label: { en: 'React (render a simple plan)', my: 'React (အစီအစဉ်ကို ပြသခြင်း)' },
            code: `const buildSteps = [
  "Show a list of tasks",
  "Add a new task",
  "Mark a task as done",
  "Show progress",
];

function BuildPlan() {
  return (
    <section>
      <h2>My build plan</h2>
      <ol>
        {buildSteps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </section>
  );
}`,
            why: {
              en: 'Even a plan can be represented as data. This shows an important habit: when you have a list of similar things, store them in an array and render them.',
              my: 'အစီအစဉ်တောင် data အဖြစ် ဖော်ပြနိုင်ပါတယ်။ ဒါက အရေးကြီးတဲ့ အလေ့အကျင့်တစ်ခုကို ပြပါတယ် — ဆင်တူအရာတွေ စာရင်းရှိရင် array ထဲသိမ်းပြီး ပြသပါ။',
            },
            whatHappens: {
              en: '`buildSteps.map(...)` loops through each string and returns a `<li>`. React renders them in order inside the `<ol>`. The `key` helps React track each item.',
              my: '`buildSteps.map(...)` က string တစ်ခုချင်းစီကို လှည့်ပြီး `<li>` ပြန်ပေးပါတယ်။ React က `<ol>` ထဲမှာ အစီအစဉ်အတိုင်း ပြသပေးပါတယ်။ `key` က item တစ်ခုချင်းစီကို React မှတ်ထားနိုင်အောင် ကူညီပါတယ်။',
            },
            remember: [
              { en: 'Arrays + map() are a basic pattern you will use everywhere.', my: 'Array + map() က နေရာတိုင်းမှာ သုံးရမယ့် အခြေခံ pattern တစ်ခုပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'A clear build order keeps you moving.', my: 'ရှင်းလင်းတဲ့ တည်ဆောက်မှုအစီအစဉ်က သင့်ကို ဆက်လက်ရှေ့တိုးစေပါတယ်။' },
          { en: 'Finish one small step before starting the next.', my: 'နောက်တစ်ဆင့် မစခင် ခြေလှမ်းသေးတစ်ခုကို အရင်ပြီးအောင်လုပ်ပါ။' },
        ],
        mentorTip: {
          en: 'When you feel stuck, make the next step smaller. A tiny step you can finish is better than a perfect plan you never start.',
          my: 'ပိတ်မိနေသလို ခံစားရရင် နောက်ခြေလှမ်းကို ပိုသေးအောင် လုပ်ပါ။ မစဖြစ်တဲ့ plan ပြည့်စုံကြီးတစ်ခုထက် ပြီးနိုင်တဲ့ ခြေလှမ်းသေးလေးက ပိုကောင်းပါတယ်။',
        },
      },
    ],
  },
  {
    id: 'coding',
    order: 3,
    title: { en: 'Step-by-Step Coding', my: 'အဆင့်ဆင့် Coding' },
    description: {
      en: 'Build the MVP piece by piece: show, add, then update.',
      my: 'MVP ကို အပိုင်းအစစ တည်ဆောက်ပါ: ပြသ၊ ထည့်၊ ပြီးရင် ပြင်ဆင်။',
    },
    icon: 'Code2',
    steps: [
      {
        id: 'coding-display',
        title: { en: 'Show the list (read/display)', my: 'စာရင်းကို ပြသပါ (read/display)' },
        goal: {
          en: 'Display tasks from state so you can see data on the screen.',
          my: 'Data ကို screen ပေါ်မှာ မြင်နိုင်အောင် state ကနေ task တွေကို ပြသပါ။',
        },
        whyItMatters: {
          en: 'Seeing data on screen is your first real win. It proves your data and UI are connected.',
          my: 'Screen ပေါ်မှာ data မြင်ရတာက ပထမဆုံး အောင်မြင်မှုအစစ်ပါ။ Data နဲ့ UI ချိတ်ဆက်မိပြီဆိုတာ သက်သေပြပါတယ်။',
        },
        estimatedMinutes: 7,
        thinking: {
          en: 'Start with the simplest thing: show what you already have. Do not add interactivity yet.',
          my: 'အရိုးရှင်းဆုံးအရာကနေ စပါ: ရှိပြီးသားကို ပြပါ။ Interactive ကို အခုမထည့်သေးပါနဲ့။',
        },
        snippets: [
          {
            id: 'display-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code', my: 'Pseudo-code' },
            code: `FOR EACH task IN tasks:
  show the task title
  show whether it is done or not

IF there are no tasks:
  show a friendly message: "No tasks yet. Add one!"`,
            why: {
              en: 'This describes the UI behavior in human language. It keeps the logic simple before we write real code.',
              my: 'ဒါက UI အပြုအမူကို လူနားလည်တဲ့ စကားနဲ့ ဖော်ပြတာပါ။ Code အစစ်မရေးခင် logic ကို ရိုးရှင်းအောင် ထိန်းပေးပါတယ်။',
            },
            whatHappens: {
              en: 'The computer will repeat the same display rule for every task. This is why lists are powerful: one rule, many items.',
              my: 'Computer က task တိုင်းအတွက် တူညီတဲ့ ပြသမှုစည်းမျဉ်းကို ထပ်ခါထပ်ခါ လုပ်ပါလိမ့်မယ်။ ဒါကြောင့် list တွေက အစွမ်းထက်ပါတယ် — စည်းမျဉ်းတစ်ခု၊ item များစွာ။',
            },
            remember: [
              { en: 'Display first. Interaction later.', my: 'အရင်ပြသပါ။ Interaction ကို နောက်မှလုပ်ပါ။' },
            ],
          },
          {
            id: 'display-code',
            language: 'tsx',
            label: { en: 'React + TypeScript', my: 'React + TypeScript' },
            code: `type Task = { id: string; title: string; done: boolean };

function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return <p>No tasks yet. Add one!</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span>{task.done ? "✅" : "⬜"}</span>
          <span>{task.title}</span>
        </li>
      ))}
    </ul>
  );
}`,
            why: {
              en: 'We pass `tasks` into the component as props. The component’s only job is to display them. This keeps it simple and reusable.',
              my: '`tasks` ကို props အဖြစ် component ထဲ ထည့်ပေးပါတယ်။ Component ရဲ့ တာဝန်က ပြသဖို့သာ ဖြစ်ပါတယ်။ ဒါကြောင့် ရိုးရှင်းပြီး ပြန်သုံးလို့ရ stays ပါတယ်။',
            },
            whatHappens: {
              en: 'If the list is empty, we show a friendly message. Otherwise `map()` turns each task object into a `<li>` element. React uses `key={task.id}` to track items efficiently when the list changes.',
              my: 'List ဗလာဆိုရင် ဖော်ရွေတဲ့ message ပြပါတယ်။ မဟုတ်ရင် `map()` က task object တိုင်းကို `<li>` element အဖြစ် ပြောင်းပေးပါတယ်။ List ပြောင်းလဲတဲ့အခါ item တွေကို ထိရောက်စွာ မှတ်နိုင်အောင် React က `key={task.id}` ကို သုံးပါတယ်။',
            },
            remember: [
              { en: 'Props are inputs to a component.', my: 'Props ဆိုတာ component ဆီ ဝင်လာတဲ့ input တွေပါ။' },
              { en: 'Always give list items a stable `key`.', my: 'List item တွေကို အမြဲတမ်း တည်ငြိမ်တဲ့ `key` ပေးပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Render real data early to build confidence.', my: 'ယုံကြည်မှုတိုးအောင် data အစစ်ကို စောစော ပြသပါ။' },
          { en: '`map()` turns an array of data into UI.', my: '`map()` က data array ကို UI အဖြစ် ပြောင်းပေးပါတယ်။' },
        ],
        mentorTip: {
          en: 'Hardcode a small example list first. Once it displays correctly, you can make it dynamic.',
          my: 'အစမှာ ဥပမာစာရင်းသေးသေးလေးကို hardcode လုပ်ပါ။ မှန်မှန်ကန်ကန် ပြသနိုင်ပြီဆိုရင် dynamic ဖြစ်အောင် ဆက်လုပ်နိုင်ပါတယ်။',
        },
      },
      {
        id: 'coding-add',
        title: { en: 'Add a task (create)', my: 'Task တစ်ခု ထည့်ပါ (create)' },
        goal: {
          en: 'Let the user type a task and add it to the list.',
          my: 'User က task တစ်ခု ရိုက်ထည့်ပြီး စာရင်းထဲ ထည့်နိုင်အောင် လုပ်ပါ။',
        },
        whyItMatters: {
          en: 'Creating data is a core part of almost every app. This teaches you how user input becomes state.',
          my: 'Data ဖန်တီးခြင်းဟာ app တိုင်းနီးပါးရဲ့ အဓိက အပိုင်းပါ။ User input က state ဖြစ်လာပုံကို ဒီမှာ သင်ယူနိုင်ပါတယ်။',
        },
        estimatedMinutes: 8,
        thinking: {
          en: 'We need two things: (1) remember what the user is typing, (2) when they submit, add it to the tasks array.',
          my: 'လိုအပ်တာ ၂ ခုရှိပါတယ်: (၁) user ရိုက်နေတဲ့စာကို မှတ်ထားရန်၊ (၂) submit လုပ်တဲ့အခါ tasks array ထဲ ထည့်ရန်။',
        },
        snippets: [
          {
            id: 'add-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code', my: 'Pseudo-code' },
            code: `WHEN user types in the input:
  remember the text as inputText

WHEN user clicks "Add" (or presses Enter):
  IF inputText is empty:
    do nothing (or show a message)
  ELSE:
    create a new task with the text
    add it to the tasks list
    clear the inputText`,
            why: {
              en: 'We think through the full behavior before coding. Notice we also plan the "empty input" case — small details like this prevent bugs.',
              my: 'Code မရေးခင် အပြုအမူတစ်ခုလုံးကို စဉ်းစားပါတယ်။ "input ဗလာ" အခြေအနေကိုလည်း ကြိုစီစဉ်ထားတာ သတိထားပါ — ဒီလိုအသေးစိတ်တွေက bug တွေကို ကာကွယ်ပေးပါတယ်။',
            },
            whatHappens: {
              en: 'Each action has a clear trigger and a clear result. This makes the code easier to write because you know exactly what should happen.',
              my: 'လုပ်ဆောင်ချက်တိုင်းမှာ ရှင်းလင်းတဲ့ trigger နဲ့ ရှင်းလင်းတဲ့ ရလဒ် ရှိပါတယ်။ ဘာဖြစ်ရမလဲ တိတိကျကျ သိနေတဲ့အတွက် code ရေးရတာ ပိုလွယ်ပါတယ်။',
            },
            remember: [
              { en: 'Plan the behavior, then write the handler.', my: 'အပြုအမူကို အရင်စီစဉ်၊ ပြီးမှ handler ရေးပါ။' },
            ],
          },
          {
            id: 'add-code',
            language: 'tsx',
            label: { en: 'React + TypeScript', my: 'React + TypeScript' },
            code: `import { useState } from "react";

type Task = { id: string; title: string; done: boolean };

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  function handleAdd() {
    const title = text.trim();
    if (!title) return; // ignore empty input

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };

    // Create a NEW array (do not mutate the old one)
    setTasks([...tasks, newTask]);
    setText(""); // clear the input
  }

  return (
    <main>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Study React basics"
      />
      <button onClick={handleAdd}>Add</button>
      <p>Total: {tasks.length}</p>
    </main>
  );
}`,
            why: {
              en: 'We keep `text` as its own state so the input is "controlled" by React. `handleAdd` creates a new task and updates state in a safe, predictable way.',
              my: 'Input ကို React က "ထိန်းချုပ်" နိုင်အောင် `text` ကို state သီးသန့်ထားပါတယ်။ `handleAdd` က task အသစ်ဖန်တီးပြီး state ကို လုံခြုံ၊ ခန့်မှန်းနိုင်တဲ့ နည်းနဲ့ update လုပ်ပါတယ်။',
            },
            whatHappens: {
              en: 'Every keystroke updates `text` via `onChange`. When "Add" is clicked, we trim the text, stop if it is empty, create a task object, then call `setTasks` with a NEW array `[...tasks, newTask]`. React re-renders and the new task appears. The input clears because we set `text` to "".',
              my: 'Key နှိပ်တိုင်း `onChange` က `text` ကို update လုပ်ပါတယ်။ "Add" နှိပ်တဲ့အခါ text ကို trim လုပ်ပြီး ဗလာဆိုရင် ရပ်ပါတယ်။ Task object အသစ်တည်ဆောက်ပြီး `[...tasks, newTask]` ဆိုတဲ့ array အသစ်နဲ့ `setTasks` ကို ခေါ်ပါတယ်။ React က ပြန် render လုပ်ပြီး task အသစ် ပေါ်လာပါတယ်။ `text` ကို "" လုပ်လိုက်တဲ့အတွက် input လည်း ရှင်းသွားပါတယ်။',
            },
            remember: [
              { en: 'Do not mutate state; create a new array/object.', my: 'State ကို တိုက်ရိုက်မပြင်ပါနဲ့; array/object အသစ် ဖန်တီးပါ။' },
              { en: 'A controlled input gets its value from state.', my: 'Controlled input က သူ့ value ကို state ကနေ ရယူပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'User input becomes state, and state drives the UI.', my: 'User input က state ဖြစ်လာပြီး state က UI ကို မောင်းနှင်ပါတယ်။' },
          { en: 'Always handle the "empty" case.', my: '"ဗလာ" အခြေအနေကို အမြဲကိုင်တွယ်ပါ။' },
        ],
        mentorTip: {
          en: 'If your UI does not update, check the state. Most React bugs are really state bugs.',
          my: 'UI မ update ဖြစ်ဘူးဆိုရင် state ကို စစ်ပါ။ React bug အများစုက တကယ်တော့ state bug တွေပါ။',
        },
      },
      {
        id: 'coding-toggle',
        title: { en: 'Mark done & track progress (update)', my: 'ပြီးဆုံးကြောင်း မှတ်ပြီး တိုးတက်မှု ခြေရာခံပါ (update)' },
        goal: {
          en: 'Toggle a task as done and show progress based on the current data.',
          my: 'Task ကို ပြီး/မပြီး ပြောင်းနိုင်အောင် လုပ်ပြီး လက်ရှိ data အပေါ်မူတည်၍ တိုးတက်မှုကို ပြပါ။',
        },
        whyItMatters: {
          en: 'Updating data is where apps feel alive. You also learn a key React habit: derive what you can from state.',
          my: 'Data update လုပ်နိုင်တဲ့အခါ app က အသက်ဝင်လာပါတယ်။ React ရဲ့ အရေးကြီး အလေ့အကျင့်တစ်ခုဖြစ်တဲ့ state ကနေ တွက်ထုတ်နိုင်တာကို တွက်ထုတ်ခြင်းကိုလည်း သင်ယူရပါတယ်။',
        },
        estimatedMinutes: 8,
        thinking: {
          en: 'To toggle one task, we find it by id and flip its `done` value. Progress is just a count of done tasks.',
          my: 'Task တစ်ခုကို toggle လုပ်ဖို့ id နဲ့ ရှာပြီး `done` တန်ဖိုးကို ပြောင်းလိုက်ပါ။ Progress ဆိုတာ done ဖြစ်တဲ့ task အရေအတွက်ပါပဲ။',
        },
        snippets: [
          {
            id: 'toggle-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code', my: 'Pseudo-code' },
            code: `WHEN user clicks a task:
  find the task with that id
  flip its done value (true -> false, false -> true)
  keep all other tasks the same

PROGRESS:
  doneCount = number of tasks where done is true
  show "doneCount of total tasks done"`,
            why: {
              en: 'We describe the update rule clearly: change only one thing, keep everything else the same. This prevents accidental bugs.',
              my: 'Update စည်းမျဉ်းကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါတယ်: တစ်ခုတည်းသာ ပြောင်း၊ ကျန်တာ အားလုံး အတူတူထား။ ဒါက မတော်တဆ bug တွေကို ကာကွယ်ပေးပါတယ်။',
            },
            whatHappens: {
              en: 'The app creates a new version of the tasks list with one task changed. The screen updates to show the new done state and the new progress.',
              my: 'App က task တစ်ခုသာ ပြောင်းထားတဲ့ tasks စာရင်း version အသစ်ကို ဖန်တီးပါတယ်။ Screen က done အခြေအနေနဲ့ progress အသစ်ကို ပြသဖို့ update ဖြစ်ပါတယ်။',
            },
            remember: [
              { en: 'Update = make a new copy with one small change.', my: 'Update = အပြောင်းအလဲသေးတစ်ခုနဲ့ copy အသစ်လုပ်ခြင်း။' },
            ],
          },
          {
            id: 'toggle-code',
            language: 'tsx',
            label: { en: 'React + TypeScript', my: 'React + TypeScript' },
            code: `function toggleTask(id: string) {
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    )
  );
}

// In the UI:
const doneCount = tasks.filter((t) => t.done).length;

<ul>
  {tasks.map((task) => (
    <li key={task.id}>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggleTask(task.id)}
        />
        <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
          {task.title}
        </span>
      </label>
    </li>
  ))}
</ul>
<p>{doneCount} of {tasks.length} done</p>`,
            why: {
              en: 'We use `map()` to create a new array. When we find the matching task, we copy it with `{ ...task, done: !task.done }` and flip `done`. Others stay the same.',
              my: 'Array အသစ်ဖန်တီးဖို့ `map()` ကို သုံးပါတယ်။ ကိုက်ညီတဲ့ task ကို တွေ့ရင် `{ ...task, done: !task.done }` နဲ့ copy လုပ်ပြီး `done` ကို ပြောင်းလိုက်ပါတယ်။ ကျန်တာတွေက အတူတူပဲ။',
            },
            whatHappens: {
              en: 'Clicking the checkbox calls `toggleTask(id)`. React updates the tasks state with a new array. The component re-renders: the checkbox reflects `done`, the title gets a line-through, and the progress text updates automatically because it is calculated from `tasks`.',
              my: 'Checkbox ကို နှိပ်ရင် `toggleTask(id)` ကို ခေါ်ပါတယ်။ React က tasks state ကို array အသစ်နဲ့ update လုပ်ပါတယ်။ Component ပြန် render ဖြစ်ပြီး checkbox က `done` ကို ပြ၊ ခေါင်းစဉ်မှာ မျဉ်းတားပေါ်၊ progress စာသားကလည်း `tasks` ကနေ တွက်ထားတာမို့ အလိုအလျောက် update ဖြစ်ပါတယ်။',
            },
            remember: [
              { en: 'Use `map()` to update one item in a list immutably.', my: 'List ထဲက item တစ်ခုကို immutably update လုပ်ဖို့ `map()` သုံးပါ။' },
              { en: 'Derived values (like progress) should be calculated, not stored.', my: 'Derived value (progress လို) တွေကို သိမ်းမထားဘဲ တွက်ထုတ်သင့်ပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Immutability means "make a new copy", not "change in place".', my: 'Immutability ဆိုတာ "နေရာတည်းမှာ ပြင်" မဟုတ်ဘဲ "copy အသစ်လုပ်" တာပါ။' },
          { en: 'When state updates, React updates the UI for you.', my: 'State update ဖြစ်ရင် React က UI ကို သင့်အတွက် update လုပ်ပေးပါတယ်။' },
        ],
        mentorTip: {
          en: 'If a toggle works but the screen does not change, you probably mutated the old array. Create a new one.',
          my: 'Toggle က အလုပ်လုပ်ပေမယ့် screen မပြောင်းဘူးဆိုရင် array အဟောင်းကို တိုက်ရိုက်ပြင်မိတာ ဖြစ်နိုင်ပါတယ်။ အသစ်တစ်ခု ဖန်တီးပါ။',
        },
      },
    ],
  },
  {
    id: 'testing',
    order: 4,
    title: { en: 'Testing & Debugging', my: 'Testing & Debugging' },
    description: {
      en: 'Check your work, handle mistakes, and debug with a calm process.',
      my: 'သင့်အလုပ်ကို စစ်ဆေး၊ အမှားများကို ကိုင်တွယ်၊ တည်ငြိမ်တဲ့ လုပ်ငန်းစဉ်နဲ့ debug လုပ်ပါ။',
    },
    icon: 'Bug',
    steps: [
      {
        id: 'testing-manual',
        title: { en: 'Test like a user', my: 'User တစ်ယောက်လို စမ်းသပ်ပါ' },
        goal: {
          en: 'Verify the app works by trying real actions and checking the result.',
          my: 'လက်တွေ့ လုပ်ဆောင်ချက်တွေ စမ်းကြည့်ပြီး ရလဒ်ကို စစ်ဆေးကာ app အလုပ်လုပ်မှုကို အတည်ပြုပါ။',
        },
        whyItMatters: {
          en: 'Code that "looks right" can still be wrong. Testing gives you confidence that it actually works.',
          my: '"မှန်တယ်လို့ ထင်ရတဲ့" code တောင် မှားနိုင်ပါတယ်။ Testing က တကယ်အလုပ်လုပ်တယ်ဆိုတဲ့ ယုံကြည်မှုကို ပေးပါတယ်။',
        },
        estimatedMinutes: 6,
        thinking: {
          en: 'Act like a real user. Try the normal case, then try the weird cases.',
          my: 'User အစစ်လို လုပ်ကြည့်ပါ။ ပုံမှန်အခြေအနေကို စမ်း၊ ပြီးရင် ထူးခြားတဲ့ အခြေအနေတွေကို စမ်းပါ။',
        },
        snippets: [
          {
            id: 'test-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (test cases)', my: 'Pseudo-code (test cases)' },
            code: `TEST CASES:
  1. Add "Read chapter 3" -> list shows 1 item
  2. Add "Do quiz" -> list shows 2 items
  3. Click "Read chapter 3" -> it becomes done
  4. Progress shows "1 of 2 done"
  5. Add empty text -> nothing should be added
  6. Refresh page -> (what happens?) note the behavior

FOR EACH TEST:
  do the action -> observe the result -> pass/fail`,
            why: {
              en: 'A simple test list turns "I think it works" into "I checked it works". It also helps you not forget important cases.',
              my: 'ရိုးရှင်းတဲ့ test စာရင်းက "အလုပ်လုပ်မယ်ထင်တယ်" ကို "စစ်ပြီးပြီ၊ အလုပ်လုပ်တယ်" အဖြစ် ပြောင်းပေးပါတယ်။ အရေးကြီးတဲ့ case တွေ မမေ့အောင်လည်း ကူညီပါတယ်။',
            },
            whatHappens: {
              en: 'You run through the list manually. If a case fails, you just found a useful clue about what to fix.',
              my: 'စာရင်းကို ကိုယ်တိုင် လိုက်စမ်းပါ။ Case တစ်ခု fail ဖြစ်ရင် ဘာပြင်ရမလဲဆိုတဲ့ အသုံးဝင်တဲ့ သဲလွန်စတစ်ခု ရလိုက်တာပါ။',
            },
            remember: [
              { en: 'Test the happy path and the weird path.', my: 'ပုံမှန်လမ်းကြောင်းနဲ့ ထူးခြားလမ်းကြောင်း နှစ်ခုလုံးကို စမ်းပါ။' },
            ],
          },
          {
            id: 'test-code',
            language: 'ts',
            label: { en: 'TypeScript (testable logic)', my: 'TypeScript (စမ်းသပ်လွယ်တဲ့ logic)' },
            code: `type Task = { id: string; title: string; done: boolean };

// Pure function: easy to reason about and test.
function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

// Quick manual check (you can run this in your mind or console):
const before: Task[] = [{ id: "t1", title: "Study", done: false }];
const after = toggleTask(before, "t1");

console.log(after[0].done); // true
console.log(before[0].done); // false (original unchanged)`,
            why: {
              en: 'We put logic into a small pure function. Pure functions are easy to test because the same input always gives the same output.',
              my: 'Logic ကို pure function သေးသေးလေးအဖြစ် ထားပါတယ်။ Pure function တွေက input တူရင် output တူတဲ့အတွက် စမ်းသပ်ရ လွယ်ပါတယ်။',
            },
            whatHappens: {
              en: '`toggleTask` returns a new array. The original `before` array stays the same. The console shows `true` then `false`, proving we did not mutate the original data.',
              my: '`toggleTask` က array အသစ်ကို ပြန်ပေးပါတယ်။ မူရင်း `before` array က အတူတူပဲ ရှိနေပါတယ်။ Console က `true` ပြီးမှ `false` ပြတာက မူရင်း data ကို မပြင်မိခဲ့ဘူးဆိုတာ သက်သေပြပါတယ်။',
            },
            remember: [
              { en: 'Small pure functions are easier to trust.', my: 'Pure function သေးများက ပိုပြီး ယုံကြည်လို့ရပါတယ်။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Testing is just checking your assumptions.', my: 'Testing ဆိုတာ သင့်ယူဆချက်တွေကို စစ်ဆေးခြင်းပါပဲ။' },
          { en: 'Pure logic is easier to test than tangled UI code.', my: 'ရှုပ်ထွေးတဲ့ UI code ထက် သန့်ရှင်းတဲ့ logic က စမ်းသပ်ရ ပိုလွယ်ပါတယ်။' },
        ],
        mentorTip: {
          en: 'Do not wait until the end to test. Test after every small step. Small bugs are easier to catch.',
          my: 'အဆုံးထိ စောင့်ပြီးမှ မစမ်းပါနဲ့။ ခြေလှမ်းသေးတိုင်းပြီးတိုင်း စမ်းပါ။ Bug သေးသေးလေးတွေက ဖမ်းရ ပိုလွယ်ပါတယ်။',
        },
      },
      {
        id: 'testing-handle',
        title: { en: 'Handle common mistakes', my: 'ဖြစ်တတ်တဲ့ အမှားများကို ကိုင်တွယ်ပါ' },
        goal: {
          en: 'Protect your app from common bad inputs and confusing states.',
          my: 'ဖြစ်တတ်တဲ့ input မကောင်းများနဲ့ ရှုပ်ထွေးစေတဲ့ အခြေအနေများကနေ သင့် app ကို ကာကွယ်ပါ။',
        },
        whyItMatters: {
          en: 'Real users do unexpected things. A friendly app handles mistakes gently instead of breaking.',
          my: 'လက်တွေ့ user တွေက မမျှော်လင့်ထားတဲ့ အရာတွေ လုပ်တတ်ပါတယ်။ ဖော်ရွေတဲ့ app တစ်ခုက ပျက်မသွားဘဲ အမှားတွေကို နူးညံ့စွာ ကိုင်တွယ်ပေးပါတယ်။',
        },
        estimatedMinutes: 6,
        thinking: {
          en: 'Ask: what could go wrong? Then add a small guard for it.',
          my: 'မေးကြည့်ပါ: ဘာတွေမှားနိုင်လဲ? ပြီးရင် အဲဒါအတွက် guard သေးသေးလေးတစ်ခု ထည့်ပါ။',
        },
        snippets: [
          {
            id: 'handle-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code', my: 'Pseudo-code' },
            code: `WHEN user clicks "Add":
  clean the text (remove spaces at start/end)

  IF text is empty:
    show a friendly message: "Please type a task first."
    stop

  OTHERWISE:
    add the task
    clear the message`,
            why: {
              en: 'This is called a "guard clause". We stop early when something is not right. It keeps the rest of the code simple.',
              my: 'ဒါကို "guard clause" လို့ ခေါ်ပါတယ်။ တစ်ခုခု မမှန်ရင် စောစောရပ်လိုက်ပါတယ်။ ဒါကြောင့် ကျန် code က ရိုးရှင်းနေပါတယ်။',
            },
            whatHappens: {
              en: 'The app checks the input before changing state. Bad input never becomes a task. The user gets a clear, kind message instead of a broken experience.',
              my: 'State မပြောင်းခင် app က input ကို စစ်ပါတယ်။ Input မကောင်းတာက task ဖြစ်မလာပါဘူး။ User က ပျက်စီးတဲ့ အတွေ့အကြုံအစား ရှင်းလင်းပြီး ဖော်ရွေတဲ့ message ကို ရပါတယ်။',
            },
            remember: [
              { en: 'Validate input before updating state.', my: 'State မ update ခင် input ကို စစ်ဆေးပါ။' },
            ],
          },
          {
            id: 'handle-code',
            language: 'tsx',
            label: { en: 'React + TypeScript', my: 'React + TypeScript' },
            code: `const [text, setText] = useState("");
const [error, setError] = useState("");

function handleAdd() {
  const title = text.trim();

  if (!title) {
    setError("Please type a task first.");
    return; // stop here
  }

  setTasks((prev) => [
    ...prev,
    { id: crypto.randomUUID(), title, done: false },
  ]);
  setText("");
  setError(""); // clear old error
}

return (
  <div>
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="e.g. Revise CSS"
    />
    <button onClick={handleAdd}>Add</button>
    {error && <p role="alert">{error}</p>}
  </div>
);`,
            why: {
              en: 'We store a small `error` message in state. The guard clause stops bad input early. Clearing the error on success keeps the UI honest.',
              my: '`error` message သေးသေးလေးကို state ထဲ သိမ်းပါတယ်။ Guard clause က input မကောင်းတာကို စောစောရပ်ပေးပါတယ်။ အောင်မြင်တဲ့အခါ error ကို ရှင်းလိုက်ရင် UI က မှန်ကန်နေပါတယ်။',
            },
            whatHappens: {
              en: 'If the user clicks Add with an empty box, `title` becomes empty, `setError` runs, and the function returns early. No task is added. When the user types a real task and adds it, the task is created and the error disappears.',
              my: 'User က box ဗလာနဲ့ Add နှိပ်ရင် `title` က ဗလာဖြစ်၊ `setError` run ပြီး function က စောစော ပြန်ထွက်သွားပါတယ်။ Task မထည့်ဖြစ်ပါဘူး။ User က task အစစ်ရိုက်ပြီး ထည့်တဲ့အခါ task ဖန်တီးပြီး error ပျောက်သွားပါတယ်။',
            },
            remember: [
              { en: 'Friendly error messages help users recover.', my: 'ဖော်ရွေတဲ့ error message တွေက user ကို ပြန်လည်ကောင်းမွန်အောင် ကူညီပေးပါတယ်။' },
              { en: '`return` early to avoid nesting lots of `if` blocks.', my: '`if` block တွေ အများကြီး ထပ်မနေအောင် စောစော `return` လုပ်ပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Guard clauses make code simpler and safer.', my: 'Guard clause တွေက code ကို ပိုရိုးရှင်းပြီး ပိုလုံခြုံစေပါတယ်။' },
          { en: 'Good apps handle bad input kindly.', my: 'App ကောင်းတွေက input မကောင်းကို နူးညံ့စွာ ကိုင်တွယ်ပါတယ်။' },
        ],
        mentorTip: {
          en: 'Every time you find a bug, ask: "How can I prevent this kind of bug next time?" That question makes you grow fast.',
          my: 'Bug တစ်ခုတွေ့တိုင်း "ဒီလို bug မျိုး နောက်တစ်ကြိမ် ဘယ်လိုကာကွယ်မလဲ?" လို့ မေးပါ။ ဒီမေးခွန်းက သင့်ကို မြန်မြန်တိုးတက်စေပါတယ်။',
        },
      },
      {
        id: 'testing-debug',
        title: { en: 'Debug with confidence', my: 'ယုံကြည်မှုနဲ့ Debug လုပ်ပါ' },
        goal: {
          en: 'Use a calm, repeatable process to find and fix bugs.',
          my: 'Bug တွေကို ရှာဖွေဖြေရှင်းဖို့ တည်ငြိမ်ပြီး ထပ်ခါထပ်ခါ သုံးနိုင်တဲ့ လုပ်ငန်းစဉ်ကို အသုံးပြုပါ။',
        },
        whyItMatters: {
          en: 'Bugs are normal. Debugging is not a sign you are bad at coding — it is a core skill of every developer.',
          my: 'Bug တွေက ပုံမှန်ပါ။ Debugging က coding မတော်ဘူးဆိုတဲ့ လက္ခဏာမဟုတ်ပါဘူး — developer တိုင်းရဲ့ အဓိက ကျွမ်းကျင်မှုတစ်ခုပါ။',
        },
        estimatedMinutes: 7,
        thinking: {
          en: 'Debugging is detective work: observe, guess, test the guess, fix, then confirm.',
          my: 'Debugging က စုံထောက်အလုပ်လိုပါပဲ: လေ့လာ၊ ခန့်မှန်း၊ ခန့်မှန်းချက်ကို စမ်း၊ ပြင်၊ ပြီးရင် အတည်ပြု။',
        },
        snippets: [
          {
            id: 'debug-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (debug process)', my: 'Pseudo-code (debug လုပ်ငန်းစဉ်)' },
            code: `WHEN something is wrong:
  1. Read the error message slowly
  2. Find the line/file it points to
  3. Ask: "What did I expect?" vs "What happened?"
  4. Check the data (console.log the value)
  5. Change ONE thing
  6. Test again

DO NOT:
  - change many things at once
  - panic
  - guess randomly without observing`,
            why: {
              en: 'A process keeps you calm. When you change one thing at a time, you learn what actually fixed the problem.',
              my: 'လုပ်ငန်းစဉ်တစ်ခုရှိရင် စိတ်တည်ငြိမ်နေပါတယ်။ တစ်ကြိမ်မှာ တစ်ခုတည်း ပြောင်းတဲ့အခါ ဘာက ပြဿနာကို တကယ်ဖြေရှင်းပေးခဲ့လဲဆိုတာ သင်ယူနိုင်ပါတယ်။',
            },
            whatHappens: {
              en: 'You move from confusion to clarity. Even if the bug takes time, you always know your next step.',
              my: 'ရှုပ်ထွေးမှုကနေ ရှင်းလင်းမှုဆီ ရောက်သွားပါတယ်။ Bug က အချိန်ယူတောင် နောက်ခြေလှမ်းက ဘာလဲ အမြဲသိနေပါတယ်။',
            },
            remember: [
              { en: 'Read the error. It is trying to help you.', my: 'Error ကို ဖတ်ပါ။ ဒါက သင့်ကို ကူညီဖို့ ကြိုးစားနေတာပါ။' },
            ],
          },
          {
            id: 'debug-code',
            language: 'tsx',
            label: { en: 'React (bug & fix example)', my: 'React (bug နဲ့ ပြင်ဆင်မှု ဥပမာ)' },
            code: `// BUG: we "mutated" the array (pushed into it).
// React may not re-render because the array reference is the same.
function handleAddBroken(title: string) {
  tasks.push({ id: crypto.randomUUID(), title, done: false }); // ❌
  setTasks(tasks); // same array reference
}

// FIX: create a NEW array.
function handleAddFixed(title: string) {
  const newTask = { id: crypto.randomUUID(), title, done: false };
  setTasks((prev) => [...prev, newTask]); // ✅ new array
}

// Debug tip: log what you are unsure about
console.log("tasks after add:", tasks);`,
            why: {
              en: 'This shows a real common bug: mutating state. The fix follows a simple rule — always create a new array/object when updating state.',
              my: 'ဒါက တကယ်ဖြစ်တတ်တဲ့ bug တစ်ခုကို ပြပါတယ်: state ကို တိုက်ရိုက်ပြင်မိခြင်း။ ဖြေရှင်းနည်းက ရိုးရှင်းတဲ့ စည်းမျဉ်းတစ်ခုပါ — state update လုပ်တဲ့အခါ array/object အသစ် အမြဲဖန်တီးပါ။',
            },
            whatHappens: {
              en: 'In the broken version, `push` changes the old array but its reference stays the same, so React may think "nothing changed". In the fixed version, `[...prev, newTask]` creates a new array, so React clearly sees the change and re-renders the UI.',
              my: 'Broken version မှာ `push` က array အဟောင်းကို ပြင်ပေမယ့် reference က အတူတူပဲ၊ ဒါကြောင့် React က "ဘာမှ မပြောင်းဘူး" လို့ ထင်နိုင်ပါတယ်။ Fixed version မှာ `[...prev, newTask]` က array အသစ် ဖန်တီးတဲ့အတွက် React က ပြောင်းလဲမှုကို ရှင်းရှင်းလင်းလင်း မြင်ပြီး UI ကို ပြန် render လုပ်ပါတယ်။',
            },
            remember: [
              { en: 'When UI does not update, suspect state mutation.', my: 'UI မ update ဖြစ်ရင် state mutation ကို သံသယဝင်ပါ။' },
              { en: '`console.log` is a simple, powerful debug tool.', my: '`console.log` က ရိုးရှင်းပြီး အစွမ်းထက်တဲ့ debug tool တစ်ခုပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Debugging is a calm, step-by-step skill.', my: 'Debugging က တည်ငြိမ်တဲ့ အဆင့်ဆင့် ကျွမ်းကျင်မှုတစ်ခုပါ။' },
          { en: 'Change one thing at a time and test again.', my: 'တစ်ကြိမ်မှာ တစ်ခုတည်း ပြောင်းပြီး ပြန်စမ်းပါ။' },
        ],
        mentorTip: {
          en: 'When you feel frustrated, take a short break. A calm brain finds bugs faster than a stressed one.',
          my: 'စိတ်တိုလာရင် ခဏနားပါ။ စိတ်ဖိစီးနေတဲ့ ဦးနှောက်ထက် တည်ငြိမ်တဲ့ ဦးနှောက်က bug ကို ပိုမြန်မြန် တွေ့ပါတယ်။',
        },
      },
    ],
  },
  {
    id: 'deployment',
    order: 5,
    title: { en: 'Deployment & Next Steps', my: 'Deployment & နောက်ထပ် ခြေလှမ်းများ' },
    description: {
      en: 'Prepare, share your project, and keep growing with confidence.',
      my: 'သင့် project ကို ပြင်ဆင်၊ မျှဝေပြီး ယုံကြည်မှုနဲ့ ဆက်တိုးတက်ပါ။',
    },
    icon: 'Rocket',
    steps: [
      {
        id: 'deploy-prepare',
        title: { en: 'Prepare for sharing', my: 'မျှဝေဖို့ ပြင်ဆင်ပါ' },
        goal: {
          en: 'Clean up your project and make sure it builds before you share it.',
          my: 'မျှဝေခင် သင့် project ကို သန့်ရှင်းအောင်လုပ်ပြီး build အောင်မြင်ကြောင်း သေချာပါစေ။',
        },
        whyItMatters: {
          en: 'A project that runs on your machine but fails to build is not ready to share. A small cleanup makes your work feel real and professional.',
          my: 'သင့်စက်ထဲမှာ run ပေမယ့် build မအောင်မြင်တဲ့ project က မျှဝေဖို့ အဆင်သင့်မဖြစ်သေးပါ။ သန့်ရှင်းရေး လုပ်ငန်းသေးလေးက သင့်အလုပ်ကို တကယ်ဆန်ပြီး ပရော်ဖက်ရှင်နယ်ဆန်စေပါတယ်။',
        },
        estimatedMinutes: 5,
        thinking: {
          en: 'Before sharing, remove confusion: clear names, a short README, and a successful build.',
          my: 'မျှဝေခင် ရှုပ်ထွေးမှုတွေ ဖယ်ပါ: ရှင်းလင်းတဲ့ နာမည်များ၊ README တိုလေး၊ နဲ့ အောင်မြင်တဲ့ build တစ်ခု။',
        },
        snippets: [
          {
            id: 'prepare-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (release checklist)', my: 'Pseudo-code (release checklist)' },
            code: `BEFORE SHARING:
  [ ] Remove unused code and console.logs
  [ ] Check the app works (basic test cases)
  [ ] Write a short README:
      - what the app does
      - how to run it
      - what you learned
  [ ] Run the build command
  [ ] Fix any build errors`,
            why: {
              en: 'A checklist prevents last-minute surprises. It turns "I hope it works" into "I know it works".',
              my: 'Checklist က နောက်ဆုံးမိနစ် အံ့အားသင့်စရာတွေကို ကာကွယ်ပေးပါတယ်။ "အလုပ်လုပ်မယ် ထင်တယ်" ကို "အလုပ်လုပ်တယ် သိတယ်" အဖြစ် ပြောင်းပေးပါတယ်။',
            },
            whatHappens: {
              en: 'You go through each item once. By the end, your project is clean, understandable, and ready to be built.',
              my: 'Item တစ်ခုချင်းစီကို တစ်ကြိမ် လိုက်စစ်ပါ။ အဆုံးမှာ သင့် project က သန့်ရှင်း၊ နားလည်လွယ်ပြီး build လုပ်ဖို့ အဆင်သင့် ဖြစ်နေပါမယ်။',
            },
            remember: [
              { en: 'A good README helps others (and future you).', my: 'README ကောင်းတစ်ခုက တခြားသူတွေကို (နဲ့ အနာဂတ်က သင့်ကိုယ်ကို) ကူညီပေးပါတယ်။' },
            ],
          },
          {
            id: 'prepare-scripts',
            language: 'ts',
            label: { en: 'package.json scripts (explained)', my: 'package.json scripts (ရှင်းလင်းချက်)' },
            code: `// Inside package.json you will see scripts like:
{
  "scripts": {
    "dev": "vite",            // run locally for development
    "build": "vite build",    // create production files in /dist
    "preview": "vite preview" // preview the production build locally
  }
}

// What to run before sharing:
// 1) npm run build   -> should finish with no errors
// 2) npm run preview -> open the local URL and test once more`,
            why: {
              en: 'These scripts are shortcuts for common commands. `build` checks that your code can be packaged for real users. `preview` lets you test that package locally.',
              my: 'ဒီ script တွေက အသုံးများတဲ့ command တွေရဲ့ shortcut တွေပါ။ `build` က သင့် code ကို လက်တွေ့ user တွေအတွက် package လုပ်နိုင်မလား စစ်ပေးပါတယ်။ `preview` က အဲဒီ package ကို local မှာ စမ်းခွင့်ပေးပါတယ်။',
            },
            whatHappens: {
              en: '`npm run build` turns your React/TypeScript code into optimized static files inside `dist/`. If there are type errors or broken imports, the build fails and tells you where to fix.',
              my: '`npm run build` က သင့် React/TypeScript code ကို `dist/` ထဲမှာ optimized static file တွေအဖြစ် ပြောင်းပေးပါတယ်။ Type error သို့မဟုတ် import မှားတွေ ရှိရင် build fail ဖြစ်ပြီး ဘယ်နေရာပြင်ရမလဲ ပြပေးပါတယ်။',
            },
            remember: [
              { en: 'If it builds, it is much closer to being shareable.', my: 'Build အောင်မြင်ရင် မျှဝေနိုင်ဖို့ အများကြီး နီးသွားပါပြီ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Always build before you share.', my: 'မျှဝေခင် အမြဲ build လုပ်ပါ။' },
          { en: 'Small cleanup steps make your project trustworthy.', my: 'သန့်ရှင်းရေး ခြေလှမ်းသေးတွေက သင့် project ကို ယုံကြည်ရစေပါတယ်။' },
        ],
        mentorTip: {
          en: 'Treat the build error as a helpful checklist from the computer, not as a failure.',
          my: 'Build error ကို ရှုံးနိမ့်မှုမဟုတ်ဘဲ computer ကပေးတဲ့ အသုံးဝင် checklist လို့ သဘောထားပါ။',
        },
      },
      {
        id: 'deploy-share',
        title: { en: 'Deploy the frontend', my: 'Frontend ကို Deploy လုပ်ပါ' },
        goal: {
          en: 'Understand how your static site goes from your computer to a public URL.',
          my: 'သင့် static site က သင့် computer ကနေ public URL တစ်ခုအထိ ဘယ်လိုရောက်သွားလဲ နားလည်ပါ။',
        },
        whyItMatters: {
          en: 'Sharing a live link is motivating. It also teaches you how the web actually delivers your work to others.',
          my: 'Live link တစ်ခု မျှဝေနိုင်ရင် စိတ်အားတက်စရာ ကောင်းပါတယ်။ Web က သင့်အလုပ်ကို တခြားသူတွေဆီ ဘယ်လိုပို့ပေးလဲဆိုတာလည်း သင်ယူနိုင်ပါတယ်။',
        },
        estimatedMinutes: 6,
        thinking: {
          en: 'A frontend app is just files after build. Hosting means putting those files on a server that gives them to browsers.',
          my: 'Frontend app က build လုပ်ပြီးရင် file တွေပါပဲ။ Hosting ဆိုတာ အဲဒီ file တွေကို browser တွေဆီ ပေးနိုင်တဲ့ server ပေါ်တင်ထားခြင်းပါ။',
        },
        snippets: [
          {
            id: 'deploy-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (deploy flow)', my: 'Pseudo-code (deploy flow)' },
            code: `DEPLOY FLOW (frontend):
  1. Run build -> creates "dist" folder (HTML, CSS, JS)
  2. Upload "dist" to a static host
     (examples: Vercel, Netlify, GitHub Pages)
  3. Host gives you a public URL
  4. Anyone can open the URL in a browser

IMPORTANT:
  - Frontend-only app = no server code needed
  - If build works locally, it usually works on the host too`,
            why: {
              en: 'This demystifies deployment. It is not magic — it is just moving built files to a computer that is always online.',
              my: 'ဒါက deployment ကို နားလည်လွယ်အောင် လုပ်ပေးပါတယ်။ မှော်မဟုတ်ပါဘူး — အမြဲ online ဖြစ်နေတဲ့ computer တစ်လုံးပေါ်ကို build လုပ်ထားတဲ့ file တွေ ရွှေ့လိုက်တာပါပဲ။',
            },
            whatHappens: {
              en: 'When someone opens your URL, the host sends the `index.html`. The browser loads the JS/CSS and your React app runs in their browser.',
              my: 'တစ်ယောက်ယောက်က သင့် URL ကို ဖွင့်တဲ့အခါ host က `index.html` ကို ပို့ပေးပါတယ်။ Browser က JS/CSS ကို load လုပ်ပြီး သင့် React app ကို သူတို့ browser ထဲမှာ run ပါတယ်။',
            },
            remember: [
              { en: 'Build output (`dist`) is what gets deployed.', my: 'Deploy လုပ်တာက build output (`dist`) ပါ။' },
              { en: 'Static hosting is enough for frontend-only apps.', my: 'Frontend-only app တွေအတွက် static hosting လုံလောက်ပါတယ်။' },
            ],
          },
          {
            id: 'deploy-config',
            language: 'ts',
            label: { en: 'Vite config note', my: 'Vite config မှတ်ချက်' },
            code: `// vite.config.ts — this is enough for a basic static site.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})

// After running "npm run build":
// - Vite creates a "dist/" folder
// - Deploy that folder (or connect the repo to Vercel/Netlify)
// - Vercel/Netlify will run the build command for you automatically`,
            why: {
              en: 'You rarely need complex config for a simple project. Knowing what the build produces (`dist/`) is more important than memorizing config options.',
              my: 'Project ရိုးရိုးလေးအတွက် config ရှုပ်ရှုပ်ထွေးထွေး မလိုပါဘူး။ Config option တွေ အလွတ်ကျက်တာထက် build က ဘာထုတ်ပေးလဲ (`dist/`) သိတာက ပိုအရေးကြီးပါတယ်။',
            },
            whatHappens: {
              en: 'Vite reads this config, bundles your code, and outputs static files. Hosting platforms detect Vite projects and run `npm run build` automatically, then serve the `dist` folder.',
              my: 'Vite က ဒီ config ကို ဖတ်ပြီး သင့် code ကို bundle လုပ်ကာ static file တွေ ထုတ်ပေးပါတယ်။ Hosting platform တွေက Vite project ကို သိရှိပြီး `npm run build` ကို အလိုအလျောက် run ပေးကာ `dist` folder ကို serve လုပ်ပေးပါတယ်။',
            },
            remember: [
              { en: 'Start simple. Add config only when you need it.', my: 'ရိုးရိုးကနေ စပါ။ လိုအပ်တဲ့အခါမှ config ထပ်ထည့်ပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Deployment is just publishing your built files.', my: 'Deployment ဆိုတာ build လုပ်ထားတဲ့ file တွေကို ထုတ်ဝေခြင်းပါပဲ။' },
          { en: 'A live URL turns your project into something real you can share.', my: 'Live URL တစ်ခုက သင့် project ကို မျှဝေနိုင်တဲ့ တကယ့်အရာတစ်ခု ဖြစ်စေပါတယ်။' },
        ],
        mentorTip: {
          en: 'Deploy early, even if it is simple. Seeing your work online is a big confidence boost.',
          my: 'ရိုးရှင်းတောင် စောစော deploy လုပ်ပါ။ သင့်အလုပ်ကို online ပေါ်မှာ မြင်ရတာက ယုံကြည်မှုကို အများကြီး တိုးစေပါတယ်။',
        },
      },
      {
        id: 'deploy-next',
        title: { en: 'Reflect & grow', my: 'ပြန်လည်သုံးသပ်ပြီး တိုးတက်ပါ' },
        goal: {
          en: 'Look back at what you built and choose a small, meaningful next improvement.',
          my: 'သင်တည်ဆောက်ခဲ့တာကို ပြန်ကြည့်ပြီး အဓိပ္ပာယ်ရှိတဲ့ နောက်တိုးတက်မှုသေးတစ်ခုကို ရွေးပါ။',
        },
        whyItMatters: {
          en: 'Reflection turns a one-time project into real learning. Small improvements keep your momentum without overwhelm.',
          my: 'ပြန်လည်သုံးသပ်ခြင်းက တစ်ကြိမ်လုပ် project ကို တကယ့်သင်ယူမှုအဖြစ် ပြောင်းပေးပါတယ်။ တိုးတက်မှုသေးများက စိတ်မပင်ပန်းဘဲ ဆက်လက်ရွေ့လျားနိုင်စေပါတယ်။',
        },
        estimatedMinutes: 5,
        thinking: {
          en: 'Ask: what works well? what was confusing? what is one small feature that would help the user?',
          my: 'မေးကြည့်ပါ: ဘာက ကောင်းကောင်းအလုပ်လုပ်လဲ? ဘာက ရှုပ်ထွေးခဲ့လဲ? user ကို ကူညီမယ့် feature သေးတစ်ခုက ဘာလဲ?',
        },
        snippets: [
          {
            id: 'next-pseudo',
            language: 'pseudo',
            label: { en: 'Pseudo-code (next steps)', my: 'Pseudo-code (နောက်ခြေလှမ်းများ)' },
            code: `NEXT IMPROVEMENTS (pick ONE):
  - Save tasks to localStorage so they stay after refresh
  - Add a filter: All / Active / Done
  - Add a due date field
  - Improve accessibility (labels, keyboard support)

REFLECTION:
  - What did I learn?
  - What confused me?
  - What would I do differently next time?`,
            why: {
              en: 'Choosing one improvement keeps you focused. Reflection helps the lesson stick.',
              my: 'တိုးတက်မှုတစ်ခုတည်း ရွေးရင် အာရုံစူးစိုက်မှုရှိနေပါတယ်။ ပြန်လည်သုံးသပ်ခြင်းက သင်ခန်းစာကို စွဲမြဲစေပါတယ်။',
            },
            whatHappens: {
              en: 'You turn experience into skill. Each small project makes the next one easier.',
              my: 'အတွေ့အကြုံကို ကျွမ်းကျင်မှုအဖြစ် ပြောင်းလိုက်တာပါ။ Project သေးတစ်ခုတိုင်းက နောက်တစ်ခုကို ပိုလွယ်စေပါတယ်။',
            },
            remember: [
              { en: 'Grow in small steps, not big jumps.', my: 'ခုန်ပျံကြီးများမဟုတ်ဘဲ ခြေလှမ်းသေးများနဲ့ တိုးတက်ပါ။' },
            ],
          },
          {
            id: 'next-code',
            language: 'tsx',
            label: { en: 'React (save to localStorage)', my: 'React (localStorage ထဲ သိမ်းခြင်း)' },
            code: `import { useEffect, useState } from "react";

type Task = { id: string; title: string; done: boolean };

function App() {
  // 1) Load saved tasks once when the app starts
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // 2) Save tasks every time they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ...rest of your app
}`,
            why: {
              en: 'This is a nice "next step" feature. It teaches a real-world idea: some data should survive a page refresh. We read once at the start, then save whenever tasks change.',
              my: 'ဒါက ကောင်းတဲ့ "နောက်ခြေလှမ်း" feature တစ်ခုပါ။ Page refresh လုပ်ပြီးနောက်တောင် data တချို့ ရှိနေသင့်တယ်ဆိုတဲ့ လက်တွေ့သဘောတရားကို သင်ပေးပါတယ်။ စစချင်း တစ်ကြိမ် ဖတ်၊ tasks ပြောင်းတိုင်း သိမ်း။',
            },
            whatHappens: {
              en: 'On first load, `useState` reads from localStorage and uses the saved tasks (or an empty list). Whenever `tasks` changes, `useEffect` runs and writes the new list to localStorage. After a refresh, the saved tasks come back.',
              my: 'ပထမဆုံး load လုပ်တဲ့အခါ `useState` က localStorage ကနေ ဖတ်ပြီး သိမ်းထားတဲ့ tasks (သို့မဟုတ် ဗလာစာရင်း) ကို သုံးပါတယ်။ `tasks` ပြောင်းလဲတိုင်း `useEffect` run ပြီး စာရင်းအသစ်ကို localStorage ထဲ ရေးသိမ်းပါတယ်။ Refresh လုပ်ပြီးနောက် သိမ်းထားတဲ့ tasks တွေ ပြန်ပေါ်လာပါတယ်။',
            },
            remember: [
              { en: '`useEffect` runs side effects when data changes.', my: '`useEffect` က data ပြောင်းလဲတဲ့အခါ side effect တွေကို run ပါတယ်။' },
              { en: 'Only save what you need.', my: 'လိုအပ်တာကိုသာ သိမ်းပါ။' },
            ],
          },
        ],
        takeaways: [
          { en: 'Finishing a small project is a big achievement.', my: 'Project သေးတစ်ခု ပြီးအောင်လုပ်နိုင်တာက အောင်မြင်မှုကြီးတစ်ခုပါ။' },
          { en: 'The same thinking process works for bigger projects too.', my: 'ဒီတွေးခေါ်မှု လုပ်ငန်းစဉ်ဟာ project ပိုကြီးတွေမှာလည်း အလုပ်ဖြစ်ပါတယ်။' },
        ],
        mentorTip: {
          en: 'Be proud of finishing. Many people start projects; fewer finish them. You are building a real skill.',
          my: 'ပြီးအောင်လုပ်နိုင်ခဲ့တာကို ဂုဏ်ယူပါ။ Project တွေ စတင်သူများပေမယ့် ပြီးအောင်လုပ်သူ နည်းပါတယ်။ သင်က တကယ့်ကျွမ်းကျင်မှုကို တည်ဆောက်နေတာပါ။',
        },
      },
    ],
  },
]
