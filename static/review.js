// Week 6 — Review panel for the Engineering Student Profile form.
// Flow: Submit -> validate -> show read-only review -> Edit OR Confirm & Submit.

// ---------- 1. SELECT the elements we need (slide 32, step 1) ----------
const form = document.getElementById("profile-form");
const panel = document.getElementById("review-panel");
const reviewList = document.getElementById("review-list");
const editBtn = document.getElementById("edit-btn");
const confirmBtn = document.getElementById("confirm-btn");


// ---------- 2. Helper functions to read each kind of control (slides 33–36) ----------

// text / email / number / date / textarea  (slide 33)
function readValue(id) {
  return document.getElementById(id).value;
}

// single <select>: the visible text (e.g. "Civil Engineering") instead of the value ("civil")
function readSelectText(id) {
  const select = document.getElementById(id);
  return select.options[select.selectedIndex]?.text || "";
}

// radio group: the one that is checked, or "" if none  (slide 34)
function readRadio(name) {
  return document.querySelector('input[name="' + name + '"]:checked')?.value || "";
}

// checkbox group: an ARRAY of every ticked value  (slide 35)
function readCheckboxes(name) {
  return [...document.querySelectorAll('input[name="' + name + '"]:checked')]
    .map(cb => cb.value);
}

// <select multiple>: an ARRAY of the visible text of every chosen option  (slide 36)
function readMultiSelect(id) {
  return [...document.getElementById(id).selectedOptions]
    .map(opt => opt.text);
}



// ---------- 3. Collect every field into one object ----------
// key = label shown in the panel, value = what the user entered
function collectFormData() {
  return {
    "Student ID": readValue("stdId"),
    "Full Name": readValue("fname"),
    "Email": readValue("email"),
    "Phone": readValue("phone"),
    "Date of Birth": readValue("birthdate"),
    "Portfolio / GitHub": readValue("portfolio"),
    "GIN446 Site": readValue("gin446"),
    "Major": readSelectText("major"),
    "GPA": readValue("gpa"),
    "Credits Completed": readValue("credits"),
    "Graduation Season": readRadio("graduation"),
    "Graduation Month": readValue("graduation_month"),
    "Internship Completed": readRadio("internship_completed"),
    "Skills": readCheckboxes("skills"),               // array (several values)
    "Programming Language": readValue("language"),
    "Software": readMultiSelect("software"),          // array (several values)
    "Project Title": readValue("project_title"),
    "Project Area": readSelectText("project_area"),
    "Project Description": readValue("description"),
    "Team Size": readValue("team_size"),
    "Project Color": readValue("project_color"),
    "Meeting Date": readValue("meeting_date"),
    "Meeting Time": readValue("meeting_time"),
    "Confirmed": document.getElementById("confirmation").checked ? "Yes" : "No"
  };
}


// ---------- 4. Build the read-only review panel from the data (slide 53) ----------
function fillReviewPanel(data) {
  reviewList.textContent = "";                    // clear the previous review

  for (const label in data) {                     // go through every key of the object
    let value = data[label];

    // multi-value fields (Skills, Software) are arrays: join them into one line
    if (Array.isArray(value)) {
      value = value.join(", ");
    }

    const li = document.createElement("li");        // create a node
    li.textContent = label + ": " + (value || "—"); // set its text (safe, read-only)
    reviewList.appendChild(li);                     // add it to the page
  }
}



// ---------- 5. Show / hide the panel with a CSS class (slide 38) ----------
function openPanel() {
  form.classList.add("hidden");     // hide the form (NOT deleted, so its data stays)
  panel.classList.add("open");      // show the panel
  panel.scrollIntoView({ behavior: "smooth" });   // scroll to the panel
}

function closePanel() {
  panel.classList.remove("open");   // hide the panel
  form.classList.remove("hidden");  // show the form again, with all its answers
  form.scrollIntoView({ behavior: "smooth" });    // scroll back to the form
}


// ---------- 6. LISTEN: intercept the submit (slides 51, 52) ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();               // stop the form from going to the server

  if (!form.checkValidity()) {      // any required / pattern / min / max rule failing?
    form.reportValidity();          // show the browser's warning bubbles
    return;                         // stop: the panel never opens
  }

  // form is valid -> collect, fill the panel, show it
  fillReviewPanel(collectFormData());
  openPanel();
});



// ---------- 6. LISTEN: intercept the submit (slides 51, 52) ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();               // stop the form from going to the server

  if (!form.checkValidity()) {      // any required / pattern / min / max rule failing?
    form.reportValidity();          // show the browser's warning bubbles
    return;                         // stop: the panel never opens
  }

  // form is valid -> collect, fill the panel, show it
  fillReviewPanel(collectFormData());
  openPanel();
});



// ---------- 7. Edit: back to the form, answers still there (slide 38) ----------
editBtn.addEventListener("click", closePanel);



// ---------- 8. Confirm & Submit: really send it to Flask ----------
confirmBtn.addEventListener("click", function () {
  // form.submit() sends the form WITHOUT firing the "submit" event,
  // so our listener in section 6 does not catch it again (no infinite loop).
  // (form.requestSubmit() WOULD fire the event and get intercepted again.)
  form.submit();
});