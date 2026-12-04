
export const levels = [
  {
    id: 1,
    title: 'The First Impression',
    subtitle: 'A new student. One small choice can make them feel welcome.',
    topic: 'KINDNESS & INCLUSION',
    difficulty: 'STARTER',
    duration: '3–5 MIN',
    badge: 'Kindness Starter',
    xp: 100,
    objective: 'Notice when someone may feel left out and choose a respectful way to include them.',
    scenes: [
      {
        type: 'comic',
        eyebrow: 'THE STORY',
        title: 'A new face in class',
        narration: 'It is Rohan’s first week at a new school. At lunch, he joins the class group chat, hoping to get to know everyone.',
        art: 'school',
        panels: [
          { speaker: 'Rohan', text: 'Hey everyone! I’m new to the class. Happy to be here :)', side: 'left' },
          { speaker: 'Mia', text: 'Hey! Welcome, Rohan!', side: 'right' },
          { speaker: 'Jay', text: 'He seems kind of awkward 😂', side: 'left' },
          { speaker: 'Rohan', text: '…', side: 'right' }
        ],
        learning: 'Rohan has gone quiet. Sometimes a small message can make someone feel included.'
      },
      {
        type: 'decision',
        eyebrow: 'YOUR TURN',
        title: 'What would you do?',
        narration: 'You are in the group chat. You notice Rohan has stopped replying after Jay’s comment.',
        art: 'chat',
        question: 'What is the kindest next step?',
        choices: [
          {
            id: 'include',
            label: 'Welcome Rohan and ask about his interests',
            hint: 'Make space for him in the conversation.',
            quality: 3,
            feedback: 'You helped make the group feel more welcoming. A simple invitation can make it easier for someone new to join in.',
            impact: 'Inclusion often starts with a small, genuine gesture.'
          },
          {
            id: 'private',
            label: 'Send Rohan a kind private message',
            hint: 'Check in without putting him on the spot.',
            quality: 3,
            feedback: 'A private check-in can help someone feel noticed and supported.',
            impact: 'Support can be public or private; listening matters.'
          },
          {
            id: 'join',
            label: 'Join in with the joke',
            hint: 'Get a laugh from the group.',
            quality: 0,
            feedback: 'A joke can feel harmless to the people posting it, but it may make the person being discussed feel unwelcome.',
            impact: 'Pause and consider how the message might land.'
          }
        ]
      },
      {
        type: 'challenge',
        eyebrow: 'MINI MISSION',
        title: 'Make the next move count',
        narration: 'The next day, your class is forming teams for a project. Rohan is standing nearby.',
        art: 'friends',
        question: 'Which message would help Rohan feel included?',
        options: [
          '“You can watch us if you want.”',
          '“Rohan, want to join our team? What would you like to work on?”',
          'Say nothing and wait for someone else to ask.'
        ],
        answer: 1,
        explanation: 'You made room for Rohan and gave him a chance to contribute. Inclusion means making space for his voice.'
      }
    ]
  },
  {
    id: 2,
    title: 'Behind the Screen',
    subtitle: 'A screenshot starts spreading. What happens next is up to you.',
    topic: 'CYBERBULLYING & SUPPORT',
    difficulty: 'GROWING',
    duration: '4–6 MIN',
    badge: 'Thoughtful Responder',
    xp: 120,
    objective: 'Recognise how sharing private or embarrassing content can hurt someone, and practise safe ways to support them.',
    scenes: [
      {
        type: 'comic',
        eyebrow: 'THE STORY',
        title: 'A screenshot appears',
        narration: 'You are catching up in the class group chat when a screenshot appears. It shows an awkward message from your classmate Sam. A few people add laughing reactions.',
        art: 'chat',
        panels: [
          { speaker: 'Mia', text: 'OMG look at this 😭', side: 'left' },
          { speaker: 'Jay', text: 'Send it to the other group!', side: 'left' },
          { speaker: 'Aarav', text: 'This is getting out of hand…', side: 'right' }
        ],
        learning: 'A screenshot can travel beyond the people who were meant to see the original message.'
      },
      {
        type: 'decision',
        eyebrow: 'YOUR TURN',
        title: 'The chat is waiting',
        narration: 'Sam is also in this group. The screenshot is spreading, and someone asks you to forward it.',
        art: 'chat',
        question: 'What would you do?',
        choices: [
          {
            id: 'stop',
            label: 'Ask everyone to stop sharing it',
            hint: 'Set a calm, respectful boundary.',
            quality: 3,
            feedback: 'You helped slow the spread and reminded the group that a real person is affected.',
            impact: 'A calm message can change the tone of a group.'
          },
          {
            id: 'check',
            label: 'Privately check whether Sam is okay',
            hint: 'Offer support without making a scene.',
            quality: 3,
            feedback: 'A private check-in can help Sam feel less alone.',
            impact: 'Support does not need to be public to matter.'
          },
          {
            id: 'adult',
            label: 'Save evidence and tell a trusted adult',
            hint: 'Get help if the sharing continues.',
            quality: 3,
            feedback: 'Preserving evidence and involving a trusted adult can be a safe way to respond when hurtful sharing continues.',
            impact: 'You do not need to solve persistent bullying alone.'
          },
          {
            id: 'watch',
            label: 'Stay quiet and keep scrolling',
            hint: 'Maybe it will disappear.',
            quality: 1,
            feedback: 'Silence can sometimes make harmful behaviour feel normal.',
            impact: 'Consider one safe way to support the person affected.'
          },
          {
            id: 'forward',
            label: 'Forward it to another group',
            hint: 'It might get more laughs.',
            quality: 0,
            feedback: 'Forwarding spreads the embarrassment to more people and takes away Sam’s control over the screenshot.',
            impact: 'Pause before sharing someone else’s private moment.'
          }
        ]
      },
      {
        type: 'challenge',
        eyebrow: 'MINI MISSION',
        title: 'Be an upstander',
        narration: 'A classmate says, “It is only a joke. Why are you taking it seriously?”',
        art: 'chat',
        question: 'What is a calm and helpful reply?',
        options: [
          '“Let’s not share it. Sam deserves privacy.”',
          '“I will share something embarrassing about you too.”',
          '“It is fine as long as Sam does not see it.”'
        ],
        answer: 0,
        explanation: 'A respectful boundary protects privacy without escalating the situation.'
      }
    ]
  },
  {
    id: 3,
    title: 'Truth or Trap?',
    subtitle: 'A surprising post is going viral. Can you check before you share?',
    topic: 'MISINFORMATION & THINKING',
    difficulty: 'CURIOUS THINKER',
    duration: '4–6 MIN',
    badge: 'Truth Detective',
    xp: 130,
    objective: 'Pause before sharing surprising claims and check their source, date and supporting evidence.',
    scenes: [
      {
        type: 'comic',
        eyebrow: 'THE STORY',
        title: 'A surprising alert',
        narration: 'A post appears in your class community: “School will be closed for a whole week starting tomorrow!” It has lots of shares, but no link to an official announcement.',
        art: 'news',
        panels: [
          { speaker: 'Viral post', text: 'URGENT! School closed for 7 days. Share now!', side: 'left' },
          { speaker: 'Riya', text: 'Is this actually true?', side: 'right' },
          { speaker: 'Dev', text: 'Everyone is forwarding it!', side: 'left' }
        ],
        learning: 'A popular post is not automatically a reliable post.'
      },
      {
        type: 'decision',
        eyebrow: 'YOUR TURN',
        title: 'The message is spreading',
        narration: 'The post looks urgent, but you cannot see where the information came from. Your friends are waiting for you to forward it.',
        art: 'news',
        question: 'What is your next move?',
        choices: [
          {
            id: 'official',
            label: 'Look for an official school update',
            hint: 'Find the original source.',
            quality: 3,
            feedback: 'Checking an official source helps you confirm whether the announcement is real.',
            impact: 'Reliable information starts with a trustworthy source.'
          },
          {
            id: 'ask',
            label: 'Ask who posted it and where it came from',
            hint: 'A little curiosity helps.',
            quality: 3,
            feedback: 'Asking for the original source is a useful way to slow down an unverified claim.',
            impact: 'It is okay to wait before sharing.'
          },
          {
            id: 'date',
            label: 'Check the date and context of the post',
            hint: 'Old information can look new.',
            quality: 3,
            feedback: 'Checking dates helps you avoid sharing old or unrelated information as if it were current.',
            impact: 'Context matters as much as the headline.'
          },
          {
            id: 'share',
            label: 'Share it quickly so everyone knows',
            hint: 'Better safe than sorry?',
            quality: 0,
            feedback: 'Sharing first can spread confusion if the claim is false or outdated.',
            impact: 'Urgency is not evidence.'
          }
        ]
      },
      {
        type: 'challenge',
        eyebrow: 'MINI MISSION',
        title: 'Pause before posting',
        narration: 'A friend sends a shocking health tip from an unknown account and says, “Forward this to everyone!”',
        art: 'news',
        question: 'What should you do before sharing?',
        options: [
          'Forward it because it could help',
          'Check reliable sources and ask a trusted adult if unsure',
          'Trust it because your friend sent it'
        ],
        answer: 1,
        explanation: 'Check important claims with reliable sources before sharing. A friend forwarding something does not prove it is accurate.'
      }
    ]
  },
  {
    id: 4,
    title: 'Your Digital Shadow',
    subtitle: 'The things you post can travel further than you expect.',
    topic: 'PRIVACY & DIGITAL FOOTPRINTS',
    difficulty: 'BIG PICTURE',
    duration: '4–6 MIN',
    badge: 'Digital Guardian',
    xp: 140,
    objective: 'Protect personal information and think about the future audience of anything shared online.',
    scenes: [
      {
        type: 'comic',
        eyebrow: 'THE STORY',
        title: 'A fun day, one quick post',
        narration: 'Your class has a fun day at the park. A friend takes a group photo. In the background, a school ID card and a house number are visible.',
        art: 'friends',
        panels: [
          { speaker: 'Mia', text: 'This photo is so good!', side: 'left' },
          { speaker: 'Jay', text: 'Post it publicly!', side: 'left' },
          { speaker: 'You', text: 'Wait… what can people see in the background?', side: 'right' }
        ],
        learning: 'Photos can reveal details we did not mean to share.'
      },
      {
        type: 'decision',
        eyebrow: 'YOUR TURN',
        title: 'Look a little closer',
        narration: 'You are about to upload the photo. It includes faces, a school ID card and a visible house number.',
        art: 'reflect',
        question: 'What is the safest next step?',
        choices: [
          {
            id: 'edit',
            label: 'Crop or blur identifying details and check with friends',
            hint: 'Protect privacy and ask permission.',
            quality: 3,
            feedback: 'Removing identifying details and checking with people in the photo helps protect everyone’s privacy.',
            impact: 'A quick check before posting can prevent unwanted sharing.'
          },
          {
            id: 'private',
            label: 'Share only with a small trusted group after asking',
            hint: 'Think about the audience.',
            quality: 3,
            feedback: 'A smaller audience can reduce exposure, and asking permission respects the people pictured.',
            impact: 'Privacy includes deciding who gets to see a post.'
          },
          {
            id: 'wait',
            label: 'Wait and ask a trusted adult if unsure',
            hint: 'There is no rush to post.',
            quality: 2,
            feedback: 'Waiting is a sensible choice when you are unsure what information a photo reveals.',
            impact: 'You can always post later after checking.'
          },
          {
            id: 'public',
            label: 'Post it publicly without checking',
            hint: 'Everyone can see the fun moment.',
            quality: 0,
            feedback: 'The image may reveal personal details to people you do not know.',
            impact: 'Once shared, content can be copied or saved.'
          }
        ]
      },
      {
        type: 'challenge',
        eyebrow: 'MINI MISSION',
        title: 'Your digital footprint',
        narration: 'A new app asks for your full name, school, home address and location access before you can play.',
        art: 'reflect',
        question: 'What is the best response?',
        options: [
          'Share everything so the app works',
          'Pause, avoid sharing unnecessary details and ask a trusted adult',
          'Use a friend’s details instead'
        ],
        answer: 1,
        explanation: 'Only share information that is genuinely needed, and ask a trusted adult before giving an app sensitive details.'
      }
    ]
  }
];
