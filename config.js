export const BUILD = "TG2 MIGRATION 007 HOME EXPERIENCE REFINEMENT";

export const ROLES = {
  independent_coach: {
    id: "independent_coach",
    label: "Independent Coach",
    image: "coach.jpg",
    homeIntro: "Build a stronger coaching business with clearer priorities, better use of your time and more control over growth.",
    reviewAreas: ["Customers & retention", "Pricing & income", "Weekly capacity", "Programme mix"],
    numberLabels: { primary: "Weekly coaching hours", secondary: "Average hourly revenue", capacity: "Available coaching hours" }
  },
  head_coach: {
    id: "head_coach",
    label: "Head Coach / Director of Tennis",
    image: "head-coach.jpg",
    homeIntro: "Improve programme performance, team effectiveness, customer retention and the commercial strength of your tennis operation.",
    reviewAreas: ["Programme performance", "Customers & retention", "Coaching team", "Revenue & capacity"],
    numberLabels: { primary: "Programme hours", secondary: "Average revenue per programme hour", capacity: "Available programme hours" }
  },
  business_owner: {
    id: "business_owner",
    label: "Business Owner / Operator",
    image: "owner.jpg",
    homeIntro: "Understand where the business is performing, where value is being lost and where the strongest commercial opportunities sit.",
    reviewAreas: ["Revenue & utilisation", "Customers & retention", "Staffing & operations", "Commercial performance"],
    numberLabels: { primary: "Used court / service hours", secondary: "Average revenue per used hour", capacity: "Available capacity hours" }
  },
  committee: {
    id: "committee",
    label: "Chair / Committee Member",
    image: "committee.jpg",
    homeIntro: "Make better club decisions around membership, participation, facilities, coaching provision and long-term sustainability.",
    reviewAreas: ["Membership & participation", "Facilities & utilisation", "Coaching provision", "Club direction"],
    numberLabels: { primary: "Active participation hours", secondary: "Average income per active hour", capacity: "Available court hours" }
  }
};

export const NAV_ITEMS = [
  ["home","Home"],
  ["solve","Solve a Problem"],
  ["opportunities","Find Opportunities"],
  ["review","Review My Business"],
  ["numbers","Understand My Numbers"],
  ["profile","Business Profile"]
];

export const HELP_QUESTIONS = [
  {
    id: "need",
    title: "What do you need most right now?",
    options: [
      ["fix","I have a specific problem I need to solve"],
      ["grow","I want to find ways to improve or grow"],
      ["review","I need a wider view of how things are going"],
      ["numbers","I need to understand what my numbers are telling me"]
    ]
  },
  {
    id: "area",
    title: "Which area matters most?"
  },
  {
    id: "timing",
    title: "When do you want to make progress?",
    options: [
      ["now","As soon as possible"],
      ["month","Within the next month"],
      ["quarter","Within the next three months"],
      ["explore","I am exploring what to do next"]
    ]
  }
];

export function helpRecommendation(answers) {
  if (answers.need === "fix") return ["solve","Solve a Problem","You already have a specific issue, so this is the quickest place to start."];
  if (answers.need === "grow") return ["opportunities","Find Opportunities","Your priority is growth or improvement, so start by defining the strongest realistic opportunity."];
  if (answers.need === "numbers") return ["numbers","Understand My Numbers","You want clearer evidence before deciding what to change, so start with your numbers."];
  return ["review","Review My Business","You need a broader view before deciding what deserves attention first."];
}


export const V161_OPPORTUNITY_CARDS = {
  independent_coach: [
    {id:"coach-growth",title:"Grow My Coaching Business",desc:"Hours, customers, private coaching, referrals and realistic income growth."},
    {id:"coach-clients",title:"Find More Customers",desc:"Warm contacts, inactive players, referrals and conversion opportunities."},
    {id:"coach-capacity",title:"Use My Time Better",desc:"Court access, available hours, private/group mix and diary capacity."},
    {id:"coach-value",title:"Increase My Value",desc:"Pricing, product mix and earning more from the hours you already have."}
  ],
  head_coach: [
    {id:"head-programme",title:"Grow the Coaching Programme",desc:"Programme demand, capacity, retention and new session opportunities."},
    {id:"head-progression",title:"Improve Player Progression",desc:"Pathway movement, retention and the next appropriate playing opportunity."},
    {id:"head-team",title:"Strengthen the Coaching Team",desc:"Coach capacity, recruitment, delivery consistency and staffing gaps."},
    {id:"head-courts",title:"Use Courts Better",desc:"Peak and off-peak utilisation, programme pressure and spare capacity."}
  ],
  business_owner: [
    {id:"owner-profit",title:"Improve Profitability",desc:"Revenue, margin, staffing leverage and where profit may be leaking."},
    {id:"owner-sites",title:"Compare Venue Performance",desc:"Site-to-site differences in revenue, retention, utilisation and staffing."},
    {id:"owner-growth",title:"Grow the Customer Base",desc:"Acquisition, reactivation, conversion and retention opportunities."},
    {id:"owner-dependency",title:"Reduce Owner Dependency",desc:"Where the business relies too heavily on your own delivery or decisions."}
  ],
  committee: [
    {id:"committee-members",title:"Grow and Retain Members",desc:"Membership growth, retention, engagement and conversion opportunities."},
    {id:"committee-facility",title:"Use the Facility Better",desc:"Court utilisation, access pressure and where capacity is being wasted."},
    {id:"committee-coaching",title:"Measure Coaching Contribution",desc:"How coaching supports membership, participation and club growth."},
    {id:"committee-priority",title:"Set Better Club Priorities",desc:"Where the club should focus first based on evidence, not preference."}
  ]
};

export const PROFILE_SECTIONS = {
  independent_coach: [
    ["business","Business basics",["businessName","venues","courts"]],
    ["customers","Customers & programme",["customers","weeklyHours"]],
    ["commercial","Commercial context",["pricing"]],
    ["direction","Priorities",["priority","notes"]]
  ],
  head_coach: [
    ["business","Programme context",["businessName","venues","courts","coaches"]],
    ["customers","Players & programme",["customers","weeklyHours"]],
    ["commercial","Commercial context",["pricing"]],
    ["direction","Leadership priorities",["priority","notes"]]
  ],
  business_owner: [
    ["business","Business structure",["businessName","venues","courts","coaches"]],
    ["customers","Customers & utilisation",["customers","weeklyHours"]],
    ["commercial","Commercial context",["pricing"]],
    ["direction","Commercial priorities",["priority","notes"]]
  ],
  committee: [
    ["business","Club context",["businessName","venues","courts"]],
    ["customers","Members & participation",["customers","weeklyHours"]],
    ["commercial","Financial / pricing context",["pricing"]],
    ["direction","Committee priorities",["priority","notes"]]
  ]
};

export const SUGGESTED_ACTIONS = {
  independent_coach: [
    ["Contact 10 warm or inactive customers","Reactivation is usually faster to test than cold acquisition.","Replies, bookings and coaching hours created"],
    ["Protect one weekly business-development block","Growth stalls when all available time is consumed by delivery.","Business-development actions completed each week"],
    ["Review private and group coaching mix","The same hours can produce different customer reach and commercial value.","Revenue and customers served per coaching hour"]
  ],
  head_coach: [
    ["Review the three weakest-utilised programme slots","Low utilisation can hide underneath an otherwise busy programme.","Fill level and revenue in the selected slots"],
    ["Identify one delivery task to move away from the Head Coach","Leadership capacity is lost when the role becomes the default solution for everything.","Hours released for programme leadership"],
    ["Review customer drop-off at the next progression point","Retention problems often occur between programme stages rather than inside sessions.","Progression and renewal rate"]
  ],
  business_owner: [
    ["Compare utilisation and revenue across operating periods","Averages can hide where capacity and value are being lost.","Revenue and utilisation by period or venue"],
    ["List activities that still depend on the owner","Owner dependency limits scale and increases operating risk.","Number of repeatable tasks delegated or systemised"],
    ["Review the weakest customer-retention point","Acquisition is expensive when avoidable churn remains unresolved.","Retention and repeat purchase"]
  ],
  committee: [
    ["Agree one evidence-led club priority","Too many simultaneous committee priorities dilute delivery.","One owned priority with an agreed measure"],
    ["Review off-peak court utilisation","Unused facility capacity may offer growth without new capital spend.","Off-peak utilisation"],
    ["Review the contribution of coaching to membership","Coaching should support participation, progression and club sustainability.","Coaching participants converting or retaining as members"]
  ]
};


export const HOME_CARD_IMAGES = {
  independent_coach: {
    solve:"v161-independent_coach-solve.jpg",
    opportunities:"v161-independent_coach-opps.jpg",
    review:"v161-independent_coach-review.jpg",
    numbers:"v161-independent_coach-plan.jpg"
  },
  head_coach: {
    solve:"v161-head_coach-solve.jpg",
    opportunities:"v161-head_coach-opps.jpg",
    review:"v161-head_coach-review.jpg",
    numbers:"v161-head_coach-plan.jpg"
  },
  business_owner: {
    solve:"v161-business_owner-solve.jpg",
    opportunities:"v161-business_owner-opps.jpg",
    review:"v161-business_owner-review.jpg",
    numbers:"v161-business_owner-plan.jpg"
  },
  committee: {
    solve:"v161-committee-solve.jpg",
    opportunities:"v161-committee-opps.jpg",
    review:"v161-committee-review.jpg",
    numbers:"v161-committee-plan.jpg"
  }
};

export const HERO_IMAGES = {
  independent_coach:"opportunity.jpg",
  head_coach:"head-coach.jpg",
  business_owner:"owner.jpg",
  committee:"committee.jpg"
};


export const HOME_JOURNEY_COPY = {
  independent_coach: {
    solve: "Resolve coaching, client, scheduling or income challenges.",
    opportunities: "Find realistic ways to grow coaching hours, customers, retention and income.",
    review: "Review your coaching business and identify what deserves attention first.",
    numbers: "Understand your hours, customers, utilisation, pricing and commercial performance."
  },
  head_coach: {
    solve: "Work through programme, team, player or operational challenges.",
    opportunities: "Identify opportunities across programme growth, player progression, team capacity and court use.",
    review: "Review programme performance, delivery and leadership priorities.",
    numbers: "Understand participation, retention, programme capacity, utilisation and revenue."
  },
  business_owner: {
    solve: "Address commercial, staffing, customer or operational problems.",
    opportunities: "Find practical opportunities to improve growth, utilisation, retention and profitability.",
    review: "Review business performance and identify the commercial priorities that matter most.",
    numbers: "Understand revenue, utilisation, customer performance, staffing leverage and capacity."
  },
  committee: {
    solve: "Work through membership, facility, coaching or governance issues.",
    opportunities: "Identify opportunities to grow participation, membership and use the club more effectively.",
    review: "Review club performance and identify the priorities that deserve committee attention.",
    numbers: "Understand membership, participation, court utilisation, coaching contribution and club capacity."
  }
};
