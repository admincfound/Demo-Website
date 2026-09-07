const IMG = {
  prosthetic: "https://images.unsplash.com/photo-1773207092824-bcd255a384a4?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  orthotic: "https://images.unsplash.com/photo-1754941622136-6664a3f50b2e?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  physio: "https://images.unsplash.com/photo-1770219287080-9c73532fa878?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  rehab: "https://images.unsplash.com/photo-1764006145420-df3006edf060?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  paediatric: "https://images.unsplash.com/photo-1709880754472-be89c13abc52?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  wheelchair: "https://images.unsplash.com/photo-1685657814797-83706c4e5279?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  footwear: "https://images.unsplash.com/photo-1657194000212-94cfbc8e635c?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  team: "https://images.unsplash.com/photo-1698795635768-82a97c05c2e3?auto=format&fit=crop&fm=jpg&q=85&w=1800",
  teamMeeting: "https://images.unsplash.com/photo-1698795635889-ed23cf3877d6?auto=format&fit=crop&fm=jpg&q=85&w=1800",
};

export { IMG };

export const serviceDetails = [
  { slug: "prosthetic-solutions", title: "Prosthetic Solutions", short: "Personalized prosthetic solutions to support mobility, comfort and independence.", image: IMG.prosthetic, bullets: ["Upper & lower limb prosthetic solutions", "Assessment and fitting support", "Comfort and alignment review", "Mobility-focused rehabilitation"] },
  { slug: "orthotic-solutions", title: "Orthotic Solutions", short: "Custom orthotic solutions supporting alignment, stability, mobility and function.", image: IMG.orthotic, bullets: ["Custom orthotic devices", "Foot, ankle and limb support", "Spinal and postural support", "Assessment, fitting and adjustment"] },
  { slug: "physiotherapy", title: "Physiotherapy", short: "Personalized physiotherapy focused on movement, strength and functional recovery.", image: IMG.physio, bullets: ["Movement and mobility support", "Strength and functional recovery", "Orthopaedic rehabilitation support", "Exercise-based rehabilitation"] },
  { slug: "rehabilitation", title: "Rehabilitation", short: "Goal-focused rehabilitation supporting safer movement, function and independence.", image: IMG.rehab, bullets: ["Functional rehabilitation", "Mobility and balance support", "Neurological rehabilitation support", "Daily-activity and independence training"] },
  { slug: "diabetic-footwear", title: "Diabetic Footwear", short: "Supportive diabetic footwear solutions focused on foot protection, comfort and everyday mobility.", image: IMG.footwear, bullets: ["Protective diabetic footwear", "Comfort-focused fitting", "Foot-support solutions", "Everyday mobility support"] },
  { slug: "cosmetic-restoration", title: "Cosmetic Restoration", short: "Cosmetic restorative solutions supporting appearance, comfort and confidence.", image: IMG.prosthetic, bullets: ["Cosmetic restorative solutions", "Personalized planning", "Comfort and fit refinement", "Confidence-focused support"] },
];

export const conditionDetails = [
  { slug: "cerebral-palsy", title: "Cerebral Palsy", code: "CP", image: IMG.paediatric, text: "Rehabilitation can focus on movement quality, strength, balance, functional skills and participation in daily activities." },
  { slug: "stroke", title: "Stroke", code: "ST", image: IMG.rehab, text: "Recovery support may include mobility training, balance, strength, gait and practical activities following stroke." },
  { slug: "sports-injuries", title: "Sports Injuries", code: "SP", image: IMG.physio, text: "Rehabilitation can help restore movement, strength and confidence while supporting a safe return to activity." },
  { slug: "orthopaedic-conditions", title: "Orthopaedic Conditions", code: "OR", image: IMG.orthotic, text: "Care may address pain, stiffness, weakness, mobility limitations and functional recovery around orthopaedic conditions." },
  { slug: "neurological-conditions", title: "Neurological Conditions", code: "NR", image: IMG.wheelchair, text: "A structured rehabilitation pathway may support balance, gait, strength, coordination and independence." },
  { slug: "amputation", title: "Amputation", code: "AM", image: IMG.prosthetic, text: "Support can include prosthetic planning, fitting, rehabilitation and confidence-building for everyday mobility." },
  { slug: "paediatric-rehabilitation", title: "Paediatric Rehabilitation", code: "PA", image: IMG.paediatric, text: "Child-focused rehabilitation can work on functional movement, strength, coordination and participation through age-appropriate activities." },
  { slug: "geriatric-rehabilitation", title: "Geriatric Rehabilitation", code: "GE", image: IMG.rehab, text: "Rehabilitation may focus on safe mobility, balance, strength, confidence and independence in everyday life." },
];

export const resourceDetails = [
  { slug: "importance-of-physiotherapy", category: "Physiotherapy", title: "The Importance of Physiotherapy", image: IMG.physio, text: "Physiotherapy can be an important part of recovery and long-term function. A personalized program may focus on movement, strength, flexibility, pain management and practical goals." },
  { slug: "physiotherapy-management-cerebral-palsy", category: "Paediatric Care", title: "Physiotherapy Management in Cerebral Palsy", image: IMG.paediatric, text: "Cerebral palsy affects movement and posture differently for each person. Rehabilitation planning should be individualized around the child's abilities, participation and family goals." },
  { slug: "living-with-mobility-solutions", category: "Prosthetic Mobility", title: "Living with Mobility Solutions", image: IMG.prosthetic, text: "Mobility solutions work best when comfort, fit, function and daily-life needs are considered together. Regular follow-up can help identify opportunities for refinement and adaptation." },
  { slug: "mobility-support-independence", category: "Rehabilitation", title: "Mobility, Support & Independence", image: IMG.wheelchair, text: "Rehabilitation is often about more than treatment. It can help people build practical skills, confidence and safer routines for everyday life." },
];
