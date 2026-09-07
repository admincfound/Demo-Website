import { IMG } from "./content";

export type GalleryImage = { src: string; title: string; alt: string };
export type GalleryAlbum = {
  slug: string;
  title: string;
  eyebrow: string;
  text: string;
  group: "service" | "company";
  cover: string;
  images: GalleryImage[];
};

const extra = {
  orthoticFit: "https://lirp.cdn-website.com/6141ccb2/dms3rep/multi/opt/912333724_PhysicalTherapy_Leg-70825c6d-640w.jpg",
  prostheticRehab: "https://www.lifebridgehealth.org/sites/default/files/styles/text_and_image_535x535_/public/2024-02/limblossrehabRTB.jpg?itok=tARcl9Nj",
  seniorRehab: "https://s.research.com/uploads/2699b9e4a0860403a534ae2afeca6954_62e6ac246f.webp",
  celebration: "https://www.talent-pro.com/app/uploads/2023/09/MicrosoftTeams-image-24-768x514.jpg",
};

export const galleryAlbums: GalleryAlbum[] = [
  { slug:"prosthetic-solutions", title:"Prosthetic Solutions", eyebrow:"MOBILITY & PROSTHETICS", group:"service", cover:IMG.prosthetic, text:"A visual collection of prosthetic care, mobility support and rehabilitation.", images:[
    {src:IMG.prosthetic,title:"Prosthetic mobility",alt:"Prosthetic leg mobility"},{src:extra.prostheticRehab,title:"Prosthetic fitting",alt:"Clinician fitting a prosthetic leg"},{src:IMG.wheelchair,title:"Mobility support",alt:"Mobility and rehabilitation support"},{src:IMG.rehab,title:"Rehabilitation",alt:"Caregiver supporting mobility rehabilitation"}
  ]},
  { slug:"orthotic-solutions", title:"Orthotic Solutions", eyebrow:"SUPPORT & ALIGNMENT", group:"service", cover:IMG.orthotic, text:"Support, bracing and alignment imagery for orthotic care.", images:[
    {src:IMG.orthotic,title:"Orthotic care",alt:"Orthotic rehabilitation care"},{src:extra.orthoticFit,title:"Brace fitting",alt:"Clinician fitting a lower-limb orthotic brace"},{src:IMG.footwear,title:"Foot support",alt:"Supportive medical footwear"},{src:IMG.prosthetic,title:"Lower-limb mobility",alt:"Lower-limb mobility solution"}
  ]},
  { slug:"physiotherapy", title:"Physiotherapy", eyebrow:"MOVEMENT & RECOVERY", group:"service", cover:IMG.physio, text:"Assessment, exercise therapy and guided movement in action.", images:[
    {src:IMG.physio,title:"Physiotherapy session",alt:"Physiotherapist working with a patient"},{src:IMG.paediatric,title:"Paediatric physiotherapy",alt:"Paediatric physiotherapy session"},{src:extra.seniorRehab,title:"Balance training",alt:"Rehabilitation balance training"},{src:IMG.rehab,title:"Guided recovery",alt:"Guided rehabilitation session"}
  ]},
  { slug:"rehabilitation", title:"Rehabilitation", eyebrow:"FUNCTION & INDEPENDENCE", group:"service", cover:IMG.rehab, text:"Functional training and rehabilitation focused on everyday independence.", images:[
    {src:IMG.rehab,title:"Functional rehabilitation",alt:"Functional rehabilitation support"},{src:extra.seniorRehab,title:"Mobility training",alt:"Senior mobility rehabilitation"},{src:IMG.wheelchair,title:"Mobility assistance",alt:"Wheelchair mobility support"},{src:extra.prostheticRehab,title:"Prosthetic rehabilitation",alt:"Prosthetic rehabilitation session"}
  ]},
  { slug:"paediatric-rehabilitation", title:"Paediatric Rehabilitation", eyebrow:"CHILD-FOCUSED CARE", group:"service", cover:IMG.paediatric, text:"Age-appropriate movement, therapy and developmental support.", images:[
    {src:IMG.paediatric,title:"Paediatric therapy",alt:"Child-focused physiotherapy"},{src:IMG.physio,title:"Guided movement",alt:"Guided physiotherapy movement"},{src:IMG.rehab,title:"Family-centred care",alt:"Rehabilitation support"},{src:IMG.wheelchair,title:"Mobility support",alt:"Mobility support"}
  ]},
  { slug:"diabetic-footwear", title:"Diabetic Footwear", eyebrow:"FOOT PROTECTION", group:"service", cover:IMG.footwear, text:"Footwear imagery for comfort, protection and everyday mobility.", images:[
    {src:IMG.footwear,title:"Supportive footwear",alt:"Supportive footwear"},{src:IMG.orthotic,title:"Foot and ankle support",alt:"Foot and ankle support"},{src:extra.orthoticFit,title:"Clinical fitting",alt:"Clinical lower-limb support fitting"},{src:IMG.prosthetic,title:"Mobility solutions",alt:"Mobility solution"}
  ]},
  { slug:"team-moments", title:"Team Moments", eyebrow:"PEOPLE BEHIND BIOFIX", group:"company", cover:IMG.team, text:"The people behind BIOFIX and the moments that bring the team together.", images:[
    {src:IMG.team,title:"Team portrait",alt:"Healthcare team"},{src:IMG.teamMeeting,title:"Team collaboration",alt:"Team collaboration"},{src:IMG.team,title:"People at BIOFIX",alt:"BIOFIX team"},{src:IMG.teamMeeting,title:"Planning together",alt:"Team meeting"}
  ]},
  { slug:"team-meetings", title:"Team Meetings", eyebrow:"PLANNING & COLLABORATION", group:"company", cover:IMG.teamMeeting, text:"Meetings, training, planning and shared learning moments.", images:[
    {src:IMG.teamMeeting,title:"Team meeting",alt:"Team meeting"},{src:IMG.team,title:"Team discussion",alt:"Healthcare team discussion"},{src:IMG.teamMeeting,title:"Planning session",alt:"Planning session"},{src:IMG.team,title:"Working together",alt:"Team collaboration"}
  ]},
  { slug:"company-celebrations", title:"Company Celebrations", eyebrow:"MILESTONES & CELEBRATIONS", group:"company", cover:extra.celebration, text:"Milestones, celebrations and the moments that matter to the BIOFIX team.", images:[
    {src:extra.celebration,title:"Team celebration",alt:"Team celebration"},{src:IMG.team,title:"Team milestone",alt:"Team milestone"},{src:extra.celebration,title:"Shared moment",alt:"Company celebration"},{src:IMG.teamMeeting,title:"Together",alt:"Team gathering"}
  ]},
  { slug:"team-recognition", title:"Team Recognition", eyebrow:"PEOPLE & PROGRESS", group:"company", cover:IMG.team, text:"Recognition moments, achievements and appreciation for the team.", images:[
    {src:IMG.team,title:"Recognition moment",alt:"Team recognition"},{src:extra.celebration,title:"Celebrating progress",alt:"Team celebrating"},{src:IMG.teamMeeting,title:"Shared achievement",alt:"Team achievement"},{src:IMG.team,title:"BIOFIX people",alt:"BIOFIX team"}
  ]},
  { slug:"company-events", title:"Company Events", eyebrow:"TOGETHER OUTSIDE THE CLINIC", group:"company", cover:extra.celebration, text:"Events and shared experiences beyond everyday clinical work.", images:[
    {src:extra.celebration,title:"Company event",alt:"Company event"},{src:IMG.team,title:"Team event",alt:"Team event"},{src:IMG.teamMeeting,title:"Team gathering",alt:"Team gathering"},{src:extra.celebration,title:"Shared celebration",alt:"Shared company celebration"}
  ]},
  { slug:"community-growth", title:"Community & Growth", eyebrow:"SHARED EXPERIENCES & MILESTONES", group:"company", cover:IMG.team, text:"Outreach, growth, learning and community moments.", images:[
    {src:IMG.team,title:"Community moment",alt:"Community moment"},{src:IMG.teamMeeting,title:"Learning together",alt:"Team learning"},{src:extra.celebration,title:"Milestone",alt:"Company milestone"},{src:IMG.team,title:"Growing together",alt:"Team growth"}
  ]},
];

export const serviceGallery = galleryAlbums.filter(x => x.group === "service");
export const companyGallery = galleryAlbums.filter(x => x.group === "company");
