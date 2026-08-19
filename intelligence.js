export const OPPORTUNITY_AREAS = {
  independent_coach: [
    ["coach-customers","Customers & retention"],
    ["coach-hours","Coaching hours & capacity"],
    ["coach-pricing","Pricing & income"],
    ["coach-groups","Programme mix & group coaching"]
  ],
  head_coach: [
    ["head-programme","Programme performance"],
    ["head-retention","Customers & retention"],
    ["head-team","Coaching team & delivery"],
    ["head-capacity","Revenue & capacity"]
  ],
  business_owner: [
    ["owner-revenue","Revenue & utilisation"],
    ["owner-retention","Customers & retention"],
    ["owner-team","Staffing & owner dependency"],
    ["owner-sites","Venue / site performance"]
  ],
  committee: [
    ["committee-membership","Membership & participation"],
    ["committee-facility","Facilities & utilisation"],
    ["committee-coaching","Coaching provision"],
    ["committee-priority","Club priorities & governance"]
  ]
};

export const REVIEW_FRAMEWORKS = {
  independent_coach: {
    "Customers & retention":["Customer consistency","Repeat bookings","Enquiry conversion","Reasons customers stop"],
    "Pricing & income":["Hourly value","Private/group mix","Discounting","Income stability"],
    "Weekly capacity":["Available hours","Used hours","Peak/off-peak gaps","Admin pressure"],
    "Programme mix":["Private lessons","Groups","Camps/events","Scalable formats"]
  },
  head_coach: {
    "Programme performance":["Fill levels","Player progression","Timetable balance","Session quality"],
    "Customers & retention":["Renewal","Drop-off","Communication","Progression"],
    "Coaching team":["Coach deployment","Reliability","Quality","Leadership load"],
    "Revenue & capacity":["Court hours","Coach hours","Programme value","Unused periods"]
  },
  business_owner: {
    "Revenue & utilisation":["Revenue","Margin context","Court/service utilisation","Unused capacity"],
    "Customers & retention":["Customer value","Repeat use","Acquisition","Drop-off"],
    "Staffing & operations":["Owner dependency","Labour deployment","Process gaps","Service risk"],
    "Commercial performance":["Pricing","Offer mix","Venue performance","Growth priorities"]
  },
  committee: {
    "Membership & participation":["Member movement","Participation","Retention","Member experience"],
    "Facilities & utilisation":["Peak demand","Off-peak use","Access pressure","Investment need"],
    "Coaching provision":["Programme reach","Quality","Coach availability","Member pathways"],
    "Club direction":["Competing priorities","Evidence","Ownership","Decision deadlines"]
  }
};

const complexityPatterns = [
  /safeguard/i,/legal/i,/disciplin/i,/complaint/i,/harass/i,/bully/i,/violence/i,
  /dismiss/i,/employment/i,/contract/i,/injur/i,/medical/i,/insurance/i,/fraud/i,
  /large investment/i,/capital/i,/lease/i,/planning/i,/governance dispute/i
];

export function requiresExpertJudgement(text=""){
  return complexityPatterns.some(rx => rx.test(text));
}

export function classifySolve({problem="",desired="",context="",constraints="",timing=""}, role){
  const all=[problem,desired,context,constraints,timing].join(" ");
  if(requiresExpertJudgement(all)){
    return {
      band:"red",
      label:"Ready for Expert Review",
      title:"This needs expert judgement",
      why:"The situation has people, legal, safeguarding, financial or structural consequences that should not be reduced to an automated business recommendation.",
      next:"Request Expert Review. Your case will carry across everything you have already entered.",
      measure:"The right success measure should be agreed once the intervention is clear."
    };
  }
  if(problem.length < 25 || desired.length < 12 || context.length < 8){
    return {
      band:"amber",
      label:"Expert Review",
      title:"A stronger answer needs more context",
      why:"The direction is clear, but there is not enough evidence to justify a confident business recommendation yet.",
      next:"Add the missing context or request Expert Review if the situation is time-sensitive.",
      measure:"Define the outcome you want to measure before acting."
    };
  }
  const roleFocus = {
    independent_coach:"customer demand, time use and income",
    head_coach:"programme performance, people and capacity",
    business_owner:"commercial performance, utilisation and operating leverage",
    committee:"membership, participation, facilities and governance"
  }[role] || "business performance";
  return {
    band:"green",
    label:"Clear next move",
    title:"Start with one controlled intervention",
    why:`You have described a defined gap with enough context to take a first business step. For your role, the strongest lens is ${roleFocus}.`,
    next:"Choose one action that directly addresses the gap, set a short review point, and avoid changing several variables at once.",
    measure:"Track one observable measure tied to the desired outcome before deciding whether the action worked."
  };
}

export function classifyOpportunity(data, role, areaLabel){
  const combined=[data.current,data.desired,data.gap,data.timing,data.constraints,areaLabel].join(" ");
  if(requiresExpertJudgement(combined) || /owner dependency|venue|facility|governance/i.test(areaLabel)){
    return {
      band:"red",
      label:"Ready for Expert Review",
      title:"This opportunity needs a more deliberate commercial decision",
      why:"The opportunity affects structure, people, facilities or material commercial risk, so a generic growth recommendation would be too weak.",
      next:"Use the opportunity summary as the Expert Review brief.",
      measure:"Agree the commercial and operational measures before implementation."
    };
  }
  if(!data.current || !data.desired || !data.gap){
    return {
      band:"amber",
      label:"More evidence needed",
      title:"Define the gap before deciding what to do",
      why:"A growth idea is not yet an opportunity until the current position, desired position and gap are explicit.",
      next:"Tighten the current and desired position before choosing an action.",
      measure:"Use the gap itself as the first measure."
    };
  }
  return {
    band:"green",
    label:"Opportunity defined",
    title:"The opportunity is clear enough to test",
    why:"You have defined where you are, where you want to get to, the gap and the timing.",
    next:"Choose one action that can realistically move the gap and review the result before adding more activity.",
    measure:"Measure movement in the stated gap over the chosen timescale."
  };
}

export function reviewAssessment({area,strength,concern,evidence,priority}, role){
  const text=[area,strength,concern,evidence,priority].join(" ");
  if(requiresExpertJudgement(text) || /facility|governance|owner dependency/i.test(area)){
    return {
      band:"red", label:"Ready for Expert Review",
      title:"This area needs judgement, not a generic score",
      why:"The issue involves trade-offs that depend on context, consequences and stakeholder impact.",
      next:"Use the review summary as the case brief and agree the right measures before acting."
    };
  }
  if(!evidence || evidence.trim().length < 8){
    return {
      band:"amber", label:"Evidence gap",
      title:"You know the concern, but the evidence is still light",
      why:"Before changing the business, establish one or two numbers or observations that show the scale of the issue.",
      next:"Collect the minimum evidence needed to confirm whether this is genuinely the priority."
    };
  }
  return {
    band:"green", label:"Priority identified",
    title:"This is defined well enough to move forward",
    why:"You have a clear concern, supporting evidence and a view of what better should look like.",
    next:"Turn the priority into one action and one measure rather than a broad improvement project."
  };
}

export function opportunityQuestions(areaLabel){
  return [
    ["current","What is happening now in this area?"],
    ["desired","What would you most like to improve?"],
    ["gap","What is the gap between the current and desired position?"],
    ["timing","Is there a deadline, target or timescale that matters?"],
    ["constraints","What have you tried already, or what could limit progress?"]
  ];
}
