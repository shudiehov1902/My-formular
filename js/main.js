
const form = document.getElementById("myForm");


const FACILITY_DATA = {
    "Hala": {
        "Telocvičňa A": [
            "08:00–10:00 — 20€",
            "10:00–12:00 — 25€",
            "18:00–20:00 — 30€"
        ],
        "Telocvičňa B": [
            "09:00–11:00 — 18€",
            "17:00–19:00 — 28€"
        ]
    },
    "Ihrisko": {
        "Futbalové ihrisko": [
            "14:00–16:00 — 35€",
            "16:00–18:00 — 40€"
        ],
        "Tenisové kurty": [
            "08:00–09:30 — 12€",
            "09:30–11:00 — 12€",
            "17:00–18:30 — 15€"
        ]
    },
    "Plaváreň": {
        "25 m bazén": [
            "07:00–08:00 — 10€",
            "20:00–21:00 — 12€"
        ],
        "Wellness zóna": [
            "18:00–19:30 — 18€",
            "19:30–21:00 — 18€"
        ]
    }
};


const inputs = {
    name: document.getElementById("name"),
    surname: document.getElementById("surname"),
    email: document.getElementById("email"),
    age: document.getElementById("age"),
    dob: document.getElementById("dob"),
    messages: document.getElementById("message"),
    facility: document.getElementById("facility"),
    place: document.getElementById("place"),
    gear: document.getElementById("gear"),
    card_number: document.getElementById("card_number"),
    card_name: document.getElementById("card_name"),
    card_expiry: document.getElementById("card_expiry"),
    card_cvc: document.getElementById("card_cvc"),
    card: document.getElementById("section-card"),
    invoice: document.getElementById("section-invoice"),
    inv_name: document.getElementById("inv-name"),
    inv_ico: document.getElementById("inv-ico"),
    inv_dic: document.getElementById("inv-dic"),
    inv_address: document.getElementById("inv-addr"),
    pay_card: document.getElementById("pay_card"),
    pay_invoice: document.getElementById("pay_invoice"),
    pay_cash: document.getElementById("pay_cash"),
    event_birthday   : document.getElementById("event-birthday"),
    event_teambuilding : document.getElementById("event-teambuilding"),
    event_individual : document.getElementById("event-individual"),
    event_group      : document.getElementById("event-group"),
    event_other      : document.getElementById("event-other"),
    event_other_text : document.getElementById("event-other-text"),
    btn_secret_name   :document.getElementById("btn-secret-name"),
    phone_prefix: document.getElementById("phone-prefix"),
    phone_number: document.getElementById("phone-number"),
    phone_e164: document.getElementById("phone-e164"),


}

const errors = {
    name: document.getElementById("error-name"),
    surname: document.getElementById("error-surname"),
    email: document.getElementById("error-email"),
    age: document.getElementById("error-age"),
    dob: document.getElementById("error-dob"),
    messages: document.getElementById("error-message"),
    facility: document.getElementById("error-facility"),
    place: document.getElementById("error-place"),
    gear: document.getElementById("error-gear"),
    card_number: document.getElementById("error-card-number"),
    card_name: document.getElementById("error-card-name"),
    card_expiry: document.getElementById("error-card-expiry"),
    card_cvc: document.getElementById("error-card-cvc"),
    inv_name: document.getElementById("error-inv-name"),
    inv_ico: document.getElementById("error-inv-ico"),
    inv_dic: document.getElementById("error-inv-dic"),
    inv_address: document.getElementById("error-inv-addr"),
    event : document.getElementById("error-event"),
    phone : document.getElementById("error-phone")

}
const COUNTS = {

    name: 30, surname: 30, email: 50, age: 3, messages: 300,

    phone_number: 15, event_other_text: 50,

    card_name: 50, card_number: 19, card_expiry: 5, card_cvc: 3,

    inv_name: 50, inv_ico: 8, inv_dic: 10, inv_address: 50
};
const DIGIT_ONLY_KEYS = new Set(["phone_number","card_number","card_cvc","inv_ico","inv_dic"]);


function validateMessage(value){
    if ((value || "").trim().length > 300) return "Správa môže mať max. 300 znakov.";
    return "";
}
function ensureCounter(key){
    if (!COUNTS[key] || !inputs[key]) return;
    const id = "cnt-" + key;
    if (!document.getElementById(id)) {
        const el = document.createElement("small");
        el.className = "counter";
        el.id = id;
        inputs[key].insertAdjacentElement("afterend", el);
    }
}
function updateCounter(key){
    if (!COUNTS[key] || !inputs[key]) return;
    const el = inputs[key];
    const cnt = document.getElementById("cnt-" + key);
    if (!cnt) return;
    const val = DIGIT_ONLY_KEYS.has(key) ? digitsOnly(el.value) : (el.value || "");
    cnt.textContent = `${val.length} / ${COUNTS[key]}`;
}

Object.keys(COUNTS).forEach(k => { ensureCounter(k); updateCounter(k); });


function getSelectText(sel) {
    if (!sel) return "";
    const opt = sel.options[sel.selectedIndex];
    return opt ? opt.textContent : "";
}
function getRadioByName(name) {
    return document.querySelector(`input[name="${name}"]:checked`);
}
function extractPriceEUR(str) {
    const m = (str || "").match(/(\d+)\s*€/);
    return m ? Number(m[1]) : 0;
}
function selectedEventsSummary() {
    const list = [];
    if (inputs.event_birthday?.checked)   list.push("Narodeninová oslava");
    if (inputs.event_teambuilding?.checked) list.push("Teambuilding");
    if (inputs.event_individual?.checked) list.push("Individuálny tréning");
    if (inputs.event_group?.checked)      list.push("Skupinový tréning");
    if (inputs.event_other?.checked) {
        const v = (inputs.event_other_text.value || "").trim();
        list.push(v ? `Iné: ${v}` : "Iné");
    }
    return list.length ? list.join(", ") : "—";
}

function showHint(key, show) {
    const h = document.getElementById("hint-" + key);
    if (h) h.classList.toggle("show", !!show);
}
function buildE164(prefix, number) {
    const p = digitsOnly(prefix);
    const n = digitsOnly(number);
    return p ? "+" + p + n : "";
}

function validatePhone(prefix, number) {
    const p = (prefix || "").trim();
    const n = digitsOnly(number);

    if (!p) return "Vyberte predvoľbu krajiny.";
    if (!n) return "Zadajte telefónne číslo.";
    if (/^0/.test(n)) return "V medzinárodnom formáte nezačínajte číslom 0.";

    const totalDigits = digitsOnly(p).length + n.length;
    if (totalDigits < 8 || totalDigits > 15) {
        return "Spolu s predvoľbou musí mať 8–15 číslic.";
    }
    return "";
}


const btnAuthor   = document.getElementById("btn-author");
const authorName  = document.getElementById("author-name");

if (btnAuthor && authorName) {
    btnAuthor.addEventListener("click", () => {
        const nowHidden = authorName.classList.toggle("hidden"); // true = скрыт
        btnAuthor.textContent = nowHidden
            ? "Zobraziť meno autora"
            : "Skryť meno autora";
    });
}


function updateEventOtherUI() {
    const show = inputs.event_other.checked;
    inputs.event_other_text.classList.toggle("hidden", !show);
    if (!show) {
        inputs.event_other_text.value = "";
        inputs.event_other_text.classList.remove("error","valid");
    }
}


function validateEventSelection() {
    const anyChecked =
        inputs.event_birthday.checked ||
        inputs.event_teambuilding.checked ||
        inputs.event_individual.checked ||
        inputs.event_group.checked ||
        inputs.event_other.checked;

    if (!anyChecked) return "Vyberte aspoň jednu možnosť.";

    if (inputs.event_other.checked) {
        const v = (inputs.event_other_text.value || "").trim();
        if (v.length < 3) return "Uveďte aspoň 3 znaky pre možnosť „Iné“.";
    }
    return ""
}
function validateInvName(value){
    const v = (value || "").trim();
    if (!v) return "Názov firmy je povinný.";
    if (v.length < 3) return "Názov firmy má mať aspoň 3 znaky.";
    return "";
}
function validateInvICO(value) {
    const s = digitsOnly(value);
    if (s.length !== 8) return "IČO musí mať 8 číslic.";
    if (/^0+$/.test(s)) return "IČO nesmie byť samé nuly.";
    return "";
}

function validateInvDIC(value) {
    const s = digitsOnly(value);
    if (s.length !== 10) return "DIČ musí mať 10 číslic.";
    if (/^0+$/.test(s)) return "DIČ nesmie byť samé nuly.";
    return "";
}

function validateInvAddress(value) {
    const v = (value || "").trim();
    if (!v) return "Adresa je povinná.";
    if (v.length < 5) return "Adresa musí mať aspoň 5 znakov.";
    return "";
}
function setEnabled(ids, enabled) {
    ids.forEach(id => {
        if (!inputs[id]) return;
        inputs[id].disabled = !enabled;
        if (!enabled) {
            inputs[id].classList.remove("error","valid");
            if (errors[id]) errors[id].textContent = "";
        }
    });
}

function updatePaymentUI() {
    const isCard    = inputs.pay_card?.checked;
    const isInvoice = inputs.pay_invoice?.checked;

    inputs.card.classList.toggle("hidden",   !isCard);
    inputs.invoice.classList.toggle("hidden", !isInvoice);

    setEnabled(["card_number","card_name","card_expiry","card_cvc"], isCard);
    setEnabled(["inv_name","inv_ico","inv_dic","inv_address"],       isInvoice);
}


[inputs.pay_card, inputs.pay_invoice, inputs.pay_cash]
    .forEach(r => r && r.addEventListener("change", updatePaymentUI));
updatePaymentUI();

function digitsOnly(s) {
    return (s || "").replace(/\D/g, "");
}


function luhnCheck(value) {
    const s = digitsOnly(value);
    let sum = 0, dbl = false;
    for (let i = s.length - 1; i >= 0; i--) {
        let d = s.charCodeAt(i) - 48;
        if (dbl) {
            d *= 2;
            if (d > 9) d -= 9;
        }
        sum += d;
        dbl = !dbl;
    }
    return s.length >= 13 && s.length <= 19 && (sum % 10 === 0);
}

function validateCardNumber(value) {
    const s = digitsOnly(value);
    if (!s) return " Card number is required.";
    if (s.length < 13 || s.length > 19) return " Card number must be 13–19 digits.";
    if (!luhnCheck(s)) return " Card number is invalid.";
    return "";
}

function validateCardExpiry(value) {
    const only = digitsOnly(value);
    if (only.length !== 4) return " Expiry should be MMYY.";
    const mm = parseInt(only.slice(0, 2), 10);
    const yy = parseInt(only.slice(2), 10);
    if (mm < 1 || mm > 12) return " Month should be between 01 and 12.";
    const fullYear = 2000 + yy;


    const expEnd = new Date(fullYear, mm, 0, 23, 59, 59, 999);
    const now = new Date();
    if (expEnd < now) return " Card is expired.";


    const maxFuture = new Date();
    maxFuture.setFullYear(maxFuture.getFullYear() + 15);
    if (expEnd > maxFuture) return " Expiry year is too far in the future.";

    return "";
}

function validateCardCVC(value) {
    const s = digitsOnly(value);
    if (s.length !== 3) return " CVC should be 3 digits.";
    return "";
}

function validateCardName(value) {
    if ((value || "").trim().length >= 3) return "";
    return " Name should be at least 3 characters.";
}

function fillSelect(selectEl, items, placeholder){
    selectEl.innerHTML = "";
    const opt0 = document.createElement("option");
    opt0.value = "";
    opt0.textContent = placeholder || "— vyberte —";
    selectEl.appendChild(opt0);

    items.forEach(v => {
        const opt = document.createElement("option");
        opt.value = v;
        opt.textContent = v;
        selectEl.appendChild(opt);
    });
}


function validateSelect(value, msg){
    return (!value || value.trim() === "") ? (msg || "Táto položka je povinná.") : "";
}


fillSelect(inputs.facility, Object.keys(FACILITY_DATA), "— vyberte typ priestoru —");


inputs.facility.addEventListener("change", () => {
    const typ = inputs.facility.value;

    fillSelect(inputs.place, [], "— najprv vyberte typ —");
    inputs.place.disabled = true;
    fillSelect(inputs.gear, [], "— najprv vyberte miesto —");
    inputs.gear.disabled = true;


    if (typ && FACILITY_DATA[typ]){
        fillSelect(inputs.place, Object.keys(FACILITY_DATA[typ]), "— vyberte miesto —");
        inputs.place.disabled = false;
    }


    const err = validateSelect(typ, "Vyberte typ priestoru.");
    errors.facility.textContent = err;
});

inputs.place.addEventListener("change", () => {
    const typ = inputs.facility.value;
    const place = inputs.place.value;


    fillSelect(inputs.gear, [], "— najprv vyberte miesto —");
    inputs.gear.disabled = true;


    if (typ && place && FACILITY_DATA[typ]?.[place]){
        fillSelect(inputs.gear, FACILITY_DATA[typ][place], "— vyberte výbavu —");
        inputs.gear.disabled = false;
    }


    errors.place.textContent = validateSelect(place, "Vyberte konkrétne miesto.");
});

inputs.gear.addEventListener("change", () => {
    errors.gear.textContent = validateSelect(inputs.gear.value, "Vyberte výbavu.");
});
function calcAgeFromDob(dobStr){
    if(!dobStr) return null;
    const dob = new Date(dobStr);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age;
}
function validateName(value){
    if(!value.trim()){
        return "Meno je povinné";
    }
    if(value.length < 3){
        return "Meno musí mať aspoň 3 znaky. "
    }
    return "";



}

function validateSurname(value){
    if(!value.trim()){
        return "Priezvisko je povinné"
    }
    if(value.length < 3){
        return "Priezvisko  musí mať aspoň 3 znaky. "
    }
    if(value.length > 30){
        return "Priezvisko  musí mať max 30 znakov."
    }
    return "";

}

function validateEmail(value) {
    const v = (value || "").trim();
    if (!v) return "E-mail je povinný.";
    if (/\s/.test(v)) return "E-mail nesmie obsahovať medzery.";

    const atCount = (v.match(/@/g) || []).length;
    if (atCount !== 1) return "E-mail musí obsahovať presne jeden „@“.";

    const [local, domain] = v.split("@");
    if (!local || local.length < 3) return "Pred „@“ musia byť aspoň 3 znaky.";

    // min. 2 domény (napr. example.com), bez prázdnych častí
    if (!domain || domain.startsWith(".") || domain.endsWith(".")) {
        return "Za „@“ musí byť platná doména.";
    }
    const labels = domain.split(".");
    if (labels.length < 2) {
        return "Musí byť aspoň 2 úrovne domény (napr. example.com).";
    }

    // TLD: 2–4 písmená
    const tld = labels[labels.length - 1];
    if (!/^[A-Za-z]{2,4}$/.test(tld)) {
        return "Vrcholová doména (TLD) má mať 2–4 písmená.";
    }

    const labelRe = /^[A-Za-z0-9-]{1,63}$/;
    for (let i = 0; i < labels.length - 1; i++) {
        const lab = labels[i];
        if (!labelRe.test(lab) || lab.startsWith("-") || lab.endsWith("-")) {
            return "Doménové časti môžu obsahovať len písmená, číslice a „-“ (nie na zač./konci).";
        }
    }


    const localRe = /^[A-Za-z0-9._%+-]+$/;
    if (!localRe.test(local)) {
        return "Neplatná lokálna časť e-mailu.";
    }
    if(value.trim().length>50){
        return "Email musí mať max. 50 znakov."
    }

    return "";
}


function validateAge(value){
    if (value === "" || value === null || value === undefined) {
        return "Vek je povinný";
    }
    const n = Number(value);


    if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0 || n > 120) {
        return "Nevalidný vek";
    }

    if(value.trim().length>3){
        return "Vek musí mať max. 3 znaky."

    }


    const dobVal = inputs.dob.value;
    if (dobVal) {
        const expected = calcAgeFromDob(dobVal);
        if (expected !== null && n !== expected) {
            return "Vek nie je spravný podľa datumu narodenia.";
        }
    }
    return "";
}

function validateDob(value){
    if(!value){
        return "Dátum narodenia je povinný."
    }
    const dob = new Date(value);
    const today = new Date();
    if(dob >= today){
        return "Dátum narodenia musí byť v minulosti."
    }
    const ageVal = inputs.age.value.trim();
    const expected = calcAgeFromDob(value);
    if (ageVal !== "" && expected !== null && Number(ageVal) !== expected){
        return "Date of birth does not match age.";
    }
    return "";
}


Object.keys(inputs).forEach(key => {
    if (key === "card" || key === "invoice") return;
    const el = inputs[key];
    if (!el) return;
    el.addEventListener("focus", () => showHint(key, true));


    el.addEventListener("blur", () => {
        el.dataset.touched = "1";
        showHint(key, false);
        const evName = (el.type === "radio" || el.tagName === "SELECT") ? "change" : "input";
        el.dispatchEvent(new Event(evName, { bubbles: false }));
    });
    const evt = (el.type === "radio" || el.tagName === "SELECT") ? "change" : "input";
    el.addEventListener(evt, () => {
        const raw = el.type === "checkbox" ? (el.checked ? "1" : "") : el.value;
        let errorMessage = "";

        const isCard    = inputs.pay_card && inputs.pay_card.checked;
        const isInvoice = inputs.pay_invoice && inputs.pay_invoice.checked;

        // если переключили способ оплаты — обновим UI секций
        if (key === "pay_card" || key === "pay_invoice" || key === "pay_cash") {
            if (typeof updatePaymentUI === "function") updatePaymentUI();
        }


        if (
            key === "event_birthday" ||
            key === "event_teambuilding" ||
            key === "event_individual" ||
            key === "event_group" ||
            key === "event_other"
        ) {
            updateEventOtherUI();
            const msg = validateEventSelection();
            errors.event.textContent = msg;


            const ot = inputs.event_other_text;
            if (inputs.event_other.checked) {
                if ((ot.value || "").trim().length >= 3) {
                    ot.classList.add("valid"); ot.classList.remove("error");
                } else {
                    ot.classList.add("error"); ot.classList.remove("valid");
                }
            } else {
                ot.classList.remove("error","valid");
            }
            return;
        }

        if (key === "event_other_text") {
            const msg = validateEventSelection();
            errors.event.textContent = msg;
            if (inputs.event_other.checked) {
                if ((inputs.event_other_text.value || "").trim().length >= 3) {
                    inputs.event_other_text.classList.add("valid");
                    inputs.event_other_text.classList.remove("error");
                } else {
                    inputs.event_other_text.classList.add("error");
                    inputs.event_other_text.classList.remove("valid");
                }
            }
            return;
        }



        if (key === "card_expiry") {
            const d = digitsOnly(raw).slice(0, 4);
            const fmt = d.length > 2 ? d.slice(0,2) + "/" + d.slice(2) : d;
            if (el.value !== fmt) el.value = fmt;
        }


        if (key === "dob") {
            const autoAge = calcAgeFromDob(inputs.dob.value.trim());
            if (autoAge !== null) inputs.age.value = String(autoAge);
        }


        if (key === "name")     errorMessage = validateName(raw);
        if (key === "surname")  errorMessage = validateSurname(raw);
        if (key === "email")    errorMessage = validateEmail(raw);
        if (key === "age")      errorMessage = validateAge(raw);
        if (key === "dob")      errorMessage = validateDob(raw);
        if (key === "messages") errorMessage = validateMessage(raw);
        if (key === "facility") errorMessage = validateSelect(raw, "Vyberte typ priestoru.");
        if (key === "phone_number") {
            const d = digitsOnly(el.value).slice(0, 15);
            if (el.value !== d) el.value = d;
            updateCounter("phone_number");
        }


        if (key === "phone_prefix" || key === "phone_number") {
            const msg = validatePhone(inputs.phone_prefix.value, inputs.phone_number.value);
            errors.phone.textContent = msg;

            [inputs.phone_prefix, inputs.phone_number].forEach(ctrl => {
                if (!ctrl) return;
                ctrl.classList.toggle("error", !!msg);
                ctrl.classList.toggle("valid", !msg);
            });


            inputs.phone_e164.value = msg ? "" : buildE164(inputs.phone_prefix.value, inputs.phone_number.value);

            return;
        }


        if (isCard) {
            if (key === "card_name")   errorMessage = validateCardName(raw);
            if (key === "card_number") errorMessage = validateCardNumber(raw);
            if (key === "card_expiry") {
                const d = digitsOnly(raw).slice(0, 4);
                const fmt = d.length > 2 ? d.slice(0,2) + "/" + d.slice(2) : d;
                if (el.value !== fmt) el.value = fmt;
                updateCounter("card_expiry");
                errorMessage = validateCardExpiry(raw);
            }
            if (key === "card_cvc")    errorMessage = validateCardCVC(raw);
        }


        if (key === "inv_ico") {

            const d = digitsOnly(el.value).slice(0, 8);
            if (el.value !== d) el.value = d;
        }
        if (key === "inv_dic") {
            const d = digitsOnly(el.value).slice(0, 10);
            if (el.value !== d) el.value = d;
        }


        if (isInvoice) {
            if (key === "inv_name") {
                errorMessage = validateInvName(raw);
            }

            if (key === "inv_ico") {
                const d = digitsOnly(el.value).slice(0, 8);
                if (el.value !== d) el.value = d;
                updateCounter("inv_ico");
                errorMessage = validateInvICO(el.value);
            }

            if (key === "inv_dic") {
                const d = digitsOnly(el.value).slice(0, 10);
                if (el.value !== d) el.value = d;
                updateCounter("inv_dic");
                errorMessage = validateInvDIC(el.value);
            }

            if (key === "inv_address") {
                errorMessage = validateInvAddress(raw);
            }

        } else if (
            key === "inv_name" || key === "inv_ico" || key === "inv_dic" || key === "inv_address"
        ) {

            if (errors[key]) errors[key].textContent = "";
            el.classList.remove("error","valid");
            return;
        }


        updateCounter(key);


        const touched = el.dataset.touched === "1";


        if (errors[key]) errors[key].textContent = touched ? (errorMessage || "") : "";


        el.classList.toggle("error", touched && !!errorMessage);
        el.classList.toggle("valid", touched && !errorMessage && (el.type !== "checkbox" ? !!el.value : !!el.checked));


        if (key === "dob") {
            const ageErr = validateAge(inputs.age.value.trim());
            errors.age.textContent = ageErr || "";
            inputs.age.classList.toggle("error", !!ageErr);
            inputs.age.classList.toggle("valid", !ageErr);
        }
    });
});



const preview = {
    overlay: document.getElementById("preview-overlay"),
    content: document.getElementById("preview-content"),
    totalEl: document.getElementById("preview-total"),
    btnEdit: document.getElementById("preview-edit"),
    btnSend: document.getElementById("preview-send"),
};

function buildPreview() {

    const gender = getRadioByName("Pohlavie")?.parentElement?.textContent.trim() || "—";

    const facilityText = getSelectText(inputs.facility);
    const placeText    = getSelectText(inputs.place);
    const gearText     = getSelectText(inputs.gear);


    const price = extractPriceEUR(gearText);


    const payment = inputs.pay_card.checked ? "Kreditná karta"
        : inputs.pay_invoice.checked ? "Platba na faktúru"
            : "Hotovosť";

    let payDetails = "—";
    if (inputs.pay_card.checked) {
        const last4 = (digitsOnly(inputs.card_number.value) || "").slice(-4);
        payDetails = `Držiteľ: ${inputs.card_name.value || "—"}, Exp: ${inputs.card_expiry.value || "—"}, Karta: •••• ${last4 || "—"}`;
    } else if (inputs.pay_invoice.checked) {
        payDetails = [
            `Firma: ${inputs.inv_name.value || "—"}`,
            `IČO: ${inputs.inv_ico.value || "—"}`,
            `DIČ: ${inputs.inv_dic.value || "—"}`,
            `Adresa: ${inputs.inv_address.value || "—"}`,
        ].join(" | ");
    }


    const phoneFull = buildE164(inputs.phone_prefix.value, inputs.phone_number.value) || "—";

    const dl = `
    <dl>
      <dt>Meno</dt><dd>${inputs.name.value || "—"}</dd>
      <dt>Priezvisko</dt><dd>${inputs.surname.value || "—"}</dd>
      <dt>Email</dt><dd>${inputs.email.value || "—"}</dd>
      <dt>Vek / Dátum nar.</dt><dd>${inputs.age.value || "—"} / ${inputs.dob.value || "—"}</dd>
      <dt>Pohlavie</dt><dd>${gender}</dd>
      <dt>Telefón</dt><dd>${phoneFull}</dd>
      <dt>Udalosť</dt><dd>${selectedEventsSummary()}</dd>
      <dt>Priestor</dt><dd>${facilityText || "—"}</dd>
      <dt>Miesto</dt><dd>${placeText || "—"}</dd>
      <dt>Časový úsek</dt><dd>${gearText || "—"}</dd>
      <dt>Platba</dt><dd>${payment}</dd>
      <dt>Detaily platby</dt><dd>${payDetails}</dd>
      <dt>Správa</dt><dd>${(inputs.messages.value || "—").replace(/\n/g,"<br>")}</dd>
    </dl>
  `;
    preview.content.innerHTML = dl;
    preview.totalEl.textContent = price ? `${price} €` : "0 €";
}

function openPreview() {
    buildPreview();
    preview.overlay.classList.remove("hidden");
}
function closePreview() {
    preview.overlay.classList.add("hidden");
}
if (preview.btnEdit) preview.btnEdit.addEventListener("click", closePreview);
if (preview.overlay) preview.overlay.addEventListener("click", (e) => {
    if (e.target === preview.overlay) closePreview(); // клик по фону закрывает
});
if (preview.btnSend) preview.btnSend.addEventListener("click", () => {

    HTMLFormElement.prototype.submit.call(form);
});



form.addEventListener("submit", (event) => {
    event.preventDefault();


    const name = inputs.name.value.trim();
    const surname = inputs.surname.value.trim();
    const email = inputs.email.value.trim();
    const age = inputs.age.value.trim();
    const dob = inputs.dob.value.trim();
    const messages = inputs.messages.value.trim();
    const facility = inputs.facility.value;
    const place = inputs.place.value;
    const gear = inputs.gear.value;

    const payMethod = inputs.pay_card.checked
        ? "card"
        : (inputs.pay_invoice.checked ? "invoice" : "cash");



    const validationErrors = {
        name: validateName(name),
        surname: validateSurname(surname),
        email: validateEmail(email),
        age: validateAge(age),
        dob: validateDob(dob),
        messages: validateMessage(messages),
        facility: validateSelect(facility, "Vyberte typ priestoru."),
        place: validateSelect(place, "Vyberte konkrétne miesto."),
        gear: validateSelect(gear, "Vyberte výbavu."),


    };


    if (payMethod === "card") {
        const card_number = inputs.card_number.value.trim();
        const card_name   = inputs.card_name.value.trim();
        const card_expiry = inputs.card_expiry.value.trim();
        const card_cvc    = inputs.card_cvc.value.trim();

        validationErrors.card_number = validateCardNumber(card_number);
        validationErrors.card_name   = validateCardName(card_name);
        validationErrors.card_expiry = validateCardExpiry(card_expiry);
        validationErrors.card_cvc    = validateCardCVC(card_cvc);
    } else if (payMethod === "invoice") {
        const inv_name    = inputs.inv_name.value.trim();
        const inv_ico     = inputs.inv_ico.value.trim();
        const inv_dic     = inputs.inv_dic.value.trim();
        const inv_address = inputs.inv_address.value.trim();

        validationErrors.inv_name    = validateInvName();
        validationErrors.inv_ico     = validateInvICO(inv_ico);
        validationErrors.inv_dic     = validateInvDIC(inv_dic);
        validationErrors.inv_address = validateInvAddress(inv_address);

    }
    else {
        ["card_number","card_name","card_expiry","card_cvc"].forEach(k => {
            if (errors[k]) errors[k].textContent = "";
            if (inputs[k]) inputs[k].classList.remove("error","valid");
        });
    }


    if (payMethod === "invoice") {
        const inv_name    = inputs.inv_name.value.trim();
        const inv_ico     = inputs.inv_ico.value.trim();
        const inv_dic     = inputs.inv_dic.value.trim();
        const inv_address = inputs.inv_address.value.trim();

        validationErrors.inv_name    = validateInvName(inv_name);
        validationErrors.inv_ico     = validateInvICO(inv_ico);
        validationErrors.inv_dic     = validateInvDIC(inv_dic);
        validationErrors.inv_address = validateInvAddress(inv_address);
    } else {
        ["inv_name","inv_ico","inv_dic","inv_address"].forEach(k => {
            if (errors[k]) errors[k].textContent = "";
            if (inputs[k]) inputs[k].classList.remove("error","valid");
        });
    }



    let hasErrors = false;

    const phoneErr = validatePhone(inputs.phone_prefix.value, inputs.phone_number.value);
    errors.phone.textContent = phoneErr;
    [inputs.phone_prefix, inputs.phone_number].forEach(ctrl => {
        ctrl.classList.toggle("error", !!phoneErr);
        ctrl.classList.toggle("valid", !phoneErr);
    });
    inputs.phone_e164.value = phoneErr ? "" : buildE164(inputs.phone_prefix.value, inputs.phone_number.value);
    if (phoneErr) hasErrors = true;

    const eventErr = validateEventSelection();
    errors.event.textContent = eventErr;
    if (eventErr) hasErrors = true;



    Object.keys(validationErrors).forEach(key => {
        const msg = validationErrors[key];
        if (!errors[key] || !inputs[key]) return;
        if (msg) {
            errors[key].textContent = msg;
            inputs[key].classList.add("error");
            inputs[key].classList.remove("valid");
            hasErrors = true;
        } else {
            errors[key].textContent = "";
            inputs[key].classList.remove("error");
            inputs[key].classList.add("valid");
        }
    });

    if (!hasErrors) { openPreview(); }
});

