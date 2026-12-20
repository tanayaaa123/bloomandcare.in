export const PLANS=[
 {id:"2h",hrs:"2 hours",price:"₹600 – ₹700",note:"Short visit",icon:"Clock"},
 {id:"10h",hrs:"10 hours",price:"₹900 – ₹1,000",note:"Day shift",icon:"Sun"},
 {id:"12h",hrs:"12 hours",price:"₹10,000 – ₹11,000",note:"Day or night shift",icon:"Moon"},
 {id:"24h",hrs:"24 hours",price:"₹12,000 – ₹13,000",note:"Full day, live-in",icon:"CalendarDays"}];
export const GEN=["No preference","Female","Male"];
export const SERVICES=[
 {id:"elder",icon:"HeartHandshake",ic:"m",name:"Elderly Care",short:"Gentle daily care",medical:false,items:["Personal hygiene and grooming","Bathing and toilet help","Feeding and medicine reminders","Walking and mobility support","Companionship and daily care"],
  fields:[
  {k:"tasks",l:"Help needed",t:"multi",req:1,o:["Bathing & toilet help","Grooming & hygiene","Feeding","Medicine reminders","Walking & mobility","Companionship"]},
  {k:"mob",l:"Mobility level",t:"select",req:1,o:["Walks without help","Needs support to walk","Uses a wheelchair","Bed-bound"]},
  {k:"cond",l:"Health conditions (diabetes, dementia, etc.)",t:"text",ph:"Write 'none' if not applicable"},
  {k:"g",l:"Caregiver preference",t:"select",o:GEN}]},
 {id:"baby",icon:"Baby",ic:"g",name:"Babysitting & Childcare",short:"Safe, loving childcare",medical:false,items:["Newborn and infant care","Baby feeding and bathing","Child supervision and safety","Playtime and activities","Daily childcare support"],
  fields:[
  {k:"work",l:"Type of childcare",t:"select",req:1,o:["Newborn care","Baby feeding & bathing","Child supervision & safety","Playtime & activities","Homework help","Full daily childcare"]},
  {k:"age",l:"Child's age group",t:"select",req:1,o:["Newborn (0–3 months)","Infant (3–12 months)","Toddler (1–3 years)","Child (3–6 years)","Child (6–12 years)"]},
  {k:"cnt",l:"Number of children",t:"select",o:["1","2","3 or more"]},
  {k:"alg",l:"Allergies or special needs",t:"text",ph:"Write 'none' if not applicable"},
  {k:"g",l:"Caregiver preference",t:"select",o:GEN}]},
 {id:"house",icon:"Home",ic:"",name:"Household Assistance",short:"Cleaning, cooking, chores",medical:false,items:["House cleaning and dusting","Kitchen assistance","Utensil washing","Laundry and ironing","Daily household chores"],
  fields:[
  {k:"work",l:"Type of work",t:"select",req:1,o:["Deep cleaning","Dish washing","Maid for cooking","Mopping floors","Dusting & sweeping","Laundry & ironing","Kitchen assistance","Full household chores"]},
  {k:"home",l:"Home size",t:"select",req:1,o:["1 RK / Studio","1 BHK","2 BHK","3 BHK","4 BHK or bigger","Independent house / Villa"]},
  {k:"ppl",l:"People to cook for",t:"select",req:1,when:x=>x.work==="Maid for cooking",o:["1–2","3–4","5–6","7 or more"]},
  {k:"food",l:"Food type",t:"select",req:1,when:x=>x.work==="Maid for cooking",o:["Vegetarian","Non-vegetarian","Both"]},
  {k:"meals",l:"Meals needed",t:"multi",req:1,when:x=>x.work==="Maid for cooking",o:["Breakfast","Lunch","Dinner"]},
  {k:"g",l:"Helper preference",t:"select",o:GEN}]},
 {id:"hosp",icon:"Stethoscope",ic:"m",name:"Hospital Attendant",short:"Bedside help, day & night",medical:true,items:["Patient bedside assistance","Feeding and hygiene support","Mobility and walking help","Patient observation and company","Day and night attendants"],
  fields:[
  {k:"hosp",l:"Hospital name",t:"text",req:1,ph:"Hospital and city"},
  {k:"ward",l:"Ward type",t:"select",req:1,o:["General ward","Semi-private","Private room","ICU / HDU"]},
  {k:"pg",l:"Patient gender",t:"select",req:1,o:["Female","Male","Other"]},
  {k:"cond",l:"Patient's condition",t:"text",req:1,ph:"e.g. fracture, post-surgery"},
  {k:"tasks",l:"Help needed",t:"multi",req:1,o:["Bedside assistance","Feeding & hygiene","Walking help","Patient observation","Night attendant"]},
  {k:"g",l:"Attendant preference",t:"select",o:GEN}]}];
export const WHY=[["ShieldCheck","Careful matching","We talk to you first and match a helper to your need."],["Clock","Flexible hours","Book from 2 hours up to a full 24 hours."],["Moon","Day and night","Day shifts, night shifts and live-in help."],["MessageCircle","Simple booking","Fill a short form. Our team continues on WhatsApp."],["Users","For every family","Elders, babies, patients and the home, all in one place."],["IndianRupee","Clear rates","Rates are shown upfront on this website."]];
export const STEPS=[["ClipboardList","Fill the form","Pick the service, hours and details."],["MessageCircle","Send on WhatsApp","Your request opens in WhatsApp. Press Send."],["BadgeCheck","Confirm and pay","We confirm the helper and payment on WhatsApp."],["Heart","Care begins","Your helper arrives at the time you choose."]];
export const FAQ=[["How do I pay?","Payment is discussed with our team after your request. Nothing is charged on this website."],["Are the rates fixed?","Rates are shown as a range. The final amount depends on the work and is confirmed before service starts."],["What documents are needed for medical care?","Aadhaar card, previous medical reports and medical history. Share them on WhatsApp after booking."],["Can I book night shifts?","Yes. Choose 12 hours or 24 hours and your preferred time in the form."],["Can I choose a male or female helper?","Yes. The form has a preference field. We will try to match it."],["What happens after I submit?","WhatsApp opens with your details filled in. Press Send, and our team replies to confirm."]];
