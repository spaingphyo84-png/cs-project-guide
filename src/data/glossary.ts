import type { GlossaryTerm } from '../types/content'

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'mvp',
    term: { en: 'MVP (Minimum Viable Product)', my: 'MVP (အငယ်ဆုံး အသုံးဝင်သော ထုတ်ကုန်)' },
    definition: { en: 'The smallest version of your project that still solves the core problem.', my: 'အဓိက ပြဿနာကို ဖြေရှင်းနိုင်သေးတဲ့ သင့် project ရဲ့ အငယ်ဆုံး ဗားရှင်း။' },
    whyItMatters: { en: 'It helps you finish instead of getting stuck trying to build everything.', my: 'အရာအားလုံး တစ်ပြိုင်နက်တည်း တည်ဆောက်ဖို့ ကြိုးစားပြီး ပိတ်မိမယ့်အစား ပြီးအောင်လုပ်နိုင်အောင် ကူညီပေးပါတယ်။' },
    example: { en: 'A task tracker that can only add and complete tasks is a good MVP.', my: 'Task ထည့်ပြီး ပြီးဆုံးမှတ်နိုင်ရုံသာ ရှိတဲ့ task tracker က MVP ကောင်းတစ်ခုပါ။' },
  },
  {
    id: 'component',
    term: { en: 'Component', my: 'Component (အစိတ်အပိုင်း)' },
    definition: { en: 'A small, reusable piece of UI with one clear job.', my: 'တာဝန်တစ်ခုတည်း ရှင်းရှင်းလင်းလင်းရှိတဲ့ ပြန်သုံးလို့ရသော UI အပိုင်းသေးတစ်ခု။' },
    whyItMatters: { en: 'Breaking UI into components makes your code easier to understand and fix.', my: 'UI ကို component များအဖြစ် ခွဲထားရင် code ကို နားလည်ရ၊ ပြင်ရ ပိုလွယ်ပါတယ်။' },
    example: { en: '`TaskItem` shows one task; `TaskList` shows many.', my: '`TaskItem` က task တစ်ခုကို ပြပြီး `TaskList` က task များစွာကို ပြပါတယ်။' },
  },
  {
    id: 'state',
    term: { en: 'State', my: 'State (အခြေအနေ/ဒေတာ)' },
    definition: { en: 'Data that can change while the app is running.', my: 'App run နေချိန် ပြောင်းလဲနိုင်တဲ့ data။' },
    whyItMatters: { en: 'When state changes, React updates the screen to match it.', my: 'State ပြောင်းလဲတဲ့အခါ React က screen ကို လိုက်ပြောင်းပေးပါတယ်။' },
    example: { en: 'The list of tasks and the text in an input are both state.', my: 'Task စာရင်းနဲ့ input ထဲက စာသား နှစ်ခုလုံးက state ပါ။' },
  },
  {
    id: 'props',
    term: { en: 'Props', my: 'Props (ပေးပို့တန်ဖိုးများ)' },
    definition: { en: 'Inputs you pass into a component to customize what it shows or does.', my: 'Component တစ်ခုက ဘာပြမလဲ/ဘာလုပ်မလဲ ပြောင်းလဲနိုင်အောင် ထည့်ပေးတဲ့ input တွေ။' },
    whyItMatters: { en: 'Props let you reuse the same component with different data.', my: 'Props ကြောင့် component တစ်ခုတည်းကို data မတူညီတာတွေနဲ့ ပြန်သုံးနိုင်ပါတယ်။' },
    example: { en: '`<TaskList tasks={tasks} />` passes the tasks into TaskList.', my: '`<TaskList tasks={tasks} />` က tasks ကို TaskList ထဲ ပေးပို့လိုက်တာပါ။' },
  },
  {
    id: 'pseudocode',
    term: { en: 'Pseudo-code', my: 'Pseudo-code (အတုကုဒ်)' },
    definition: { en: 'A plain-language description of what your code should do, written before real code.', my: 'Code အစစ်မရေးခင် ဘာလုပ်ရမလဲကို ရိုးရိုးစကားနဲ့ ဖော်ပြထားတဲ့ အကြမ်းရေးဖော်ပြချက်။' },
    whyItMatters: { en: 'It helps you think clearly without worrying about syntax.', my: 'Syntax ကို စိတ်မပူဘဲ ရှင်းရှင်းလင်းလင်း တွေးနိုင်အောင် ကူညီပေးပါတယ်။' },
    example: { en: '"IF input is empty, show a message" is pseudo-code.', my: '"IF input is empty, show a message" ဆိုတာ pseudo-code ပါ။' },
  },
  {
    id: 'typescript',
    term: { en: 'TypeScript', my: 'TypeScript' },
    definition: { en: 'A version of JavaScript that adds types to help catch mistakes early.', my: 'အမှားတွေကို စောစောဖမ်းနိုင်အောင် type တွေ ထည့်ပေးထားတဲ့ JavaScript ဗားရှင်း။' },
    whyItMatters: { en: 'It warns you in the editor when your data or function usage is wrong.', my: 'Data သို့မဟုတ် function အသုံးပြုပုံ မှားနေတဲ့အခါ editor ထဲမှာတင် သတိပေးပါတယ်။' },
    example: { en: 'A `Task` type makes sure every task has an `id`, `title`, and `done`.', my: '`Task` type က task တိုင်းမှာ `id`, `title`, `done` ရှိကြောင်း သေချာစေပါတယ်။' },
  },
  {
    id: 'debugging',
    term: { en: 'Debugging', my: 'Debugging (အမှားရှာပြင်ခြင်း)' },
    definition: { en: 'The process of finding what is wrong in your code and fixing it.', my: 'Code ထဲမှာ ဘာမှားနေလဲ ရှာဖွေပြီး ပြင်ဆင်တဲ့ လုပ်ငန်းစဉ်။' },
    whyItMatters: { en: 'Every developer debugs. It is how you learn and make your project reliable.', my: 'Developer တိုင်း debug လုပ်ရပါတယ်။ ဒါက သင်ယူပြီး project ကို ယုံကြည်ရအောင် လုပ်ပုံပါပဲ။' },
    example: { en: 'Reading an error message and checking a value with `console.log`.', my: 'Error message ကို ဖတ်ပြီး `console.log` နဲ့ တန်ဖိုးကို စစ်ဆေးခြင်း။' },
  },
  {
    id: 'deployment',
    term: { en: 'Deployment', my: 'Deployment (တင်ပို့ဖြန့်ချိခြင်း)' },
    definition: { en: 'Putting your built project online so other people can open it with a URL.', my: 'တခြားသူတွေ URL နဲ့ ဖွင့်နိုင်အောင် build လုပ်ပြီးသား project ကို online ပေါ် တင်ခြင်း။' },
    whyItMatters: { en: 'A deployed project is real and shareable — great for learning and your portfolio.', my: 'Deploy လုပ်ထားတဲ့ project က တကယ်ရှိပြီး မျှဝေနိုင်ပါတယ် — သင်ယူမှုနဲ့ portfolio အတွက် ကောင်းပါတယ်။' },
    example: { en: 'Uploading the `dist` folder to Vercel or Netlify.', my: '`dist` folder ကို Vercel သို့မဟုတ် Netlify ပေါ် တင်ခြင်း။' },
  },
  {
    id: 'usestate',
    term: { en: 'useState', my: 'useState' },
    definition: { en: 'A React hook that lets a component remember a value and update it.', my: 'Component တစ်ခုက တန်ဖိုးတစ်ခုကို မှတ်ထားပြီး update လုပ်နိုင်စေတဲ့ React hook။' },
    whyItMatters: { en: 'It is the basic way to make React UIs interactive.', my: 'React UI တွေကို interactive ဖြစ်စေတဲ့ အခြေခံနည်းလမ်းပါ။' },
    example: { en: '`const [text, setText] = useState("")` stores the input text.', my: '`const [text, setText] = useState("")` က input စာသားကို သိမ်းပါတယ်။' },
  },
  {
    id: 'localstorage',
    term: { en: 'localStorage', my: 'localStorage' },
    definition: { en: 'A small browser storage that keeps data even after you refresh the page.', my: 'Page refresh လုပ်ပြီးနောက်တောင် data ကို ဆက်ထားပေးတဲ့ browser ထဲက သိုလှောင်နေရာသေးတစ်ခု။' },
    whyItMatters: { en: 'It helps your app remember things without a backend.', my: 'Backend မလိုဘဲ app က အရာတွေကို မှတ်ထားနိုင်အောင် ကူညီပေးပါတယ်။' },
    example: { en: 'Saving tasks so they are still there when you reopen the app.', my: 'App ကို ပြန်ဖွင့်တဲ့အခါ tasks တွေ ရှိနေအောင် သိမ်းထားခြင်း။' },
  },
]
