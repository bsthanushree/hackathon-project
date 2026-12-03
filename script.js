const T={
en:{title:"Arogya Report Reader",tabs:["🏠 Home","📄 Scan report","📊 My results","↔ Compare","💬 Ask my report","🩺 Doctor visit","💊 Tablet scanner","⏰ Reminders","🔊 Voice","📖 Dictionary","📈 Timeline"],
scanH:"Scan your medical report",scanP:"Add your lab values and we’ll explain each one in simple words, with a green, yellow or red signal.",
fmt:"One test per line: name, value, unit, reference range. Example: Haemoglobin 11.2 g/dL 13.0-17.0",
upl:"Upload a .txt or .csv report",uplNote:"Photos and scanned PDFs need a text-recognition (OCR) service, which this demo page doesn’t include. Paste the values below instead.",
upl2:"Upload a report photo or file",ocrHint:"Upload a photo of your report and Claude will read the values into the box below. The photo is sent to Claude to be read. Check the values before you continue. .txt and .csv files also work.",ocrBusy:"Reading your photo… this can take a few seconds.",ocrDone:"Values read from your photo. Check them against the original, fix any mistakes, then press “Explain my report”.",ocrNone:"No lab values found in that photo. Try a sharper, well-lit photo of the results table.",ocrNo:"Photo reading isn’t available in this view. Open the page while signed in to Claude, or paste the values below.",ocrErr:"Couldn’t read the photo. Please try again in a moment.",sample:"Load sample report",analyse:"Explain my report",noData:"No results yet. Load the sample or paste your values on the first tab.",
resH:"Your results",g:"Normal",y:"Review with doctor",r:"Needs prompt attention",ref:"Reference",high:"high",low:"low",
what:"What it measures",mean:"What this result may mean",listen:"Listen",all:"Read all aloud",
legend:"Green: within the lab’s reference range. Yellow: outside the range, review with a doctor. Red: far outside the range, seek prompt medical advice.",
cmpH:"Compare with an earlier report",cmpP:"The sample earlier report is loaded for demonstration.",prev:"Earlier",cur:"Now",chg:"Change",imp:"Improving",wor:"Worsening",unc:"Unchanged",
askH:"Ask about your report",askP:"Try: What does haemoglobin mean? Which values are abnormal?",askPh:"Type your question",send:"Ask",mic:"Speak",
hello:"Hi! Ask me about any test in your report.",nf:"I couldn’t match that to a test in your report. Try a test name, such as haemoglobin or glucose, or ask which values are abnormal.",allOk:"All your values are within the reference range.",abn:"Values outside the range: ",
docH:"Prepare for your doctor visit",qH:"Questions to ask",sH:"Summary of abnormal results",none:"No abnormal results to list.",copy:"Copy summary",print:"Print or save as PDF",copied:"Copied",
q1:"Why is my {n} {d}, and what could be causing it?",q2:"Do I need any follow-up tests?",q3:"What changes in food, activity or medicines would help?",q4:"When should I repeat this test?",
vH:"Regional language voice assistant",vP:"Listen to your explanations in Kannada or English, and ask questions with your voice.",vRead:"Read my summary aloud",vNoKn:"This device has no Kannada voice installed. Add one in your device’s text-to-speech settings, or switch to English.",vNoMic:"Voice input isn’t supported in this browser. Type your question on the Ask tab.",listening:"Listening…",
disc:"This tool explains lab values for learning. It is not a diagnosis. Always talk to your doctor."},
kn:{title:"ಆರೋಗ್ಯ ವರದಿ ಓದುಗ",tabs:["🏠 ಮುಖಪುಟ","📄 ವರದಿ ಸ್ಕ್ಯಾನ್","📊 ನನ್ನ ಫಲಿತಾಂಶ","↔ ಹೋಲಿಕೆ","💬 ವರದಿ ಕೇಳಿ","🩺 ವೈದ್ಯರ ಭೇಟಿ","💊 ಮಾತ್ರೆ ಸ್ಕ್ಯಾನರ್","⏰ ಜ್ಞಾಪನೆ","🔊 ಧ್ವನಿ","📖 ಪದ ಕೋಶ","📈 ಟೈಮ್‌ಲೈನ್"],
scanH:"ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ವರದಿಯನ್ನು ಸೇರಿಸಿ",scanP:"ಪರೀಕ್ಷಾ ಮೌಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ. ಪ್ರತಿಯೊಂದನ್ನೂ ಸರಳ ಭಾಷೆಯಲ್ಲಿ, ಹಸಿರು, ಹಳದಿ ಅಥವಾ ಕೆಂಪು ಸಂಕೇತದೊಂದಿಗೆ ವಿವರಿಸುತ್ತೇವೆ.",
fmt:"ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು ಪರೀಕ್ಷೆ: ಹೆಸರು, ಮೌಲ್ಯ, ಘಟಕ, ಸಾಮಾನ್ಯ ಮಿತಿ. ಉದಾ: Haemoglobin 11.2 g/dL 13.0-17.0",
upl:".txt ಅಥವಾ .csv ವರದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",uplNote:"ಫೋಟೋ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ PDF ಗೆ ಅಕ್ಷರ ಗುರುತಿಸುವ (OCR) ಸೇವೆ ಬೇಕು; ಈ ಡೆಮೊ ಪುಟದಲ್ಲಿ ಅದಿಲ್ಲ. ಬದಲಿಗೆ ಮೌಲ್ಯಗಳನ್ನು ಕೆಳಗೆ ಅಂಟಿಸಿ.",
upl2:"ವರದಿಯ ಫೋಟೋ ಅಥವಾ ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",ocrHint:"ನಿಮ್ಮ ವರದಿಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ; Claude ಮೌಲ್ಯಗಳನ್ನು ಓದಿ ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ತುಂಬುತ್ತದೆ. ಓದಲು ಫೋಟೋವನ್ನು Claude ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಮುಂದುವರಿಯುವ ಮೊದಲು ಮೌಲ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. .txt ಮತ್ತು .csv ಫೈಲ್‌ಗಳೂ ನಡೆಯುತ್ತವೆ.",ocrBusy:"ನಿಮ್ಮ ಫೋಟೋ ಓದುತ್ತಿದ್ದೇನೆ… ಕೆಲವು ಸೆಕೆಂಡುಗಳು ಬೇಕಾಗಬಹುದು.",ocrDone:"ನಿಮ್ಮ ಫೋಟೋದಿಂದ ಮೌಲ್ಯಗಳನ್ನು ಓದಲಾಗಿದೆ. ಮೂಲ ವರದಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ, ತಪ್ಪಿದ್ದರೆ ಸರಿಪಡಿಸಿ, ನಂತರ ‘ನನ್ನ ವರದಿ ವಿವರಿಸಿ’ ಒತ್ತಿ.",ocrNone:"ಆ ಫೋಟೋದಲ್ಲಿ ಪ್ರಯೋಗಾಲಯ ಮೌಲ್ಯಗಳು ಸಿಗಲಿಲ್ಲ. ಫಲಿತಾಂಶ ಕೋಷ್ಟಕದ ಸ್ಪಷ್ಟ, ಚೆನ್ನಾಗಿ ಬೆಳಕಿರುವ ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ.",ocrNo:"ಈ ನೋಟದಲ್ಲಿ ಫೋಟೋ ಓದುವ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ. Claude ಗೆ ಸೈನ್ ಇನ್ ಆಗಿ ಪುಟ ತೆರೆಯಿರಿ, ಅಥವಾ ಮೌಲ್ಯಗಳನ್ನು ಕೆಳಗೆ ಅಂಟಿಸಿ.",ocrErr:"ಫೋಟೋ ಓದಲಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",sample:"ಮಾದರಿ ವರದಿ ಹಾಕಿ",analyse:"ನನ್ನ ವರದಿ ವಿವರಿಸಿ",noData:"ಇನ್ನೂ ಫಲಿತಾಂಶವಿಲ್ಲ. ಮೊದಲ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಮಾದರಿ ಹಾಕಿ ಅಥವಾ ಮೌಲ್ಯಗಳನ್ನು ಅಂಟಿಸಿ.",
resH:"ನಿಮ್ಮ ಫಲಿತಾಂಶಗಳು",g:"ಸಾಮಾನ್ಯ",y:"ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ",r:"ತುರ್ತು ಗಮನ ಬೇಕು",ref:"ಸಾಮಾನ್ಯ ಮಿತಿ",high:"ಹೆಚ್ಚು",low:"ಕಡಿಮೆ",
what:"ಇದು ಏನನ್ನು ಅಳೆಯುತ್ತದೆ",mean:"ಈ ಫಲಿತಾಂಶದ ಅರ್ಥ",listen:"ಆಲಿಸಿ",all:"ಎಲ್ಲವನ್ನೂ ಓದಿ ಹೇಳಿ",
legend:"ಹಸಿರು: ಪ್ರಯೋಗಾಲಯದ ಸಾಮಾನ್ಯ ಮಿತಿಯೊಳಗೆ. ಹಳದಿ: ಮಿತಿಯ ಹೊರಗೆ, ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ. ಕೆಂಪು: ಮಿತಿಯಿಂದ ತುಂಬಾ ಹೊರಗೆ, ತಕ್ಷಣ ವೈದ್ಯರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
cmpH:"ಹಿಂದಿನ ವರದಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ",cmpP:"ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾದರಿ ಹಿಂದಿನ ವರದಿಯನ್ನು ಬಳಸಲಾಗಿದೆ.",prev:"ಹಿಂದಿನದು",cur:"ಈಗ",chg:"ಬದಲಾವಣೆ",imp:"ಸುಧಾರಿಸುತ್ತಿದೆ",wor:"ಹದಗೆಡುತ್ತಿದೆ",unc:"ಬದಲಾಗಿಲ್ಲ",
askH:"ನಿಮ್ಮ ವರದಿಯ ಬಗ್ಗೆ ಕೇಳಿ",askP:"ಉದಾ: ಹಿಮೋಗ್ಲೋಬಿನ್ ಎಂದರೇನು? ಯಾವ ಮೌಲ್ಯಗಳು ಅಸಾಮಾನ್ಯ?",askPh:"ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ",send:"ಕೇಳಿ",mic:"ಮಾತನಾಡಿ",
hello:"ನಮಸ್ಕಾರ! ನಿಮ್ಮ ವರದಿಯ ಯಾವುದೇ ಪರೀಕ್ಷೆಯ ಬಗ್ಗೆ ಕೇಳಿ.",nf:"ಇದು ನಿಮ್ಮ ವರದಿಯ ಯಾವ ಪರೀಕ್ಷೆ ಎಂದು ಗೊತ್ತಾಗಲಿಲ್ಲ. ಹಿಮೋಗ್ಲೋಬಿನ್ ಅಥವಾ ಗ್ಲುಕೋಸ್ ಎಂಬಂತೆ ಪರೀಕ್ಷೆಯ ಹೆಸರು ಬರೆಯಿರಿ, ಅಥವಾ ಯಾವ ಮೌಲ್ಯಗಳು ಅಸಾಮಾನ್ಯ ಎಂದು ಕೇಳಿ.",allOk:"ನಿಮ್ಮ ಎಲ್ಲ ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯ ಮಿತಿಯೊಳಗೆ ಇವೆ.",abn:"ಮಿತಿಯ ಹೊರಗಿನ ಮೌಲ್ಯಗಳು: ",
docH:"ವೈದ್ಯರ ಭೇಟಿಗೆ ಸಿದ್ಧರಾಗಿ",qH:"ವೈದ್ಯರಿಗೆ ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು",sH:"ಅಸಾಮಾನ್ಯ ಫಲಿತಾಂಶಗಳ ಸಾರಾಂಶ",none:"ಅಸಾಮಾನ್ಯ ಫಲಿತಾಂಶಗಳಿಲ್ಲ.",copy:"ಸಾರಾಂಶ ನಕಲಿಸಿ",print:"ಪ್ರಿಂಟ್ ಮಾಡಿ ಅಥವಾ PDF ಉಳಿಸಿ",copied:"ನಕಲಿಸಲಾಗಿದೆ",
q1:"ನನ್ನ {n} ಏಕೆ {d} ಇದೆ? ಇದಕ್ಕೆ ಕಾರಣವೇನು?",q2:"ಇನ್ನಷ್ಟು ಪರೀಕ್ಷೆಗಳು ಬೇಕೇ?",q3:"ಆಹಾರ, ವ್ಯಾಯಾಮ ಅಥವಾ ಔಷಧದಲ್ಲಿ ಯಾವ ಬದಲಾವಣೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",q4:"ಈ ಪರೀಕ್ಷೆಯನ್ನು ಯಾವಾಗ ಮತ್ತೆ ಮಾಡಿಸಬೇಕು?",
vH:"ಪ್ರಾದೇಶಿಕ ಭಾಷಾ ಧ್ವನಿ ಸಹಾಯಕ",vP:"ನಿಮ್ಮ ವರದಿಯ ವಿವರಣೆಯನ್ನು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ, ಧ್ವನಿಯಿಂದಲೇ ಪ್ರಶ್ನೆ ಕೇಳಿ.",vRead:"ನನ್ನ ಸಾರಾಂಶ ಓದಿ ಹೇಳಿ",vNoKn:"ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ಸಾಧನದ ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಸೇರಿಸಿ, ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಆಯ್ಕೆ ಮಾಡಿ.",vNoMic:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲವಿಲ್ಲ. ‘ವರದಿ ಕೇಳಿ’ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.",listening:"ಆಲಿಸುತ್ತಿದ್ದೇನೆ…",
disc:"ಈ ಸಾಧನವು ಕಲಿಕೆಗಾಗಿ ಪ್ರಯೋಗಾಲಯ ಮೌಲ್ಯಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ. ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ. ಯಾವಾಗಲೂ ನಿಮ್ಮ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ."}
};
const KB=[
{re:/h(a)?emoglobin|^hb$/i,n:{en:"Haemoglobin",kn:"ಹಿಮೋಗ್ಲೋಬಿನ್"},w:{en:"The protein in red blood cells that carries oxygen.",kn:"ರಕ್ತದ ಕೆಂಪು ಕಣಗಳಲ್ಲಿ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುವ ಪ್ರೋಟೀನ್."},hi:{en:"Can happen with dehydration or other conditions.",kn:"ನಿರ್ಜಲೀಕರಣ ಅಥವಾ ಇತರ ಕಾರಣಗಳಿಂದ ಹೆಚ್ಚಾಗಬಹುದು."},lo:{en:"May point to anaemia, which can cause tiredness and breathlessness.",kn:"ರಕ್ತಹೀನತೆ (ಅನೀಮಿಯಾ) ಇರಬಹುದು; ಆಯಾಸ ಮತ್ತು ಉಸಿರಾಟದ ತೊಂದರೆ ಆಗಬಹುದು."}},
{re:/wbc|white blood|leuc?kocyte/i,n:{en:"White blood cells (WBC)",kn:"ಬಿಳಿ ರಕ್ತಕಣಗಳು (WBC)"},w:{en:"Cells that fight infection.",kn:"ಸೋಂಕಿನ ವಿರುದ್ಧ ಹೋರಾಡುವ ಕಣಗಳು."},hi:{en:"Often seen with infection or inflammation.",kn:"ಸೋಂಕು ಅಥವಾ ಉರಿಯೂತದ ಸೂಚನೆ ಆಗಿರಬಹುದು."},lo:{en:"Your defence against infection may be weaker.",kn:"ಸೋಂಕಿನ ವಿರುದ್ಧ ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ಕಡಿಮೆ ಇರಬಹುದು."}},
{re:/platelet|plt/i,n:{en:"Platelets",kn:"ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು"},w:{en:"Cell fragments that help blood clot.",kn:"ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಸಹಾಯ ಮಾಡುವ ಕಣಗಳು."},hi:{en:"May come with inflammation or other causes.",kn:"ಉರಿಯೂತ ಅಥವಾ ಇತರ ಕಾರಣಗಳಿಂದ ಹೆಚ್ಚಾಗಬಹುದು."},lo:{en:"You may bruise or bleed more easily.",kn:"ಸುಲಭವಾಗಿ ಗಾಯ ಅಥವಾ ರಕ್ತಸ್ರಾವ ಆಗಬಹುದು."}},
{re:/gluc|sugar|fbs|rbs/i,n:{en:"Blood glucose",kn:"ರಕ್ತದ ಗ್ಲುಕೋಸ್ (ಸಕ್ಕರೆ)"},w:{en:"The amount of sugar in your blood.",kn:"ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆಯ ಪ್ರಮಾಣ."},hi:{en:"Can be a sign of diabetes or pre-diabetes.",kn:"ಮಧುಮೇಹ ಅಥವಾ ಮಧುಮೇಹ ಪೂರ್ವ ಸ್ಥಿತಿಯ ಸೂಚನೆ ಆಗಿರಬಹುದು."},lo:{en:"Can cause dizziness and sweating.",kn:"ತಲೆತಿರುಗುವಿಕೆ ಮತ್ತು ಬೆವರು ಬರಬಹುದು."}},
{re:/cholesterol/i,n:{en:"Total cholesterol",kn:"ಒಟ್ಟು ಕೊಲೆಸ್ಟ್ರಾಲ್"},w:{en:"Fat in your blood, linked to heart health.",kn:"ರಕ್ತದಲ್ಲಿನ ಕೊಬ್ಬು; ಹೃದಯದ ಆರೋಗ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ."},hi:{en:"Raises the long-term risk of heart disease.",kn:"ಹೃದಯ ರೋಗದ ಅಪಾಯ ಹೆಚ್ಚಿಸಬಹುದು."},lo:{en:"Usually not a concern.",kn:"ಸಾಮಾನ್ಯವಾಗಿ ಚಿಂತೆಯಿಲ್ಲ."}},
{re:/creatinine/i,n:{en:"Creatinine",kn:"ಕ್ರಿಯಾಟಿನಿನ್"},w:{en:"A waste product that shows how well kidneys work.",kn:"ಮೂತ್ರಪಿಂಡಗಳ ಕಾರ್ಯವನ್ನು ತೋರಿಸುವ ತ್ಯಾಜ್ಯ ಪದಾರ್ಥ."},hi:{en:"Kidneys may not be filtering as well as they should.",kn:"ಮೂತ್ರಪಿಂಡಗಳು ಸರಿಯಾಗಿ ಶೋಧಿಸುತ್ತಿಲ್ಲದಿರಬಹುದು."},lo:{en:"Usually not a concern.",kn:"ಸಾಮಾನ್ಯವಾಗಿ ಚಿಂತೆಯಿಲ್ಲ."}},
{re:/tsh|thyroid/i,n:{en:"TSH (thyroid)",kn:"TSH (ಥೈರಾಯ್ಡ್)"},w:{en:"A hormone that controls the thyroid gland.",kn:"ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿಯನ್ನು ನಿಯಂತ್ರಿಸುವ ಹಾರ್ಮೋನ್."},hi:{en:"The thyroid may be underactive.",kn:"ಥೈರಾಯ್ಡ್ ಕಡಿಮೆ ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು."},lo:{en:"The thyroid may be overactive.",kn:"ಥೈರಾಯ್ಡ್ ಹೆಚ್ಚು ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು."}},
{re:/vit(amin)?\.?\s*d/i,n:{en:"Vitamin D",kn:"ವಿಟಮಿನ್ ಡಿ"},w:{en:"A vitamin your bones need.",kn:"ಮೂಳೆಗಳಿಗೆ ಬೇಕಾದ ಜೀವಸತ್ವ."},hi:{en:"Often from high-dose supplements.",kn:"ಹೆಚ್ಚಿನ ಪ್ರಮಾಣದ ಪೂರಕಗಳಿಂದ ಆಗಬಹುದು."},lo:{en:"A shortage can cause bone pain and tiredness.",kn:"ಕೊರತೆಯಿಂದ ಮೂಳೆ ನೋವು ಮತ್ತು ಆಯಾಸ ಆಗಬಹುದು."}}
];
const SAMPLE=`Haemoglobin 11.2 g/dL 13.0-17.0
WBC 7.4 K/uL 4.0-11.0
Platelets 140 K/uL 150-410
Fasting glucose 182 mg/dL 70-100
Total cholesterol 215 mg/dL 100-200
Creatinine 0.9 mg/dL 0.7-1.3
TSH 5.1 uIU/mL 0.4-4.0
Vitamin D 18 ng/mL 30-100`;
const PREV=`Haemoglobin 10.1
WBC 8.0
Platelets 120
Fasting glucose 160
Total cholesterol 240
Creatinine 0.9
TSH 5.8
Vitamin D 14`;
let lang="en",tab=0,raw="",rep=[],prevRep=[],chat=[];
const $=s=>document.querySelector(s),t=k=>T[lang][k],esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kbOf=n=>KB.find(k=>k.re.test(n));
function parse(txt){return txt.split(/\n/).map(l=>{const m=l.trim().match(/^(.+?)[\s,]+(-?\d+(?:\.\d+)?)\s*([^\s\d-][^\s]*)?\s*(?:[\s,]+(-?\d+(?:\.\d+)?)\s*[-–]\s*(-?\d+(?:\.\d+)?))?$/);if(!m)return null;const o={name:m[1].trim(),v:+m[2],u:m[3]||"",lo:m[4]!=null?+m[4]:null,hi:m[5]!=null?+m[5]:null};o.kb=kbOf(o.name);return o}).filter(Boolean).map(classify)}
function dist(o,v){if(o.lo==null)return 0;const s=(o.hi-o.lo)||1;return v<o.lo?(o.lo-v)/s:v>o.hi?(v-o.hi)/s:0}
function classify(o){const d=dist(o,o.v);o.dir=o.lo!=null&&o.v<o.lo?"low":o.v>o.hi?"high":"";o.s=o.lo==null?"g":d===0?"g":d>0.5?"r":"y";return o}
function bar(o){if(o.lo==null)return"";const s=o.hi-o.lo,mn=o.lo-s*.6,mx=o.hi+s*.6,p=x=>Math.max(0,Math.min(100,(x-mn)/(mx-mn)*100));return`<div class="bar" aria-hidden="true"><i style="left:${p(o.lo)}%;width:${p(o.hi)-p(o.lo)}%"></i><b style="left:calc(${p(o.v)}% - 3px)"></b></div>`}
const nameOf=o=>o.kb?o.kb.n[lang]:o.name;
function explain(o){if(!o.kb)return"";return o.dir?o.kb[o.dir==="high"?"hi":"lo"][lang]:""}
function render(){
document.documentElement.lang=lang==="kn"?"kn":"en";document.title=t("title");$("#title").textContent=t("title");$("#disc").textContent=t("disc");
$("#b-en").setAttribute("aria-pressed",lang==="en");$("#b-kn").setAttribute("aria-pressed",lang==="kn");
$("#nav").innerHTML=t("tabs").map((x,i)=>`<button role="tab" aria-selected="${i===tab}" data-i="${i}">${esc(x)}</button>`).join("");
$("#main").innerHTML=[vHome,vScan,vRes,vCmp,vAsk,vDoc,vPill,vRem,vVoice,vDict,vTime][tab]();
bind()}
function vScan(){return`<h2>${t("scanH")}</h2><p class="lead">${t("scanP")}</p><div class="box"><p class="small">${t("ocrHint")}</p><label class="btn alt" style="display:inline-block">📷 ${t("upl2")}<input id="file" type="file" accept="image/*,.txt,.csv,text/plain" hidden></label><button class="btn alt" id="smp">${t("sample")}</button>
<p class="small" id="ocr" role="status" aria-live="polite"></p><img id="pv" alt="" hidden style="max-width:100%;max-height:220px;border-radius:8px;border:1px solid var(--line);margin:6px 0"><p class="small">${t("fmt")}</p><textarea id="raw" aria-label="${t("fmt")}">${esc(raw)}</textarea><button class="btn" id="go">${t("analyse")}</button></div>`}
function vRes(){if(!rep.length)return`<h2>${t("resH")}</h2><p class="lead">${t("noData")}</p>`;
const c={g:0,y:0,r:0};rep.forEach(o=>c[o.s]++);
return`<h2>${t("resH")}</h2><div class="sum">${["g","y","r"].map(k=>`<span class="pill ${k}">${c[k]} · ${t(k)}</span>`).join("")}</div><p class="small">${t("legend")}</p>${saveBox()}`+rep.map((o,i)=>`<div class="row ${o.s}"><div class="top"><span class="nm">${dLink(o)}</span><span><span class="val">${o.v}</span> ${esc(o.u)}<span class="st">${t(o.s)}</span></span></div>${bar(o)}${o.lo!=null?`<div class="rng">${t("ref")}: ${o.lo}–${o.hi} ${esc(o.u)}</div>`:""}${o.kb?`<p class="ex"><b>${t("what")}:</b> ${o.kb.w[lang]}</p>`:""}${explain(o)?`<p class="ex"><b>${t("mean")} (${t(o.dir)}):</b> ${explain(o)}</p>`:""}<button class="btn alt noprint" data-say="${i}">🔊 ${t("listen")}</button></div>`).join("")}
function trend(a,b){const da=dist(a,a.v),db=dist(b,b.v);if(da===0&&db===0)return["unc","="];if(Math.abs(da-db)<.02)return["unc","="];return da>db?["imp","▼"].map((x,i)=>i?(b.v<a.v?"▼":"▲"):x):["wor",b.v<a.v?"▼":"▲"]}
function vCmp(){if(!rep.length)return`<h2>${t("cmpH")}</h2><p class="lead">${t("noData")}</p>`;
const rows=rep.map(o=>{const p=prevRep.find(x=>kbOf(x.name)===o.kb&&x.name.toLowerCase().slice(0,4)===o.name.toLowerCase().slice(0,4));if(!p)return"";p.lo=o.lo;p.hi=o.hi;classify(p);const[k,ar]=trend(p,o);return`<tr><td>${esc(nameOf(o))}</td><td>${p.v}</td><td>${o.v} ${esc(o.u)}</td><td class="${k}">${ar} ${t(k)}</td><td>${spark(p,o)}</td></tr>`}).join("");
return`<h2>${t("cmpH")}</h2><p class="lead">${t("cmpP")}</p><div class="box wrap"><table><thead><tr><th></th><th>${t("prev")}</th><th>${t("cur")}</th><th>${t("chg")}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`}
function spark(p,o){if(o.lo==null)return"";const s=o.hi-o.lo,mn=o.lo-s*.8,mx=o.hi+s*.8,x=v=>8+Math.max(0,Math.min(1,(v-mn)/(mx-mn)))*104;return`<svg width="120" height="24" viewBox="0 0 120 24" role="img" aria-label="${p.v} → ${o.v}"><rect x="${x(o.lo)}" y="10" width="${x(o.hi)-x(o.lo)}" height="4" rx="2" fill="var(--g)" opacity=".45"/><line x1="${x(p.v)}" y1="12" x2="${x(o.v)}" y2="12" stroke="var(--mute)" stroke-width="1.5"/><circle cx="${x(p.v)}" cy="12" r="4" fill="var(--mute)"/><circle cx="${x(o.v)}" cy="12" r="5" fill="var(--brand)"/></svg>`}
function vAsk(){if(!chat.length)chat=[{b:1,x:"hello"}];
return`<h2>${t("askH")}</h2><p class="lead">${t("askP")}</p><div class="box"><div class="chat" id="chat" aria-live="polite">${chat.map(m=>`<div class="m ${m.b?"b":"u"}">${esc(m.b&&m.x==="hello"?t("hello"):m.x)}</div>`).join("")}</div><div class="ask"><input id="q" placeholder="${t("askPh")}" aria-label="${t("askPh")}"><button class="btn" id="send">${t("send")}</button><button class="btn alt" id="mic" aria-label="${t("mic")}">🎤</button></div></div>`}
function answer(q){const l=q.toLowerCase();if(!rep.length)return t("noData");
if(/abnormal|outside|high|low|ಅಸಾಮಾನ್ಯ|ಹೆಚ್ಚು|ಕಡಿಮೆ|problem/i.test(l)){const a=rep.filter(o=>o.s!=="g");return a.length?t("abn")+a.map(o=>`${nameOf(o)} (${o.v} ${o.u}, ${t(o.dir)})`).join("; "):t("allOk")}
const o=rep.find(o=>o.kb&&(o.kb.re.test(l)||l.includes(o.kb.n.en.toLowerCase().split(" ")[0])||l.includes(o.kb.n.kn.split(" ")[0])));
if(!o)return t("nf");return`${nameOf(o)}: ${o.kb.w[lang]} ${lang==="en"?"Your value":"ನಿಮ್ಮ ಮೌಲ್ಯ"}: ${o.v} ${o.u} (${t(o.s)}). ${explain(o)}`}
function summaryText(){const a=rep.filter(o=>o.s!=="g");return a.length?a.map(o=>`• ${nameOf(o)}: ${o.v} ${o.u} (${t("ref")} ${o.lo}–${o.hi}) — ${t(o.dir)}. ${explain(o)}`).join("\n"):t("none")}
function vDoc(){if(!rep.length)return`<h2>${t("docH")}</h2><p class="lead">${t("noData")}</p>`;
const a=rep.filter(o=>o.s!=="g"),qs=a.map(o=>t("q1").replace("{n}",nameOf(o)).replace("{d}",t(o.dir))).concat(a.length?[t("q2"),t("q3"),t("q4")]:[]);
return`<h2>${t("docH")}</h2><div class="box"><h3>${t("sH")}</h3><pre style="white-space:pre-wrap;font:inherit;margin:0">${esc(summaryText())}</pre></div><div class="box"><h3>${t("qH")}</h3><ul>${qs.map(q=>`<li>${esc(q)}</li>`).join("")||t("none")}</ul></div><div class="noprint"><button class="btn" id="cp">${t("copy")}</button><button class="btn alt" id="pr">${t("print")}</button> <span class="small" id="cpm"></span></div>`}
function vVoice(){return`<h2>${t("vH")}</h2><p class="lead">${t("vP")}</p><div class="box"><button class="btn" id="vr">🔊 ${t("vRead")}</button><button class="btn alt" id="vm">🎤 ${t("mic")}</button><p class="small" id="vs" role="status"></p></div>`}
function speak(txt,st,lc){lc=lc||lang;if(!("speechSynthesis"in window)){return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang={kn:"kn-IN",hi:"hi-IN"}[lc]||"en-IN";const vs=speechSynthesis.getVoices(),v=vs.find(x=>x.lang.toLowerCase().startsWith(lc));if(v){u.voice=v;if(st)st.textContent=""}else if(lc!=="en"&&vs.length&&st)st.textContent=UI.nov[lc==="kn"?1:2];speechSynthesis.speak(u)}
function listen(cb,st){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){st.textContent=t("vNoMic");return}const r=new R();r.lang=lang==="kn"?"kn-IN":"en-IN";st.textContent=t("listening");r.onresult=e=>{st.textContent="";cb(e.results[0][0].transcript)};r.onerror=r.onend=()=>{if(st.textContent===t("listening"))st.textContent=""};try{r.start()}catch(e){}}
function ask(q,say){if(!q.trim())return;chat.push({x:q});const a=answer(q);chat.push({b:1,x:a});if(tab===4){render();const c=$("#chat");c&&(c.scrollTop=c.scrollHeight)}if(say)speak(a,$("#vs"))}
function shrink(f){return createImageBitmap(f).then(b=>{const k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext("2d").drawImage(b,0,0,c.width,c.height);const s=document.createElement("canvas");const k2=Math.min(1,400/c.width);s.width=Math.round(c.width*k2);s.height=Math.round(c.height*k2);s.getContext("2d").drawImage(c,0,0,s.width,s.height);return new Promise(res=>c.toBlob(bl=>res({blob:bl,thumb:s.toDataURL("image/jpeg",.7)}),"image/jpeg",.85))})}
async function readPhoto(f){const st=document.getElementById("ocr"),pv=document.getElementById("pv"),ta=document.getElementById("raw");st.textContent=t("ocrBusy");
let sample=null;try{sample=window.claude?await claude.use("sample"):null}catch(e){}
if(!sample){st.textContent=t("ocrNo");return}
try{const lim=await sample.limits();if(lim&&lim.images===false){st.textContent=t("ocrNo");return}}catch(e){}
try{const p=await shrink(f);pv.src=p.thumb;pv.hidden=false;
const r=await sample("This is a photo of a medical laboratory report. Extract every test result. Output one line per test in exactly this format: Name value unit low-high (example: Haemoglobin 11.2 g/dL 13.0-17.0). Use a plain hyphen in the range and a unit with no spaces. If a test has no printed reference range, omit the range. Copy numbers exactly as printed. Output only these lines, with no other text. If no lab results are visible, output NONE.",{images:[p.blob],cache:false});
const lines=String(r.text||"").replace(/```[a-z]*/g,"").split(/\n/).map(x=>x.trim()).filter(x=>x&&/\d/.test(x));
if(!lines.length||/^NONE$/i.test(String(r.text).trim())){st.textContent=t("ocrNone");return}
raw=lines.join("\n");ta.value=raw;st.textContent=t("ocrDone")}
catch(e){st.textContent=(e&&e.code==="not_granted")?t("ocrNo"):t("ocrErr")}}
const DL=["en","kn","hi"],DLN=["English","Kannada","Hindi"];
const DICT=[
{id:"hb",re:/h(a)?emoglobin|^hb$/i,n:["Haemoglobin","ಹಿಮೋಗ್ಲೋಬಿನ್","हीमोग्लोबिन"],
m:["A protein in red blood cells that carries oxygen around the body.","ಕೆಂಪು ರಕ್ತಕಣಗಳಲ್ಲಿರುವ ಪ್ರೋಟೀನ್; ದೇಹದಾದ್ಯಂತ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುತ್ತದೆ.","लाल रक्त कोशिकाओं में मौजूद प्रोटीन, जो पूरे शरीर में ऑक्सीजन पहुँचाता है."],
p:["Measured to check how well your blood carries oxygen and to help find anaemia.","ನಿಮ್ಮ ರಕ್ತ ಆಮ್ಲಜನಕವನ್ನು ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಸಾಗಿಸುತ್ತದೆ ಎಂದು ನೋಡಲು ಮತ್ತು ರಕ್ತಹೀನತೆ ಪತ್ತೆಹಚ್ಚಲು ಅಳೆಯಲಾಗುತ್ತದೆ.","यह जाँचने के लिए कि खून ऑक्सीजन कितनी अच्छी तरह ले जाता है, और एनीमिया पहचानने के लिए."],
e:["Think of haemoglobin as delivery vans carrying oxygen to every part of your body. Fewer vans means slower deliveries, so you feel tired.","ಹಿಮೋಗ್ಲೋಬಿನ್ ಅನ್ನು ದೇಹದ ಪ್ರತಿ ಭಾಗಕ್ಕೆ ಆಮ್ಲಜನಕ ತಲುಪಿಸುವ ವಾಹನಗಳೆಂದು ಭಾವಿಸಿ. ವಾಹನಗಳು ಕಡಿಮೆಯಾದರೆ ಸರಬರಾಜು ನಿಧಾನ, ಹಾಗಾಗಿ ಆಯಾಸವಾಗುತ್ತದೆ.","हीमोग्लोबिन को डिलीवरी गाड़ियाँ समझें जो हर अंग तक ऑक्सीजन पहुँचाती हैं. गाड़ियाँ कम हों तो सप्लाई धीमी होती है और थकान लगती है."],
hi:["High values can happen with dehydration or living at high altitude.","ನಿರ್ಜಲೀಕರಣ ಅಥವಾ ಎತ್ತರದ ಪ್ರದೇಶದಲ್ಲಿ ವಾಸಿಸುವುದರಿಂದ ಹೆಚ್ಚಾಗಬಹುದು.","पानी की कमी या ऊँचाई पर रहने से बढ़ सकता है."],
lo:["Low values may point to anaemia, causing tiredness and breathlessness.","ಕಡಿಮೆಯಾದರೆ ರಕ್ತಹೀನತೆ ಇರಬಹುದು; ಆಯಾಸ ಮತ್ತು ಉಸಿರಾಟದ ತೊಂದರೆ ಆಗಬಹುದು.","कम होने पर एनीमिया हो सकता है, जिससे थकान और सांस फूलती है."],rel:["anaemia","wbc","plt"]},
{id:"plt",re:/platelet|plt/i,n:["Platelets","ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು","प्लेटलेट्स"],
m:["Tiny blood cell fragments that help your blood clot.","ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಸಹಾಯ ಮಾಡುವ ಸಣ್ಣ ಕಣಗಳು.","छोटे कण जो खून जमने में मदद करते हैं."],
p:["Counted to check bleeding risk, and during infections such as dengue.","ರಕ್ತಸ್ರಾವದ ಅಪಾಯ ತಿಳಿಯಲು ಮತ್ತು ಡೆಂಗ್ಯೂ ಮುಂತಾದ ಸೋಂಕುಗಳಲ್ಲಿ ಎಣಿಸಲಾಗುತ್ತದೆ.","खून बहने का जोखिम जाँचने और डेंगू जैसे संक्रमणों में गिनती के लिए."],
e:["Platelets are like repair workers who plug a leak in a pipe when you get a cut.","ಗಾಯವಾದಾಗ ಪೈಪಿನ ಸೋರಿಕೆಯನ್ನು ಮುಚ್ಚುವ ದುರಸ್ತಿ ಕೆಲಸಗಾರರಂತೆ ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು.","कट लगने पर पाइप का रिसाव बंद करने वाले मरम्मत कर्मचारियों की तरह प्लेटलेट्स काम करते हैं."],
hi:["High counts can follow inflammation or iron deficiency.","ಉರಿಯೂತ ಅಥವಾ ಕಬ್ಬಿಣದ ಕೊರತೆಯ ನಂತರ ಹೆಚ್ಚಾಗಬಹುದು.","सूजन या आयरन की कमी के बाद बढ़ सकते हैं."],
lo:["Low counts mean you may bruise or bleed more easily.","ಕಡಿಮೆಯಾದರೆ ಸುಲಭವಾಗಿ ಗಾಯ ಅಥವಾ ರಕ್ತಸ್ರಾವ ಆಗಬಹುದು.","कम होने पर आसानी से नीले निशान या खून बह सकता है."],rel:["wbc","hb"]},
{id:"creat",re:/creatinine/i,n:["Creatinine","ಕ್ರಿಯಾಟಿನಿನ್","क्रिएटिनिन"],
m:["A waste product made by your muscles and removed by the kidneys.","ಸ್ನಾಯುಗಳು ಉತ್ಪಾದಿಸುವ ತ್ಯಾಜ್ಯ; ಮೂತ್ರಪಿಂಡಗಳು ಅದನ್ನು ತೆಗೆಯುತ್ತವೆ.","मांसपेशियों से बना अपशिष्ट पदार्थ, जिसे गुर्दे बाहर निकालते हैं."],
p:["Checked to see how well your kidneys filter blood.","ಮೂತ್ರಪಿಂಡಗಳು ರಕ್ತವನ್ನು ಎಷ್ಟು ಚೆನ್ನಾಗಿ ಶೋಧಿಸುತ್ತವೆ ಎಂದು ನೋಡಲು.","गुर्दे खून को कितनी अच्छी तरह छानते हैं, यह जाँचने के लिए."],
e:["Like checking how much rubbish is left in a bin after the collection truck visits. A lot left means the collection is not working well.","ಕಸದ ಗಾಡಿ ಬಂದ ಮೇಲೂ ಡಬ್ಬಿಯಲ್ಲಿ ಎಷ್ಟು ಕಸ ಉಳಿದಿದೆ ಎಂದು ನೋಡಿದಂತೆ. ಹೆಚ್ಚು ಉಳಿದರೆ ಸಂಗ್ರಹಣೆ ಸರಿಯಾಗಿಲ್ಲ ಎಂದರ್ಥ.","जैसे कचरा गाड़ी आने के बाद डस्टबिन में कितना कचरा बचा है, यह देखना. ज़्यादा बचे तो सफ़ाई ठीक से नहीं हो रही."],
hi:["High values mean the kidneys may not be filtering well.","ಹೆಚ್ಚಾದರೆ ಮೂತ್ರಪಿಂಡಗಳು ಸರಿಯಾಗಿ ಶೋಧಿಸುತ್ತಿಲ್ಲದಿರಬಹುದು.","ज़्यादा होने पर गुर्दे ठीक से नहीं छान रहे हो सकते हैं."],
lo:["Low values are usually not a concern.","ಕಡಿಮೆ ಇದ್ದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಚಿಂತೆಯಿಲ್ಲ.","कम होना आमतौर पर चिंता की बात नहीं."],rel:["urea"]},
{id:"gluc",re:/gluc|sugar|fbs|rbs/i,n:["Glucose","ಗ್ಲುಕೋಸ್ (ಸಕ್ಕರೆ)","ग्लूकोज़ (शुगर)"],
m:["The sugar in your blood, your body’s main fuel.","ರಕ್ತದಲ್ಲಿರುವ ಸಕ್ಕರೆ; ದೇಹದ ಮುಖ್ಯ ಇಂಧನ.","खून में मौजूद शुगर, शरीर का मुख्य ईंधन."],
p:["Measured to screen for and monitor diabetes.","ಮಧುಮೇಹವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಮತ್ತು ನಿಗಾ ಇಡಲು ಅಳೆಯಲಾಗುತ್ತದೆ.","डायबिटीज़ की जाँच और निगरानी के लिए नापा जाता है."],
e:["Glucose is like petrol for a vehicle. Too much left in the tank (blood) means the engine is not using it properly.","ಗ್ಲುಕೋಸ್ ವಾಹನದ ಪೆಟ್ರೋಲ್ ಇದ್ದಂತೆ. ಟ್ಯಾಂಕ್‌ನಲ್ಲಿ (ರಕ್ತದಲ್ಲಿ) ಹೆಚ್ಚು ಉಳಿದರೆ ಇಂಜಿನ್ ಅದನ್ನು ಸರಿಯಾಗಿ ಬಳಸುತ್ತಿಲ್ಲ.","ग्लूकोज़ गाड़ी के पेट्रोल जैसा है. टंकी (खून) में ज़्यादा बचे तो इंजन उसे ठीक से इस्तेमाल नहीं कर रहा."],
hi:["High values can point to diabetes or pre-diabetes.","ಹೆಚ್ಚಾದರೆ ಮಧುಮೇಹ ಅಥವಾ ಮಧುಮೇಹ ಪೂರ್ವ ಸ್ಥಿತಿ ಇರಬಹುದು.","ज़्यादा होने पर डायबिटीज़ या प्री-डायबिटीज़ हो सकती है."],
lo:["Low values can cause dizziness, sweating and shakiness.","ಕಡಿಮೆಯಾದರೆ ತಲೆತಿರುಗುವಿಕೆ, ಬೆವರು, ನಡುಕ ಆಗಬಹುದು.","कम होने पर चक्कर, पसीना और कंपकंपी हो सकती है."],rel:["hba1c","trig"]},
{id:"wbc",re:/wbc|white blood|leuc?kocyte/i,n:["White blood cells (WBC)","ಬಿಳಿ ರಕ್ತಕಣಗಳು (WBC)","श्वेत रक्त कोशिकाएँ (WBC)"],
m:["Blood cells that defend your body against infection.","ಸೋಂಕಿನಿಂದ ದೇಹವನ್ನು ರಕ್ಷಿಸುವ ರಕ್ತಕಣಗಳು.","खून की कोशिकाएँ जो शरीर को संक्रमण से बचाती हैं."],
p:["Counted to look for infection, inflammation or immune problems.","ಸೋಂಕು, ಉರಿಯೂತ ಅಥವಾ ರೋಗನಿರೋಧಕ ಸಮಸ್ಯೆ ಪತ್ತೆಹಚ್ಚಲು ಎಣಿಸಲಾಗುತ್ತದೆ.","संक्रमण, सूजन या रोग-प्रतिरोधक समस्या पहचानने के लिए गिनी जाती हैं."],
e:["WBCs are your body’s security guards. When germs enter, more guards rush to the spot.","WBC ಗಳು ದೇಹದ ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ. ಕ್ರಿಮಿಗಳು ಬಂದಾಗ ಹೆಚ್ಚು ಸಿಬ್ಬಂದಿ ಧಾವಿಸುತ್ತಾರೆ.","WBC शरीर के सुरक्षा गार्ड हैं. कीटाणु आने पर ज़्यादा गार्ड दौड़ पड़ते हैं."],
hi:["High counts often go with infection or inflammation.","ಹೆಚ್ಚಾದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಸೋಂಕು ಅಥವಾ ಉರಿಯೂತ ಇರುತ್ತದೆ.","ज़्यादा होने पर अक्सर संक्रमण या सूजन होती है."],
lo:["Low counts can mean weaker defence against infection.","ಕಡಿಮೆಯಾದರೆ ಸೋಂಕಿನ ವಿರುದ್ಧ ರಕ್ಷಣೆ ದುರ್ಬಲವಾಗಿರಬಹುದು.","कम होने पर संक्रमण से सुरक्षा कमज़ोर हो सकती है."],rel:["plt","hb"]},
{id:"chol",re:/cholesterol/i,n:["Total cholesterol","ಒಟ್ಟು ಕೊಲೆಸ್ಟ್ರಾಲ್","कुल कोलेस्ट्रॉल"],
m:["A fatty substance in your blood. Your body needs some, but too much can clog arteries.","ರಕ್ತದಲ್ಲಿನ ಕೊಬ್ಬಿನಂತಹ ವಸ್ತು. ಸ್ವಲ್ಪ ಬೇಕು, ಆದರೆ ಹೆಚ್ಚಾದರೆ ರಕ್ತನಾಳ ಕಟ್ಟಿಕೊಳ್ಳಬಹುದು.","खून में मौजूद चर्बी जैसा पदार्थ. थोड़ा ज़रूरी है, पर ज़्यादा होने पर नसें जाम हो सकती हैं."],
p:["Measured to estimate your risk of heart disease and stroke.","ಹೃದಯ ರೋಗ ಮತ್ತು ಪಾರ್ಶ್ವವಾಯುವಿನ ಅಪಾಯ ಅಂದಾಜಿಸಲು ಅಳೆಯಲಾಗುತ್ತದೆ.","दिल की बीमारी और स्ट्रोक का जोखिम आँकने के लिए नापा जाता है."],
e:["Like oil residue slowly narrowing a kitchen drain pipe until water flows slowly.","ಅಡುಗೆಮನೆಯ ಪೈಪಿನಲ್ಲಿ ಎಣ್ಣೆ ಕಟ್ಟಿಕೊಂಡು ನೀರು ನಿಧಾನವಾಗಿ ಹರಿಯುವಂತೆ.","जैसे रसोई के पाइप में तेल जमकर पानी का बहाव धीमा कर देता है."],
hi:["High values raise long-term heart risk.","ಹೆಚ್ಚಾದರೆ ದೀರ್ಘಕಾಲದಲ್ಲಿ ಹೃದಯದ ಅಪಾಯ ಹೆಚ್ಚುತ್ತದೆ.","ज़्यादा होने पर लंबे समय में दिल का जोखिम बढ़ता है."],rel:["trig","gluc"]},
{id:"trig",re:/triglycerid/i,n:["Triglycerides","ಟ್ರೈಗ್ಲಿಸರೈಡ್‌ಗಳು","ट्राइग्लिसराइड्स"],
m:["Another type of fat in the blood, made from extra calories you eat.","ರಕ್ತದಲ್ಲಿನ ಇನ್ನೊಂದು ಬಗೆಯ ಕೊಬ್ಬು; ಹೆಚ್ಚುವರಿ ಕ್ಯಾಲೊರಿಗಳಿಂದ ಆಗುತ್ತದೆ.","खून में चर्बी का एक और प्रकार, जो ज़्यादा खाई कैलोरी से बनता है."],
p:["Checked with cholesterol to assess heart risk.","ಹೃದಯದ ಅಪಾಯ ತಿಳಿಯಲು ಕೊಲೆಸ್ಟ್ರಾಲ್ ಜೊತೆ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ.","दिल का जोखिम जानने के लिए कोलेस्ट्रॉल के साथ जाँचा जाता है."],
e:["Like extra cash you did not spend, stored away as fat for later.","ಖರ್ಚು ಮಾಡದ ಹೆಚ್ಚುವರಿ ಹಣವನ್ನು ನಂತರಕ್ಕೆ ಕೊಬ್ಬಾಗಿ ಕೂಡಿಟ್ಟಂತೆ.","जैसे खर्च न किया हुआ अतिरिक्त पैसा, जो बाद के लिए चर्बी के रूप में जमा हो जाता है."],
hi:["High values often go with sweets, refined food or alcohol.","ಸಿಹಿ, ಸಂಸ್ಕರಿತ ಆಹಾರ ಅಥವಾ ಮದ್ಯದಿಂದ ಹೆಚ್ಚಾಗಬಹುದು.","मीठा, रिफ़ाइंड खाना या शराब से बढ़ सकते हैं."],rel:["chol"]},
{id:"tsh",re:/tsh|thyroid/i,n:["TSH (thyroid)","TSH (ಥೈರಾಯ್ಡ್)","TSH (थायरॉइड)"],
m:["A hormone from the brain that tells the thyroid gland how hard to work.","ಮೆದುಳಿನ ಹಾರ್ಮೋನ್; ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿ ಎಷ್ಟು ಕೆಲಸ ಮಾಡಬೇಕೆಂದು ಹೇಳುತ್ತದೆ.","दिमाग़ का हार्मोन जो थायरॉइड ग्रंथि को बताता है कि कितना काम करना है."],
p:["Checked to find an underactive or overactive thyroid.","ಥೈರಾಯ್ಡ್ ಕಡಿಮೆ ಅಥವಾ ಹೆಚ್ಚು ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ ಎಂದು ತಿಳಿಯಲು.","थायरॉइड कम या ज़्यादा काम कर रहा है, यह जानने के लिए."],
e:["TSH is like a thermostat signal. If the room (thyroid) is too cold, the signal gets louder.","TSH ಥರ್ಮೋಸ್ಟಾಟ್ ಸಂಕೇತದಂತೆ. ಕೋಣೆ (ಥೈರಾಯ್ಡ್) ತಣ್ಣಗಿದ್ದರೆ ಸಂಕೇತ ಜೋರಾಗುತ್ತದೆ.","TSH थर्मोस्टैट के संकेत जैसा है. कमरा (थायरॉइड) ठंडा हो तो संकेत तेज़ हो जाता है."],
hi:["High TSH often means an underactive thyroid.","TSH ಹೆಚ್ಚಾದರೆ ಥೈರಾಯ್ಡ್ ಕಡಿಮೆ ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು.","TSH ज़्यादा हो तो थायरॉइड अक्सर कम काम कर रहा होता है."],
lo:["Low TSH can mean an overactive thyroid.","TSH ಕಡಿಮೆಯಾದರೆ ಥೈರಾಯ್ಡ್ ಹೆಚ್ಚು ಕೆಲಸ ಮಾಡುತ್ತಿರಬಹುದು.","TSH कम हो तो थायरॉइड ज़्यादा काम कर रहा हो सकता है."],rel:["vitd"]},
{id:"vitd",re:/vit(amin)?\.?\s*d/i,n:["Vitamin D","ವಿಟಮಿನ್ ಡಿ","विटामिन डी"],
m:["A vitamin that helps your body absorb calcium for strong bones.","ಬಲವಾದ ಮೂಳೆಗಳಿಗಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಹೀರಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಜೀವಸತ್ವ.","एक विटामिन जो मज़बूत हड्डियों के लिए कैल्शियम सोखने में मदद करता है."],
p:["Measured when there is bone pain, weakness or a risk of deficiency.","ಮೂಳೆ ನೋವು, ದೌರ್ಬಲ್ಯ ಅಥವಾ ಕೊರತೆಯ ಸಂಶಯ ಇದ್ದಾಗ ಅಳೆಯಲಾಗುತ್ತದೆ.","हड्डियों में दर्द, कमज़ोरी या कमी की आशंका होने पर नापा जाता है."],
e:["Sunlight helps your skin make it, like a solar panel charging a battery.","ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಚರ್ಮ ಇದನ್ನು ತಯಾರಿಸುತ್ತದೆ, ಸೋಲಾರ್ ಪ್ಯಾನಲ್ ಬ್ಯಾಟರಿ ಚಾರ್ಜ್ ಮಾಡಿದಂತೆ.","धूप से आपकी त्वचा इसे बनाती है, जैसे सोलर पैनल बैटरी चार्ज करता है."],
hi:["Very high levels usually come from too many supplements.","ತುಂಬಾ ಹೆಚ್ಚಾದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಅತಿಯಾದ ಪೂರಕಗಳಿಂದ.","बहुत ज़्यादा होने पर आमतौर पर ज़्यादा सप्लीमेंट वजह होते हैं."],
lo:["Low levels can cause bone pain and tiredness.","ಕಡಿಮೆಯಾದರೆ ಮೂಳೆ ನೋವು ಮತ್ತು ಆಯಾಸ ಆಗಬಹುದು.","कम होने पर हड्डियों में दर्द और थकान हो सकती है."],rel:["hb"]},
{id:"anaemia",re:/an(a)?emia/i,n:["Anaemia","ರಕ್ತಹೀನತೆ (ಅನೀಮಿಯಾ)","एनीमिया (खून की कमी)"],
m:["A condition where you have too few red blood cells or too little haemoglobin.","ಕೆಂಪು ರಕ್ತಕಣ ಅಥವಾ ಹಿಮೋಗ್ಲೋಬಿನ್ ಕಡಿಮೆ ಇರುವ ಸ್ಥಿತಿ.","ऐसी स्थिति जिसमें लाल रक्त कोशिकाएँ या हीमोग्लोबिन कम हो."],
p:["Doctors use the word to explain tiredness, pale skin or breathlessness. They then look for the cause, often low iron.","ಆಯಾಸ, ಮಸುಕಾದ ಚರ್ಮ ಅಥವಾ ಉಸಿರಾಟದ ತೊಂದರೆಗೆ ಕಾರಣ ವಿವರಿಸಲು ವೈದ್ಯರು ಬಳಸುತ್ತಾರೆ. ನಂತರ ಕಾರಣ, ಹೆಚ್ಚಾಗಿ ಕಬ್ಬಿಣದ ಕೊರತೆ, ಹುಡುಕುತ್ತಾರೆ.","थकान, पीली त्वचा या सांस फूलने की वजह समझाने के लिए डॉक्टर यह शब्द कहते हैं. फिर कारण, अक्सर आयरन की कमी, खोजा जाता है."],
e:["Like a bus service with too few buses: not enough oxygen passengers reach their stops.","ಬಸ್ ಸೇವೆಯಲ್ಲಿ ಬಸ್‌ಗಳು ಕಡಿಮೆಯಾದಂತೆ: ಸಾಕಷ್ಟು ಆಮ್ಲಜನಕ ಪ್ರಯಾಣಿಕರು ತಮ್ಮ ನಿಲ್ದಾಣ ತಲುಪುವುದಿಲ್ಲ.","जैसे बस सेवा में बसें कम हों: ज़रूरत भर ऑक्सीजन यात्री अपने ठिकाने तक नहीं पहुँच पाते."],rel:["hb"]},
{id:"hba1c",re:/hba1c|a1c/i,n:["HbA1c","HbA1c (ಮೂರು ತಿಂಗಳ ಸಕ್ಕರೆ ಸರಾಸರಿ)","HbA1c (3 महीने की औसत शुगर)"],
m:["Shows your average blood sugar over the last 2 to 3 months.","ಕಳೆದ 2–3 ತಿಂಗಳ ಸರಾಸರಿ ರಕ್ತದ ಸಕ್ಕರೆ ತೋರಿಸುತ್ತದೆ.","पिछले 2–3 महीनों की औसत शुगर दिखाता है."],
p:["Used to diagnose diabetes and see how well it is controlled.","ಮಧುಮೇಹ ಪತ್ತೆ ಮತ್ತು ಅದು ಎಷ್ಟು ನಿಯಂತ್ರಣದಲ್ಲಿದೆ ಎಂದು ನೋಡಲು.","डायबिटीज़ पहचानने और उसका नियंत्रण देखने के लिए."],
e:["A single glucose test is a snapshot photo. HbA1c is the whole video of the last three months.","ಒಂದು ಗ್ಲುಕೋಸ್ ಪರೀಕ್ಷೆ ಒಂದು ಫೋಟೋ; HbA1c ಕಳೆದ ಮೂರು ತಿಂಗಳ ಪೂರ್ತಿ ವೀಡಿಯೊ.","एक ग्लूकोज़ टेस्ट एक फ़ोटो है; HbA1c पिछले तीन महीनों की पूरी वीडियो."],
hi:["High values mean sugar has been running high for weeks.","ಹೆಚ್ಚಾದರೆ ಹಲವು ವಾರಗಳಿಂದ ಸಕ್ಕರೆ ಹೆಚ್ಚಿದೆ ಎಂದರ್ಥ.","ज़्यादा होने का मतलब है कि कई हफ़्तों से शुगर ऊँची रही है."],rel:["gluc"]},
{id:"urea",re:/\burea\b|\bbun\b/i,n:["Urea / BUN","ಯೂರಿಯಾ / BUN","यूरिया / BUN"],
m:["A waste product from breaking down protein, cleared by the kidneys.","ಪ್ರೋಟೀನ್ ವಿಭಜನೆಯಿಂದ ಬರುವ ತ್ಯಾಜ್ಯ; ಮೂತ್ರಪಿಂಡಗಳು ತೆಗೆಯುತ್ತವೆ.","प्रोटीन टूटने से बना अपशिष्ट, जिसे गुर्दे साफ़ करते हैं."],
p:["Checked with creatinine to understand kidney function and hydration.","ಮೂತ್ರಪಿಂಡದ ಕಾರ್ಯ ಮತ್ತು ದೇಹದಲ್ಲಿನ ನೀರಿನ ಪ್ರಮಾಣ ತಿಳಿಯಲು ಕ್ರಿಯಾಟಿನಿನ್ ಜೊತೆ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ.","गुर्दे के काम और शरीर में पानी की स्थिति समझने के लिए क्रिएटिनिन के साथ जाँचा जाता है."],
e:["Like the smoke left after cooking. A good exhaust fan (kidneys) clears it quickly.","ಅಡುಗೆಯ ನಂತರ ಉಳಿಯುವ ಹೊಗೆಯಂತೆ. ಒಳ್ಳೆಯ ಎಕ್ಸಾಸ್ಟ್ ಫ್ಯಾನ್ (ಮೂತ್ರಪಿಂಡ) ಅದನ್ನು ಬೇಗ ತೆಗೆಯುತ್ತದೆ.","जैसे खाना बनाने के बाद बचा धुआँ. अच्छा एग्ज़ॉस्ट फ़ैन (गुर्दे) उसे जल्दी साफ़ करता है."],rel:["creat"]}
];
const UI={title:["Medical Term Dictionary","ವೈದ್ಯಕೀಯ ಪದ ಕೋಶ","चिकित्सा शब्दकोश"],
hint:["Tap a term from your report, search, or browse. Explained in English, Kannada and Hindi.","ನಿಮ್ಮ ವರದಿಯ ಪದವನ್ನು ಒತ್ತಿ, ಹುಡುಕಿ ಅಥವಾ ಪಟ್ಟಿ ನೋಡಿ. ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ವಿವರಣೆ.","अपनी रिपोर्ट का शब्द दबाएँ, खोजें या सूची देखें. अंग्रेज़ी, कन्नड़ और हिंदी में समझाया गया है."],
m:["Simple meaning","ಸರಳ ಅರ್ಥ","सरल अर्थ"],p:["Purpose","ಉದ್ದೇಶ","उद्देश्य"],e:["Simple example","ಸರಳ ಉದಾಹರಣೆ","सरल उदाहरण"],
rel:["Related terms","ಸಂಬಂಧಿತ ಪದಗಳು","संबंधित शब्द"],ctx:["In your report","ನಿಮ್ಮ ವರದಿಯಲ್ಲಿ","आपकी रिपोर्ट में"],
srch:["Search a medical term","ವೈದ್ಯಕೀಯ ಪದ ಹುಡುಕಿ","चिकित्सा शब्द खोजें"],fav:["Favourites","ಮೆಚ್ಚಿನವು","पसंदीदा"],
save:["Save","ಉಳಿಸಿ","सहेजें"],saved:["Saved","ಉಳಿಸಲಾಗಿದೆ","सहेजा गया"],listen:["Listen","ಆಲಿಸಿ","सुनें"],
none:["No match in the dictionary.","ಪದಕೋಶದಲ್ಲಿ ಸಿಗಲಿಲ್ಲ.","शब्दकोश में नहीं मिला."],
askc:["Ask Claude to explain","ವಿವರಿಸಲು Claude ಅನ್ನು ಕೇಳಿ","Claude से समझाने को कहें"],
yours:["Terms in your report","ನಿಮ್ಮ ವರದಿಯ ಪದಗಳು","आपकी रिपोर्ट के शब्द"],
yn:["Add a report on the first tab to click terms from it.","ನಿಮ್ಮ ವರದಿಯ ಪದಗಳನ್ನು ಒತ್ತಲು ಮೊದಲ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ವರದಿ ಸೇರಿಸಿ.","रिपोर्ट के शब्द दबाने के लिए पहले टैब में रिपोर्ट जोड़ें."],
pick:["Pick a term to see its meaning.","ಅರ್ಥ ನೋಡಲು ಒಂದು ಪದ ಆರಿಸಿ.","अर्थ देखने के लिए एक शब्द चुनें."],
noai:["Explanations from Claude are not available in this view.","ಈ ನೋಟದಲ್ಲಿ Claude ವಿವರಣೆ ಲಭ್ಯವಿಲ್ಲ.","इस दृश्य में Claude की व्याख्या उपलब्ध नहीं है."],
ai:["Explained by Claude, not from the built-in dictionary. Check with your doctor.","ಇದನ್ನು Claude ವಿವರಿಸಿದೆ, ಅಂತರ್ನಿರ್ಮಿತ ಪದಕೋಶದಿಂದ ಅಲ್ಲ. ವೈದ್ಯರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.","यह Claude ने समझाया है, इनबिल्ट शब्दकोश से नहीं. डॉक्टर से पुष्टि करें."],
nov:["This device has no voice for this language. Add one in your text-to-speech settings.","ಈ ಸಾಧನದಲ್ಲಿ ಈ ಭಾಷೆಯ ಧ್ವನಿ ಇಲ್ಲ. ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಸೇರಿಸಿ.","इस डिवाइस में इस भाषा की आवाज़ नहीं है. टेक्स्ट-टू-स्पीच सेटिंग में जोड़ें."]};
const CTX=[(o,n)=>`In your report, ${n} is ${o.v} ${o.u} (reference ${o.lo}–${o.hi}), which is ${o.dir==="high"?"above the range":o.dir==="low"?"below the range":"within the range"}.`,
(o,n)=>`ನಿಮ್ಮ ವರದಿಯಲ್ಲಿ ${n} ${o.v} ${o.u} ಇದೆ (ಸಾಮಾನ್ಯ ಮಿತಿ ${o.lo}–${o.hi}). ಇದು ${o.dir==="high"?"ಮಿತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ":o.dir==="low"?"ಮಿತಿಗಿಂತ ಕಡಿಮೆ ಇದೆ":"ಮಿತಿಯೊಳಗೆ ಇದೆ"}.`,
(o,n)=>`आपकी रिपोर्ट में ${n} ${o.v} ${o.u} है (सामान्य सीमा ${o.lo}–${o.hi}). यह ${o.dir==="high"?"सीमा से ज़्यादा है":o.dir==="low"?"सीमा से कम है":"सीमा के अंदर है"}.`];
let dict={sel:null,q:"",dl:0,fav:new Set(),only:false};
try{JSON.parse(localStorage.getItem("fav")||"[]").forEach(x=>dict.fav.add(x))}catch(e){}
const saveFav=()=>{try{localStorage.setItem("fav",JSON.stringify([...dict.fav]))}catch(e){}};
const dFind=n=>DICT.find(d=>d.re.test(n));
const dLink=o=>{const d=dFind(o.name);return d?`<button class="lk" data-d="${d.id}">${esc(nameOf(o))}</button>`:esc(nameOf(o))};
function vDict(){const u=k=>UI[k][dict.dl];
return`<div id="dwrap"><h2>${u("title")}</h2><p class="lead">${u("hint")}</p>
<div class="seg noprint" role="group" aria-label="Language">${["English","ಕನ್ನಡ","हिन्दी"].map((x,i)=>`<button data-dl="${i}" aria-pressed="${i===dict.dl}">${x}</button>`).join("")}</div>
<div class="ask"><input id="dq" type="search" value="${esc(dict.q)}" placeholder="${u("srch")}" aria-label="${u("srch")}"><button class="btn alt" id="donly" data-only="1"></button></div>
<h3 class="small" style="margin:14px 0 4px">${u("yours")}</h3><div id="dyours"></div>
<div id="dlist" style="margin:12px 0"></div><div id="dcard" aria-live="polite"></div><p class="small" id="dmsg" role="status"></p></div>`}
function dDraw(){const i=dict.dl,u=k=>UI[k][i],q=dict.q.trim().toLowerCase(),$e=id=>document.getElementById(id);
$e("donly").textContent=`${dict.only?"★":"☆"} ${u("fav")} (${dict.fav.size})`;$e("donly").setAttribute("aria-pressed",dict.only);
const ys=rep.map(o=>({o,d:dFind(o.name)})).filter(x=>x.d);
$e("dyours").innerHTML=ys.length?ys.map(({o,d})=>`<button class="chip s-${o.s}" data-t="${d.id}">${esc(d.n[i])} <b>${o.v}</b></button>`).join(""):`<span class="small">${u("yn")}</span>`;
const list=DICT.filter(d=>(!dict.only||dict.fav.has(d.id))&&(!q||d.id.includes(q)||d.n.some(x=>x.toLowerCase().includes(q))||d.m[0].toLowerCase().includes(q)));
$e("dlist").innerHTML=list.map(d=>`<button class="chip${dict.sel===d.id?" on":""}" data-t="${d.id}">${dict.fav.has(d.id)?"★ ":""}${esc(d.n[i])}</button>`).join("")||`<p class="small">${u("none")}</p>${q?`<button class="btn" data-askc="1">✨ ${u("askc")}: ${esc(dict.q.trim().slice(0,40))}</button>`:""}`;
const d=DICT.find(x=>x.id===dict.sel),c=$e("dcard");
if(!d){c.innerHTML=`<p class="small">${u("pick")}</p>`;return}
const o=rep.find(x=>d.re.test(x.name)),f=dict.fav.has(d.id);
let cx="";if(o&&o.lo!=null){const extra=o.dir&&d[o.dir==="high"?"hi":"lo"]?" "+d[o.dir==="high"?"hi":"lo"][i]:"";cx=CTX[i](o,d.n[i])+extra}
c.innerHTML=`<div class="box"><div class="top"><h3 style="margin:0">${esc(d.n[i])}${i?` <span class="small">(${esc(d.n[0])})</span>`:""}</h3><span class="noprint"><button class="btn alt" data-star="${d.id}" aria-pressed="${f}">${f?"★ "+u("saved"):"☆ "+u("save")}</button><button class="btn alt" data-sp="${d.id}">🔊 ${u("listen")}</button></span></div>
${cx?`<div class="ctx s-${o.s}"><b>${u("ctx")}</b><br>${esc(cx)}</div>`:""}
<h4>${u("m")}</h4><p>${esc(d.m[i])}</p><h4>${u("p")}</h4><p>${esc(d.p[i])}</p><h4>${u("e")}</h4><p>${esc(d.e[i])}</p>
<h4>${u("rel")}</h4><div>${d.rel.map(r=>{const x=DICT.find(y=>y.id===r);return`<button class="chip" data-t="${r}">${esc(x.n[i])}</button>`}).join("")}</div></div>`}
async function askClaude(){const i=dict.dl,q=dict.q.trim().slice(0,80),c=document.getElementById("dcard");c.innerHTML=`<p class="small">…</p>`;let s=null;try{s=window.claude?await claude.use("sample"):null}catch(e){}
if(!s){c.innerHTML=`<p class="small">${UI.noai[i]}</p>`;return}
try{const r=await s(`Explain the medical term "${q}" to a patient in ${DLN[i]}, in simple words. Reply with exactly three short lines that start with these labels translated into ${DLN[i]}: Simple meaning, Purpose, Simple example. Add nothing else. If it is not a medical term, say so in one line.`,{cache:false});
c.innerHTML=`<div class="box"><h3 style="margin:0 0 6px">${esc(q)}</h3><p style="white-space:pre-wrap">${esc(r.text)}</p><p class="small">${UI.ai[i]}</p></div>`}catch(e){c.innerHTML=`<p class="small">${UI.noai[i]}</p>`}}
function dInit(){const w=document.getElementById("dwrap");
w.onclick=e=>{const b=e.target.closest("button");if(!b)return;const D=b.dataset;
if(D.dl!=null){dict.dl=+D.dl;render();return}
if(D.t){dict.sel=D.t;dDraw();document.getElementById("dcard").scrollIntoView({block:"nearest"});return}
if(D.only){dict.only=!dict.only;dDraw();return}
if(D.star){dict.fav.has(D.star)?dict.fav.delete(D.star):dict.fav.add(D.star);saveFav();dDraw();return}
if(D.askc){askClaude();return}
if(D.sp){const d=DICT.find(x=>x.id===D.sp),i=dict.dl,o=rep.find(x=>d.re.test(x.name)),u=k=>UI[k][i];
speak(`${d.n[i]}. ${u("m")}. ${d.m[i]} ${u("p")}. ${d.p[i]} ${u("e")}. ${d.e[i]}${o&&o.lo!=null?" "+CTX[i](o,d.n[i]):""}`,document.getElementById("dmsg"),DL[i])}};
document.getElementById("dq").oninput=e=>{dict.q=e.target.value;dDraw()};
dDraw()}

const L=(a,b)=>lang==="kn"?b:a;
let meds=[],dlog={},rf={name:"",dose:"",food:"",times:[]},pill={img:"",res:null,msg:""};
try{meds=JSON.parse(localStorage.getItem("meds")||"[]");dlog=JSON.parse(localStorage.getItem("dlog")||"{}")}catch(e){}
const saveR=()=>{try{localStorage.setItem("meds",JSON.stringify(meds));localStorage.setItem("dlog",JSON.stringify(dlog))}catch(e){}};
const p2=n=>String(n).padStart(2,"0"),today=()=>{const d=new Date();return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())},nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()},hm=x=>{const a=x.split(":");return +a[0]*60+ +a[1]},fm=x=>{const a=x.split(":"),H=+a[0]%12||12;return H+":"+a[1]+(+a[0]<12?" AM":" PM")};
function doses(){const d=today();return meds.flatMap(m=>m.times.map(tm=>{const k=d+"|"+m.id+"|"+tm;return{m,tm,k,st:dlog[k]||""}})).sort((a,b)=>hm(a.tm)-hm(b.tm))}
const foodL=f=>f==="before"?L("Before food","ಊಟಕ್ಕೆ ಮೊದಲು"):f==="after"?L("After food","ಊಟದ ನಂತರ"):"";
function vHome(){const h=new Date().getHours(),g=h<12?L("Good morning","ಶುಭೋದಯ"):h<17?L("Good afternoon","ಶುಭ ಮಧ್ಯಾಹ್ನ"):h<21?L("Good evening","ಶುಭ ಸಂಜೆ"):L("Hello","ನಮಸ್ಕಾರ");
const ds=doses(),done=ds.filter(d=>d.st==="taken").length,nx=ds.find(d=>!d.st);
const C=[[1,"📄",L("Scan a report","ವರದಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"),L("Photo to simple explanation","ಫೋಟೋದಿಂದ ಸರಳ ವಿವರಣೆ")],[6,"💊",L("Tablet scanner","ಮಾತ್ರೆ ಸ್ಕ್ಯಾನರ್"),L("Guess name, shape and colour","ಹೆಸರು, ಆಕಾರ, ಬಣ್ಣ ಗುರುತಿಸಿ")],[7,"⏰",L("Tablet reminders","ಮಾತ್ರೆ ಜ್ಞಾಪನೆ"),L("Mark doses taken or missed","ಡೋಸ್ ತೆಗೆದುಕೊಂಡಿದ್ದು ಅಥವಾ ತಪ್ಪಿದ್ದು ಗುರುತಿಸಿ")],[4,"💬",L("Ask my report","ವರದಿ ಕೇಳಿ"),L("Type or speak your question","ಬರೆದು ಅಥವಾ ಮಾತನಾಡಿ ಕೇಳಿ")],[5,"🩺",L("Doctor visit","ವೈದ್ಯರ ಭೇಟಿ"),L("Questions to ask your doctor","ವೈದ್ಯರಿಗೆ ಕೇಳಬೇಕಾದ ಪ್ರಶ್ನೆಗಳು")],[9,"📖",L("Dictionary","ಪದ ಕೋಶ"),L("Terms in 3 languages","3 ಭಾಷೆಗಳಲ್ಲಿ ಪದಗಳ ಅರ್ಥ")],[10,"📈",L("Health timeline","ಆರೋಗ್ಯ ಟೈಮ್‌ಲೈನ್"),L("Track changes across reports","ವರದಿಗಳ ನಡುವಿನ ಬದಲಾವಣೆ ನೋಡಿ")]];
const tips=[L("Take medicines at the same time every day. It makes them easier to remember.","ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯಕ್ಕೆ ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ; ನೆನಪಿಡಲು ಸುಲಭ."),L("Never stop an antibiotic or BP medicine on your own. Ask your doctor first.","ಆಂಟಿಬಯೋಟಿಕ್ ಅಥವಾ ಬಿಪಿ ಮಾತ್ರೆಯನ್ನು ನೀವೇ ನಿಲ್ಲಿಸಬೇಡಿ. ಮೊದಲು ವೈದ್ಯರನ್ನು ಕೇಳಿ."),L("Carry your latest report to every doctor visit.","ಪ್ರತಿ ವೈದ್ಯರ ಭೇಟಿಗೆ ನಿಮ್ಮ ಇತ್ತೀಚಿನ ವರದಿ ಕೊಂಡೊಯ್ಯಿರಿ."),L("Drink enough water unless your doctor has asked you to limit it.","ವೈದ್ಯರು ಮಿತಿ ಹೇಳದ ಹೊರತು ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ.")];
const tip=tips[new Date().getDate()%tips.length];
return`<section class="hero"><h2>${g} 👋</h2><p><b>${L("Your health, explained simply","ನಿಮ್ಮ ಆರೋಗ್ಯ, ಸರಳ ಮಾತುಗಳಲ್ಲಿ")}</b><br>${L("Understand lab reports, identify tablets and never miss a dose, in English and ಕನ್ನಡ.","ಲ್ಯಾಬ್ ವರದಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ, ಮಾತ್ರೆ ಗುರುತಿಸಿ, ಯಾವ ಡೋಸ್ ಕೂಡ ತಪ್ಪಿಸಬೇಡಿ, ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ.")}</p><button class="btn" data-go="1">📷 ${L("Scan my report","ನನ್ನ ವರದಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ")}</button><button class="btn alt" data-go="6">💊 ${L("Scan a tablet","ಮಾತ್ರೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ")}</button></section>
<div class="box"><div class="top"><h3 style="margin:0">⏰ ${L("Today’s medicines","ಇಂದಿನ ಮಾತ್ರೆಗಳು")}</h3>${ds.length?`<span class="small">${L(done+" of "+ds.length+" taken",ds.length+" ರಲ್ಲಿ "+done+" ತೆಗೆದುಕೊಂಡಿದ್ದು")}</span>`:""}</div>${ds.length?`<div class="prog"><i style="width:${done/ds.length*100}%"></i></div><p style="margin:4px 0">${nx?`<b>${L("Next dose","ಮುಂದಿನ ಡೋಸ್")}:</b> ${esc(nx.m.name)} · ${fm(nx.tm)}`:L("All of today’s doses are done 🎉","ಇಂದಿನ ಎಲ್ಲ ಡೋಸ್ ಮುಗಿದಿವೆ 🎉")}</p>`:`<p class="small">${L("No reminders yet. Add your first medicine.","ಇನ್ನೂ ಜ್ಞಾಪನೆ ಇಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ಮಾತ್ರೆ ಸೇರಿಸಿ.")}</p>`}<button class="btn alt" data-go="7">${ds.length?L("Open reminders","ಜ್ಞಾಪನೆ ತೆರೆಯಿರಿ"):L("Add a medicine","ಮಾತ್ರೆ ಸೇರಿಸಿ")}</button></div>
<div class="fgrid">${C.map(c=>`<button class="fc" data-go="${c[0]}"><span class="ic">${c[1]}</span><b>${c[2]}</b><span>${c[3]}</span></button>`).join("")}</div>
<div class="tip">💡 <b>${L("Health tip","ಆರೋಗ್ಯ ಸಲಹೆ")}:</b> ${tip}</div>`}
function vPill(){const r=pill.res,cf={low:L("Low","ಕಡಿಮೆ"),medium:L("Medium","ಮಧ್ಯಮ"),high:L("High","ಹೆಚ್ಚು")};
const unk=v=>!v||/^(unknown|none|n\/a)$/i.test(String(v).trim());
return`<h2>${L("Tablet scanner","ಮಾತ್ರೆ ಸ್ಕ್ಯಾನರ್")}</h2><p class="lead">${L("Take or upload a clear photo of one tablet on a plain background. We’ll suggest its possible name, shape and colour.","ಸರಳ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಒಂದು ಮಾತ್ರೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಅದರ ಸಂಭಾವ್ಯ ಹೆಸರು, ಆಕಾರ, ಬಣ್ಣ ಸೂಚಿಸುತ್ತೇವೆ.")}</p>
<div class="warn">⚠️ ${L("This is only a possible match, not a confirmation. Many tablets look alike. Always check the name on the strip or box, and ask your pharmacist or doctor before taking it.","ಇದು ಕೇವಲ ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ, ಖಚಿತವಲ್ಲ. ಅನೇಕ ಮಾತ್ರೆಗಳು ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ. ಸ್ಟ್ರಿಪ್ ಅಥವಾ ಡಬ್ಬಿಯ ಮೇಲಿನ ಹೆಸರನ್ನು ಯಾವಾಗಲೂ ಪರಿಶೀಲಿಸಿ, ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಔಷಧಿಕಾರ ಅಥವಾ ವೈದ್ಯರನ್ನು ಕೇಳಿ.")}</div>
<div class="box"><label class="btn" style="display:inline-block">📷 ${L("Take photo","ಫೋಟೋ ತೆಗೆಯಿರಿ")}<input id="pf1" type="file" accept="image/*" capture="environment" hidden></label><label class="btn alt" style="display:inline-block">🖼️ ${L("Upload photo","ಫೋಟೋ ಅಪ್‌ಲೋಡ್")}<input id="pf2" type="file" accept="image/*" hidden></label><p class="small" role="status" aria-live="polite">${esc(pill.msg)}</p>${pill.img?`<img src="${pill.img}" alt="" style="max-width:100%;max-height:220px;border-radius:10px;border:1px solid var(--line)">`:""}
<p class="small">${L("The photo is sent to Claude to be read. Nothing is stored.","ಓದಲು ಫೋಟೋವನ್ನು Claude ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಏನನ್ನೂ ಉಳಿಸಿಕೊಳ್ಳುವುದಿಲ್ಲ.")}</p></div>
${r?`<div class="box"><table><tbody><tr><th>${L("Possible name","ಸಂಭಾವ್ಯ ಹೆಸರು")}</th><td><b>${esc(unk(r.name)?L("Unknown","ಗೊತ್ತಿಲ್ಲ"):r.name)}</b></td></tr><tr><th>${L("Shape","ಆಕಾರ")}</th><td>${esc(r.shape||"-")}</td></tr><tr><th>${L("Colour","ಬಣ್ಣ")}</th><td>${esc(r.colour||"-")}</td></tr><tr><th>${L("Printed marking","ಮೇಲೆ ಮುದ್ರಿತ ಗುರುತು")}</th><td>${esc(unk(r.imprint)?"-":r.imprint)}</td></tr><tr><th>${L("Confidence","ವಿಶ್ವಾಸ")}</th><td>${esc(cf[String(r.confidence).toLowerCase()]||"-")}</td></tr></tbody></table><p><b>✅ ${L("Now verify it on the strip or box.","ಈಗ ಸ್ಟ್ರಿಪ್ ಅಥವಾ ಡಬ್ಬಿಯ ಮೇಲೆ ಪರಿಶೀಲಿಸಿ.")}</b></p>${unk(r.name)?"":`<button class="btn alt" id="padd">⏰ ${L("Add to reminders","ಜ್ಞಾಪನೆಗೆ ಸೇರಿಸಿ")}</button>`}</div>`:""}`}
async function scanPill(f){pill={img:"",res:null,msg:L("Looking at your tablet…","ನಿಮ್ಮ ಮಾತ್ರೆ ನೋಡುತ್ತಿದ್ದೇನೆ…")};render();let s=null;try{s=window.claude?await claude.use("sample"):null}catch(e){}
if(!s){pill.msg=t("ocrNo");render();return}
try{const p=await shrink(f);pill.img=p.thumb;const lg=lang==="kn"?"Kannada":"English";
const r=await s(`This is a photo of a tablet or capsule (maybe with its strip or box). Reply with only one JSON object: {"name":"most likely medicine name, or unknown","shape":"","colour":"","imprint":"text or number printed on it, or none","confidence":"low|medium|high"}. If packaging text is visible, read the printed medicine name from it. Never guess a name from looks alone: if unsure, use "unknown" and confidence "low". Write shape, colour and imprint description in ${lg}; keep medicine names in English letters. If no tablet is visible, reply {"none":true}.`,{images:[p.blob],cache:false});
const m=String(r.text||"").match(/\{[\s\S]*\}/),j=m?JSON.parse(m[0]):null;
if(!j||j.none){pill.msg=L("No tablet found in the photo. Try again with better light.","ಫೋಟೋದಲ್ಲಿ ಮಾತ್ರೆ ಸಿಗಲಿಲ್ಲ. ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.")}else{pill.res=j;pill.msg=""}}catch(e){pill.msg=t("ocrErr")}
render()}
const SL=[["08:00",L("Morning","ಬೆಳಿಗ್ಗೆ")],["14:00",L("Afternoon","ಮಧ್ಯಾಹ್ನ")],["18:00",L("Evening","ಸಂಜೆ")],["21:00",L("Night","ರಾತ್ರಿ")]];
function vRem(){const ds=doses(),done=ds.filter(d=>d.st==="taken").length,n=nowM(),ok=typeof Notification!=="undefined"&&Notification.permission==="granted";
const tms=[...new Set([...SL.map(x=>x[0]),...rf.times])].sort();
return`<h2>${L("Tablet reminders","ಮಾತ್ರೆ ಜ್ಞಾಪನೆ")}</h2><p class="lead">${L("Enter your medicines exactly as your doctor prescribed. You’ll get an alert at each dose time.","ವೈದ್ಯರು ಬರೆದುಕೊಟ್ಟಂತೆಯೇ ಮಾತ್ರೆಗಳನ್ನು ಸೇರಿಸಿ. ಪ್ರತಿ ಡೋಸ್ ಸಮಯಕ್ಕೆ ಎಚ್ಚರಿಕೆ ಸಿಗುತ್ತದೆ.")}</p>
<div class="box"><h3 style="margin-top:0">${L("Today’s doses","ಇಂದಿನ ಡೋಸ್‌ಗಳು")}${ds.length?` <span class="small">· ${L(done+" of "+ds.length+" taken",ds.length+" ರಲ್ಲಿ "+done+" ತೆಗೆದುಕೊಂಡಿದ್ದು")}</span>`:""}</h3>${ds.length?`<div class="prog"><i style="width:${done/ds.length*100}%"></i></div>`:`<p class="small">${L("No reminders yet. Add your first medicine.","ಇನ್ನೂ ಜ್ಞಾಪನೆ ಇಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ಮಾತ್ರೆ ಸೇರಿಸಿ.")}</p>`}
${ds.map(d=>{const due=!d.st&&hm(d.tm)<=n,c=d.st==="taken"?"g":d.st==="missed"?"r":due?"y":"",lb=d.st==="taken"?L("Taken","ತೆಗೆದುಕೊಂಡೆ"):d.st==="missed"?L("Missed","ತಪ್ಪಿತು"):due?L("Due now","ಈಗ ಸಮಯ"):L("Upcoming","ಮುಂದೆ");
return`<div class="row ${c} dose"><div><span class="tm">${fm(d.tm)}</span> <b>${esc(d.m.name)}</b> <span class="st">${lb}</span><div class="small">${esc([d.m.dose,foodL(d.m.food)].filter(Boolean).join(" · "))}</div></div><div class="noprint"><button class="btn ok${d.st==="taken"?" on":""}" data-dose="${d.k}" data-act="taken">✓ ${L("Taken","ತೆಗೆದುಕೊಂಡೆ")}</button><button class="btn no${d.st==="missed"?" on":""}" data-dose="${d.k}" data-act="missed">✗ ${L("Missed","ತಪ್ಪಿತು")}</button></div></div>`}).join("")}
<button class="btn alt" id="notif">${ok?"🔔 "+L("Alerts are on","ಎಚ್ಚರಿಕೆ ಆನ್ ಆಗಿದೆ"):"🔔 "+L("Turn on alerts","ಎಚ್ಚರಿಕೆ ಆನ್ ಮಾಡಿ")}</button><p class="small">${L("Alerts appear while this page is open. Also set an alarm on your phone as a backup.","ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಮಾತ್ರ ಎಚ್ಚರಿಕೆ ಬರುತ್ತದೆ. ಬ್ಯಾಕಪ್‌ಗೆ ಫೋನ್‌ನಲ್ಲಿ ಅಲಾರಂ ಕೂಡ ಇಡಿ.")}</p></div>
<div class="box"><h3 style="margin-top:0">➕ ${L("Add a medicine","ಮಾತ್ರೆ ಸೇರಿಸಿ")}</h3><div class="f2"><input id="rn" value="${esc(rf.name)}" placeholder="${L("Medicine name","ಮಾತ್ರೆಯ ಹೆಸರು")}" aria-label="${L("Medicine name","ಮಾತ್ರೆಯ ಹೆಸರು")}"><input id="rd" value="${esc(rf.dose)}" placeholder="${L("Dose (e.g. 1 tablet)","ಪ್ರಮಾಣ (ಉದಾ: 1 ಮಾತ್ರೆ)")}" aria-label="${L("Dose","ಪ್ರಮಾಣ")}"></div>
<p class="small" style="margin-bottom:2px">${L("Times per day","ದಿನದ ಸಮಯಗಳು")}</p>${tms.map(x=>`<button class="chip${rf.times.includes(x)?" on":""}" data-slot="${x}">${(SL.find(y=>y[0]===x)||[0,""])[1]} ${fm(x)}</button>`).join("")}
<div class="f2" style="margin-top:8px"><div style="display:flex;gap:6px"><input type="time" id="rt" aria-label="${L("Custom time","ಬೇರೆ ಸಮಯ")}"><button class="btn alt" id="rtadd">+</button></div><select id="rfd" aria-label="${L("Food","ಆಹಾರ")}"><option value="">${L("Any time","ಯಾವಾಗಲೂ")}</option><option value="before"${rf.food==="before"?" selected":""}>${L("Before food","ಊಟಕ್ಕೆ ಮೊದಲು")}</option><option value="after"${rf.food==="after"?" selected":""}>${L("After food","ಊಟದ ನಂತರ")}</option></select></div>
<button class="btn" id="rsave">${L("Save medicine","ಮಾತ್ರೆ ಉಳಿಸಿ")}</button><span class="small" id="rmsg" role="status"></span></div>
${meds.length?`<div class="box"><h3 style="margin-top:0">${L("My medicines","ನನ್ನ ಮಾತ್ರೆಗಳು")}</h3>${meds.map(m=>`<div class="dose" style="padding:6px 0;border-bottom:1px solid var(--line)"><span><b>${esc(m.name)}</b> <span class="small">${esc(m.dose||"")} ${m.times.map(fm).join(", ")}</span></span><button class="btn alt" data-del="${m.id}">${L("Remove","ತೆಗೆಯಿರಿ")}</button></div>`).join("")}</div>`:""}`}
function mark(k,a){dlog[k]===a?delete dlog[k]:dlog[k]=a;saveR();render()}
const fired=new Set();let lastMin=-1;
function ring(x){const b=document.getElementById("bn"),msg=L("Time for ","ಸಮಯ ಆಗಿದೆ: ")+x.m.name+(x.m.dose?" ("+x.m.dose+")":"");
b.innerHTML=`<div>💊 <b>${esc(msg)}</b></div><button class="btn ok" data-dose="${x.k}" data-act="taken">✓ ${L("Taken","ತೆಗೆದುಕೊಂಡೆ")}</button><button class="btn no" data-dose="${x.k}" data-act="missed">✗ ${L("Missed","ತಪ್ಪಿತು")}</button><button class="btn alt" style="color:inherit;border-color:currentColor" id="bnx">✕</button>`;b.hidden=false;
try{if(Notification.permission==="granted")new Notification("Arogya · ಆರೋಗ್ಯ",{body:msg})}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
setInterval(()=>{const n=nowM();doses().forEach(x=>{if(!x.st&&hm(x.tm)<=n&&n-hm(x.tm)<5&&!fired.has(x.k)){fired.add(x.k);ring(x)}});
if(n!==lastMin){lastMin=n;const a=document.activeElement;if((tab===0||tab===7)&&!(a&&/INPUT|SELECT/.test(a.tagName)))render()}},15000);
document.addEventListener("click",e=>{const b=e.target.closest("[data-dose],#bnx");if(!b)return;if(b.id==="bnx"){document.getElementById("bn").hidden=true;return}mark(b.dataset.dose,b.dataset.act);document.getElementById("bn").hidden=true});
function bind2(){const g=id=>document.getElementById(id);
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{tab=+b.dataset.go;render();scrollTo(0,0)});
["pf1","pf2"].forEach(i=>{if(g(i))g(i).onchange=e=>{const f=e.target.files[0];if(f)scanPill(f)}});
if(g("padd"))g("padd").onclick=()=>{rf.name=String(pill.res.name||"");tab=7;render();scrollTo(0,0)};
if(g("rn")){g("rn").oninput=e=>rf.name=e.target.value;g("rd").oninput=e=>rf.dose=e.target.value;g("rfd").onchange=e=>rf.food=e.target.value;
document.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{const x=b.dataset.slot;rf.times=rf.times.includes(x)?rf.times.filter(y=>y!==x):[...rf.times,x];render()});
g("rtadd").onclick=()=>{const v=g("rt").value;if(v&&!rf.times.includes(v)){rf.times.push(v);render()}};
g("rsave").onclick=()=>{if(!rf.name.trim()||!rf.times.length){g("rmsg").textContent=L("Enter a name and pick at least one time.","ಹೆಸರು ಬರೆದು ಕನಿಷ್ಠ ಒಂದು ಸಮಯ ಆರಿಸಿ.");return}
meds.push({id:Date.now().toString(36),name:rf.name.trim(),dose:rf.dose.trim(),food:rf.food,times:[...rf.times].sort()});rf={name:"",dose:"",food:"",times:[]};saveR();render()};
document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{meds=meds.filter(m=>m.id!==b.dataset.del);saveR();render()});
g("notif").onclick=async()=>{try{await Notification.requestPermission()}catch(e){}render()}}}
let reps=[],tl={sel:"",a:"",b:"",msg:""};
try{reps=JSON.parse(localStorage.getItem("reps")||"[]")}catch(e){}
const saveReps=()=>{try{localStorage.setItem("reps",JSON.stringify(reps))}catch(e){}};
const rk=o=>{const k=kbOf(o.name);return k?k.n.en:o.name.toLowerCase()},rl=o=>{const k=kbOf(o.name);return k?k.n[lang]:o.name};
const fd=d=>new Date(d+"T00:00:00").toLocaleDateString(lang==="kn"?"kn-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"});
const dAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())};
const sortedR=()=>[...reps].sort((a,b)=>a.date.localeCompare(b.date));
function saveBox(){return`<div class="box noprint"><b>📈 ${L("Save to your health timeline","ನಿಮ್ಮ ಆರೋಗ್ಯ ಟೈಮ್‌ಲೈನ್‌ಗೆ ಉಳಿಸಿ")}</b><div class="f2" style="margin-top:6px"><input type="date" id="svd" value="${today()}" aria-label="${L("Report date","ವರದಿಯ ದಿನಾಂಕ")}"><button class="btn" id="svb">💾 ${L("Save report","ವರದಿ ಉಳಿಸಿ")}</button></div><p class="small">${L("Use the date printed on the report.","ವರದಿಯಲ್ಲಿ ಮುದ್ರಿತ ದಿನಾಂಕ ಬಳಸಿ.")}</p></div>`}
function chg(a,b){const d=b.v-a.v,pct=a.v?d/Math.abs(a.v)*100:0,k=Math.abs(pct)<2?"flat":d>0?"up":"down";let rel="";if(b.lo!=null){const da=dist(b,a.v),db=dist(b,b.v);rel=da===0&&db===0?"in":db<da-.02?"toward":db>da+.02?"away":""}return{d,pct,k,rel}}
const dirL=k=>k==="up"?"▲ "+L("Increased","ಹೆಚ್ಚಾಗಿದೆ"):k==="down"?"▼ "+L("Decreased","ಕಡಿಮೆಯಾಗಿದೆ"):"＝ "+L("Little change","ಹೆಚ್ಚು ಬದಲಾವಣೆ ಇಲ್ಲ");
const relL=r=>({in:L("Within the lab’s reference range both times","ಎರಡೂ ಬಾರಿ ಪ್ರಯೋಗಾಲಯದ ಮಿತಿಯೊಳಗೆ"),toward:L("Moving toward the reference range","ಸಾಮಾನ್ಯ ಮಿತಿಯ ಕಡೆಗೆ ಚಲಿಸುತ್ತಿದೆ"),away:L("Moving away from the reference range","ಸಾಮಾನ್ಯ ಮಿತಿಯಿಂದ ದೂರ ಸರಿಯುತ್ತಿದೆ")}[r]||"");
const sg=n=>(n>0?"+":"")+(Math.round(n*10)/10);
function chart(pts){const W=600,H=230,pl=44,pr=24,pt=28,pb=40,last=pts[pts.length-1];let vs=pts.map(p=>p.v);if(last.lo!=null)vs.push(last.lo,last.hi);
const a=Math.min(...vs),b=Math.max(...vs),pad=(b-a||1)*.18,mn=a-pad,mx=b+pad,X=i=>pts.length===1?W/2:pl+i*(W-pl-pr)/(pts.length-1),Y=v=>pt+(mx-v)/(mx-mn)*(H-pt-pb);
const sd=d=>new Date(d+"T00:00:00").toLocaleDateString(lang==="kn"?"kn-IN":"en-IN",{day:"numeric",month:"short",year:"2-digit"});
return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(pts.map(p=>sd(p.date)+": "+p.v).join(", "))}" style="max-width:640px">${last.lo!=null?`<rect x="${pl}" y="${Y(last.hi)}" width="${W-pl-pr}" height="${Math.max(2,Y(last.lo)-Y(last.hi))}" fill="var(--mute)" opacity=".18"/><text x="${pl+4}" y="${Y(last.hi)-4}" font-size="10" fill="var(--mute)">${L("Lab’s reference range (latest report)","ಪ್ರಯೋಗಾಲಯದ ಸಾಮಾನ್ಯ ಮಿತಿ (ಇತ್ತೀಚಿನ ವರದಿ)")}</text>`:""}<polyline points="${pts.map((p,i)=>X(i)+","+Y(p.v)).join(" ")}" fill="none" stroke="var(--brand)" stroke-width="2.5"/>${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="5" fill="var(--brand)"/><text x="${X(i)}" y="${Y(p.v)-10}" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${p.v}</text><text x="${X(i)}" y="${H-14}" font-size="11" text-anchor="middle" fill="var(--mute)">${sd(p.date)}</text>`).join("")}</svg>`}
function vTime(){const R=sortedR(),H=`<h2>📈 ${L("Personal health timeline","ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಟೈಮ್‌ಲೈನ್")}</h2><p class="lead">${L("Save reports with their dates and see how each test changes over time.","ವರದಿಗಳನ್ನು ದಿನಾಂಕದೊಂದಿಗೆ ಉಳಿಸಿ, ಪ್ರತಿ ಪರೀಕ್ಷೆ ಕಾಲಕ್ರಮೇಣ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ನೋಡಿ.")}</p>${tl.msg?`<p class="small" role="status">✅ ${esc(tl.msg)}</p>`:""}`;tl.msg="";
const smp=`<button class="btn alt" id="tsmp">${L("Load sample timeline","ಮಾದರಿ ಟೈಮ್‌ಲೈನ್ ಹಾಕಿ")}</button>`;
if(!R.length)return H+`<div class="box"><p>${L("No saved reports yet. Scan a report, open My results, then press “Save report”.","ಇನ್ನೂ ಉಳಿಸಿದ ವರದಿಗಳಿಲ್ಲ. ವರದಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ‘ನನ್ನ ಫಲಿತಾಂಶ’ ತೆರೆದು ‘ವರದಿ ಉಳಿಸಿ’ ಒತ್ತಿ.")}</p>${smp}</div>`;
const keys=[];R.forEach(r=>r.rows.forEach(o=>{if(!keys.find(k=>k.k===rk(o)))keys.push({k:rk(o),l:rl(o)})}));
const cnt=k=>R.filter(r=>r.rows.some(o=>rk(o)===k)).length;
if(!keys.find(k=>k.k===tl.sel))tl.sel=(keys.find(k=>cnt(k.k)>1)||keys[0]).k;
const pts=R.map(r=>{const o=r.rows.find(o=>rk(o)===tl.sel);return o?{date:r.date,v:o.v,u:o.u,lo:o.lo,hi:o.hi}:null}).filter(Boolean),u=pts[0].u;
let sum="";if(pts.length>1){const f=pts[0],l=pts[pts.length-1],c=chg(f,l);sum=`<p><b>${dirL(c.k)}</b>: ${f.v} → ${l.v} ${esc(u)} (${sg(c.d)} ${esc(u)}, ${sg(c.pct)}%)${relL(c.rel)?"<br>"+relL(c.rel):""}</p>`}else sum=`<p class="small">${L("Only one saved value so far. Save another report to see a trend.","ಇಲ್ಲಿಯವರೆಗೆ ಒಂದೇ ಮೌಲ್ಯ ಉಳಿದಿದೆ. ಪ್ರವೃತ್ತಿ ನೋಡಲು ಇನ್ನೊಂದು ವರದಿ ಉಳಿಸಿ.")}</p>`;
const tbl=pts.map((p,i)=>{const c=i?chg(pts[i-1],p):null;return`<tr><td>${fd(p.date)}</td><td><b>${p.v}</b> ${esc(p.u)}</td><td>${c?dirL(c.k)+" ("+sg(c.d)+")":"-"}</td></tr>`}).join("");
const ids=R.map(r=>r.id);if(!ids.includes(tl.b))tl.b=ids[ids.length-1];if(!ids.includes(tl.a)||tl.a===tl.b)tl.a=ids.length>1?ids[ids.length-2]:"";
const opt=s=>R.map(r=>`<option value="${r.id}"${r.id===s?" selected":""}>${fd(r.date)}</option>`).join("");
let cmp=`<p class="small">${L("Save at least two reports to compare them.","ಹೋಲಿಸಲು ಕನಿಷ್ಠ ಎರಡು ವರದಿ ಉಳಿಸಿ.")}</p>`;
if(tl.a){const A=R.find(r=>r.id===tl.a),B=R.find(r=>r.id===tl.b);let cr=B.rows.map(o=>{const p=A.rows.find(x=>rk(x)===rk(o));if(!p)return"";const c=chg(p,o);return`<tr><td>${esc(rl(o))}</td><td>${p.v}</td><td>${o.v} ${esc(o.u)}</td><td>${dirL(c.k)} (${sg(c.d)}, ${sg(c.pct)}%)${relL(c.rel)?`<div class="small">${relL(c.rel)}</div>`:""}</td></tr>`}).join("");
cmp=`<div class="f2"><label class="small">${L("Earlier report","ಹಿಂದಿನ ವರದಿ")}<select id="ca">${opt(tl.a)}</select></label><label class="small">${L("Later report","ನಂತರದ ವರದಿ")}<select id="cb">${opt(tl.b)}</select></label></div><div class="wrap"><table><thead><tr><th></th><th>${t("prev")}</th><th>${t("cur")}</th><th>${t("chg")}</th></tr></thead><tbody>${cr}</tbody></table></div>`}
return H+`<div class="box"><h3 style="margin-top:0">${L("Saved reports","ಉಳಿಸಿದ ವರದಿಗಳು")} (${R.length})</h3>${R.map(r=>`<div class="dose" style="padding:5px 0;border-bottom:1px solid var(--line)"><span>📄 <b>${fd(r.date)}</b> <span class="small">· ${r.rows.length} ${L("tests","ಪರೀಕ್ಷೆಗಳು")}</span></span><button class="btn alt" data-rdel="${r.id}">${L("Remove","ತೆಗೆಯಿರಿ")}</button></div>`).join("")}<div style="margin-top:8px">${smp}</div></div>
<div class="box"><h3 style="margin-top:0">${L("Track one test","ಒಂದು ಪರೀಕ್ಷೆಯ ಪ್ರವೃತ್ತಿ")}</h3><div>${keys.map(k=>`<button class="chip${k.k===tl.sel?" on":""}" data-tsel="${esc(k.k)}">${esc(k.l)}</button>`).join("")}</div>${sum}${chart(pts)}<div class="wrap"><table><thead><tr><th>${L("Date","ದಿನಾಂಕ")}</th><th>${L("Value","ಮೌಲ್ಯ")}</th><th>${t("chg")}</th></tr></thead><tbody>${tbl}</tbody></table></div></div>
<div class="box"><h3 style="margin-top:0">${L("Compare two reports","ಎರಡು ವರದಿಗಳನ್ನು ಹೋಲಿಸಿ")}</h3>${cmp}</div>
<p class="small">ℹ️ ${L("These arrows only show whether a number went up or down. They do not say if a result is healthy or unhealthy. Ask your doctor what a change means for you.","ಈ ಬಾಣಗಳು ಸಂಖ್ಯೆ ಹೆಚ್ಚಾಯಿತೋ ಕಡಿಮೆಯಾಯಿತೋ ಎಂದು ಮಾತ್ರ ತೋರಿಸುತ್ತವೆ. ಫಲಿತಾಂಶ ಆರೋಗ್ಯಕರವೋ ಅಲ್ಲವೋ ಎಂದು ಹೇಳುವುದಿಲ್ಲ. ಬದಲಾವಣೆಯ ಅರ್ಥವನ್ನು ವೈದ್ಯರನ್ನು ಕೇಳಿ.")}</p>`}
function bind3(){const g=id=>document.getElementById(id);
if(g("svb"))g("svb").onclick=()=>{const d=g("svd").value||today();reps=reps.filter(r=>r.date!==d);reps.push({id:"r"+Date.now().toString(36),date:d,rows:rep.map(o=>({name:o.name,v:o.v,u:o.u,lo:o.lo,hi:o.hi}))});saveReps();tl.msg=L("Report saved for ","ವರದಿ ಉಳಿಸಲಾಗಿದೆ: ")+fd(d);tab=10;render();scrollTo(0,0)};
if(g("tsmp"))g("tsmp").onclick=()=>{const cur=parse(SAMPLE),pv=parse(PREV),old=cur.map(o=>{const p=pv.find(x=>rk(x)===rk(o));return{name:o.name,v:p?p.v:o.v,u:o.u,lo:o.lo,hi:o.hi}}),cr=cur.map(o=>({name:o.name,v:o.v,u:o.u,lo:o.lo,hi:o.hi})),mid=cr.map((o,i)=>({...o,v:Math.round((o.v+old[i].v)/2*10)/10}));
[[180,old],[90,mid],[0,cr]].forEach(([n,rows],i)=>{const d=dAgo(n);reps=reps.filter(r=>r.date!==d);reps.push({id:"s"+i+Date.now().toString(36),date:d,rows})});saveReps();render()};
document.querySelectorAll("[data-tsel]").forEach(b=>b.onclick=()=>{tl.sel=b.dataset.tsel;render()});
document.querySelectorAll("[data-rdel]").forEach(b=>b.onclick=()=>{reps=reps.filter(r=>r.id!==b.dataset.rdel);saveReps();render()});
if(g("ca")){g("ca").onchange=e=>{tl.a=e.target.value;render()};g("cb").onchange=e=>{tl.b=e.target.value;render()}}}
function bind(){bind2();bind3();document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{dict.sel=b.dataset.d;tab=9;render()});if(document.getElementById("dwrap"))dInit();
$("#nav").onclick=e=>{const i=e.target.dataset.i;if(i!=null){tab=+i;render()}};
const g=id=>document.getElementById(id);
if(g("smp"))g("smp").onclick=()=>{raw=SAMPLE;g("raw").value=raw};
if(g("go"))g("go").onclick=()=>{raw=g("raw").value;rep=parse(raw);prevRep=parse(PREV.replace(/^(.+?)\s(-?\d)/gm,"$1 $2"));tab=2;render()};
if(g("file"))g("file").onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.type.startsWith("image/")){readPhoto(f);return}const r=new FileReader();r.onload=()=>{raw=String(r.result);g("raw").value=raw};r.readAsText(f)};
document.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>{const o=rep[+b.dataset.say];speak(`${nameOf(o)}. ${o.v} ${o.u}. ${t(o.s)}. ${o.kb?o.kb.w[lang]:""} ${explain(o)}`)});
if(g("send"))g("send").onclick=()=>{ask(g("q").value)};
if(g("q"))g("q").onkeydown=e=>{if(e.key==="Enter")ask(g("q").value)};
if(g("mic"))g("mic").onclick=()=>listen(x=>ask(x,true),{textContent:""});
if(g("cp"))g("cp").onclick=async()=>{try{await navigator.clipboard.writeText(summaryText());g("cpm").textContent=t("copied")}catch(e){}};
if(g("pr"))g("pr").onclick=()=>window.print();
if(g("vr"))g("vr").onclick=()=>speak(rep.length?(t("resH")+". "+summaryText()):t("noData"),g("vs"));
if(g("vm"))g("vm").onclick=()=>listen(x=>{tab=4;ask(x,true)},g("vs"))}
$("#b-en").onclick=()=>{lang="en";dict.dl=0;chat=chat.length?[{b:1,x:"hello"}]:[];render()};
$("#b-kn").onclick=()=>{lang="kn";dict.dl=1;chat=chat.length?[{b:1,x:"hello"}]:[];render()};
render();