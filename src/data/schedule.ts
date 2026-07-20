export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  description: string;
}

export interface ScheduleDay {
  id: string;
  label: string;
  date: string;
  items: ScheduleItem[];
}

export const scheduleDays: ScheduleDay[] = [
  {
    id: 'day1-morning',
    label: 'Day 1 Morning',
    date: 'Oct 16',
    items: [
      {
        id: 'reg',
        title: 'Welcome & Registration',
        time: '8:30 AM',
        description:
          'Our volunteers will be at the registration desk to assist you. There will be separate counters for participating cities. Your registration packet will include the Sharadiya magazine, name tags, food coupon, etc.',
      },
      {
        id: 'puja',
        title: 'Puja',
        time: '9:00 – 11:30 AM',
        description:
          'The puja will be conducted by our very own Daytonian, Prof. Monish R. Chatterjee and Dr. Sabyasachi Ganguli.',
      },
      {
        id: 'babysitting',
        title: 'Babysitting',
        time: '10:00 AM – 7:00 PM',
        description:
          'Babysitting is available from 10 AM to 7 PM Saturday only. Room number and contact information will be provided at the registration desk.',
      },
      {
        id: 'magic',
        title: "Kid's Magic Show",
        time: '11:00 AM – 12:00 PM',
        description: "Kid's Magic Show will be performed by Ron Remy from Remy and Friends.",
      },
      {
        id: 'pushpanjali',
        title: 'Pushpanjali',
        time: '11:30 AM – 12:30 PM',
        description:
          'The Pushpanjali (prayer and flower offering to Goddess Durga) will be held after the morning puja.',
      },
      {
        id: 'prasad',
        title: 'Prasad',
        time: '12:00 – 1:00 PM',
        description: 'After the puja, volunteers will share Prasad (god blessed food).',
      },
      {
        id: 'kids-lunch',
        title: "Kid's Lunch",
        time: '12:00 – 2:00 PM',
        description:
          "The puja committee will arrange special food for kids. Please mention your children's age in the registration.",
      },
      {
        id: 'lunch',
        title: 'Lunch',
        time: '12:30 – 2:00 PM',
        description:
          "First day's lunch will include vegetarian food — hot Kichuri and other vegetarian dishes.",
      },
    ],
  },
  {
    id: 'day1-afternoon',
    label: 'Day 1 Evening',
    date: 'Oct 16',
    items: [
      {
        id: 'cultural',
        title: 'Cultural Program',
        time: '2:30 – 6:00 PM',
        description:
          'The talented young and adults of the Tri-State area aim to enthrall you with their performances.',
      },
      {
        id: 'snacks',
        title: 'Snacks',
        time: '4:00 – 5:00 PM',
        description: 'Refreshing tea with delightful snacks.',
      },
      {
        id: 'arati',
        title: 'Evening Arati',
        time: '6:15 – 7:00 PM',
        description: 'Evening puja and arati with drum beats.',
      },
      {
        id: 'dhunuchi',
        title: 'Dhunuchi Dance',
        time: '7:00 – 8:00 PM',
        description:
          'Friendly Dhunuchi Naach and Shankha competitions among participating cities.',
      },
      {
        id: 'dinner',
        title: 'Dinner',
        time: '8:00 – 9:30 PM',
        description:
          "Finest Bengali cuisine including everyone's favorite goat curry. Vegetarian option available.",
      },
      {
        id: 'evening-cultural',
        title: 'Evening Cultural Program',
        time: '9:30 – 11:30 PM',
        description: 'Main Cultural Program featuring headline artists.',
      },
    ],
  },
  {
    id: 'day2',
    label: 'Day 2',
    date: 'Oct 17–18',
    items: [
      {
        id: 'breakfast',
        title: 'Breakfast',
        time: '8:30 – 10:00 AM',
        description: 'Day 2 will start with morning breakfast.',
      },
      {
        id: 'puja2',
        title: 'Puja',
        time: '11:30 AM – 12:30 PM',
        description: 'Nabami and Dashami puja will be held in the morning.',
      },
      {
        id: 'pushpanjali2',
        title: 'Pushpanjali & Prasad',
        time: '12:00 – 1:00 PM',
        description: 'Nabami Pushpanjali will be conducted and Prasad will be shared.',
      },
      {
        id: 'shankha',
        title: 'Shankha Competition',
        time: '12:00 – 1:00 PM',
        description: 'Who can blow the conch-shell longest?',
      },
      {
        id: 'debi',
        title: 'Debi Baran',
        time: '12:00 – 1:00 PM',
        description: 'Bid farewell to the Mother Goddess for this year.',
      },
      {
        id: 'gbm',
        title: 'General Body Meeting',
        time: '12:00 – 1:00 PM',
        description: 'TSDP committee members from different cities meet to plan next year.',
      },
      {
        id: 'lunch2',
        title: 'Lunch',
        time: '12:30 – 2:00 PM',
        description: 'Day 2 Lunch.',
      },
      {
        id: 'cultural2',
        title: 'Cultural Program',
        time: '2:00 – 5:00 PM',
        description: 'Puja ends with the second day Cultural Program.',
      },
    ],
  },
];
