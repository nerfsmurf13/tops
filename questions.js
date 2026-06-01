/* ============================================================
   Texas Private Security Exam — Practice Question Bank
   Source: psStatutesAndRules2024.pdf (2023-2024 Edition)
   type: "tf"  -> answer: true|false
   type: "mc"  -> choices: [...], correct: index
   topic: used to group stats
   ============================================================ */

const QUESTIONS = [

/* ---------- MODULE 1: Company Qualifications & Structure ---------- */
{ id: "q1", topic: "Company", type: "mc",
  q: "What is the minimum passing score for the company representative's written examination?",
  choices: ["60%", "70%", "75%", "80%"], correct: 1,
  exp: "70% is the minimum passing score for the company exam (Rule §35.42)." },

{ id: "q2", topic: "Company", type: "mc",
  q: "What is the minimum passing score on a Level III or Level IV training course examination?",
  choices: ["70%", "72%", "75%", "80%"], correct: 2,
  exp: "Level III/IV exams require a minimum 75% (Rule §35.144)." },

{ id: "q3", topic: "Company", type: "mc",
  q: "How many consecutive years of experience must an investigations company license applicant have?",
  choices: ["1 year", "2 consecutive years", "3 consecutive years", "5 years"], correct: 2,
  exp: "Three consecutive years in the investigative field (Sec. 1702.114)." },

{ id: "q4", topic: "Company", type: "mc",
  q: "How many consecutive years of experience must a security services contractor applicant have?",
  choices: ["1 year", "2 consecutive years in each field applied for", "3 consecutive years", "4 years"], correct: 1,
  exp: "Two consecutive years in EACH security services field applied for (Sec. 1702.115)." },

{ id: "q5", topic: "Company", type: "tf",
  q: "The minimum age to apply for a company license or a security officer commission is 18.",
  answer: true,
  exp: "18 years of age (Sec. 1702.113)." },

{ id: "q6", topic: "Company", type: "mc",
  q: "What is the minimum age to apply for a guard company license or a personal protection officer license?",
  choices: ["18", "19", "20", "21"], correct: 3,
  exp: "21 years of age (Sec. 1702.204 / Rule §35.122)." },

{ id: "q7", topic: "Company", type: "mc",
  q: "If a company representative leaves, how long may the business temporarily continue to operate without a new qualified representative?",
  choices: ["30 days", "60 days", "90 days", "120 days"], correct: 2,
  exp: "A maximum of 90 days (Sec. 1702.122 / Rule §35.43)." },

{ id: "q8", topic: "Company", type: "tf",
  q: "A company license is valid for one year and expires on the first anniversary of issuance.",
  answer: true,
  exp: "Company licenses = 1 year; individual licenses = 2 years (Rule §35.31)." },

{ id: "q9", topic: "Company", type: "mc",
  q: "How long is an individual license valid before it expires?",
  choices: ["1 year", "2 years", "3 years", "5 years"], correct: 1,
  exp: "Individual licenses are valid 2 years (Rule §35.31). Company licenses are 1 year." },

{ id: "q10", topic: "Company", type: "mc",
  q: "Which company license class covers BOTH investigations and security services?",
  choices: ["Class A", "Class B", "Class C", "Class F"], correct: 2,
  exp: "Class C covers both Class A (investigations) and Class B (security services) (Sec. 1702.103)." },

{ id: "q11", topic: "Company", type: "mc",
  q: "A Class A company license covers what type of operation?",
  choices: ["Security services contractor", "Investigations company", "Level III training school", "Alarm Level I school"], correct: 1,
  exp: "Class A = investigations company; B = security services; C = both; F = Level III school; O = alarm Level I school (Sec. 1702.103)." },

{ id: "q12", topic: "Company", type: "mc",
  q: "The electronic access control device (EACD) company license is classified as which class?",
  choices: ["Class A", "Class B (security services contractor)", "Class C", "Class O"], correct: 1,
  exp: "The EACD company license is classified as Class B (Rule §35.12)." },

{ id: "q13", topic: "Company", type: "tf",
  q: "An owner who owns at least a 51% interest in a company license holder must obtain an individual license.",
  answer: true,
  exp: "An owner of at least 51% interest must hold an individual license (Sec. 1702.221)." },

{ id: "q14", topic: "Company", type: "mc",
  q: "Fingerprints must be submitted for a partner or shareholder who owns at least what percentage interest in a company applicant?",
  choices: ["10%", "25%", "51%", "75%"], correct: 1,
  exp: "Fingerprints required for each officer overseeing security and each partner/shareholder owning at least 25% (Sec. 1702.110 / Rule §35.30)." },

{ id: "q15", topic: "Company", type: "tf",
  q: "A company license is freely assignable and may be transferred at any time without department approval.",
  answer: false,
  exp: "A company license is NOT assignable unless the assignment is approved in advance by the department (Sec. 1702.103)." },

{ id: "q16", topic: "Company", type: "tf",
  q: "A company license holder must post the license in a conspicuous place at the principal place of business and each branch office.",
  answer: true,
  exp: "Licenses must be posted conspicuously (Sec. 1702.128)." },

{ id: "q17", topic: "Company", type: "tf",
  q: "A company may perform a service even if it is not indicated on its license, as long as it is loosely related to security.",
  answer: false,
  exp: "A company may NOT perform a service unless it is indicated on the company license (Sec. 1702.103). Operating outside scope is a $5,000 violation." },

{ id: "q18", topic: "Company", type: "mc",
  q: "A guard company applicant must have how much accumulated employment experience plus supervisory experience?",
  choices: ["2 years field + no supervisory", "3 years field + 1 year managerial/supervisory", "1 year field + 1 year supervisory", "5 years field + 2 years supervisory"], correct: 1,
  exp: "Guard company: 21 years old, 3 years accumulated field experience, AND 1 year managerial/supervisory (Rule §35.122)." },

{ id: "q19", topic: "Company", type: "mc",
  q: "Which is a valid qualification path for a locksmith company license?",
  choices: ["6 months experience", "2 consecutive years of full-time locksmith experience", "A high school diploma only", "1 year of any security work"], correct: 1,
  exp: "Locksmith company: 2 consecutive years full-time experience, OR a 48-hour + 600-hour course with proficiency exam + 1 year experience (Rule §35.123)." },

/* ---------- MODULE 2: Timelines & Notifications ---------- */
{ id: "q20", topic: "Timelines", type: "mc",
  q: "Within how many days must a company notify DPS of a change in principal place of business, business name, or officers/partners?",
  choices: ["7 days", "10 days", "14 days", "30 days"], correct: 2,
  exp: "Not later than the 14th day after the change (Sec. 1702.129)." },

{ id: "q21", topic: "Timelines", type: "mc",
  q: "Within how many days must a company notify DPS that a branch office is established, closed, or moved?",
  choices: ["7 days", "14 days", "21 days", "30 days"], correct: 1,
  exp: "Branch office changes must be reported within 14 days (Sec. 1702.129)." },

{ id: "q22", topic: "Timelines", type: "mc",
  q: "When a commissioned officer transfers to a new employer, the new employer must notify DPS within how many days of the start of new employment?",
  choices: ["7 days", "14 days", "30 days", "60 days"], correct: 1,
  exp: "Within 14 days of beginning new employment (Sec. 1702.167 / 1702.234)." },

{ id: "q23", topic: "Timelines", type: "mc",
  q: "Within how many days of termination must an employer report a licensed/commissioned employee terminated for misconduct?",
  choices: ["7 days", "14 days", "21 days", "30 days"], correct: 1,
  exp: "Within 14 days of termination (Rule §35.29)." },

{ id: "q24", topic: "Timelines", type: "mc",
  q: "How many days' notice must an insurer give DPS before terminating a general liability policy?",
  choices: ["At least 10 days", "At least 14 days", "At least 30 days", "At least 60 days"], correct: 0,
  exp: "At least 10 days' notice of intent to terminate liability (Sec. 1702.124)." },

{ id: "q25", topic: "Timelines", type: "mc",
  q: "How many days' notice must a surety give DPS before terminating a bond?",
  choices: ["10 days", "14 days", "30 days", "90 days"], correct: 2,
  exp: "A bond remains in effect until the surety provides at least 30 days' notice (Sec. 1702.125)." },

{ id: "q26", topic: "Timelines", type: "mc",
  q: "If requested by a client, within how many days must a written contract for regulated services be provided?",
  choices: ["3 days", "7 days", "10 days", "14 days"], correct: 1,
  exp: "Within 7 days of the request (Sec. 1702.288 / Rule §35.6)." },

{ id: "q27", topic: "Timelines", type: "mc",
  q: "How many calendar days do you have to appeal after receiving notice of DPS's intent to deny, suspend, revoke, or assess a fine?",
  choices: ["14 days", "21 days", "30 calendar days", "60 days"], correct: 2,
  exp: "30 calendar days after receipt of the notice; otherwise the right to appeal is waived (Rule §35.62)." },

{ id: "q28", topic: "Timelines", type: "mc",
  q: "Normally, within how many days after a person takes a licensing exam must DPS notify them of the results?",
  choices: ["14 days", "30 days", "45 days", "60 days"], correct: 1,
  exp: "Within 30 days (or 14 days if a testing service grades it) (Sec. 1702.118)." },

{ id: "q29", topic: "Timelines", type: "mc",
  q: "If a testing service grades the licensing exam, within how many days must DPS notify the applicant of the results?",
  choices: ["7 days", "14 days", "30 days", "90 days"], correct: 1,
  exp: "Within 14 days of DPS receiving results from the testing service (Sec. 1702.118)." },

{ id: "q30", topic: "Timelines", type: "mc",
  q: "Within what period before the commission is issued must an applicant demonstrate handgun proficiency?",
  choices: ["30 days", "60 days", "90 days", "180 days"], correct: 2,
  exp: "Within the 90-day period before the security officer commission is issued (Sec. 1702.1685)." },

{ id: "q31", topic: "Timelines", type: "mc",
  q: "Within how many hours of a firearm discharge by an on-duty officer must the employer notify DPS in writing?",
  choices: ["12 hours", "24 hours", "48 hours", "72 hours"], correct: 1,
  exp: "In writing within 24 hours of the incident (Rule §35.7)." },

{ id: "q32", topic: "Timelines", type: "mc",
  q: "A licensee must report a legal name change to the department within how many days?",
  choices: ["14 days", "30 days", "60 days", "90 days"], correct: 1,
  exp: "Within 30 days of the effective date, in writing with a certified copy of the order (Rule §35.28)." },

{ id: "q33", topic: "Timelines", type: "mc",
  q: "At least how many days before a license expires must DPS send written notice of the impending expiration?",
  choices: ["14 days", "30 days", "60 days", "90 days"], correct: 1,
  exp: "Not later than the 30th day before expiration (Sec. 1702.302)." },

{ id: "q34", topic: "Timelines", type: "mc",
  q: "A training school must issue a certificate of completion to a qualifying student within how many days?",
  choices: ["3 days", "7 days", "14 days", "30 days"], correct: 1,
  exp: "Within 7 days after the student qualifies (Rule §35.147)." },

{ id: "q35", topic: "Timelines", type: "mc",
  q: "A civil penalty for unlicensed activity may be assessed only after the person has received at least how many days' notice?",
  choices: ["10 days", "14 days", "30 days", "60 days"], correct: 2,
  exp: "At least 30 days' notice of the requirements (Sec. 1702.381)." },

{ id: "q36", topic: "Timelines", type: "mc",
  q: "After an insurance-lapse suspension, within how many business days must proof of no lapse in coverage be submitted to rescind it?",
  choices: ["5 business days", "10 business days", "14 business days", "30 business days"], correct: 1,
  exp: "Within 10 business days following the effective date of suspension (Rule §35.27)." },

{ id: "q37", topic: "Timelines", type: "mc",
  q: "The department must approve or deny a provisional license application no later than how many days after the provisional license is issued?",
  choices: ["90 days", "120 days", "180 days", "365 days"], correct: 2,
  exp: "Not later than the 180th day (Sec. 1702.1186 / 1702.2305)." },

{ id: "q38", topic: "Timelines", type: "mc",
  q: "To continue NON-commissioned employment, an applicant must be approved by DPS based on the criminal history check no later than how many days after beginning that employment?",
  choices: ["48 hours", "30 days", "90 days", "120 days"], correct: 3,
  exp: "Not later than the 120th day after beginning employment (Sec. 1702.282). Commissioned officers must be approved BEFORE starting." },

{ id: "q39", topic: "Timelines", type: "tf",
  q: "An approved instructor must notify the department of a change of address within 14 days.",
  answer: true,
  exp: "Written notice within 14 days of an address change (Rule §35.143)." },

{ id: "q40", topic: "Timelines", type: "mc",
  q: "An alarm systems company must notify the municipality of an alarm installation or activation within how many days?",
  choices: ["7 days", "14 days", "30 days", "60 days"], correct: 2,
  exp: "Not later than the 30th day after installation or activation (Sec. 1702.286)." },

/* ---------- MODULE 3: Insurance & Bond ---------- */
{ id: "q41", topic: "Insurance", type: "mc",
  q: "What is the minimum general liability insurance limit for each occurrence of bodily injury and property damage?",
  choices: ["$50,000", "$100,000", "$200,000", "$300,000"], correct: 1,
  exp: "$100,000 per occurrence for bodily injury and property damage (Sec. 1702.124)." },

{ id: "q42", topic: "Insurance", type: "mc",
  q: "What is the minimum insurance limit for each occurrence of personal injury?",
  choices: ["$25,000", "$50,000", "$100,000", "$200,000"], correct: 1,
  exp: "$50,000 per occurrence for personal injury (Sec. 1702.124)." },

{ id: "q43", topic: "Insurance", type: "mc",
  q: "What is the required total aggregate amount of insurance for all occurrences?",
  choices: ["$100,000", "$150,000", "$200,000", "$500,000"], correct: 2,
  exp: "$200,000 total aggregate for all occurrences (Sec. 1702.124)." },

{ id: "q44", topic: "Insurance", type: "tf",
  q: "Failure to maintain current insurance on file with the department results in immediate suspension of the license.",
  answer: true,
  exp: "Failure to keep insurance on file = immediate suspension, effective on receipt of notice (Rule §35.27 / Sec. 1702.123)." },

/* ---------- MODULE 4: Fees ---------- */
{ id: "q45", topic: "Fees", type: "mc",
  q: "What is the fee for a Class A (investigations) company license?",
  choices: ["$300", "$350", "$400", "$540"], correct: 1,
  exp: "Class A = $350 (Rule §35.131)." },

{ id: "q46", topic: "Fees", type: "mc",
  q: "What is the fee for a Class B (security services) company license?",
  choices: ["$350", "$400", "$500", "$540"], correct: 1,
  exp: "Class B = $400 (Rule §35.131)." },

{ id: "q47", topic: "Fees", type: "mc",
  q: "What is the fee for a Class C company license?",
  choices: ["$400", "$450", "$540", "$600"], correct: 2,
  exp: "Class C = $540 (Rule §35.131)." },

{ id: "q48", topic: "Fees", type: "mc",
  q: "What is the fee for a noncommissioned security officer individual license?",
  choices: ["$15", "$30", "$50", "$100"], correct: 1,
  exp: "Noncommissioned license = $30 (Rule §35.131)." },

{ id: "q49", topic: "Fees", type: "mc",
  q: "What is the fee for a security officer commission or personal protection officer license?",
  choices: ["$30", "$50", "$75", "$100"], correct: 1,
  exp: "Commission / PPO license = $50 (Rule §35.131)." },

{ id: "q50", topic: "Fees", type: "mc",
  q: "What is the fee to change the name on a license?",
  choices: ["$50", "$75", "$100", "$150"], correct: 1,
  exp: "Change name of license = $75 (Rule §35.131)." },

{ id: "q51", topic: "Fees", type: "mc",
  q: "What is the fee to assign a company license, and the fee to reinstate a suspended license?",
  choices: ["$75 each", "$100 each", "$150 each", "$200 each"], correct: 2,
  exp: "Assignment of license = $150; reinstatement of suspended license = $150 (Rule §35.131)." },

{ id: "q52", topic: "Fees", type: "mc",
  q: "What is the employee information update fee?",
  choices: ["$5", "$10", "$15", "$30"], correct: 2,
  exp: "Employee information update = $15 (Rule §35.131)." },

{ id: "q53", topic: "Fees", type: "mc",
  q: "What is the fee for a duplicate pocket card?",
  choices: ["$5", "$10", "$15", "$25"], correct: 1,
  exp: "Duplicate pocket card = $10 (Rule §35.131)." },

{ id: "q54", topic: "Fees", type: "mc",
  q: "What is the reexamination fee?",
  choices: ["$50", "$75", "$100", "$150"], correct: 2,
  exp: "Reexamination = $100, but it may not exceed the renewal fee for that classification (Rule §35.131 / Sec. 1702.117)." },

{ id: "q55", topic: "Fees", type: "tf",
  q: "An additional $5 fee is charged for any new application or renewal that requires issuing a new pocket card.",
  answer: true,
  exp: "Additional $5 for issuance of a new pocket card (Rule §35.131)." },

{ id: "q56", topic: "Fees", type: "tf",
  q: "Fees collected by the department are refundable if the application is later withdrawn.",
  answer: false,
  exp: "Fees are non-refundable and non-transferable (Rule §35.131)." },

{ id: "q57", topic: "Fees", type: "tf",
  q: "Original (initial) application fees are prorated based on the time remaining in the year.",
  answer: false,
  exp: "Original fees are NOT prorated; the full fee must accompany all original applications (Rule §35.131)." },

/* ---------- MODULE 5: Renewals & Penalties ---------- */
{ id: "q58", topic: "Renewals", type: "mc",
  q: "A license expired for 90 days or less may be renewed by paying a renewal fee equal to what?",
  choices: ["The normal fee", "1-1/2 times the normal renewal fee", "2 times the normal renewal fee", "3 times the normal renewal fee"], correct: 1,
  exp: "1-1/2 times the normal renewal fee (Sec. 1702.302)." },

{ id: "q59", topic: "Renewals", type: "mc",
  q: "A license expired for more than 90 days but less than one year may be renewed by paying what fee?",
  choices: ["The normal fee", "1-1/2 times the renewal fee", "2 times the renewal fee", "Cannot be renewed"], correct: 2,
  exp: "2 times the normal renewal fee (Sec. 1702.302)." },

{ id: "q60", topic: "Renewals", type: "tf",
  q: "A license expired for one year or more can still be renewed by paying triple the renewal fee.",
  answer: false,
  exp: "If expired 1 year or more, you may NOT renew — you must apply for a new original license, including examinations (Sec. 1702.302)." },

{ id: "q61", topic: "Renewals", type: "mc",
  q: "A person who moved out of state, stayed licensed and practiced there 2 years, may obtain a new Texas license without reexamination by paying what?",
  choices: ["The normal renewal fee", "1-1/2 times the renewal fee", "2 times the normal renewal fee", "No fee"], correct: 2,
  exp: "2 times the normal renewal fee, no reexamination required (Sec. 1702.303)." },

{ id: "q62", topic: "Penalties", type: "mc",
  q: "What is the maximum civil penalty for an unlicensed person who violates Chapter 1702?",
  choices: ["$1,000 per violation", "$5,000 per violation", "$10,000 per violation", "$25,000 per violation"], correct: 2,
  exp: "Up to $10,000 for each violation (Sec. 1702.381)." },

{ id: "q63", topic: "Penalties", type: "mc",
  q: "If the program law does not state a maximum, what is the maximum administrative penalty per day per violation?",
  choices: ["$1,000", "$5,000", "$10,000", "$25,000"], correct: 1,
  exp: "Not to exceed $5,000 per day; each day is a separate violation (Sec. 411.524 / Rule §35.52)." },

{ id: "q64", topic: "Penalties", type: "mc",
  q: "Per the penalty schedule, what is the first-action administrative fine for operating WITHOUT a license?",
  choices: ["$500", "$1,000", "$2,500", "$5,000"], correct: 3,
  exp: "Operating without a license = $5,000 (Rule §35.52 penalty schedule)." },

{ id: "q65", topic: "Penalties", type: "mc",
  q: "Per the penalty schedule, the first action for operating OUTSIDE the scope of a license is what?",
  choices: ["$250 fine", "$500 fine", "$5,000 fine", "Immediate revocation only"], correct: 2,
  exp: "Operating outside scope of license = $5,000, then revocation (Rule §35.52)." },

{ id: "q66", topic: "Penalties", type: "mc",
  q: "A license holder whose license is revoked for an administrative violation may reapply as a new applicant after what point?",
  choices: ["6 months", "1 year", "The 2nd anniversary of the revocation", "Never"], correct: 2,
  exp: "May reapply as a new applicant after the second anniversary of the date of revocation (Rule §35.52)." },

/* ---------- MODULE 6: Disqualifying Offenses ---------- */
{ id: "q67", topic: "Disqualifiers", type: "mc",
  q: "For how long is a FELONY conviction for a listed offense disqualifying?",
  choices: ["5 years", "7 years", "10 years", "Permanently"], correct: 2,
  exp: "A felony conviction for a listed offense is disqualifying for 10 years from conviction (Rule §35.4)." },

{ id: "q68", topic: "Disqualifiers", type: "mc",
  q: "For how long is a CLASS A MISDEMEANOR conviction for a listed offense disqualifying?",
  choices: ["2 years", "5 years", "7 years", "10 years"], correct: 1,
  exp: "Class A misdemeanor = disqualifying for 5 years (Rule §35.4)." },

{ id: "q69", topic: "Disqualifiers", type: "mc",
  q: "For how long is a CLASS B MISDEMEANOR conviction for a listed offense disqualifying?",
  choices: ["1 year", "2 years", "5 years", "10 years"], correct: 1,
  exp: "Class B misdemeanor = disqualifying for 2 years (Rule §35.4)." },

{ id: "q70", topic: "Disqualifiers", type: "tf",
  q: "A conviction for burglary of a habitation is permanently disqualifying.",
  answer: true,
  exp: "Burglary of a habitation (and sexually violent offenses) are permanently disqualifying, subject to Chapter 53 (Rule §35.4)." },

{ id: "q71", topic: "Disqualifiers", type: "tf",
  q: "A pending indictment or information for a listed disqualifying offense is grounds for summary suspension.",
  answer: true,
  exp: "A pending charge for a listed offense is grounds for summary suspension (Rule §35.4)." },

/* ---------- MODULE 7: Records ---------- */
{ id: "q72", topic: "Records", type: "mc",
  q: "How long must employee records be maintained for inspection by the department?",
  choices: ["1 year from hire", "2 years from the last date of employment", "3 years from the last date of employment", "5 years"], correct: 1,
  exp: "Two years from the last date of employment (Rule §35.111)." },

{ id: "q73", topic: "Records", type: "mc",
  q: "How long must business records (contracts, timesheets, invoices) be maintained?",
  choices: ["1 year", "2 years", "3 years", "7 years"], correct: 1,
  exp: "Two years from the later of when the service was provided or the contract was completed (Rule §35.112)." },

{ id: "q74", topic: "Records", type: "mc",
  q: "How many recent color photographs of each applicant/licensee/employee must a company keep on file under the statute?",
  choices: ["One", "Two", "Three", "Four"], correct: 1,
  exp: "Two recent color photographs must be maintained for inspection (Sec. 1702.127)." },

{ id: "q75", topic: "Records", type: "tf",
  q: "A company may keep its required records at any address, including out of state.",
  answer: false,
  exp: "Records must be maintained at a physical address within Texas (Sec. 1702.127)." },

{ id: "q76", topic: "Records", type: "tf",
  q: "Required records may be maintained in electronic form if they are readily retrievable on request.",
  answer: true,
  exp: "Electronic records are allowed if readily retrievable and presented on request (Rule §35.111)." },

/* ---------- MODULE 8: Continuing Education ---------- */
{ id: "q77", topic: "ContEd", type: "tf",
  q: "Noncommissioned security officers are exempt from continuing education requirements.",
  answer: true,
  exp: "Noncommissioned officers are specifically exempt from CE (Sec. 1702.308 / Rule §35.161)." },

{ id: "q78", topic: "ContEd", type: "mc",
  q: "A general individual license holder must complete how many total continuing education hours, and what split?",
  choices: ["6 hours (5 subject + 1 ethics)", "8 hours (7 subject + 1 ethics)", "12 hours (10 subject + 2 ethics)", "16 hours (14 subject + 2 ethics)"], correct: 1,
  exp: "8 total hours = 7 subject-matter + 1 ethics (Rule §35.161)." },

{ id: "q79", topic: "ContEd", type: "mc",
  q: "A private investigator with LESS than 15 years of licensure must complete how many total CE hours every 2 years?",
  choices: ["8 hours", "12 hours", "16 hours", "18 hours"], correct: 3,
  exp: "18 hours: 14 investigations + 2 ethics + 2 Act/rules review (Rule §35.161)." },

{ id: "q80", topic: "ContEd", type: "mc",
  q: "A private investigator with MORE than 15 years of licensure must complete how many total CE hours?",
  choices: ["8 hours", "12 hours", "16 hours", "18 hours"], correct: 1,
  exp: "12 hours: 8 investigations + 2 ethics + 2 Act/rules review (Rule §35.161)." },

{ id: "q81", topic: "ContEd", type: "mc",
  q: "Commissioned security officers and personal protection officers satisfy CE by completing how many hours via the Level III/IV renewal?",
  choices: ["4 hours", "6 hours", "8 hours", "15 hours"], correct: 1,
  exp: "6 hours of CE through the renewal portions of Level III/IV (Sec. 1702.309 / Rule §35.161)." },

{ id: "q82", topic: "ContEd", type: "mc",
  q: "An alarm systems monitor must complete how many CE hours related to monitor duties?",
  choices: ["2 hours", "4 hours", "8 hours", "16 hours"], correct: 1,
  exp: "Alarm monitors must complete 4 hours of CE (Rule §35.161)." },

{ id: "q83", topic: "ContEd", type: "mc",
  q: "A licensed locksmith must complete how many CE hours every 2 years?",
  choices: ["8 hours", "12 hours", "16 hours", "18 hours"], correct: 2,
  exp: "Locksmiths must complete 16 hours every 2 years (Rule §35.161)." },

{ id: "q84", topic: "ContEd", type: "mc",
  q: "An alarm systems installer must complete how many CE hours during each subsequent 24-month period (after initial licensure)?",
  choices: ["4 hours", "8 hours", "16 hours", "18 hours"], correct: 1,
  exp: "8 CE hours every 24 months, with 1 hour covering the NEC (Rule §35.161). The first 12 months require 16 hours of Level I training." },

{ id: "q85", topic: "ContEd", type: "tf",
  q: "Continuing education courses are only valid if completed within the two-year period preceding the license's current expiration date.",
  answer: true,
  exp: "CE is only valid if completed within the 2-year period before the current expiration date (Rule §35.161)." },

/* ---------- MODULE 9: Training ---------- */
{ id: "q86", topic: "Training", type: "mc",
  q: "Which training level must be completed by all applicants for a NONCOMMISSIONED security officer license?",
  choices: ["Level I", "Level II", "Level III", "Level IV"], correct: 1,
  exp: "Level II = noncommissioned officers (and is also required for a commission) (Rule §35.141)." },

{ id: "q87", topic: "Training", type: "mc",
  q: "Which training level is required for a COMMISSIONED security officer (firearm)?",
  choices: ["Level I", "Level II only", "Level III", "Level IV"], correct: 2,
  exp: "Level III is required for a commissioned security officer (Rule §35.141)." },

{ id: "q88", topic: "Training", type: "mc",
  q: "Which training level applies to a personal protection officer, and how many classroom hours minimum?",
  choices: ["Level II, 15 hours", "Level III, 30 hours", "Level IV, 15 classroom hours", "Level IV, 8 hours"], correct: 2,
  exp: "Level IV = PPO, minimum 15 classroom hours (Rule §35.141 / Sec. 1702.205)." },

{ id: "q89", topic: "Training", type: "mc",
  q: "The basic training course for commissioned security officers must consist of a minimum of how many hours?",
  choices: ["15 hours", "20 hours", "30 hours", "40 hours"], correct: 2,
  exp: "Minimum 30 hours (Sec. 1702.1675)." },

{ id: "q90", topic: "Training", type: "mc",
  q: "The handgun proficiency and self-defense course must include how many in-person instruction hours?",
  choices: ["At least 5", "At least 10 and not more than 15 hours", "Exactly 20 hours", "At least 30 hours"], correct: 1,
  exp: "At least 10 and not more than 15 hours of in-person instruction (Sec. 1702.1675)." },

{ id: "q91", topic: "Training", type: "mc",
  q: "The personal protection officer (Level IV) course consists of training in what?",
  choices: ["Firearm marksmanship only", "Nonlethal self-defense or defense of a third person", "Crowd control", "First aid"], correct: 1,
  exp: "A 15-hour course in nonlethal self-defense or defense of a third person, in addition to the basic course (Sec. 1702.205)." },

/* ---------- MODULE 10: Firearms ---------- */
{ id: "q92", topic: "Firearms", type: "tf",
  q: "A noncommissioned security officer may carry a firearm while on duty if the employer approves.",
  answer: false,
  exp: "Never. A person may not knowingly carry a firearm on duty unless they hold a security officer commission (Sec. 1702.161)." },

{ id: "q93", topic: "Firearms", type: "mc",
  q: "In the firearm categories, what does 'SA' stand for and what does it authorize?",
  choices: ["Small Arms; handguns only", "Semi-Automatic; authorizes carrying EITHER semi-auto or non-semi-auto handguns", "Standard Arm; shotguns only", "Special Authorization; rifles"], correct: 1,
  exp: "SA = semi-automatic. An SA qualification authorizes carrying either semi-auto OR non-semi-auto handguns (Rule §35.7 / §35.145)." },

{ id: "q94", topic: "Firearms", type: "mc",
  q: "What firearm category code is used for a shotgun?",
  choices: ["SA", "NSA", "STG", "SG"], correct: 2,
  exp: "STG = shotgun (Rule §35.7 / §35.146)." },

{ id: "q95", topic: "Firearms", type: "tf",
  q: "Only a department-approved instructor may administer the handgun proficiency examination.",
  answer: true,
  exp: "Only a department-approved instructor may administer the proficiency exam (Sec. 1702.1685)." },

{ id: "q96", topic: "Firearms", type: "mc",
  q: "A commissioned security officer (not a PPO) may carry a firearm only if which conditions are met?",
  choices: ["The officer is off duty and concealed", "Engaged in duty or traveling to/from assignment, wearing a distinctive uniform, firearm in plain view", "Any time while licensed", "Only with written client permission"], correct: 1,
  exp: "On duty or traveling to/from the assignment, in a distinctive uniform, with the firearm in plain view (Sec. 1702.169)." },

{ id: "q97", topic: "Firearms", type: "mc",
  q: "What is the minimum caliber handgun a commissioned officer must demonstrate proficiency with?",
  choices: [".22-caliber", ".380 only", "9-millimeter or .38-caliber", ".45-caliber"], correct: 2,
  exp: "At minimum, proficiency with a 9-millimeter or .38-caliber handgun (Sec. 1702.1675)." },

{ id: "q98", topic: "Firearms", type: "tf",
  q: "A personal protection officer working in PLAIN CLOTHES must conceal the firearm.",
  answer: true,
  exp: "A PPO not in uniform must conceal the firearm; a PPO in a security uniform must carry it in plain view (Sec. 1702.206 / Rule §35.93)." },

{ id: "q99", topic: "Firearms", type: "tf",
  q: "A security officer may carry a replica or simulated firearm in uniform.",
  answer: false,
  exp: "No officer may carry an inoperative, unsafe, replica, or simulated firearm in the course of employment or while in uniform (Rule §35.7)." },

/* ---------- MODULE 11: Standards of Conduct ---------- */
{ id: "q100", topic: "Conduct", type: "tf",
  q: "A company license holder may require a customer to show proof of COVID-19 vaccination to enter the premises.",
  answer: false,
  exp: "A company may NOT require proof of vaccination or post-transmission recovery for entry or service (Rule §35.5)." },

{ id: "q101", topic: "Conduct", type: "tf",
  q: "A security company may use a title, insignia, or uniform containing the designation 'police.'",
  answer: false,
  exp: "Using 'police' or implying a connection with government is prohibited (Sec. 1702.130)." },

{ id: "q102", topic: "Conduct", type: "tf",
  q: "The State Seal of Texas may be displayed on a security uniform or vehicle if it looks professional.",
  answer: false,
  exp: "The State Seal may not be displayed on uniforms, ID cards, or vehicles unless issued by the department (Rule §35.5)." },

{ id: "q103", topic: "Conduct", type: "mc",
  q: "When a company license number is displayed on a vehicle, the letters/numbers must be at least how tall?",
  choices: ["1/2 inch", "1 inch", "2 inches", "3 inches"], correct: 1,
  exp: "At least 1 inch high, permanently or magnetically affixed to each side, in a contrasting color (Rule §35.8)." },

{ id: "q104", topic: "Conduct", type: "mc",
  q: "Written consumer-complaint information provided to clients must be in a typeface no smaller than what?",
  choices: ["8-point font", "10-point font", "12-point font", "14-point font"], correct: 1,
  exp: "Same size as the document overall, but never less than 10-point font (Rule §35.8)." },

{ id: "q105", topic: "Conduct", type: "mc",
  q: "A security officer's outermost garment must, at minimum, display which items?",
  choices: ["Just the word 'Security'", "Company name, the word 'Security', and the officer's last name", "The officer's badge number only", "The DPS seal"], correct: 1,
  exp: "Company name, the word 'Security,' and the officer's last name (Rule §35.14)." },

{ id: "q106", topic: "Conduct", type: "tf",
  q: "An individual licensee must carry the pocket card while on duty and present it to a peace officer or DPS representative on request.",
  answer: true,
  exp: "Pocket cards must be carried on duty and presented on request (Rule §35.5 / §35.82)." },

{ id: "q107", topic: "Conduct", type: "tf",
  q: "Licensees must cooperate fully with any department investigation, including providing employee records on request.",
  answer: true,
  exp: "Full cooperation with investigations is required; non-cooperation can lead to revocation (Rule §35.5)." },

/* ---------- MODULE 12: Core Rules & Scope ---------- */
{ id: "q108", topic: "Core", type: "tf",
  q: "To perform a regulated service, an individual must hold the proper individual license AND be employed by a company license holder.",
  answer: true,
  exp: "Both are required (Sec. 1702.221)." },

{ id: "q109", topic: "Core", type: "tf",
  q: "An individually licensed person may contract directly with a client to perform a regulated service.",
  answer: false,
  exp: "An individual may only perform regulated services for a licensed company; only a licensed company may contract with a client (Rule §35.2)." },

{ id: "q110", topic: "Core", type: "tf",
  q: "An electronic access control device (EACD) company may install alarm systems without any additional license.",
  answer: false,
  exp: "An EACD company may NOT install alarm systems unless separately licensed to do so (Sec. 1702.1025)." },

{ id: "q111", topic: "Core", type: "tf",
  q: "An alarm systems installer may rekey an electronic access control device that can be activated by a key.",
  answer: false,
  exp: "An alarm systems installer may NOT rekey an EACD or mechanical device that can be activated by a key (Sec. 1702.223)." },

{ id: "q112", topic: "Core", type: "mc",
  q: "An individual who performs more than one service requiring an individual license must do what?",
  choices: ["Hold a single combined license", "Obtain an individual license for EACH service", "Only license the highest-level service", "Nothing extra is required"], correct: 1,
  exp: "A separate individual license is required for each service performed (Sec. 1702.221)." },

{ id: "q113", topic: "Core", type: "mc",
  q: "Before a locksmith performs entry services, the customer must provide what?",
  choices: ["Nothing", "Government-issued ID and a signed authorization of legal access", "A credit card only", "A police report"], correct: 1,
  exp: "Government-issued ID plus signed authorization of ownership/legal access — unless there is an imminent threat (Sec. 1702.2865)." },

/* ---------- MODULE 13: Exemptions ---------- */
{ id: "q114", topic: "Exemptions", type: "tf",
  q: "An employee of a company license holder employed exclusively as an undercover agent is not required to obtain an individual license.",
  answer: true,
  exp: "Undercover agents (exclusively) are exempt from the individual license requirement (Sec. 1702.240)." },

{ id: "q115", topic: "Exemptions", type: "tf",
  q: "An attorney engaged in the practice of law must obtain an investigations company license to gather case information.",
  answer: false,
  exp: "An attorney engaged in the practice of law is exempt (Sec. 1702.324)." },

{ id: "q116", topic: "Exemptions", type: "mc",
  q: "A full-time peace officer working private security as an independent contractor is exempt if they work as a peace officer on average at least how many hours per week?",
  choices: ["20 hours", "24 hours", "32 hours", "40 hours"], correct: 2,
  exp: "At least 32 hours a week on average, among other conditions (Sec. 1702.322)." },

{ id: "q117", topic: "Exemptions", type: "tf",
  q: "An individual in the security department of a private business who carries a firearm in the course of employment must obtain a security officer commission.",
  answer: true,
  exp: "Even an in-house security employee must get a commission to carry a firearm on duty (Sec. 1702.323)." },

/* ---------- MODULE 14: Misc / Advisory Committee / Alarm ---------- */
{ id: "q118", topic: "Misc", type: "mc",
  q: "How many members serve on the Texas Private Security Advisory Committee?",
  choices: ["Five", "Seven", "Nine", "Eleven"], correct: 1,
  exp: "Seven members appointed by the commission (Sec. 1702.021)." },

{ id: "q119", topic: "Misc", type: "mc",
  q: "How often must the Texas Private Security Advisory Committee meet?",
  choices: ["Monthly", "At least quarterly", "Twice a year", "Annually"], correct: 1,
  exp: "At least quarterly (Sec. 1702.029)." },

{ id: "q120", topic: "Misc", type: "mc",
  q: "Disciplinary action information must be made available to the public regarding actions taken during the preceding how many years?",
  choices: ["1 year", "2 years", "3 years", "5 years"], correct: 2,
  exp: "The preceding three years (Sec. 1702.084)." },

{ id: "q121", topic: "Misc", type: "tf",
  q: "Records on a licensee's home address, driver's license number, and social security number are confidential.",
  answer: true,
  exp: "These records are confidential and not subject to mandatory disclosure (Sec. 1702.085)." },

{ id: "q122", topic: "Misc", type: "mc",
  q: "A municipality may impose inspection fees on an alarm device that causes at least how many false alarms in a 12-month period?",
  choices: ["3", "5", "10", "12"], correct: 1,
  exp: "At least five false alarms in a 12-month period (Sec. 1702.134)." },

{ id: "q123", topic: "Misc", type: "mc",
  q: "A military service member is entitled to how much additional time to complete CE and renewal requirements?",
  choices: ["6 months", "1 year", "2 years", "No extension"], correct: 2,
  exp: "Two years of additional time (Rule §35.182)." },

{ id: "q124", topic: "Misc", type: "tf",
  q: "All students of a Level III or Level IV training school must pass an exam prepared by and obtained from the department.",
  answer: true,
  exp: "Department-prepared exams must be used, minimum 75% to pass (Rule §35.144)." },

{ id: "q125", topic: "Core", type: "tf",
  q: "A person licensed only as a security services contractor may conduct any type of investigation.",
  answer: false,
  exp: "They may only conduct an investigation incidental to loss/misappropriation/concealment of property they were engaged to protect (Sec. 1702.102)." },

{ id: "q126", topic: "Misc", type: "tf",
  q: "An advertisement by a company must contain the company name, address as on file, and the company's license number.",
  answer: true,
  exp: "Advertisements must include the company name/address as in DPS records and the license number (Sec. 1702.131 / Rule §35.9)." },

{ id: "q127", topic: "Firearms", type: "mc",
  q: "The shotgun (STG) course of fire under Rule §35.146 consists of how many rounds of '00' buckshot?",
  choices: ["Six rounds", "Nine rounds", "Twelve rounds", "Fifteen rounds"], correct: 1,
  exp: "Nine rounds of nine-pellet '00' buckshot (no slugs); biennial renewal is six rounds (Rule §35.146)." },

{ id: "q128", topic: "Disqualifiers", type: "tf",
  q: "A reexamination fee may exceed the renewal fee for the license classification.",
  answer: false,
  exp: "The reexamination fee may NOT exceed the renewal fee for that classification (Sec. 1702.117)." },

{ id: "q129", topic: "Core", type: "mc",
  q: "An applicant may begin NON-commissioned duties before licensure if the department has not confirmed a complete application after how many hours from fingerprint submission (with a proper background check)?",
  choices: ["24 hours", "48 hours", "72 hours", "96 hours"], correct: 1,
  exp: "After 48 hours, with a pre-employment background check confirming no disqualification (Sec. 1702.230 / Rule §35.3)." },

{ id: "q130", topic: "Records", type: "mc",
  q: "How long must an employer keep written documentation of a pre-employment background check?",
  choices: ["6 months", "1 year", "At least 2 years", "5 years"], correct: 2,
  exp: "At least 2 years, regardless of subsequent employment status (Rule §35.3)." },

{ id: "q131", topic: "Company", type: "tf",
  q: "A company applicant that is an entity must designate a company representative who is an officer overseeing security or a partner/shareholder owning at least 25%.",
  answer: true,
  exp: "The company representative must meet the §1702.110(a)(6) ownership/officer criteria (Rule §35.41)." },

{ id: "q132", topic: "Penalties", type: "mc",
  q: "Per the penalty schedule, what is the FIRST-action fine for failing to notify the department of a change in ownership?",
  choices: ["$250", "$500", "$1,000", "$5,000"], correct: 1,
  exp: "Failure to notify of change in ownership = $500 first action (Rule §35.52)." },

{ id: "q133", topic: "Training", type: "tf",
  q: "Level III training must be taught by a department-approved school and a department-approved instructor.",
  answer: true,
  exp: "Level III must use a department-approved school and instructor (Rule §35.141)." },

{ id: "q134", topic: "Training", type: "mc",
  q: "A full-time TCOLE-certified peace officer may be exempt from which training requirement upon submitting a sworn affidavit?",
  choices: ["Level I", "Level II", "Level III", "All training"], correct: 2,
  exp: "Full-time peace officers may be exempt from Level III training with a sworn affidavit of familiarity with the Act and rules (Rule §35.141)." },

{ id: "q135", topic: "Misc", type: "mc",
  q: "Since what date must alarm detection device control panels meet/exceed ANSI false-alarm reduction standards?",
  choices: ["January 1, 2005", "January 1, 2007", "January 1, 2010", "September 1, 2019"], correct: 1,
  exp: "On or after January 1, 2007 (Sec. 1702.287)." },

{ id: "q136", topic: "ContEd", type: "mc",
  q: "An owner who holds an individual license as an owner only must complete how many CE hours?",
  choices: ["6 hours (5+1)", "8 hours (7 subject + 1 ethics)", "12 hours", "Exempt"], correct: 1,
  exp: "8 hours: 7 in subject matter related to the company's service + 1 ethics (Rule §35.161)." },

{ id: "q137", topic: "Core", type: "tf",
  q: "A security department of a private business may provide guard services to a third party without a guard company license.",
  answer: false,
  exp: "It may not provide guard company services to a third party unless licensed as a guard company (Rule §35.101 / Sec. 1702.182)." },

{ id: "q138", topic: "Company", type: "mc",
  q: "A personal protection officer license expires no later than what?",
  choices: ["1 year after issuance", "2 years after issuance", "The expiration date of the security officer commission under which it is issued", "Never"], correct: 2,
  exp: "A PPO license expires no later than the expiration of the underlying security officer commission (Sec. 1702.301)." },

{ id: "q139", topic: "Renewals", type: "mc",
  q: "An application to RENEW a security officer commission may be submitted no more than how many days before expiration?",
  choices: ["30 days", "60 days", "90 days", "180 days"], correct: 2,
  exp: "No more than 90 days prior to expiration, and a firearms proficiency cert issued within 90 days must be included (Rule §35.83)." },

{ id: "q140", topic: "Disqualifiers", type: "tf",
  q: "An individual's eligibility is affected only if the criminal conviction is directly related to the regulated occupation.",
  answer: false,
  exp: "Eligibility is NOT affected by the relationship (or lack thereof) between the charge/conviction and the occupation — listed offenses disqualify regardless (Sec. 1702.163)." },

/* ---------- A few extra high-yield items ---------- */
{ id: "q141", topic: "Firearms", type: "mc",
  q: "What does 'NSA' mean as a firearm category?",
  choices: ["No Special Authorization", "Non-Semi-Automatic handgun", "National Security Arm", "New Standard Arm"], correct: 1,
  exp: "NSA = non-semi-automatic handgun. Note: an NSA qualification does NOT authorize carrying a semi-automatic (Rule §35.7/§35.145)." },

{ id: "q142", topic: "Penalties", type: "mc",
  q: "Per the penalty schedule, the fine for failing to provide a report to a client within 7 days (first action) is what?",
  choices: ["$250", "$500", "$1,000", "$5,000"], correct: 1,
  exp: "$500 first action for failing to provide the report within 7 days (Rule §35.52)." },

{ id: "q143", topic: "Core", type: "mc",
  q: "An individual acts as a 'security officer' if employed to perform which duty?",
  choices: ["Selling alarm systems", "Security guard, watchman, patrolman, armored car guard, or courier guard", "Installing locks", "Investigating crimes for a court"], correct: 1,
  exp: "Security officer duties include guard, watchman, patrolman, armored car guard, courier guard, or alarm response runner to the first signal (Sec. 1702.222)." },

{ id: "q144", topic: "Misc", type: "tf",
  q: "Falsifying fingerprints or photographs submitted with a company application is a third-degree felony.",
  answer: true,
  exp: "Knowingly falsifying fingerprints/photographs is a felony of the third degree (Sec. 1702.384)." },

{ id: "q145", topic: "Misc", type: "mc",
  q: "Impersonating a commissioned or noncommissioned security officer is what level of offense?",
  choices: ["Class C misdemeanor", "Class B misdemeanor", "Class A misdemeanor", "State jail felony"], correct: 2,
  exp: "Impersonating a security officer is a Class A misdemeanor (Sec. 1702.3875)." },

{ id: "q146", topic: "Training", type: "tf",
  q: "An alarm systems installer must complete 16 hours of Alarm Level I training during the first 12 months of initial licensure.",
  answer: true,
  exp: "16 hours of Level I training (2 hours covering NEC) in the first 12 months (Rule §35.161)." },

{ id: "q147", topic: "Renewals", type: "tf",
  q: "A complete renewal application must be submitted before the expiration date for the current license to remain in effect pending approval.",
  answer: true,
  exp: "If not submitted before expiration, no regulated services may be performed until a complete renewal is submitted (Rule §35.22)." },

{ id: "q148", topic: "Disqualifiers", type: "mc",
  q: "An applicant for a security officer commission is considered chemically dependent (and disqualified) if convicted how many times in 10 years of a Class B+ alcohol/controlled-substance offense?",
  choices: ["Once", "Twice", "Three times", "Four times"], correct: 1,
  exp: "Convicted twice in the preceding 10-year period (Sec. 1702.163)." },

{ id: "q149", topic: "Core", type: "tf",
  q: "A person licensed as an electronic access control device installer may install alarm systems if they also hold an alarm systems installer individual license.",
  answer: true,
  exp: "An EACD installer may install alarm systems only if also licensed as an alarm systems installer (Sec. 1702.2226)." },

{ id: "q150", topic: "Misc", type: "tf",
  q: "An unlicensed general contractor may provide a regulated service as long as they intend to do a good job.",
  answer: false,
  exp: "An unlicensed contractor may not provide a regulated service unless the contract names the licensee, makes the licensee an express party, and discloses the contractor is unlicensed (Rule §35.171)." },

/* ============================================================
   DEEPER EDGE CASES (q151+)
   ============================================================ */

/* ---------- Advisory Committee ---------- */
{ id: "q151", topic: "Committee", type: "mc",
  q: "The Texas Private Security Advisory Committee includes how many PUBLIC members?",
  choices: ["One", "Two", "Three", "Four"], correct: 2,
  exp: "Three public members (plus 1 PI, 1 alarm systems company, 1 guard company owner/operator, and 1 locksmith) = 7 total (Sec. 1702.021)." },

{ id: "q152", topic: "Committee", type: "mc",
  q: "Advisory Committee members serve staggered terms of what length?",
  choices: ["Two years", "Four years", "Six years", "Eight years"], correct: 2,
  exp: "Staggered six-year terms, with two or three members' terms expiring January 31 of each odd-numbered year (Sec. 1702.025)." },

{ id: "q153", topic: "Committee", type: "tf",
  q: "A person may not be a PUBLIC member of the Advisory Committee if they own more than a 10 percent interest in a business regulated by the department.",
  answer: true,
  exp: "Public members are disqualified if they own/control more than a 10% interest in a regulated business (Sec. 1702.023)." },

{ id: "q154", topic: "Committee", type: "tf",
  q: "A sitting Advisory Committee member may also serve as the department's chief administrator.",
  answer: false,
  exp: "A committee member may not serve as chief administrator; the chief administrator is a full-time department employee (Sec. 1702.041)." },

{ id: "q155", topic: "Committee", type: "mc",
  q: "Being absent from more than what fraction of regularly scheduled committee meetings (without an approved excuse) is grounds for removal?",
  choices: ["One-quarter", "One-third", "Half", "Two-thirds"], correct: 2,
  exp: "Absence from more than half of the regularly scheduled meetings in a calendar year is grounds for removal (Sec. 1702.027)." },

/* ---------- Bail bond / capias ---------- */
{ id: "q156", topic: "BailBond", type: "tf",
  q: "A private investigator executing a capias for a bail bond surety may enter a residence without the occupants' consent.",
  answer: false,
  exp: "A PI executing a capias/warrant may NOT enter a residence without the occupants' consent (Sec. 1702.3867 / Rule §35.10)." },

{ id: "q157", topic: "BailBond", type: "tf",
  q: "A private investigator executing a capias or arrest warrant for a bail bond surety may use deadly force.",
  answer: false,
  exp: "Notwithstanding Penal Code §9.51, they may NOT use deadly force (Sec. 1702.3867 / Rule §35.10)." },

{ id: "q158", topic: "BailBond", type: "mc",
  q: "A COMMISSIONED security officer executing a capias or arrest warrant must, if armed, carry the handgun how?",
  choices: ["Concealed", "Openly, in a holster", "Locked in a vehicle", "They may not be armed at all"], correct: 1,
  exp: "A commissioned officer must wear the employer's uniform and, if armed, carry the handgun openly in a holster (Rule §35.10)." },

{ id: "q159", topic: "BailBond", type: "tf",
  q: "A private investigator executing a capias may openly carry a handgun.",
  answer: false,
  exp: "A PI executing a capias may NOT openly carry a handgun and may not wear apparel implying they are a security officer or peace officer (Rule §35.10)." },

{ id: "q160", topic: "BailBond", type: "mc",
  q: "Contracting with or being employed by a bail bond surety to secure a bail-jumper (without proper authorization) is what level of offense?",
  choices: ["Class C misdemeanor", "Class A misdemeanor", "State jail felony", "Third-degree felony"], correct: 2,
  exp: "It is a state jail felony, unless the person is a peace officer, a licensed PI, or a commissioned officer employed by a licensed guard company (Sec. 1702.3863)." },

{ id: "q161", topic: "BailBond", type: "tf",
  q: "A private investigator executing a capias for a surety must have written authorization from the surety.",
  answer: true,
  exp: "Written authorization from the surety is required (Sec. 1702.3867 / Rule §35.10)." },

/* ---------- Provisional / Reciprocal / Jurisprudence ---------- */
{ id: "q162", topic: "Licensing", type: "mc",
  q: "To be eligible for a PROVISIONAL company license, an applicant must have been licensed in good standing in another jurisdiction for at least how long?",
  choices: ["6 months", "1 year", "2 years", "3 years"], correct: 2,
  exp: "At least two years in good standing in a jurisdiction with substantially equivalent requirements, plus a national exam and a sponsor (Sec. 1702.1186)." },

{ id: "q163", topic: "Licensing", type: "mc",
  q: "A jurisprudence examination, if used, must be administered at least how often?",
  choices: ["Once a year", "At least twice each calendar year", "Quarterly", "Monthly"], correct: 1,
  exp: "At least twice each calendar year (Sec. 1702.241)." },

{ id: "q164", topic: "Licensing", type: "tf",
  q: "A reciprocity agreement with another state requires the approval of the governor.",
  answer: true,
  exp: "The commission may make a reciprocity agreement subject to the governor's approval (Sec. 1702.1183)." },

{ id: "q165", topic: "Licensing", type: "mc",
  q: "A military service member, veteran, or spouse may apply under alternative licensing if they held the Texas license within the preceding how many years?",
  choices: ["2 years", "3 years", "5 years", "10 years"], correct: 2,
  exp: "Within the five years preceding the application (or currently hold a substantially equivalent license elsewhere) (Rule §35.183)." },

{ id: "q166", topic: "Licensing", type: "tf",
  q: "Holding a license under Chapter 1702 exempts a foreign entity from the registration requirements of the Business Organizations Code.",
  answer: false,
  exp: "Licensure does NOT exempt a foreign entity from registration requirements (Sec. 1702.006)." },

/* ---------- Definitions ---------- */
{ id: "q167", topic: "Defs", type: "tf",
  q: "An electronic access control device (EACD) is, by definition, NOT monitored by security personnel and does not send a signal that law enforcement responds to.",
  answer: true,
  exp: "An EACD allows access to a controlled area but is not monitored and sends no emergency signal — that distinguishes it from an alarm system (Sec. 1702.002)." },

{ id: "q168", topic: "Defs", type: "mc",
  q: "Which of the following is NOT included in the definition of an electronic access control device?",
  choices: ["A telephone entry system", "A computer-based access device", "A mechanical deadbolt or lock", "A keypad-controlled door for a business"], correct: 2,
  exp: "A mechanical device such as a deadbolt or lock is excluded from the EACD definition (Sec. 1702.002)." },

{ id: "q169", topic: "Defs", type: "tf",
  q: "A television or still camera system that records images of a business can fall under the definition of an 'alarm system.'",
  answer: true,
  exp: "Camera systems that record/monitor property or individuals are within the alarm system definition (Sec. 1702.002)." },

{ id: "q170", topic: "Defs", type: "mc",
  q: "A 'security officer commission' is best defined as what?",
  choices: ["A license to run a guard company", "An authorization issued by the department that entitles a security officer to carry a firearm", "A contract with a client", "A type of training certificate"], correct: 1,
  exp: "It is an authorization entitling a security officer to carry a firearm (Sec. 1702.002)." },

{ id: "q171", topic: "Defs", type: "tf",
  q: "A 'branch office' is any place, other than the principal place of business, identified to the public as a place from which business is conducted, solicited, or advertised.",
  answer: true,
  exp: "That is the statutory definition of a branch office (Sec. 1702.002)." },

/* ---------- Firearms / Commission edge ---------- */
{ id: "q172", topic: "Firearms", type: "mc",
  q: "Which psychological test is required of applicants for a security officer commission and a personal protection officer license?",
  choices: ["IQ test", "Minnesota Multiphasic Personality Inventory (MMPI)", "Rorschach test", "Polygraph"], correct: 1,
  exp: "The Minnesota Multiphasic Personality Inventory (MMPI) is required (Sec. 1702.163 / 1702.204)." },

{ id: "q173", topic: "Firearms", type: "mc",
  q: "The handgun proficiency examination must include which two components?",
  choices: ["A written section and an oral interview", "A written section and a physical demonstration of proficiency", "A physical demonstration and a fitness test", "Only a written exam"], correct: 1,
  exp: "A written section plus a physical demonstration of handgun proficiency (Sec. 1702.1685)." },

{ id: "q174", topic: "Firearms", type: "tf",
  q: "A person convicted of cruelty to animals may not be employed to work with dogs as a security officer by a company that uses dogs.",
  answer: true,
  exp: "A cruelty-to-animals conviction bars working with dogs in that capacity (Sec. 1702.283)." },

{ id: "q175", topic: "Firearms", type: "mc",
  q: "A firearm-training-instructor applicant's qualifying certificate generally must reflect training completed within how many years of the application?",
  choices: ["One year", "Two years", "Three years", "Five years"], correct: 1,
  exp: "Firearm instructor qualifying documentation must reflect training completed within two years of the application (Rule §35.143)." },

{ id: "q176", topic: "Firearms", type: "mc",
  q: "At what distances is the shotgun (STG) course of fire shot?",
  choices: ["25, 15, and 7 yards", "15, 10, and 5 yards", "20, 10, and 5 yards", "10, 7, and 3 yards"], correct: 1,
  exp: "Three rounds each from 15 yards, 10 yards, and 5 yards (Rule §35.146)." },

{ id: "q177", topic: "Firearms", type: "tf",
  q: "Firearm restrictions do not apply to a holder of a TEMPORARY security officer commission who is in uniform, possesses only one firearm, and is performing their duties.",
  answer: true,
  exp: "Sections 1702.161, .169, and .206 do not apply to a temporary commission holder meeting those conditions (Sec. 1702.170)." },

{ id: "q178", topic: "Firearms", type: "tf",
  q: "The department SHALL issue a security officer commission to a qualified employee of an armored car company operating under a federal or state permit.",
  answer: true,
  exp: "Issuance is mandatory ('shall') for qualified armored car company employees (Sec. 1702.165)." },

/* ---------- Applications / Records edge ---------- */
{ id: "q179", topic: "Apps", type: "mc",
  q: "When an application is incomplete, how long does the applicant have to cure the deficiency before it may be terminated?",
  choices: ["30 days", "60 days", "90 days (with one possible 90-day extension)", "180 days"], correct: 2,
  exp: "90 days from notice, with one additional 90-day extension available on request (Rule §35.23)." },

{ id: "q180", topic: "Apps", type: "tf",
  q: "A person whose pocket card has not expired may receive a second pocket card in the same classification.",
  answer: false,
  exp: "You may not receive another pocket card in the same classification while the current one has not expired (Sec. 1702.062)." },

{ id: "q181", topic: "Apps", type: "tf",
  q: "Every licensed company must establish a drug-free workplace policy that is signed by each employee and kept in the employee's file.",
  answer: true,
  exp: "A drug-free workplace policy is required and must be signed and filed for each employee (Rule §35.13)." },

{ id: "q182", topic: "Apps", type: "tf",
  q: "An oral examination may be given to a company-representative applicant upon proof of dyslexia.",
  answer: true,
  exp: "An oral exam is available with proper proof of dyslexia (Rule §35.42)." },

{ id: "q183", topic: "Apps", type: "mc",
  q: "When a Class A or B license is reclassified UP to a Class C license, the applicant must pay what?",
  choices: ["The full Class C fee again", "The difference in cost between the licenses", "A flat $75 fee", "Nothing"], correct: 1,
  exp: "Pay the difference in cost; there is no refund when downgrading from C to A or B (Rule §35.26)." },

{ id: "q184", topic: "Apps", type: "mc",
  q: "The department may approve assignment of a company license to the spouse or heir of a deceased owner if which document(s) are filed?",
  choices: ["Only a verbal request", "A death certificate plus a will/order of heirship", "A new fingerprint card only", "Nothing is needed"], correct: 1,
  exp: "A death certificate plus a will, order admitting will to probate, letters testamentary, affidavit of heirship, or order of heirship (Rule §35.26)." },

{ id: "q185", topic: "Apps", type: "tf",
  q: "After a criminal record check uncovers an unresolved, potentially disqualifying arrest from before the 10-year mark, the applicant may need to provide a letter of reference from the county sheriff, prosecutor, or judge.",
  answer: true,
  exp: "Such a letter (or documentary proof of disposition) is required or the application is incomplete (Sec. 1702.282)." },

/* ---------- Offenses / penalties edge ---------- */
{ id: "q186", topic: "Offenses", type: "mc",
  q: "Knowingly failing to provide and maintain sufficient insurance coverage (after notice) is what level of offense?",
  choices: ["Class C misdemeanor", "Class B misdemeanor", "Class A misdemeanor", "State jail felony"], correct: 2,
  exp: "Insufficient insurance coverage is a Class A misdemeanor (Sec. 1702.3841)." },

{ id: "q187", topic: "Offenses", type: "mc",
  q: "Unauthorized employment (knowingly employing/contracting an unlicensed person) is what level of offense?",
  choices: ["Class C misdemeanor", "Class A misdemeanor", "State jail felony", "Third-degree felony"], correct: 1,
  exp: "Unauthorized employment is a Class A misdemeanor (Sec. 1702.386) — and also carries up to a $10,000 civil penalty." },

{ id: "q188", topic: "Offenses", type: "mc",
  q: "Impersonating a private investigator is generally a Class A misdemeanor, but becomes what if the person has a prior conviction for the same offense?",
  choices: ["Class B misdemeanor", "State jail felony", "Third-degree felony", "Second-degree felony"], correct: 2,
  exp: "It is elevated to a felony of the third degree with a prior conviction (Sec. 1702.3876)." },

{ id: "q189", topic: "Offenses", type: "mc",
  q: "An alarm systems company that fails to distribute required false-alarm information or notify the municipality commits what offense?",
  choices: ["Class C misdemeanor", "Class B misdemeanor", "Class A misdemeanor", "No criminal offense"], correct: 0,
  exp: "Violating those alarm-company duties is a Class C misdemeanor (Sec. 1702.286)." },

{ id: "q190", topic: "Offenses", type: "mc",
  q: "An offense under Chapter 1702 may be prosecuted in which venue?",
  choices: ["Only the state capital", "Travis County or the county where the offense occurred", "Only the county of the licensee's residence", "Any county in the U.S."], correct: 1,
  exp: "Venue is Travis County or the county in which the offense occurred (Sec. 1702.389)." },

{ id: "q191", topic: "Offenses", type: "tf",
  q: "Failing to surrender a commission or pocket card after notice of a summary suspension is a Class A misdemeanor.",
  answer: true,
  exp: "Failure to surrender certain documents is a Class A misdemeanor (Sec. 1702.387)." },

/* ---------- Exemptions edge ---------- */
{ id: "q192", topic: "Exemptions", type: "tf",
  q: "A licensed engineer practicing engineering (including burglar alarm system engineering) is exempt from Chapter 1702.",
  answer: true,
  exp: "Licensed engineers practicing engineering are exempt (Sec. 1702.324)." },

{ id: "q193", topic: "Exemptions", type: "tf",
  q: "Security personnel working at a commercial nuclear power plant licensed by the U.S. Nuclear Regulatory Commission are exempt.",
  answer: true,
  exp: "Nuclear power plant security personnel are exempt (Sec. 1702.324)." },

{ id: "q194", topic: "Exemptions", type: "tf",
  q: "A person engaged exclusively in repossessing property secured by a mortgage or security interest is exempt.",
  answer: true,
  exp: "Exclusive repossession of secured property is exempt (Sec. 1702.324)." },

{ id: "q195", topic: "Exemptions", type: "tf",
  q: "Installing a pre-keyed lockset can be done by an unlicensed person if hired directly by the recipient and no rekeying or internal manipulation is involved.",
  answer: true,
  exp: "Pre-keyed lockset installation by an unlicensed person is allowed under those conditions (Rule §35.172)." },

{ id: "q196", topic: "Exemptions", type: "tf",
  q: "Manufacturers and installers of EACDs whose sole purpose is convenient, unrestricted public access (e.g., automatic pedestrian doors) are exempt.",
  answer: true,
  exp: "Automatic pedestrian door type devices for unrestricted public access are exempt (Rule §35.173)." },

{ id: "q197", topic: "Exemptions", type: "tf",
  q: "A locksmith exemption still applies even if the unlicensed person advertises themselves using the term 'locksmith.'",
  answer: false,
  exp: "The exemptions are void if the person uses the term 'locksmith' or implies they are a licensed locksmith (Rule §35.172)." },

/* ---------- Training / CE edge ---------- */
{ id: "q198", topic: "Training", type: "tf",
  q: "Level II training may be taught by the licensee's own designee using the current department Level II manual.",
  answer: true,
  exp: "Level II may be taught by a licensee's designee or an approved school/instructor; Level III/IV require an approved school AND instructor (Rule §35.141)." },

{ id: "q199", topic: "Training", type: "mc",
  q: "A training school's letter of approval is valid for how long?",
  choices: ["6 months", "1 year", "2 years", "Indefinitely"], correct: 1,
  exp: "Valid for 1 year; renew by applying 30 days before expiration (Rule §35.142)." },

{ id: "q200", topic: "Training", type: "mc",
  q: "A training school must retain its training records for how long?",
  choices: ["12 months", "24 months", "3 years", "5 years"], correct: 1,
  exp: "Training records must be retained for 24 months from completion (Rule §35.147)." },

{ id: "q201", topic: "ContEd", type: "mc",
  q: "A licensed company may obtain a continuing-education letter of exemption (to train its own employees) if it has at least how many licensed employees?",
  choices: ["5", "10", "20", "50"], correct: 1,
  exp: "Companies with 10 or more licensed employees may request a 2-year letter of exemption — but it does not apply to commissioned officers or PPOs (Rule §35.162)." },

{ id: "q202", topic: "ContEd", type: "tf",
  q: "An inactive or expired licensee who has not worked in the industry for three or more years must submit current training certificates.",
  answer: true,
  exp: "After three or more years out of the industry, current training certificates are required (Rule §35.141)." },

{ id: "q203", topic: "Training", type: "mc",
  q: "An alarm systems installer who has NOT completed the required 16 hours of instruction must have their work overseen by whom?",
  choices: ["A peace officer", "An installer who HAS completed the 16 hours", "The department directly", "No oversight is required"], correct: 1,
  exp: "Their work must be overseen by an installer who has completed the 16 hours (Rule §35.161)." },

{ id: "q204", topic: "ContEd", type: "tf",
  q: "Continuing education credits earned for commissioned security officers may be satisfied through general non-profit trade association courses instead of department-approved schools.",
  answer: false,
  exp: "CE for commissioned officers/PPOs must be through department-approved schools/instructors; outside-agency credits cannot satisfy their requirement (Rule §35.162)." },

/* ---------- Investigations alt-qualifications ---------- */
{ id: "q205", topic: "Company", type: "tf",
  q: "A bachelor's degree in criminal justice can satisfy the experience requirement for an investigations company license.",
  answer: true,
  exp: "A bachelor's in criminal justice (or related study) is one accepted qualification path in lieu of 3 years' experience (Rule §35.121)." },

{ id: "q206", topic: "Company", type: "mc",
  q: "Under the investigations company qualification options, an associate degree in criminal justice must be paired with how many months of investigation-related experience?",
  choices: ["12 months", "18 months", "24 months", "36 months"], correct: 2,
  exp: "An associate degree + 24 months of investigation experience qualifies (Rule §35.121)." },

{ id: "q207", topic: "Company", type: "mc",
  q: "A specialized private-investigation course of study (affiliated with a 4-year university) must consist of a minimum of how many instructional hours?",
  choices: ["100 hours", "150 hours", "200 hours", "600 hours"], correct: 2,
  exp: "A minimum of 200 instructional hours, including ethics, the Act, and the rules (Rule §35.121)." },

/* ---------- Misc edge ---------- */
{ id: "q208", topic: "Misc", type: "tf",
  q: "A private investigator working under the direct supervision of a licensed attorney satisfies the duty to disclose criminal-offense information by disclosing it to the supervising attorney.",
  answer: true,
  exp: "Disclosure to the supervising attorney satisfies the requirement for a PI under an attorney's supervision (Sec. 1702.133)." },

{ id: "q209", topic: "Misc", type: "tf",
  q: "Information in alarm system records about the location and occupant of an alarm system is confidential.",
  answer: true,
  exp: "Such alarm records are confidential and disclosable only to limited parties (Sec. 1702.284)." },

{ id: "q210", topic: "Misc", type: "tf",
  q: "The alarm-systems-company notification duties do NOT apply to a personal emergency response system.",
  answer: true,
  exp: "Personal emergency response systems are excepted from those alarm-company duties (Sec. 1702.286)." },

{ id: "q211", topic: "Conduct", type: "tf",
  q: "A company representative's violation of the Act, while acting for the company, is construed as a violation by the company itself.",
  answer: true,
  exp: "A company representative's violation is construed as a company violation (Rule §35.52)." },

{ id: "q212", topic: "Apps", type: "mc",
  q: "If an application fee payment is dishonored before the license is issued, what happens?",
  choices: ["The license is issued anyway", "The application is abandoned as incomplete", "A $5 fee is added", "Nothing"], correct: 1,
  exp: "A dishonored payment before issuance causes the application to be abandoned as incomplete (Rule §35.131)." },

{ id: "q213", topic: "Records", type: "tf",
  q: "Continuing education attendees must keep their certificates of completion on file for two years and provide copies to the department on request.",
  answer: true,
  exp: "CE certificates must be kept for 2 years and furnished on request (Rule §35.161 / §35.162)." },

{ id: "q214", topic: "Core", type: "tf",
  q: "A security officer commission applicant must submit BOTH a Level II and a Level III certificate of completion.",
  answer: true,
  exp: "A commission application requires both the Level II and Level III certificates (Rule §35.81)." },

{ id: "q215", topic: "Licensing", type: "tf",
  q: "Verified military service, training, or education related to the license is credited toward the experience or training requirements.",
  answer: true,
  exp: "Relevant military service/training/education is credited (Rule §35.184) — unless the applicant holds only a restricted out-of-state license or is otherwise ineligible." },

];

// Expose to the app
if (typeof window !== "undefined") window.QUESTIONS = QUESTIONS;
