import type { ChecklistItem } from '../types/content'

export const checklistItems: ChecklistItem[] = [
  // Stage 1
  { id: 'c-idea-problem', stageId: 'idea', text: { en: 'I wrote my problem in 1-2 clear sentences.', my: 'ကျွန်ုပ်ပြဿနာကို ရှင်းလင်းတဲ့ စာကြောင်း ၁-၂ ကြောင်းနဲ့ ရေးထားပြီးပါပြီ။' } },
  { id: 'c-idea-user', stageId: 'idea', text: { en: 'I know who the user is (even if it is just me).', my: 'User က ဘယ်သူလဲဆိုတာ သိပါတယ် (ကိုယ်တိုင်ပဲ ဖြစ်ဖြစ်)။' } },
  { id: 'c-idea-mvp', stageId: 'idea', text: { en: 'I listed "must-have now" vs "later" features.', my: '"အခုလိုတယ်" နဲ့ "နောက်မှ" feature တွေကို ခွဲရေးထားပြီးပါပြီ။' } },
  { id: 'c-idea-flow', stageId: 'idea', text: { en: 'I can describe the user flow in simple steps.', my: 'User flow ကို ရိုးရှင်းတဲ့ ခြေလှမ်းတွေနဲ့ ရှင်းပြနိုင်ပါတယ်။' } },
  // Stage 2
  { id: 'c-plan-pieces', stageId: 'planning', text: { en: 'I broke the screen into small parts/components.', my: 'Screen ကို အပိုင်းသေးများ/component များအဖြစ် ခွဲထားပြီးပါပြီ။' } },
  { id: 'c-plan-data', stageId: 'planning', text: { en: 'I wrote down the data my app needs to remember (state).', my: 'App က မှတ်ထားရမယ့် data (state) ကို ချရေးထားပြီးပါပြီ။' } },
  { id: 'c-plan-order', stageId: 'planning', text: { en: 'I have a small build order (what to do first, next, last).', my: 'တည်ဆောက်မယ့် အစီအစဉ်သေးတစ်ခု ရှိပါတယ် (ပထမ၊ နောက်၊ နောက်ဆုံး ဘာလုပ်မလဲ)။' } },
  // Stage 3
  { id: 'c-code-display', stageId: 'coding', text: { en: 'I can display data on the screen from state.', my: 'State ကနေ data ကို screen ပေါ် ပြသနိုင်ပါပြီ။' } },
  { id: 'c-code-add', stageId: 'coding', text: { en: 'I can add new data through a form/input.', my: 'Form/input ကနေ data အသစ် ထည့်နိုင်ပါပြီ။' } },
  { id: 'c-code-update', stageId: 'coding', text: { en: 'I can update an item (e.g., mark done) without breaking the list.', my: 'စာရင်းမပျက်စေဘဲ item တစ်ခုကို update (ဥပမာ ပြီးဆုံးမှတ်) လုပ်နိုင်ပါပြီ။' } },
  { id: 'c-code-progress', stageId: 'coding', text: { en: 'I show useful feedback to the user (like progress).', my: 'User ကို အသုံးဝင်တဲ့ feedback (ဥပမာ progress) ပြပေးနိုင်ပါတယ်။' } },
  // Stage 4
  { id: 'c-test-cases', stageId: 'testing', text: { en: 'I tested the happy path and at least 2 edge cases.', my: 'ပုံမှန်အခြေအနေနဲ့ edge case အနည်းဆုံး ၂ ခုကို စမ်းသပ်ပြီးပါပြီ။' } },
  { id: 'c-test-empty', stageId: 'testing', text: { en: 'I handled empty/invalid input with a friendly message.', my: 'Input ဗလာ/မမှန်တာကို ဖော်ရွေတဲ့ message နဲ့ ကိုင်တွယ်ထားပါတယ်။' } },
  { id: 'c-test-debug', stageId: 'testing', text: { en: 'When something broke, I read the error and fixed one thing at a time.', my: 'တစ်ခုခု ပျက်သွားတဲ့အခါ error ကို ဖတ်ပြီး တစ်ကြိမ်မှာ တစ်ခုတည်း ပြင်ခဲ့ပါတယ်။' } },
  // Stage 5
  { id: 'c-deploy-readme', stageId: 'deployment', text: { en: 'I wrote a short README (what it does, how to run).', my: 'README တိုလေး ရေးထားပါတယ် (ဘာလုပ်လဲ၊ ဘယ်လို run လဲ)။' } },
  { id: 'c-deploy-build', stageId: 'deployment', text: { en: 'I ran the build successfully with no errors.', my: 'Build ကို error မရှိဘဲ အောင်မြင်စွာ run နိုင်ခဲ့ပါတယ်။' } },
  { id: 'c-deploy-share', stageId: 'deployment', text: { en: 'I deployed or prepared to deploy my project to a public URL.', my: 'Project ကို public URL တစ်ခုမှာ deploy လုပ်ပြီးပါပြီ (သို့မဟုတ် deploy လုပ်ဖို့ ပြင်ဆင်ပြီးပါပြီ)။' } },
  { id: 'c-deploy-reflect', stageId: 'deployment', text: { en: 'I reflected on what I learned and picked one next improvement.', my: 'ဘာတွေသင်ယူခဲ့လဲ ပြန်သုံးသပ်ပြီး နောက်တိုးတက်မှုတစ်ခုကို ရွေးထားပြီးပါပြီ။' } },
]
