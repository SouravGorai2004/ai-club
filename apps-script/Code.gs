const REGISTRATION_SHEET_NAME = "Registrations";

const REGISTRATION_HEADERS = [
  "Submitted at",
  "Registration ID",
  "Submission ID",
  "Website origin",
  "Team name",
  "Team introduction",
  "Team size",
  "Leader name",
  "Leader email",
  "Leader phone",
  "Leader roll number",
  "Leader department",
  "Leader academic year",
  "Member 2 name",
  "Member 2 email",
  "Member 2 phone",
  "Member 2 roll number",
  "Member 2 department",
  "Member 2 academic year",
  "Member 3 name",
  "Member 3 email",
  "Member 3 phone",
  "Member 3 roll number",
  "Member 3 department",
  "Member 3 academic year",
  "Member 4 name",
  "Member 4 email",
  "Member 4 phone",
  "Member 4 roll number",
  "Member 4 department",
  "Member 4 academic year",
  "AI tools",
  "AI workflow",
  "Team skills",
  "Motivation",
  "Agreed to rules",
  "Can explain and modify work",
  "Will disclose AI use",
  "Agreed to data storage",
];

function doGet() {
  return jsonOutput_({
    ok: true,
    service: "AEC registration",
    message: "Registration endpoint is available.",
  });
}

function doPost(event) {
  let lock;

  try {
    const body = event && event.postData && event.postData.contents;
    if (!body) {
      throw requestError_("INVALID_REQUEST", "The request body is empty.");
    }

    let payload;
    try {
      payload = JSON.parse(body);
    } catch (error) {
      throw requestError_("INVALID_JSON", "The request body must be valid JSON.");
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw requestError_("INVALID_REQUEST", "The registration details are invalid.");
    }

    if (typeof payload.website === "string" && payload.website.trim()) {
      throw requestError_("SPAM", "Submission rejected.");
    }

    const registration = validateRegistration_(payload);
    lock = LockService.getScriptLock();
    lock.waitLock(15000);

    const sheet = getRegistrationSheet_();
    const existingId = findExistingRegistration_(sheet, registration.clientId);
    if (existingId) {
      return jsonOutput_({ ok: true, registrationId: existingId });
    }

    const registrationId = createRegistrationId_();
    sheet.appendRow(createRow_(registration, registrationId));
    SpreadsheetApp.flush();

    return jsonOutput_({ ok: true, registrationId: registrationId });
  } catch (error) {
    console.error(error && error.stack ? error.stack : String(error));

    if (error && error.code) {
      return jsonOutput_({
        ok: false,
        code: error.code,
        message: error.message,
      });
    }

    return jsonOutput_({
      ok: false,
      code: "SERVER_ERROR",
      message: "We couldn't save the registration. Please try again or contact the organisers.",
    });
  } finally {
    if (lock && lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function validateRegistration_(payload) {
  const team = payload.team || {};
  const leader = payload.leader || {};
  const members = payload.members;
  const tools = payload.tools;
  const skills = payload.skills;
  const agreed = payload.agreed || {};

  const clientId = requiredText_(payload.clientId, "Submission ID", 100);
  const teamName = requiredText_(team.name, "Team name", 40);
  const teamIntro = requiredText_(team.intro, "Team introduction", 300);
  if (teamName.length < 3) {
    throw requestError_("INVALID_FIELD", "Team name must contain at least 3 characters.");
  }
  if (teamIntro.length < 20) {
    throw requestError_("INVALID_FIELD", "Team introduction must contain at least 20 characters.");
  }

  if (!Array.isArray(members) || members.length < 1 || members.length > 3) {
    throw requestError_("INVALID_TEAM_SIZE", "A team must have 2 to 4 members, including the leader.");
  }

  const cleanLeader = validatePerson_(leader, "Team leader");
  const cleanMembers = members.map(function (member, index) {
    return validatePerson_(member, "Member " + (index + 2));
  });

  const selectedTools = requiredStringList_(tools, "AI tools", 12, 100);
  const selectedSkills = requiredStringList_(skills, "Team skills", 20, 120);
  const workflow = optionalText_(payload.workflow, "AI workflow", 500);
  const motivation = requiredText_(payload.motivation, "Motivation", 600);
  if (motivation.length < 30) {
    throw requestError_("INVALID_FIELD", "Motivation must contain at least 30 characters.");
  }

  ["rules", "understand", "disclose", "data"].forEach(function (key) {
    if (agreed[key] !== true) {
      throw requestError_("CONSENT_REQUIRED", "All registration agreements must be accepted.");
    }
  });

  return {
    clientId: clientId,
    page: optionalText_(payload.page, "Website origin", 250),
    team: { name: teamName, intro: teamIntro },
    leader: cleanLeader,
    members: cleanMembers,
    tools: selectedTools,
    workflow: workflow,
    skills: selectedSkills,
    motivation: motivation,
    agreed: agreed,
  };
}

function validatePerson_(person, label) {
  if (!person || typeof person !== "object" || Array.isArray(person)) {
    throw requestError_("INVALID_FIELD", label + " details are missing.");
  }

  const name = requiredText_(person.name, label + " name", 120);
  const email = requiredText_(person.email, label + " email", 254).toLowerCase();
  const phone = requiredText_(person.phone, label + " phone", 20);
  const roll = optionalText_(person.roll, label + " roll number", 50);
  const department = requiredText_(person.department, label + " department", 120);
  const year = requiredText_(person.year, label + " academic year", 50);

  if (name.length < 2) {
    throw requestError_("INVALID_FIELD", label + " name must contain at least 2 characters.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    throw requestError_("INVALID_FIELD", "Enter a valid email address for " + label.toLowerCase() + ".");
  }
  if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, ""))) {
    throw requestError_("INVALID_FIELD", "Enter a valid 10-digit Indian mobile number for " + label.toLowerCase() + ".");
  }

  return {
    name: name,
    email: email,
    phone: phone.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, ""),
    roll: roll,
    department: department,
    year: year,
  };
}

function requiredText_(value, label, maxLength) {
  if (typeof value !== "string") {
    throw requestError_("INVALID_FIELD", label + " is required.");
  }

  const text = value.trim();
  if (!text || text.length > maxLength) {
    throw requestError_("INVALID_FIELD", label + " is required and must be under " + maxLength + " characters.");
  }
  return text;
}

function optionalText_(value, label, maxLength) {
  if (value == null || value === "") {
    return "";
  }
  if (typeof value !== "string" || value.trim().length > maxLength) {
    throw requestError_("INVALID_FIELD", label + " must be under " + maxLength + " characters.");
  }
  return value.trim();
}

function requiredStringList_(value, label, maxItems, maxItemLength) {
  if (!Array.isArray(value) || value.length < 1 || value.length > maxItems) {
    throw requestError_("INVALID_FIELD", "Select at least one " + label.toLowerCase() + ".");
  }

  return value.map(function (item) {
    return requiredText_(item, label, maxItemLength);
  });
}

function getRegistrationSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw requestError_("SHEET_NOT_FOUND", "This script must be installed from the registration spreadsheet.");
  }

  let sheet = spreadsheet.getSheetByName(REGISTRATION_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(REGISTRATION_SHEET_NAME);
  }

  const neededColumns = REGISTRATION_HEADERS.length;
  if (sheet.getMaxColumns() < neededColumns) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), neededColumns - sheet.getMaxColumns());
  }

  const headerRange = sheet.getRange(1, 1, 1, neededColumns);
  const currentHeaders = headerRange.getDisplayValues()[0];
  const hasExistingHeaders = currentHeaders.some(function (value) {
    return value !== "";
  });

  if (!hasExistingHeaders) {
    headerRange.setValues([REGISTRATION_HEADERS]);
    sheet.setFrozenRows(1);
  } else if (REGISTRATION_HEADERS.some(function (header, index) {
    return currentHeaders[index] !== header;
  })) {
    throw requestError_(
      "SHEET_SCHEMA",
      "The first row of the Registrations sheet doesn't match the expected headers. Don't edit the header row."
    );
  }

  return sheet;
}

function findExistingRegistration_(sheet, clientId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return "";
  }

  const submissionIdColumn = 3;
  const match = sheet
    .getRange(2, submissionIdColumn, lastRow - 1, 1)
    .createTextFinder(clientId)
    .matchEntireCell(true)
    .findNext();

  return match ? String(sheet.getRange(match.getRow(), 2).getDisplayValue()) : "";
}

function createRegistrationId_() {
  const date = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyyMMdd");
  const suffix = Utilities.getUuid().replace(/-/g, "").slice(0, 8).toUpperCase();
  return "AEC-" + date + "-" + suffix;
}

function createRow_(registration, registrationId) {
  const row = [
    new Date(),
    safeCell_(registrationId),
    safeCell_(registration.clientId),
    safeCell_(registration.page),
    safeCell_(registration.team.name),
    safeCell_(registration.team.intro),
    1 + registration.members.length,
    safeCell_(registration.leader.name),
    safeCell_(registration.leader.email),
    safeCell_(registration.leader.phone),
    safeCell_(registration.leader.roll),
    safeCell_(registration.leader.department),
    safeCell_(registration.leader.year),
  ];

  for (let index = 0; index < 3; index += 1) {
    const member = registration.members[index] || {};
    row.push(
      safeCell_(member.name),
      safeCell_(member.email),
      safeCell_(member.phone),
      safeCell_(member.roll),
      safeCell_(member.department),
      safeCell_(member.year)
    );
  }

  row.push(
    safeCell_(registration.tools.join(", ")),
    safeCell_(registration.workflow),
    safeCell_(registration.skills.join(", ")),
    safeCell_(registration.motivation),
    "Yes",
    "Yes",
    "Yes",
    "Yes"
  );
  return row;
}

function safeCell_(value) {
  const text = value == null ? "" : String(value);
  return /^\s*[=+\-@]/.test(text) ? "'" + text : text;
}

function requestError_(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function jsonOutput_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
