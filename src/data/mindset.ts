import type { LocalizedString } from '../types/content'

export interface MindsetItem {
  id: string
  icon: 'Sprout' | 'Search' | 'Hammer' | 'Heart' | 'Puzzle' | 'Compass'
  title: LocalizedString
  description: LocalizedString
}

export const mindsetItems: MindsetItem[] = [
  {
    id: 'start-small',
    icon: 'Sprout',
    title: { en: 'Start small', my: 'သေးသေးလေး စတင်ပါ' },
    description: {
      en: 'A tiny finished project teaches you more than a big unfinished one.',
      my: 'မပြီးသေးတဲ့ project ကြီးတစ်ခုထက် ပြီးသွားတဲ့ project သေးသေးလေးက သင့်ကို ပိုသင်ပေးပါတယ်။',
    },
  },
  {
    id: 'ask-why',
    icon: 'Search',
    title: { en: 'Ask "why"', my: '"ဘာကြောင့်" လို့ မေးပါ' },
    description: {
      en: 'Understanding why you write code makes you independent, not just a copier.',
      my: 'Code ဘာကြောင့်ရေးရလဲ နားလည်ခြင်းက သင့်ကို ကူးသူတစ်ယောက်မဟုတ်ဘဲ ကိုယ်တိုင်တွေးနိုင်သူ ဖြစ်စေပါတယ်။',
    },
  },
  {
    id: 'build-then-improve',
    icon: 'Hammer',
    title: { en: 'Build, then improve', my: 'အရင်တည်ဆောက်၊ ပြီးမှ တိုးတက်အောင်လုပ်' },
    description: {
      en: 'Make it work first. Make it pretty and perfect later.',
      my: 'အရင် အလုပ်လုပ်အောင် လုပ်ပါ။ လှအောင်၊ ပြည့်စုံအောင်ကို နောက်မှလုပ်ပါ။',
    },
  },
  {
    id: 'errors-are-normal',
    icon: 'Heart',
    title: { en: 'Errors are normal', my: 'Error တွေက ပုံမှန်ပါ' },
    description: {
      en: 'Every developer sees errors. They are clues, not judgments.',
      my: 'Developer တိုင်း error တွေ ကြုံရပါတယ်။ ဒါတွေက သဲလွန်စတွေပါ၊ အပြစ်တင်ချက်တွေ မဟုတ်ပါဘူး။',
    },
  },
  {
    id: 'break-it-down',
    icon: 'Puzzle',
    title: { en: 'Break it down', my: 'အပိုင်းများ ခွဲလိုက်ပါ' },
    description: {
      en: 'Big problems become easy when you solve one small piece at a time.',
      my: 'တစ်ကြိမ်မှာ အပိုင်းသေးတစ်ခုစီ ဖြေရှင်းရင် ပြဿနာကြီးတွေက လွယ်ကူသွားပါတယ်။',
    },
  },
  {
    id: 'keep-going',
    icon: 'Compass',
    title: { en: 'Keep going', my: 'ဆက်လက်ရှေ့ဆက်ပါ' },
    description: {
      en: 'Progress is not always fast, but every step counts. You can do this.',
      my: 'တိုးတက်မှုက အမြဲမြန်မနေပါဘူး၊ ဒါပေမယ့် ခြေလှမ်းတိုင်းက အရေးကြီးပါတယ်။ သင် လုပ်နိုင်ပါတယ်။',
    },
  },
]
