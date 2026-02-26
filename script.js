// =========================================
// 1. MODELE TEXT (PROCEDURI COMPLETE RP)
// =========================================
const modeleRapoarte = {
    "Luxatie": "S-a efectuat examinarea membrului, observându-se luxația. S-a montat o atelă ghipsată pentru imobilizarea zonei (gleznă/tibie/genunchi/cot/umăr), s-au prescris analgezice și antiinflamatoare (Voltaren), iar pacientul a fost ajutat să urce pe targă.",
    "Accident Masina/Moto": "S-a examinat pacientul folosind metoda P.A.S. (Privește, Ascultă, Simte). S-a aplicat guler cervical pentru stabilizarea coloanei, s-au dezinfectat rănile vizibile cu betadină/apă oxigenată și comprese sterile, urmate de bandajare și transport pe targă.",
    "Stop Cardio": "La examinare s-a constatat absența pulsului și stopul cardio-respirator. S-a început masajul cardiac extern asociat cu ventilație (30 compresii la 2 ventilații). S-a administrat 1ml de Atropină intravenos și s-a utilizat defibrilatorul cu patch-uri sub clavicula dreaptă și axila stângă. Pacient conectat la aparate în ambulanță.",
    "Explozie Benzinarie": "S-a constatat prezența arsurilor de gradul 1/2/3. S-a aplicat cremă Dermazin în strat generos, urmată de folie specială pentru arsuri. Pacientul a fost urcat pe targă și conectat la monitorul de funcții vitale din ambulanță.",
    "Cai Respiratorii Blocate": "Pacientul a fost găsit fără puls și cu respirație blocată de un obiect neidentificat. S-a utilizat aspiratorul din geanta medicală pentru eliberarea căilor aeriene, urmat de masaj cardiac extern până la revenirea pacientului și așezarea în poziție de siguranță.",
    "Accident Rutier": "S-a securizat zona și s-a extras pacientul din vehicul. S-a aplicat gulerul cervical, s-au verificat reflexele pupilare și s-a procedat la imobilizarea pe placa spinală.",
    "Plaga Impuscata": "S-a localizat plaga și s-a aplicat hemostază presională. S-a curățat zona cu soluție salină, s-a aplicat pansament compresiv steril și s-a monitorizat pacientul pentru șoc hipovolemic.",
    "Supradoza": "S-a verificat reactivitatea pacientului. S-a administrat oxigen prin mască, s-a efectuat lavaj gastric și s-a administrat antidot specific. Monitorizare constantă a saturației de oxigen.",
    "Fractura": "S-a examinat zona afectată și s-a confirmat fractura prin palpare. S-a montat atela vacuumatică, s-a verificat circulația distală și s-a administrat calmant intravenos.",
    "Consult": "S-a efectuat anamneza și controlul funcțiilor vitale (tensiune, puls, temperatură). Nu au fost depistate anomalii, pacientul primind recomandări de odihnă.",
    "Soc Anafilactic": "S-a identificat reacția alergică severă (edem, dificultăți respiratorii). S-a administrat Epinefrină intramuscular și hidrocortizon. Pacientul a fost stabilizat cu oxigen.",
    "Dureri Insuportabile": "S-a evaluat nivelul durerii pe scara 1-10. S-a instalat o linie venoasă pentru administrarea de analgezice puternice și s-a monitorizat reacția pacientului la medicație.",
    "Pacient Inecat": "Victimă extrasă din apă. S-a eliberat apa din căile respiratorii prin manevre de drenaj, s-a administrat oxigen sub presiune și s-a monitorizat temperatura corporală."
};

// =========================================
// 2. VARIABILE GLOBALE
// =========================================
let cazCurent = "Nespecificat";
let descriereCurenta = "Vă rugăm selectați un tip de intervenție.";
let genSelectat = "Nespecificat";
let transportSpital = "NU";
let spitalSelectat = "";

// =========================================
// 3. LOGICĂ INTERFAȚĂ
// =========================================

// DROPDOWN LOCATIE
function toggleDatalist(show) {
    const dropdown = document.getElementById('custom-dropdown');
    if (dropdown) dropdown.style.display = show ? 'block' : 'none';
}

function selectStrada(nume) {
    const input = document.getElementById('locatie');
    if (input) {
        input.value = nume;
        toggleDatalist(false);
        generareLive();
    }
}

// DROPDOWN SPITAL
function toggleSpitalList(show) {
    const dropdown = document.getElementById('spital-dropdown');
    if (dropdown) dropdown.style.display = show ? 'block' : 'none';
}

function selectSpital(nume) {
    const input = document.getElementById('spital_destinatie');
    if (input) {
        input.value = nume;
        spitalSelectat = nume;
        toggleSpitalList(false);
        generareLive();
    }
}

function setGen(gen, element) {
    genSelectat = gen;
    element.parentElement.querySelectorAll('.btn-gen').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    generareLive();
}

function setTransport(optiune, element) {
    transportSpital = optiune;
    const spitalContainer = document.getElementById('selectie-spital-container');
    
    if (optiune === 'DA') {
        spitalContainer.style.display = 'block';
    } else {
        spitalContainer.style.display = 'none';
        spitalSelectat = ""; 
        if(document.getElementById('spital_destinatie')) document.getElementById('spital_destinatie').value = "";
    }

    element.parentElement.querySelectorAll('.btn-transport').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    generareLive();
}

function selecteazaCaz(tip, element) {
    cazCurent = tip;
    descriereCurenta = modeleRapoarte[tip] || "Procedură nespecificată.";
    if (element) {
        element.parentElement.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
        element.classList.add('active');
    }
    generareLive();
}

// =========================================
// 4. GENERARE RAPORT
// =========================================

function generareLive() {
    const nume = document.getElementById('nume')?.value || "[NUME PACIENT]";
    const id = document.getElementById('id_pacient')?.value || "[ID]";
    const medic = document.getElementById('medic')?.value || "[NUME MEDIC]";
    const locatie = document.getElementById('locatie')?.value || "[LOCAȚIE NESPECIFICATĂ]";
    const cost = document.getElementById('cost-tratament')?.value || "0";
    const dataAcum = new Date().toLocaleString('ro-RO');

    // Logică afișare transport în raport
    let textTransport = transportSpital;
    if (transportSpital === 'DA' && spitalSelectat !== "") {
        textTransport = `DA (${spitalSelectat})`;
    }

    const raportFinal = `[ RAPORT MEDICAL DEPARTAMENTAL ]
-----------------------------------------
DATA/ORA: ${dataAcum}
LOCAȚIE: ${locatie}
MEDIC UNITATE: ${medic}
-----------------------------------------
PACIENT: ${nume}
ID/CNP: ${id}
GEN: ${genSelectat}

DIAGNOSTIC: ${cazCurent}
PROCEDURI: ${descriereCurenta}

--- PROTOCOL FINAL ---
TRANSPORT SPITAL: ${textTransport}
COST TRATAMENT: ${cost}$
STARE FINALĂ: Sub observație / Stabilizat
-----------------------------------------
Eliberat de: Eclipse Medical Tower`;

    const textarea = document.getElementById('raport-final');
    if (textarea) textarea.value = raportFinal;
}

// =========================================
// 5. FUNCȚII COPIERE & RESET
// =========================================

function copiazaText() {
    const textRaport = document.getElementById("raport-final");
    if (!textRaport) return;
    textRaport.select();
    document.execCommand("copy");
    
    const btn = document.getElementById("btn-copy-desc");
    if (btn) {
        const originalText = btn.innerText;
        btn.innerText = "COPIAT! ✅";
        setTimeout(() => { btn.innerText = originalText; }, 2000);
    }
}

function copiazaTitlu() {
    const nume = document.getElementById('nume')?.value || "NESPECIFICAT";
    const titlu = `RAPORT MEDICAL: ${cazCurent} | PACIENT: ${nume}`;
    navigator.clipboard.writeText(titlu).then(() => {
        const btn = document.getElementById("btn-copy-titles");
        if (btn) {
            const originalText = btn.innerText;
            btn.innerText = "TITLU COPIAT! ✅";
            setTimeout(() => { btn.innerText = originalText; }, 2000);
        }
    });
}

function reseteazaFormular() {
    document.getElementById('confirm-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('confirm-modal').style.display = 'none';
}

function confirmReset() {
    document.querySelectorAll('input').forEach(i => i.value = (i.id === 'cost-tratament' ? "0" : ""));
    cazCurent = "Nespecificat";
    descriereCurenta = "Vă rugăm selectați un tip de intervenție.";
    genSelectat = "Nespecificat";
    transportSpital = "NU";
    spitalSelectat = "";
    document.getElementById('selectie-spital-container').style.display = 'none';
    document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    
    generareLive();
    closeModal();
}

window.onload = generareLive;