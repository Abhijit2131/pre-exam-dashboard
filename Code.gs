/**
 * Saves each entry from the course teacher form into the Google Sheet this script is attached to.
 * The form itself (index.html) is hosted on GitHub Pages. Setup steps are in README.md.
 *
 * Keep the Google Sheet private: whoever can open it can read every teacher's contact details.
 * The web app accepts entries and gives out only each course's status and date.
 * It never sends out names, emails, contact numbers or any other saved detail.
 */
const PROGRAMMES = [
 {"sr":1,"tab":"1. First Year – Sem I","dept":"B. Tech","prog":"B. Tech General Engineering","year":"First Year","sem":"Sem I","courses":[["261BTFY1101","Engineering Mathematics"],["261BTFY11C02","Advanced Engineering Chemistry"],["261BTFY1103","Fundamentals of Electrical and Electronics Engineering"],["261BTFY11C04","Generative AI"],["261BTFY11C05","Vedic Mathematics(MOOC)"],["261BTFY11P02","Modern Physics"],["261BTFY11P04","Professional Communication"],["261BTFY11P05","Web Development (MOOC)"]]},
 {"sr":2,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech CSE","year":"First Year","sem":"Sem I","courses":[["MTCS001101","Data Structures and Algorithms Analysis"],["MTCS001102","Database Systems: Design and Implementation"],["MTCS001103","Advanced Programming with Python"],["MTCS001104","Block Chain Technology and Applications"],["MTCS001105","Research Methodology & Publication Ethics"]]},
 {"sr":3,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech AIML","year":"First Year","sem":"Sem I","courses":[["MTCS001101","Data Structures and Algorithms Analysis"],["MTCS001102","Database Systems: Design and Implementation"],["MTCS001103","Advanced Programming with Python"],["MTCS001104","Block Chain Technology and Applications"],["MTCS001105","Research Methodology & Ethics"]]},
 {"sr":4,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech DS","year":"First Year","sem":"Sem I","courses":[]},
 {"sr":5,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech ENTC","year":"First Year","sem":"Sem I","courses":[["MTETC011101","Engineering Linear Algebra"],["MTETC011102","Embedded System Design"],["MTETC011103","Digital Image & Video Processing"],["MTETC011104A","Program Elective-I (SWAYAM/NPTEL)"],["MTETC011105","Research Methodology and IPR"],["MTETC011106","Seminar-I"]]},
 {"sr":6,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech Civil","year":"First Year","sem":"Sem I","courses":[["261MTCV1101","Construction Project Management"],["261MTCV1102","Construction Equipment"],["261MTCV1103","Construction Practice"],["261MTCV1104","Program Elective-I (Swayam/NPTEL)"],["261MTCV1105","Research Methodology and IPR"],["261MTCV1106","Seminar - I"]]},
 {"sr":7,"tab":"1. First Year – Sem I","dept":"B. Tech","prog":"B. Tech Agri","year":"First Year","sem":"Sem I","courses":[["26AE021101","Engineering Mathematics"],["26AE021102","Engineering Physics and Mechanics"],["26AE021103","Introduction to Agricultural Engineering"],["26AE021104","Crop Production Technologies"],["26AE021105","Environmental Science and Disaster Management"],["26AE021106","Communication Skill and Personality Development"]]},
 {"sr":8,"tab":"1. First Year – Sem I","dept":"M. Tech","prog":"M. Tech Agri","year":"First Year","sem":"Sem I","courses":[]},
 {"sr":9,"tab":"1. First Year – Sem I","dept":"B. Tech","prog":"B. Tech Food","year":"First Year","sem":"Sem I","courses":[["261BTFT1101","Applied Chemistry"],["261BTFT1102","Basic Mathematics"],["261BTFT1103","Engineering Drawing and Graphics"],["261BTFT1104","Engineering Physics"],["261BTFT1105","Python Programming"]]},
 {"sr":10,"tab":"1. First Year – Sem I","dept":"B. Tech","prog":"B. Tech Dairy Technology","year":"First Year","sem":"Sem I","courses":[["261BTDT1101","Applied Chemistry"],["261BTDT1102","Basic Mathematics"],["261BTDT1103","Engineering Drawing and Graphics"],["261BTDT1104","Engineering Physics"],["261BTDT1105","Python Programming"]]},
 {"sr":11,"tab":"1. First Year – Sem I","dept":"Food","prog":"M. Tech Food","year":"First Year","sem":"Sem I","courses":[["261MTFT1101","Advances in Analytical Techniques"],["261MTFT1102","Advanced Food Chemistry"],["261MTFT1103","Modern Food Microbiology"],["261MTFT1104","Emerging Technology in Food Processing"],["261MTFT1105","Elective-I"]]},
 {"sr":12,"tab":"1. First Year – Sem I","dept":"Food","prog":"M.Sc. Food","year":"First Year","sem":"Sem I","courses":[["261FST1101","Food Chemistry"],["261FST1102","Food Microbiology"],["261FST1103A","Modern Food Processing & Preservation"],["261FST1104","Elective-I"],["261FST1107","Research Methodology"]]},
 {"sr":13,"tab":"1. First Year – Sem I","dept":"Computer Application","prog":"B.Sc. DS","year":"First Year","sem":"Sem I","courses":[["261BSCDS1101","Mathematics for Data Science"],["261BSCDS1102","Web Development"],["261BSCDS1103","Operating System"],["261BSCDS1104","Problem Solving using C"],["261BSCDS1107","Liberal Learning-Part I"],["261BSCDS1108","Communication Skill"]]},
 {"sr":14,"tab":"1. First Year – Sem I","dept":"Interdisciplinary","prog":"M.Sc. Data Science","year":"First Year","sem":"Sem I","courses":[]},
 {"sr":15,"tab":"1. First Year – Sem I","dept":"Computer Application","prog":"BCA","year":"First Year","sem":"Sem I","courses":[["261BCA1101","Mathematics Foundations"],["261BCA1102","Problem Solving using C Programming"],["261BCA1103","Web Technology"],["261BCA1104","Computer Architecture"],["261BCA1105","Communication Skill"],["261BCA1108","Liberal Learning-Part I"]]},
 {"sr":16,"tab":"1. First Year – Sem I","dept":"Computer Application","prog":"MCA","year":"First Year","sem":"Sem I","courses":[["261MCA1101","Advanced Database Management System"],["261MCA1102","Probability and Statistics"],["261MCA1103","Operating Systems and Computer Architecture"],["261MCA1104","Data Structures and Algorithms"],["261MCA1105","Design Thinking and Innovation"]]},
 {"sr":17,"tab":"1. First Year – Sem I","dept":"Chemistry","prog":"M.Sc. Chemistry","year":"First Year","sem":"Sem I","courses":[["262CH1101","Fundamentals of Organic Chemistry"],["262CH1102","Fundamentals of Analytical Chemistry"],["262CH1103A","Fundamentals of Inorganic Chemistry"],["262CH1104","Research Methodology"],["262CH1105","Elective-I (Food Ingredients and Additives)"]]},
 {"sr":18,"tab":"1. First Year – Sem I","dept":"Management","prog":"BBA","year":"First Year","sem":"Sem I","courses":[["261BBA1101","Principles of Management"],["261BBA1102","Accounting for Managers"],["261BBA1103","Business Economics"],["261BBA1104","Organization Behavior"],["261BBA1105","Business Communication"],["261BBA1106","Environmental Science and Sustainability"],["261BBA1107","Personality Development and Soft Skills"]]},
 {"sr":19,"tab":"1. First Year – Sem I","dept":"Management","prog":"Integrated MBA (BBA+MBA)","year":"First Year","sem":"Sem I","courses":[]},
 {"sr":20,"tab":"1. First Year – Sem I","dept":"Management","prog":"MBA","year":"First Year","sem":"Sem I","courses":[["261MBA1101","Principles of Management and Organisational Behaviour"],["261MBA1102","Accounting for Managers"],["261MBA1103","Managerial Economics"],["261MBA1104","Business Law & Ethics"],["261MBA1105","IT for Managers"],["261MBA1106","Introduction to Business Analytics"],["261MBA1107","Business Communication"],["261MBA1108","Community Engagement & Social Responsibility"]]},
 {"sr":21,"tab":"1. First Year – Sem I","dept":"Management","prog":"MBA-ABM","year":"First Year","sem":"Sem I","courses":[["261MABM1101","Principles of Management & Organization Behaviour"],["261MABM1102","Accounting for Managers"],["261MABM1103","Managerial Economics"],["261MABM1104","Business Law & Ethics"],["261MABM1105","IT for Managers"],["261MABM1106","Agribusiness Environment and Policy"],["261MABM1107","Business Communication"]]},
 {"sr":22,"tab":"1. First Year – Sem I","dept":"Management","prog":"MBA-Pharma","year":"First Year","sem":"Sem I","courses":[["261MPHM1101","Principles of Management and Organization Behaviour"],["261MPHM1102","Accounting for Managers"],["261MPHM1103","Managerial Economics"],["261MPHM1104","Business Law & Ethics"],["261MPHM1105","IT for Managers"],["261MPHM1106","Pharma Business Environment"],["261MPHM1107","Business Communication"]]},
 {"sr":23,"tab":"1. First Year – Sem I","dept":"Law","prog":"BA LLB","year":"First Year","sem":"Sem I","courses":[["261BALLB1101","Law of Contract - I (General Principles of Contract)"],["261BALLB1102","History I - Indian History"],["261BALLB1103","Political Science I - Basic Concepts of Political Science"],["261BALLB1104","Economics I - General Principles of Economics"],["261BALLB1105","English Paper I: Law and Language"],["261BALLB1106A","Foreign Language-I German"]]},
 {"sr":24,"tab":"1. First Year – Sem I","dept":"Law","prog":"LLB","year":"First Year","sem":"Sem I","courses":[["261LLB1101","Law of Contract - I (General Principles of Contract)"],["261LLB1102","Law of Torts (Motor Vehicles Act & Consumer Protection Act, 1986)"],["261LLB1103","Environmental Laws"],["261LLB1104","Property Law"],["261LLB1105A","Law of Equity and Trust"],["261BALLB1106A","Foreign Language-I German"]]},
 {"sr":28,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech CSE","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTCSE032301","Data Structures"],["BTCSE032302","Design and Analysis of Algorithms"],["BTCSE032303","Object Oriented Programming using C++"],["BTCSE032304","Software Quality Assurance and Testing"],["BTCSE032305","Automata Theory"]]},
 {"sr":29,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech AIML","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTAIML032301","Applied Statistics"],["BTAIML032302","Data Structure"],["BTAIML032303","Object Oriented Programming using C++"],["BTAIML032304","Introduction To Artificial Intelligence"],["BTAIML032305","Relational DataBase Management System"]]},
 {"sr":30,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech DS","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTDS032301","Applied Statistics"],["BTDS032302","Data Structure"],["BTDS032303","Object Oriented Programming using C++"],["BTDS032304","Introduction to Data Science"],["BTDS032305","Relational Database Management System"]]},
 {"sr":31,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech ENTC","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTETC012301","Applied Mathematics"],["BTETC012302","Network Analysis"],["BTETC012303","Measurement & Instrumentation"],["BTETC012304","Analog Electronics Circuit - I"],["BTETC012305","Digital System Design"],["BTETC012306","Environmental Studies"]]},
 {"sr":32,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech Mechanical","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTME02301","Applied Mathematics III"],["BTME02302","Fluid Mechanics and Machineries"],["BTME02303","Kinematics of Mechanism and Machines"],["BTME02304","Manufacturing Processes & Technology"],["BTME02305","Industrial Management"],["BTME02306","Positive Attitude & Behaviour"]]},
 {"sr":33,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech Civil","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["261BTCV2301","Mathematics for Civil Engineering"],["261BTCV2302","Engineering Surveying"],["261BTCV2303","Building Material and Construction Technology"],["261BTCV2304","Structural Mechanics"],["261BTCV2305","Project Management"],["261BTCV2309","Human Resource Management"]]},
 {"sr":34,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech Agri","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["AE012301","Engineering Mathematics-III (TH)"],["AE012302","Thermodynamics Refrigeration and Air Conditioning (TH)"],["AE012303","Machine Design (TH)"],["AE012304","Engineering Properties of Agricultural Produce (TH)"],["AE012305","Irrigation Engineering (TH)"],["AE012306","Soil Mechanics (TH)"],["AE012307","Building Construction and Cost Estimation (TH)"],["AE012308","Electrical Machines and Power Utilization (TH)"],["AE012309","Communication Skills and Personality Development (TH)"]]},
 {"sr":35,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech Food","year":"Second Year (DSY – Direct Second Year)","sem":"Sem III","courses":[["BTFT022301","Food Biochemistry"],["BTFT022302","Fruits and Vegetable Processing"],["BTFT022303","Food Additives and Preservatives"],["BTFT022304","Processing of Milk and Milk Products"],["BTFT022305","Heat and Mass Transfer"]]},
 {"sr":36,"tab":"2. DSY / Second Year – Sem III","dept":"Management","prog":"MBA","year":"Second Year","sem":"Sem III","courses":[["MBA012301","Strategic Management"],["MBA012302","International Business Management"]]},
 {"sr":37,"tab":"2. DSY / Second Year – Sem III","dept":"B. Tech","prog":"B. Tech Bioinformatics","year":"Second Year","sem":"Sem III","courses":[["BTBI002301","Data Structures"]]},
 {"sr":38,"tab":"3. Integrated – Sem I","dept":"Integrated","prog":"Integrated","year":"First Year","sem":"Sem I","courses":[["26INTFYCS1101","Basic Mathematics"],["26INTFYCS1102","Communication Skills (English)"],["26INTFYCS1103","Basic Science (Physics & Chemistry)"]]}
];

const HEAD = ['Sr. No.', 'Website tab', 'Department', 'Programme', 'Year', 'Semester', 'Course Code', 'Course Name',
  'Name of Internal Paper Setter', 'Designation of internal paper setter', 'Email of internal paper setter', 'Contact no of internal paper setter',
  'Name of External Paper Setter', 'Designation of external paper setter', 'Teaching Experience (Year) of external paper setter',
  'Name of Institute of external paper setter', 'Email of external paper setter', 'Contact no of external paper setter'];
const INTERNAL = ['intName', 'intDesignation', 'intEmail', 'intPhone'];                                        // columns 9 to 12
const EXTERNAL = ['extName', 'extDesignation', 'extExperience', 'extInstitute', 'extEmail', 'extPhone'];       // columns 13 to 18
const NA = 'Not applicable';
const LOG = ['Acknowledgement no.', 'Received at', 'Details for', 'Result'].concat(HEAD, ['Submitted by', 'Declaration']);
const DECLARED = 'Accepted: true and correct; in adherence to instructions; responsible for any issue; HoD and Exam Co-ordinator aware and approve';

// The Google Sheet to save in. Leave empty when this script was opened from the Sheet itself.
const SHEET_ID = '';
function book_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet(); }

/** Only for a new, empty Google Sheet: adds the two sheets. */
function setup() {
  const book = book_();
  if (book.getSheetByName('Combined data')) throw new Error('Already set up. Nothing was changed.');
  const rows = [];
  PROGRAMMES.forEach(function (p) {
    (p.courses.length ? p.courses : [['', '']]).forEach(function (c) {
      rows.push([String(p.sr), p.tab, p.dept, p.prog, p.year, p.sem, c[0], c[1], '', '', '', '', '', '', '', '', '', '']);
    });
  });
  make_(book, 'Combined data', HEAD, rows);
  make_(book, 'All submissions', LOG, []);
}

function make_(book, name, head, rows) {
  const s = book.insertSheet(name);
  s.getRange(1, 1, s.getMaxRows(), head.length).setNumberFormat('@'); // text, so codes and phone numbers stay exact
  s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#102747').setFontColor('#ffffff');
  if (rows.length) s.getRange(2, 1, rows.length, head.length).setValues(rows);
  s.setFrozenRows(1);
}

/** With ?status=1, gives the status list shown on the form's page. Otherwise confirms the script is running. */
function doGet(e) {
  if (!e || !e.parameter || !e.parameter.status) return ContentService.createTextOutput('The form is connected.');
  const cache = CacheService.getScriptCache();
  let text = cache.get('status');
  if (!text) {
    text = JSON.stringify({ ok: true, courses: status_() });
    cache.put('status', text, 60); // a change made by hand in the Sheet shows within a minute
  }
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON);
}

/** One item per course: [Sr. No., code, name, status, date]. Paper setters' details must never be added here, because anyone can read it. */
function status_() {
  const read = function (name, columns) {
    const s = book_().getSheetByName(name), n = s.getLastRow() - 1;
    return n > 0 ? s.getRange(2, 1, n, columns).getValues() : [];
  };
  const dates = {};
  read('All submissions', 12).forEach(function (r) { // the first entry for a course is the one in Combined data
    const k = [r[4], r[10], r[11]].join('|');
    if (r[0] && String(r[3]).indexOf('Added') === 0) dates[k] = String(r[1]).split(' ')[0];
  });
  return read('Combined data', HEAD.length).filter(function (r) { return r[6] || r[7]; }).map(function (r) {
    const filled = r.slice(8).filter(String);
    const state = !filled.length ? 'pending' : filled.every(function (x) { return x === NA; }) ? 'na' : 'submitted';
    return [Number(r[0]), String(r[6]), String(r[7]), state, state === 'pending' ? '' : dates[[r[0], r[6], r[7]].join('|')] || ''];
  });
}

/** Receives an entry from the form. */
function doPost(e) {
  return ContentService.createTextOutput(JSON.stringify(submitEntry(e.postData.contents))).setMimeType(ContentService.MimeType.JSON);
}

/** Checks and saves one entry, given as JSON text. */
function submitEntry(text) {
  let entry;
  try { entry = check_(JSON.parse(text)); }
  catch (err) { return { ok: false, error: err.userMessage || 'The entry could not be read.' }; }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'The form is busy. Please submit again in a minute.' };
  try { return save_(entry); }
  catch (err) { console.error(err); return { ok: false, error: 'The entry could not be saved. Please try again.' }; }
  finally { lock.releaseLock(); }
}

function fail_(text) { const e = new Error(text); e.userMessage = text; throw e; }

/** Repeats the form's checks, because a request can arrive without using the form. */
function check_(d) {
  const p = PROGRAMMES.filter(function (x) { return x.sr === d.sr; })[0];
  if (!p) fail_('Select the programme.');
  if (d.who !== 'both' && d.who !== 'na') fail_('Select the details to fill.');
  if (d.declared !== true) fail_('Accept every declaration.');
  const v = {};
  const read = function (k, label, max) {
    // A cell starting with = + - or @ would run as a formula.
    v[k] = String(d[k] == null ? '' : d[k]).replace(/\s+/g, ' ').trim().replace(/^[=+\-@\s]+/, '');
    if (!v[k]) fail_(label + ' is missing.');
    if (v[k].length > max) fail_(label + ' is too long.');
  };
  read('code', 'Course code', 40); read('course', 'Course name', 200);
  if (p.courses.length && !p.courses.some(function (c) { return c[0] === v.code && c[1] === v.course; })) fail_('Select the course.');
  const name = function (k, label) {
    read(k, label, 100);
    if (!/^[\p{L}\p{M} .,'’()-]+$/u.test(v[k])) fail_(label + ' must have letters only.');
  };
  name('by', 'Name of the person submitting');
  if (d.who === 'na') INTERNAL.concat(EXTERNAL).forEach(function (k) { v[k] = NA; });
  else {
    [['int', 'Internal paper setter'], ['ext', 'External paper setter']].forEach(function (x) {
      const pre = x[0], label = x[1];
      name(pre + 'Name', label + ' name');
      if (!/^(Dr\.|Prof\.|Prof\. \(Dr\.\)|Mr\.|Ms\.|Mrs\.)( [\p{L}\p{M}'’-]{2,}){2,}$/u.test(v[pre + 'Name'])) fail_(label + ' name must have a title, first name and surname, such as Dr. Ramesh Patil.');
      read(pre + 'Designation', label + ' designation', 100);
      read(pre + 'Email', label + ' email', 150); read(pre + 'Phone', label + ' contact number', 20);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v[pre + 'Email'])) fail_(label + ' email is not valid.');
      if (!/^[6-9]\d{9}$/.test(v[pre + 'Phone'])) fail_(label + ' contact number must have 10 digits.');
    });
    read('extExperience', 'Teaching experience', 30); read('extInstitute', 'Institute', 200);
    if (v.intEmail === v.extEmail || v.intPhone === v.extPhone) fail_('The internal and external paper setters cannot have the same email or contact number.');
  }
  return { p: p, who: d.who, v: v };
}

function save_(entry) {
  const book = book_();
  const main = book.getSheetByName('Combined data'), log = book.getSheetByName('All submissions');
  const p = entry.p, v = entry.v;
  const fixed = [String(p.sr), p.tab, p.dept, p.prog, p.year, p.sem, v.code, v.course];
  const all = main.getRange(2, 1, main.getLastRow() - 1, HEAD.length).getValues();
  let at = -1, lastOfProgramme = -1, empty = -1;
  all.forEach(function (r, i) {
    if (String(r[0]) !== String(p.sr)) return;
    lastOfProgramme = i;
    if (!r[6] && !r[7]) empty = i;
    if (String(r[6]) === v.code && String(r[7]) === v.course) at = i;
  });
  if (at < 0) { // a programme whose courses were not in the workbook
    if (empty >= 0) at = empty;
    else { main.insertRowAfter(lastOfProgramme + 2); at = lastOfProgramme + 1; all.splice(at, 0, HEAD.map(function () { return ''; })); }
    main.getRange(at + 2, 1, 1, 8).setNumberFormat('@').setValues([fixed]);
  }
  // The first entry for a course fills its row. A later one is only listed, so nobody can overwrite another's details.
  let kept = false;
  const put = function (keys, col) {
    if (all[at].slice(col - 1, col - 1 + keys.length).some(String)) { kept = true; return; }
    main.getRange(at + 2, col, 1, keys.length).setNumberFormat('@').setValues([keys.map(function (k) { return v[k]; })]);
  };
  put(INTERNAL, 9);
  put(EXTERNAL, 13);

  const now = new Date(), tz = 'Asia/Kolkata', n = log.getLastRow();
  const ack = 'QPS-' + Utilities.formatDate(now, tz, 'yyyyMMdd') + '-' + ('000' + n).slice(-4);
  const row = [ack, Utilities.formatDate(now, tz, 'dd-MMM-yyyy HH:mm'), entry.who === 'na' ? NA : 'Internal and external', kept ? 'Repeat entry: please check' : 'Added to Combined data']
    .concat(fixed, INTERNAL.concat(EXTERNAL).map(function (k) { return v[k]; }), [v.by, DECLARED]);
  log.getRange(1, 1, 1, LOG.length).setValues([LOG]); // also adds new headings to a sheet made by an older version
  log.getRange(n + 1, 1, 1, row.length).setNumberFormat('@').setValues([row]);
  CacheService.getScriptCache().remove('status');
  return { ok: true, ack: ack, repeat: kept };
}
