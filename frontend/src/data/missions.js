export const missions = [
  {
    id: 'viral-screenshot', number: '01', category: 'ONLINE KINDNESS', duration: '6 min',
    title: 'The Viral Screenshot', subtitle: 'One tap can change someone’s day.',
    description: 'A private moment becomes the group chat’s biggest topic. What happens next is up to you.',
    accent: 'violet', icon: 'message', art: 'chat',
    learning: 'Digital empathy means remembering that real people are behind every screen. Before sharing, pause and consider how the person in the picture or message might feel.',
    scenes: [
      { eyebrow: 'MONDAY · 8:42 PM', title: 'A message starts spreading', body: 'You’re catching up in your class group chat when a screenshot appears. It shows an awkward message from your classmate, Sam. A few people add laughing reactions. Then someone writes: “Send this everywhere!”', visual: 'chat', character: 'Your class group chat', bubbles: [{name:'Mia',text:'OMG look at this 😭'},{name:'Jay',text:'Someone send it to the other group'},{name:'Aarav',text:'This is getting out of hand…'}] },
      { eyebrow: 'YOUR TURN', title: 'The chat is waiting', body: 'You can see the message is spreading. Sam is also in this group. What would you do?', visual: 'phone', choices: [
        { id:'forward', label:'Forward it to another group', hint:'It might get more laughs…', outcome:'The screenshot spreads to more people. Sam finds out and feels embarrassed and betrayed. The joke keeps growing, even though nobody checked whether Sam was okay.', impact:'A private moment can travel much further than you expect.', tone:'warn' },
        { id:'ignore', label:'Stay quiet and scroll on', hint:'Maybe it will disappear.', outcome:'The conversation continues. Nobody challenges the sharing, so others assume it is fine. Sam is left feeling alone in a group full of classmates.', impact:'Silence can sometimes make harmful behaviour feel normal.', tone:'neutral' },
        { id:'speak-up', label:'Ask everyone to stop sharing it', hint:'Set a respectful boundary.', outcome:'You write, “Let’s not spread this. It could really embarrass Sam.” A couple of people stop forwarding it. The chat changes direction.', impact:'A calm message can help change the tone of a group.', tone:'good' },
        { id:'check-in', label:'Privately check if Sam is okay', hint:'Offer support without making a scene.', outcome:'You message Sam privately: “Hey, I saw what was shared. That wasn’t cool. Are you okay?” Sam says they appreciate you checking in.', impact:'Small acts of support can help someone feel less alone.', tone:'good' }
      ] },
      { eyebrow: 'A DIFFERENT PERSPECTIVE', title: 'Pause and look again', body: 'Imagine the screenshot was about you. What might you want your classmates to understand?', visual: 'reflection', prompt: 'What could be going through Sam’s mind right now?' }
    ],
    quiz: { question:'Which action shows digital empathy in this situation?', options:['Forwarding the screenshot with a funny caption','Thinking about Sam’s feelings and not spreading the screenshot','Watching silently while others share it'], answer:1, explanation:'Digital empathy means considering the feelings and privacy of others before acting. You can also support someone privately or calmly ask others to stop.' }
  },
  {
    id: 'truth-or-trap', number: '02', category: 'THINK BEFORE YOU SHARE', duration: '5 min',
    title: 'Truth or Trap?', subtitle: 'Not everything online deserves a repost.',
    description: 'A surprising claim is spreading fast. Can you spot what needs a second look?', accent:'cyan', icon:'search', art:'news',
    learning:'Misinformation can spread when people share posts without checking them. Look for the original source, date, evidence and confirmation from reliable sources before passing a claim along.',
    scenes:[
      {eyebrow:'TUESDAY · 4:15 PM',title:'A surprising alert appears',body:'A post pops up in your class community: “School will be closed for a whole week starting tomorrow!” It has lots of shares, but no link to an official announcement.',visual:'news',character:'A post in your feed',bubbles:[{name:'Post',text:'URGENT! School closed for 7 days. Share now!'},{name:'Riya',text:'Is this actually true?'},{name:'Dev',text:'Everyone is forwarding it!'}]},
      {eyebrow:'YOUR TURN',title:'Share or check?',body:'The post looks urgent, but you cannot see where the information came from. What’s your next move?',visual:'phone',choices:[
        {id:'share',label:'Share it quickly so everyone knows',hint:'Better safe than sorry?',outcome:'The post spreads. Some students make plans based on it, but the information turns out to be unconfirmed.',impact:'Urgency can make a claim feel true even when it has no evidence.',tone:'warn'},
        {id:'source',label:'Look for an official school update',hint:'Find the original source.',outcome:'You check the school’s official communication channel. There is no closure announcement, so you avoid spreading an unverified claim.',impact:'Checking the source is a strong first step.',tone:'good'},
        {id:'ask',label:'Ask who posted it and where it came from',hint:'A little curiosity helps.',outcome:'Nobody can identify the original source. You suggest waiting for confirmation before sharing it.',impact:'Asking for evidence helps slow misinformation.',tone:'good'}
      ]},
      {eyebrow:'A QUICK FACT CHECK',title:'Three clues to investigate',body:'Before sharing a surprising claim, check who published it, when it was published and what evidence supports it.',visual:'reflection',prompt:'Which clue would you check first, and why?'}
    ],
    quiz:{question:'What is the best first step when you see a surprising online claim?',options:['Share it because many people have shared it','Check the original source and look for reliable confirmation','Trust it if the post uses urgent words'],answer:1,explanation:'Popularity and urgent language do not prove a claim is true. Checking the original source and reliable confirmation helps prevent misinformation from spreading.'}
  },
  {
    id: 'invisible-friend', number: '03', category: 'KINDNESS & INCLUSION', duration: '6 min',
    title: 'The Invisible Friend', subtitle: 'A small invitation can make a big difference.',
    description: 'A new classmate is being left out of an online plan. Will anyone notice?', accent:'orange', icon:'heart', art:'friends',
    learning:'Inclusion means helping people feel welcome and respected. Online groups can make exclusion feel especially visible, so thoughtful invitations and kind check-ins matter.',
    scenes:[
      {eyebrow:'FRIDAY · 6:30 PM',title:'A plan without everyone',body:'Your classmates are planning a weekend game night in a group chat. You notice that Noor, who recently joined your class, has not been added. Someone says, “It’s probably fine. Noor doesn’t know anyone yet.”',visual:'friends',character:'Your weekend plan',bubbles:[{name:'Mia',text:'Game night at my place!'},{name:'Jay',text:'I added everyone… I think?'},{name:'Aarav',text:'Noor isn’t in this chat.'}]},
      {eyebrow:'YOUR TURN',title:'Make room for someone',body:'You notice Noor is being left out. How could you respond?',visual:'phone',choices:[
        {id:'ignore',label:'Leave the plan as it is',hint:'It’s not your responsibility.',outcome:'The plan goes ahead. Noor later sees photos and realises everyone was invited except them.',impact:'Being left out can feel hurtful, even when nobody intended it.',tone:'neutral'},
        {id:'invite',label:'Suggest inviting Noor too',hint:'There is room for one more.',outcome:'You ask the group if Noor can join. Everyone agrees, and someone sends a friendly invitation.',impact:'A simple invitation can help someone feel they belong.',tone:'good'},
        {id:'private',label:'Message Noor and ask what they would enjoy',hint:'Start with a kind check-in.',outcome:'You ask Noor if they would like to join and what games they enjoy. They feel included in the plan.',impact:'Listening helps people feel seen and respected.',tone:'good'}
      ]},
      {eyebrow:'SEE IT FROM THEIR SIDE',title:'Imagine being new',body:'Starting somewhere new can feel exciting and a little uncertain. A friendly invitation can make the first step easier.',visual:'reflection',prompt:'What is one small thing a group can do to help a new person feel welcome?'}
    ],
    quiz:{question:'What is one thoughtful way to make an online group more inclusive?',options:['Assume the new person does not want to join','Invite them and make space for their interests','Wait for them to ask first'],answer:1,explanation:'A friendly invitation can help someone feel welcome. Inclusion is about noticing who may be left out and making a respectful effort to include them.'}
  }
]
