"""Build fillable Word working copies of the Malta and Romania forms.

    pip install python-docx pypdf
    python scripts/forms/build_docx.py

The layouts are rebuilt by hand (automatic PDF conversion clips these forms).
Long legal text is read straight from the reference PDFs so it is not retyped.
Re-check every field against the new PDF whenever an authority issues a new edition.
"""

import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from pypdf import PdfReader

DIR = Path(__file__).resolve().parents[2] / "public/downloads/family-reunification/malta"
NS = (
    'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
    'xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml"'
)
NOTICE = (
    "Editable working copy prepared by Apostille Sewa from the {src}. It is not an official edition. "
    "Check the latest official form before you submit; where an office requires its own form, "
    "copy your answers onto the official PDF."
)
WIDTH = 180  # mm of text on A4 with 15 mm margins


def new_doc(src):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Mm(210), Mm(297)
    s.left_margin = s.right_margin = s.top_margin = s.bottom_margin = Mm(15)
    d.settings.element.find(qn("w:zoom")).set(qn("w:percent"), "100")
    st = d.styles["Normal"]
    st.font.name, st.font.size = "Arial", Pt(10)
    st.paragraph_format.space_after = Pt(3)
    for name in ("Heading 1", "Heading 2"):
        h = d.styles[name]
        h.font.name, h.font.color.rgb = "Arial", RGBColor(0x14, 0x23, 0x4B)
        for key in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
            h.element.rPr.rFonts.attrib.pop(qn(key), None)
    d.styles["Heading 1"].font.size = Pt(15)
    d.styles["Heading 2"].font.size = Pt(11.5)
    p = d.add_paragraph()
    r = p.add_run(NOTICE.format(src=src))
    r.italic, r.font.size = True, Pt(8)
    return d


def text_field(p, hint="Click to type"):
    p._p.append(parse_xml(
        f'<w:sdt {NS}><w:sdtPr><w:showingPlcHdr/><w:text/></w:sdtPr><w:sdtContent><w:r>'
        f'<w:rPr><w:color w:val="808080"/></w:rPr><w:t>{hint}</w:t></w:r></w:sdtContent></w:sdt>'
    ))


def checkbox(p, label=""):
    p._p.append(parse_xml(
        f'<w:sdt {NS}><w:sdtPr><w14:checkbox><w14:checked w14:val="0"/>'
        '<w14:checkedState w14:val="2612" w14:font="MS Gothic"/>'
        '<w14:uncheckedState w14:val="2610" w14:font="MS Gothic"/></w14:checkbox></w:sdtPr>'
        '<w:sdtContent><w:r><w:rPr><w:rFonts w:ascii="MS Gothic" w:eastAsia="MS Gothic" w:hAnsi="MS Gothic"/></w:rPr>'
        '<w:t>\u2610</w:t></w:r></w:sdtContent></w:sdt>'
    ))
    if label:
        p.add_run(f" {label}   ")


def table(d, widths, rows):
    t = d.add_table(rows=rows, cols=len(widths))
    t.style, t.alignment, t.autofit = "Table Grid", WD_TABLE_ALIGNMENT.CENTER, False
    for col, w in zip(t._tbl.tblGrid.findall(qn("w:gridCol")), widths):
        col.set(qn("w:w"), str(int(w * 56.7)))
    for row in t.rows:
        for c, w in zip(row.cells, widths):
            c.width = Mm(w)
    return t


def fields(d, labels):
    """Two columns: label, fill-in box."""
    t = table(d, [70, WIDTH - 70], len(labels))
    for row, label in zip(t.rows, labels):
        row.cells[0].text = label
        value = row.cells[1].paragraphs[0]
        if isinstance(label, str):
            text_field(value)


def options(d, label, choices):
    t = table(d, [70, WIDTH - 70], 1)
    t.rows[0].cells[0].text = label
    p = t.rows[0].cells[1].paragraphs[0]
    for c in choices:
        checkbox(p, c)


def pdf_lines(name, start, end):
    text = "\n".join(p.extract_text() for p in PdfReader(DIR / name).pages)
    a = text.index(start)
    b = text.index(end, a) if end else len(text)
    return text[a:b]


# Words the PDF text layer splits in two.
SPLITS = {"sup plied": "supplied", "ex ternal": "external", "i dentifying": "identifying",
          "annulme nt": "annulment", "th e relevant": "the relevant", "p ertaining": "pertaining", "th e right": "the right",
          "Ro manian": "Romanian", "p urpose": "purpose", "Buchares t": "Bucharest", "fingerpri nts": "fingerprints",
          "wel l": "well"}


def paragraphs(d, raw):
    """Re-join wrapped PDF lines into paragraphs."""
    for bad, good in SPLITS.items():
        raw = raw.replace(bad, good)
    buf = ""
    for line in raw.splitlines():
        line = line.strip()
        if not line or re.match(r"^(\[page \d|\d of \d|\d$)", line):
            continue
        buf += (" " if buf else "") + line
        if line.endswith((".", ":", ";")):
            d.add_paragraph(buf)
            buf = ""
    if buf:
        d.add_paragraph(buf)


def checklist():
    src = "malta-family-reunification-vfs-checklist.pdf"
    d = new_doc("Malta High Commission India checklist (file dated November 2023)")
    d.add_heading("Malta Family Reunification Visa Checklist", 1)
    d.add_paragraph("High Commission of Malta, India. Documents should not be printed back-to-back.")
    items = [
        ("1", "Application Form duly filled in and signed by the applicant."),
        ("2", "One recent passport size photograph in colour with white background (3.5cm by 4.5cm). Please do not staple the photographs to the Application Form."),
        ("3", "Passport/Travel document must:\na) Be valid for at least 3 months after the intended stay;\nb) Be issued within the previous 10 years and not valid for more than 10 years;\nc) Have at least 3 blank pages."),
        ("4", "Overseas Travel Medical Insurance valid for all Schengen countries. The insurance must cover the applicant for at least 30,000 Euros or equivalent for all risks (accident, illness, medical emergency, evacuation, etc). The policy must clearly specify the period of validity and must cover at least 91 days from date of travel to Malta."),
        ("5", "Confirmed Travel Itinerary with travel dates."),
        ("6", "Proof of Sufficient Funds:\n- Original bank statement showing movements in the last six months, duly stamped and signed by the bank.\n- Letter (signed and stamped) from the bank stating the available balance."),
        ("7", "Proof of Accommodation for the duration of the course:\n\u2018Declaration of Proof\u2019 completely filled in, signed by the invitee and photocopy of invitee\u2019s same declaration. All in original, witnessed by (Maltese) Public Notary. If the applicant is travelling to several Member States, proof of accommodation in each of them.\nDocuments to be attached:\n- Copy of the Host\u2019s ID Card and of the bio-data page of the Invitee\u2019s Passport;\n- Proof of residence (i.e., property title deeds, rental agreement, energy bills);\n- Proof of income (salary slip, receipt of pension, official document stating the amount of income);\n- If applicable, health insurance policy for the invited person(s)."),
        ("8", "Original Marriage Certificate legalised in the country of origin.\n- Legalised by the Foreign Ministry of Nepal;\n- Legalised by the Embassy of Nepal in New Delhi, and;\n- Counter legalised by the High Commission of Malta in New Delhi."),
        ("9", "Original Birth Certificate (in the case of minors) legalised in the country of origin.\n- Legalised by the Foreign Ministry of Nepal;\n- Legalised by the Embassy of Nepal in New Delhi, and;\n- Counter legalised by the High Commission of Malta in New Delhi."),
        ("10", "Family reunification certificate issued by Identit\u00e0."),
        ("11", "Letter of invitation from the spouse in Malta, legalised/notarised by a notary or a lawyer in Malta."),
        ("12", "Copy of the passport bio page & Identity Card of the spouse/children in the country of origin."),
        ("13", "Copy of the passport bio page only."),
        ("14", "- Notarised No Objection Certificate by both parents if applicant is a minor, or;\n- If travelling with one of the parents a No Objection Affidavit from other parent must be provided."),
        ("15", "Adhaar Card."),
        ("16", "Nepali Citizenship (certified true copy) for Nepali citizens residing in Nepal."),
    ]
    t = table(d, [10, 140, 15, 15], len(items) + 1)
    for c, head in zip(t.rows[0].cells, ("#", "Document", "Yes", "No")):
        c.paragraphs[0].add_run(head).bold = True
    t.rows[0]._tr.get_or_add_trPr().append(parse_xml(f"<w:tblHeader {NS}/>"))
    for row, (n, item) in zip(t.rows[1:], items):
        row.cells[0].text, row.cells[1].text = n, item
        checkbox(row.cells[2].paragraphs[0])
        checkbox(row.cells[3].paragraphs[0])
    d.add_heading("General Rules", 2)
    for rule in (
        "Submission of the above documentation does not guarantee that a visa is granted.",
        "The application form and all documents (original + copy) are to be submitted in person.",
        "Applications will be refused by the High Commission if accompanied by forged documents.",
        "The Visa fee will not be refunded in case of refusal unless application is inadmissible.",
        "Visa applications should be submitted at least 15 days prior to date of travel.",
        "The High Commission reserves the right to request further documentation and/or personal interview.",
        "Should you wish to keep original documents, kindly include also an A4 photocopies together with the originals when submitting applications.",
        "A 5-day limit for submission of missing documents via VFS.",
        "Failure to comply with the above, may lead to outright refusal.",
    ):
        d.add_paragraph(rule, style="List Bullet")
    fields(d, ["Applicant\u2019s name", "Passport number", "Visa fee", "Comments, if any"])
    d.add_paragraph("\nSignature: ______________________")
    d.add_paragraph("VFS staff name: ______________________    Date: ______________")
    d.save(DIR / "malta-family-reunification-vfs-checklist.docx")


def form_g():
    src = "malta-form-g01.pdf"
    d = new_doc("Identit\u00e0 Form G.01 (version 3.2 dated 20/09/2024)")
    d.add_heading("Form G.01: Family Reunification (S.L. 217.06), New Application", 1)
    d.add_heading("Applicability", 2)
    first = PdfReader(DIR / src).pages[0].extract_text()
    paragraphs(d, first[first.index("Sponsor must hold"):])
    d.add_heading("01  Personal details of family member", 2)
    d.add_paragraph("To be filled in by persons who are not nationals of an EU Member State, Iceland, Liechtenstein, Norway or Switzerland.")
    fields(d, ["Residence Permit No. A", "Date of issue", "Valid until", "Surname", "Name", "Maiden surname (if applicable)",
               "Current nationality", "Nationality at birth", "Country of birth", "Place of birth"])
    options(d, "Marital status", ["Single", "Married", "Separated", "Divorced", "Widowed", "Cohabitant"])
    options(d, "Gender", ["Male", "Female", "X"])
    fields(d, ["Date of birth", "Telephone No.", "Mobile No.", "Email address"])
    options(d, "Travel document type", ["Passport", "Foreign ID", "Other (specify below)"])
    fields(d, ["Other document type", "Travel document No.", "Country of issue", "Date of issue", "Valid until"])
    options(d, "Is the family member of the sponsor already present in Malta?", ["Yes", "No"])
    fields(d, ["If yes, date of first entry", "Period of time that will be spent residing in Malta during each calendar year (days / months)"])
    d.add_heading("02  Personal details of sponsor granted residence in Malta", 2)
    fields(d, ["Residence Permit No. A", "Surname", "Maiden surname (if applicable)", "Name"])
    options(d, "Relationship of the family member to the sponsor", ["Spouse of the sponsor (over 21 years of age)", "Minor child of the sponsor (under 18 years of age)"])
    fields(d, ["Date of first settlement in Malta", "Type of permit", "Date of issue", "Valid until", "Intended duration of stay in Malta",
               "Country of residence prior to settlement in Malta", "Intended country of next settlement",
               "Total number of family members subject to this family reunification application",
               "Total family members that may be subject to a family reunification application"])
    options(d, "Are any of them legally present in Malta?", ["Yes", "No"])
    d.add_heading("03  Address in Malta", 2)
    fields(d, ["Property No./Name", "Street name", "Locality", "Post code"])
    d.add_heading("04  Permanent address abroad", 2)
    fields(d, ["Property No./Name", "Street name", "Locality", "Post code", "Country"])
    d.add_heading("05  Declaration by the applicant and the family member", 2)
    d.add_paragraph("I hereby solemnly declare that the information given in this application is true to the best of my knowledge and belief and that no details have been omitted that could be of direct importance when the application is considered.")
    d.add_paragraph("\nSponsor\u2019s signature: ______________________    Date: ______________")
    d.add_paragraph("\nFamily member\u2019s signature: ______________________    Date: ______________")
    d.add_heading("Checklist of supporting documents", 2)
    d.add_paragraph("Summarised from page 3 of the official form. Originals are presented at the appointment.")
    for item in (
        "Covering letter signed by the sponsor: legal residence in Malta for the last two years, reasons for the request, prospects of permanent residence",
        "Evidence of prospects of permanent residence in Malta",
        "Copy of the sponsor\u2019s Maltese residence permit",
        "Apostilled or legalised documents proving the family relationship (marriage and birth certificates)",
        "Architect\u2019s attestation that the accommodation is normal for a comparable family and meets health and safety standards",
        "Copy of the lease agreement",
        "Copy of the Housing Authority approval letter showing the lease is registered",
        "Proof of stable and regular resources: at least the average wage in Malta plus 20% for each family member",
        "Health insurance of at least EUR 100,000 for each dependent, valid for the whole first year of the permit (presented at the biometric appointment)",
        "Full copies of the family member\u2019s passport",
        "Minor with sponsor having sole custody: legal proof of care and full custody",
        "Minor with shared custody: signed agreement of the other parent",
        "Health screening documents (hpdp.gov.mt/idcu/health_screening/family_reunification)",
        "Lease Agreement Professional Attestation Form (new applications, or a new address at renewal)",
    ):
        p = d.add_paragraph()
        checkbox(p)
        p.add_run(" " + item)
    d.add_paragraph("Identit\u00e0 may ask for more. Pages 3 and 4 of the official PDF carry the full notes and privacy policy.")
    d.save(DIR / "malta-form-g01.docx")


def visa_form():
    src = "malta-schengen-visa-application-form.pdf"
    d = new_doc("harmonised Schengen visa application form (PDF dated July 2024)")
    d.add_heading("Harmonised Application Form: Application for Schengen Visa", 1)
    d.add_paragraph("This application form is free. Family members of EU, EEA or CH citizens, or of UK nationals who are Withdrawal Agreement beneficiaries, shall not fill in fields 21, 22, 30, 31 and 32 (marked with *). Fields 1-3 shall be filled in according to the data in the travel document. Photo: 3.5 cm x 4.5 cm.")
    fields(d, ["1. Surname (family name)", "2. Surname at birth (former family name(s))", "3. First name(s) (given name(s))",
               "4. Date of birth (day-month-year)", "5. Place of birth", "6. Country of birth", "7. Current nationality",
               "Nationality at birth, if different", "Other nationalities"])
    options(d, "8. Sex", ["Male", "Female"])
    options(d, "9. Civil status", ["Single", "Married", "Registered Partnership", "Separated", "Divorced", "Widow(er)", "Other"])
    fields(d, ["10. Parental authority (minors) / legal guardian: surname, first name, address if different, telephone, e-mail, nationality",
               "11. National identity number, where applicable"])
    options(d, "12. Type of travel document", ["Ordinary passport", "Diplomatic passport", "Service passport", "Official passport", "Special passport", "Other"])
    fields(d, ["13. Number of travel document", "14. Date of issue", "15. Valid until", "16. Issued by (country)"])
    d.add_heading("17. EU, EEA or CH citizen family member (or UK Withdrawal Agreement beneficiary), if applicable", 2)
    fields(d, ["Surname (family name)", "First name(s)", "Date of birth", "Nationality", "Number of travel document or ID card"])
    options(d, "18. Family relationship with that citizen", ["Spouse", "Child", "Grandchild", "Dependent ascendant", "Registered Partnership", "Other"])
    fields(d, ["19. Applicant\u2019s home address and e-mail address", "Telephone no."])
    options(d, "20. Residence in a country other than the country of current nationality", ["No", "Yes (give details below)"])
    fields(d, ["Residence permit or equivalent, No., valid until", "*21. Current occupation",
               "*22. Employer and employer\u2019s address and telephone. Students: name and address of educational establishment"])
    options(d, "23. Purpose(s) of the journey", ["Tourism", "Business", "Visiting family or friends", "Cultural", "Sports", "Official visit", "Medical reasons", "Study", "Airport transit", "Other"])
    fields(d, ["24. Additional information on purpose of stay", "25. Member State of main destination (and others, if applicable)", "26. Member State of first entry"])
    options(d, "27. Number of entries requested", ["Single entry", "Two entries", "Multiple entries"])
    fields(d, ["Intended date of arrival of the first intended stay in the Schengen area", "Intended date of departure after the first intended stay"])
    options(d, "28. Fingerprints collected previously for a Schengen visa", ["No", "Yes"])
    fields(d, ["Date and visa sticker number, if known", "29. Entry permit for the final country of destination: issued by, valid from, until",
               "*30. Inviting person(s) in the Member State(s), or hotel(s) / temporary accommodation(s)",
               "Address and e-mail of inviting person(s) / accommodation", "Telephone no.", "*31. Name and address of inviting company/organisation",
               "Contact person in company/organisation: name, address, telephone, e-mail", "Telephone no. of company/organisation"])
    options(d, "*32. Travel and living costs are covered", ["by the applicant", "by a sponsor referred to in field 30 or 31", "by another sponsor"])
    options(d, "Means of support (applicant)", ["Cash", "Traveller\u2019s cheques", "Credit card", "Pre-paid accommodation", "Pre-paid transport", "Other"])
    options(d, "Means of support (sponsor)", ["Cash", "Accommodation provided", "All expenses covered", "Pre-paid transport", "Other"])
    fields(d, ["33. Person filling in the form, if different from the applicant", "Address and e-mail of that person", "Telephone No."])
    d.add_heading("Declarations", 2)
    paragraphs(d, pdf_lines(src, "I am aware that the visa fee", "Place and date"))
    fields(d, ["Place and date"])
    d.add_paragraph("\nSignature: ______________________")
    d.add_paragraph("\nSignature of parental authority / legal guardian, if applicable: ______________________")
    d.save(DIR / "malta-schengen-visa-application-form.docx")


def cvu_checklist():
    d = new_doc("Identit\u00e0 Central Visa Unit checklist (version 2.1 dated 18.11.2023)")
    d.add_heading("Documentation required for Family Reunification Visa (more than 90 days)", 1)
    d.add_paragraph("Identit\u00e0 also publishes version 2.2 dated 15.04.2025. Compare before you submit.")
    minor = ("\n- Copy of minor\u2019s passport;\n- Copy of both parents\u2019 passport;\n- Original birth certificate legalised "
             "in the country of origin and translated in English by an official translator.")
    items = [
        ("01", "Fully filled in Visa Application form signed by the applicant."),
        ("02", "Passport. Must have a minimum validity of 8 months."),
        ("03", "1 passport photo according to ICAO standards."),
        ("04", "Family reunification certificate issued by the Expatriates unit, Identit\u00e0."),
        ("05", "Flight ticket details. Full flight itinerary indicating applicant\u2019s name, date of flight and all stops, preferably transiting outside the Schengen area."),
        ("06", "Invitation letter by sponsor, confirming that he will be inviting family member/s to stay in Malta."),
        ("07", "Proof of accommodation:\n- Declaration of proof, where the host provides free accommodation. Signed and stamped by a local lawyer or notary, with a copy of the host\u2019s ID card and proof of residence such as a utility bill. State any secondary address.\n- Lease agreement, signed by both parties, stating duration, home address, name of applicant, amount of rent and the names of persons living with the sponsor."),
        ("08", "Medical and travel insurance:\n- Valid for the Schengen area;\n- Minimum medical coverage of \u20ac30,000;\n- Includes name, surname and passport number;\n- Assurance that the coverage will be valid for non-applicable residents."),
        ("09", "Full passport copy."),
        ("10", "Original marriage certificate legalised in the country of origin and translated in English by an official translator."),
        ("", "Minors accompanying both parents also need:" + minor),
        ("", "Minors accompanying one parent also need:" + minor),
        ("12", "Parent\u2019s consent letter."),
        ("13", "Host\u2019s Maltese residence card and passport."),
        ("14", "Fees, by credit/visa card.\nStandard: 0-6 years free; 6-12 years \u20ac50; 12 years onwards \u20ac150.\nExtended: 0-6 years free; 6-12 years \u20ac50; 12 years onwards \u20ac250."),
    ]
    t = table(d, [12, 153, 15], len(items) + 1)
    for c, head in zip(t.rows[0].cells, ("#", "Document", "Ready")):
        c.paragraphs[0].add_run(head).bold = True
    t.rows[0]._tr.get_or_add_trPr().append(parse_xml(f"<w:tblHeader {NS}/>"))
    for row, (n, item) in zip(t.rows[1:], items):
        row.cells[0].text, row.cells[1].text = n, item
        checkbox(row.cells[2].paragraphs[0])
    d.add_paragraph("All documents should be submitted in English.")
    d.save(DIR / "malta-cvu-family-reunification-checklist.docx")


def documentation_declaration():
    d = new_doc("Identit\u00e0 VAC Documentation Declaration (version 1 dated 21.03.2025)")
    d.add_heading("VAC Documentation Declaration", 1)
    fields(d, ["Date (DD/MM/YYYY)", "VAC"])
    d.add_paragraph("I, the undersigned, declare the following regarding my visa application submission:")
    for n, text in enumerate((
        "I declare that I am submitting the full documentation in line with the above checklist.",
        "I acknowledge that my application includes missing documentation, in line with the above checklist, and that my visa application may be negatively impacted. Nevertheless, I wish to proceed with the application as is, with the following missing document/s:",
        "I declare that I will submit the full documentation pertaining to the completion of my visa application in line with the above checklist, within the next five working days from the date of my appointment.",
    ), 1):
        p = d.add_paragraph(f"{n}.  ")
        checkbox(p)
        p.add_run("  " + text)
        if n == 2:
            text_field(d.add_paragraph(), "List the missing documents")
    d.add_heading("For VFS use only", 2)
    d.add_paragraph("If point (3) is selected, one of the following is to be selected after the five-day period elapses:")
    for text in ("Applicant submitted full documentation following the five-day period above-mentioned.",
                 "Applicant failed to attend within the five-day period above-mentioned.",
                 "Applicant submitted partial documentation in line with the above checklist. The following documentation is still missing:"):
        checkbox(d.add_paragraph(), text)
    d.add_paragraph("\nApplicant\u2019s signature: ______________________")
    d.add_paragraph("VFS officer\u2019s signature: ______________________")
    d.save(DIR / "malta-vac-documentation-declaration.docx")


def signature(d, who):
    d.add_paragraph(f"\n{who}: ______________________    Date: ______________")


def d_visa_form():
    src = "malta-long-stay-d-visa-application-form.pdf"
    d = new_doc("Identit\u00e0 long-stay (D) visa application (version 3 dated 17.03.2025)")
    d.add_heading("Long Stay Maltese (D) Visa Application", 1)
    d.add_heading("01  Applicant\u2019s details", 2)
    options(d, "Title", ["Mr", "Mrs", "Ms", "Other"])
    fields(d, ["Full legal surname (as on passport)", "Full legal given name(s) (as on passport)", "Identity document number",
               "Nationality", "Other nationalities, if applicable", "Place of birth", "Country of birth", "Date of birth", "Current occupation"])
    options(d, "Gender", ["Male", "Female", "Other"])
    options(d, "Marital status", ["Never married", "Married", "Separated", "Other"])
    fields(d, ["Fixed telephone No.", "Mobile No.", "Personal email address"])
    options(d, "Type of travel document (passport the visa goes on)", ["Ordinary", "Diplomatic", "Service", "Special", "Temporary", "Other"])
    fields(d, ["If other, specify", "Travel document No.", "Issuing country", "Date of issue", "Valid until"])
    d.add_heading("02  Travel information", 2)
    options(d, "Purpose of travel", ["Professional/Business", "Cultural", "Sports", "Official Visit", "Medical Reasons", "Study", "Adoption",
                                     "Court", "Diplomat", "Employment", "Family Member - Diplomat", "Family Reunification",
                                     "Family Member of an EU National", "Humanitarian", "Religious", "Long-term/Non-Tourism",
                                     "Lost or Expired Documents", "Training", "Scientific Researcher", "Temporary Employment",
                                     "Voluntary Work", "Working Holidays", "Sports Trials", "Seasonal Worker"])
    fields(d, ["If employment, job title as in the Maltese employment contract", "Border of first entry", "Tentative date of arrival",
               "Tentative date of departure", "Current country of residence", "Home address", "District", "Province", "State", "City",
               "Postcode", "Country"])
    d.add_heading("03  Host details in Malta", 2)
    options(d, "Host", ["Person", "Organisation"])
    fields(d, ["Organisation\u2019s name", "Full name of host", "Host address", "City", "Postcode", "Identity document number",
               "Fixed telephone No.", "Mobile No.", "Email address"])
    options(d, "Who is paying", ["Myself", "Host Person", "Host Organisation"])
    d.add_paragraph("See the Declaration of Proof form. Where applicable the host fills it in and you submit it with this form.")
    fields(d, ["Your accommodation address in Malta", "City", "Postcode"])
    d.add_heading("04  Parental authority / legal guardian (applicants under 18)", 2)
    for n in (1, 2):
        d.add_paragraph(f"Parent {n} / Legal guardian {n}")
        fields(d, ["Surname", "Name", "Nationality", "Mobile number", "Email", "Address (if different from applicant\u2019s)", "Postcode", "Country"])
    d.add_paragraph("If the family member is an EU, EEA or Swiss citizen, or has beneficiary status in Malta under the EU/UK Withdrawal Agreement, give their details:")
    fields(d, ["Surname", "Name", "Travel document or ID card No.", "Date of birth", "Nationality"])
    options(d, "Family relationship", ["Spouse", "Child", "Grandchild", "Dependent Ascendant", "Registered Partnership", "Other"])
    signature(d, "Applicant\u2019s signature")
    d.add_heading("05  Declaration", 2)
    text = "\n".join(pg.extract_text() for pg in PdfReader(DIR / src).pages)
    start = text.index("I am aware that the visa fee is not refunded")
    end = text.index("Applicant\u2019s Signature", start) if "Applicant\u2019s Signature" in text[start:] else text.index("Applicant's Signature", start)
    paragraphs(d, text[start:end])
    signature(d, "Applicant\u2019s signature")
    d.save(DIR / "malta-long-stay-d-visa-application-form.docx")


def declaration_of_proof():
    src = "malta-declaration-of-proof.pdf"
    d = new_doc("Declaration of Proof form (no edition date printed)")
    d.add_heading("Declaration of Proof", 1)
    d.add_paragraph("In accordance with Article 14(4) of the Visa Code, for the purpose of inviting a third-country national subject to the visa obligation.")
    options(d, "This declaration covers", ["Accommodation", "Bearing of costs"])
    d.add_heading("I, the undersigned", 2)
    fields(d, ["Surname", "Name", "Place of birth", "Nationality", "Identity card", "Residence permit No.", "Passport No.",
               "Date of issue", "Place of issue", "Address"])
    options(d, "At this address I am", ["Owner", "Tenant"])
    fields(d, ["Occupation"])
    p = d.add_paragraph()
    checkbox(p, "declare being able to accommodate:")
    for n in (1, 2):
        d.add_heading(f"Person {n}", 2)
        fields(d, ["Surname", "Name", "Place of birth", "Nationality", "Passport No.", "Address", "Relationship to the invitee"])
    d.add_heading("3  Period of stay", 2)
    fields(d, ["From (day / month / year)", "Until (day / month / year)"])
    options(d, "Accommodation", ["at my abovementioned address", "at the following secondary address"])
    fields(d, ["Secondary address"])
    p = d.add_paragraph()
    checkbox(p, "declare being able to bear living costs and repatriation for:")
    checkbox(p, "person 1")
    checkbox(p, "person 2")
    p.add_run("during the period of stay under 3")
    d.add_heading("Additional information", 2)
    p = d.add_paragraph("Own travel medical insurance for the stay, as required by Article 12(1)(b) of the Visa Code, is taken by: ")
    checkbox(p, "person 1")
    checkbox(p, "person 2")
    p = d.add_paragraph()
    checkbox(p, "I subscribe to health insurance on their behalf during the period of stay.")
    text = "\n".join(pg.extract_text() for pg in PdfReader(DIR / src).pages)
    start = text.index("I am aware that the personal data")
    body = text[start:text.index("Read and approved", start)]
    paragraphs(d, re.sub(r"invited\s*\n\s*I solemnly", "invited.\nI solemnly", body))
    signature(d, "Read and approved, host\u2019s signature")
    signature(d, "Witnessed for certification of the signature of")
    d.add_heading("Documents to be attached", 2)
    for item in ("Copy of the host\u2019s ID card and of the bio-data page of the invitee\u2019s passport",
                 "Proof of residence (property title deeds, rental agreement, energy bills)",
                 "Proof of income (salary slip, pension receipt, official document stating the amount)",
                 "If applicable, health insurance policy for the invited person(s)"):
        d.add_paragraph(item, style="List Bullet")
    d.add_paragraph("The \u201cFor use by the authority\u201d box on the official form is left to the authority.")
    d.save(DIR / "malta-declaration-of-proof.docx")


RO = DIR.parent / "romania"


def ro_d_visa():
    d = new_doc("Romanian D visa application form (file marked final, June 2026)")
    d.add_heading("Solicitare de viz\u0103 / Visa application form (TYPE D)", 1)
    fields(d, ["1. Surname(s) (family name)", "2. Surname(s) at birth", "3. First names (given names)", "4. Date of birth (day-month-year)",
               "5. CNP / ID number", "6. Place and country of birth", "7. Current citizenship", "8. Citizenship at birth"])
    options(d, "9. Sex", ["Male", "Female", "Other"])
    options(d, "10. Marital status", ["Single", "Married", "Separated", "Divorced", "Widow(er)", "Other"])
    fields(d, ["11. Father\u2019s name", "12. Mother\u2019s name",
               "13. Parental authority / legal guardian (for minors): name, address, phone, e-mail, nationality"])
    options(d, "14. Type of passport", ["National passport", "Travel document (1951 Convention)", "Alien\u2019s passport",
                                       "Seaman\u2019s passport", "Other (specify)"])
    fields(d, ["15. Passport number", "16. Issued by", "17. Date of issue", "18. Valid until"])
    options(d, "19. If you live outside your own country, may you return there?", ["No", "Yes"])
    fields(d, ["Permission number and validity", "20. Current occupation", "21. Employer or school: name, address, phone",
               "22. Main destination"])
    options(d, "23. Entries requested", ["Single", "Two", "Multiple"])
    fields(d, ["24. Visa is requested for (days)", "25. Other visas in the past three years and their validity",
               "26. Previous stays in Romania"])
    options(d, "27. Purpose (long-stay D visa)", ["Economic (D/AE)", "Professional (D/AP)", "Commercial (D/AC)", "Employment (D/AM)",
                                                 "Employment (D/AM1)", "Employment (D/AM2)", "Secondment (D/DT)",
                                                 "Family reunification (D/VF)", "Studies (D/SD)", "Other (D/AS)",
                                                 "Religious (D/AR)", "Research (D/CS)", "Holiday and Work (D/VM)"])
    fields(d, ["28. Date of arrival", "29. Date of departure", "30. Border of first entry", "31. Means of transport",
               "32. Host or company in Romania (or temporary address): name", "Phone and fax", "Full address", "E-mail"])
    options(d, "33. Who pays for the trip and stay", ["Myself", "Host person", "Host company"])
    fields(d, ["Details and supporting documents"])
    options(d, "34. Means of support", ["Cash", "Travellers\u2019 cheques", "Credit cards", "Accommodation paid", "Other",
                                       "Travel / health insurance"])
    fields(d, ["Insurance valid until", "35. Spouse\u2019s family name", "36. Spouse\u2019s family name at birth",
               "37. Spouse\u2019s first name", "38. Spouse\u2019s date of birth", "39. Spouse\u2019s place of birth"])
    d.add_heading("40. Children (a separate application for each passport holder)", 2)
    for n in (1, 2, 3):
        fields(d, [f"Child {n}: surname, first name, date of birth"])
    d.add_heading("Only for dependants of a Romanian, EU, EEA or Swiss citizen", 2)
    fields(d, ["Surname", "First name", "Passport number", "Date of birth", "Family relationship"])
    fields(d, ["41. Do you have other relatives in Romania?"])
    d.add_heading("42. Data protection notice and declaration", 2)
    text = "\n".join(pg.extract_text() for pg in PdfReader(RO / "romania-long-stay-d-visa-application-form.pdf").pages)
    start = text.index("I have been informed of the fact that the competent Romanian")
    end = text.index("43. Adresa", start)
    paragraphs(d, text[start:end])
    fields(d, ["43. Applicant\u2019s home address", "44. Phone number", "45. Place and date"])
    signature(d, "46. Signature (for minors, the guardian)")
    d.save(RO / "romania-long-stay-d-visa-application-form.docx")


def ro_authorization():
    d = new_doc("Embassy of Romania authorization letter template")
    d.add_heading("Letter of Authorization", 1)
    d.add_paragraph("To: Consular Section, Embassy of Romania, New Delhi (check the Embassy\u2019s current address before you send it)")
    fields(d, ["Date"])
    d.add_paragraph("Subject: Submission of the visa application file / documents for legalization")
    d.add_paragraph("Dear Sir or Madam,")
    fields(d, ["I (full name)", "Residing at (full address, including country)", "Holder of passport number"])
    d.add_paragraph("hereby authorize:")
    fields(d, ["Name of the person or travel agency", "Holder of passport / ID number"])
    d.add_paragraph("Specimen signature of the authorized person (attested by me): ______________________")
    d.add_paragraph("to represent me and submit the Visa Application File and all necessary supporting documents attached / documents "
                    "for legalization, make inquiries, effect payments, receive documents and collect my passport on my behalf, in order "
                    "to obtain the Romanian visa. This authorization is valid until further written notice from me.")
    d.add_paragraph("I also confirm that all the documents and information provided with this Visa Application File are authentic and "
                    "correct, for which I take the full responsibility. I understand that the Consular Section of the Embassy of Romania "
                    "in New Delhi will not be held responsible for their authenticity or validity under any circumstances.")
    fields(d, ["Full name"])
    signature(d, "Specimen signature")
    d.add_paragraph("Applicant\u2019s photo:")
    d.save(RO / "romania-authorization-letter.docx")


def ro_permit():
    d = new_doc("IGI application to extend temporary stay for family reunification")
    d.add_heading("Cerere de prelungire a dreptului de \u0219edere temporar\u0103 pentru re\u00eentregirea familiei", 1)
    d.add_paragraph("Application to extend temporary stay for family reunification. Fill in CAPITAL LETTERS. "
                    "Leave the authority\u2019s boxes at the top of the official form empty.")
    d.add_heading("Applicant", 2)
    fields(d, ["Name and surname", "Father\u2019s name and surname", "Mother\u2019s name and surname",
               "Date of birth (day-month-year)", "Place of birth: country and locality", "Citizenship"])
    options(d, "Sex", ["M", "F"])
    options(d, "Marital status", ["Married", "Not married", "Divorced", "Widow(er)"])
    fields(d, ["Profession", "Occupation", "Passport series and number", "Issued by", "Issued on", "Valid until",
               "Residence: locality", "Street and number", "Block, floor, apartment", "Sector / county", "Telephone",
               "Date of last entry in Romania", "Border check point", "Purpose of entry"])
    d.add_heading("Romanian citizen / sponsor", 2)
    fields(d, ["Name and surname", "Date of birth", "Citizenship", "Identity document series and number", "Issued by",
               "Issued on", "Valid until", "CNP (compulsory for a Romanian citizen)"])
    d.add_heading("Statements", 2)
    d.add_paragraph("I declare, at my own risk, knowing the provisions of art. 326 of the Criminal Code regarding false "
                    "statements, that I have no other marriages performed in Romania or in any other country.")
    d.add_paragraph("I declare, at my own risk, that I live at the address mentioned in the form.")
    d.add_paragraph("The official form also has a long personal data notice. Read it on the official copy before you sign.")
    signature(d, "Signature")
    d.save(RO / "romania-residence-permit-application-form.docx")


def ro_admission():
    d = new_doc("IGI document list for family reunification approval (non-EU sponsor)")
    d.add_heading("Family reunification approval: sponsor\u2019s checklist", 1)
    d.add_paragraph("An English summary of the Romanian list. Tick each item.")
    for item in ["1. Application (created by the IGI portal)",
                 "2. Family member\u2019s passport: copy of the details page and validity page",
                 "3. Copy of the sponsor\u2019s residence permit",
                 "4. Proof of relationship, legalised and translated",
                 "5. For parents: sponsor\u2019s authentic statement with the required wording",
                 "6. Shared custody: other parent\u2019s authentic consent",
                 "7. Child not accompanying the sponsor: other parent\u2019s consent to live in Romania with the sponsor",
                 "8. Authentic statement that the family will live with the sponsor",
                 "9. Authentic statement or documents showing no bigamy or polygamy",
                 "10. Proof of legal housing",
                 "11. Proof of means: gross minimum wage for each family member, on top of the sponsor\u2019s own needs",
                 "12. Proof of the sponsor\u2019s social health insurance",
                 "13. Recent colour photo of the family member, 3/4"]:
        checkbox(d.add_paragraph(), item)
    d.add_paragraph("A sponsor with refugee status or subsidiary protection does not have to prove housing, means or insurance.")
    d.save(RO / "romania-sponsor-approval-document-list.docx")


PT = DIR.parent / "portugal"


def pt_visa():
    d = new_doc("Portuguese national visa application form (2026 copy)")
    d.add_heading("Portugal: application for national visa (residence and temporary stay)", 1)
    fields(d, ["1. Surname (family name)", "2. Surname at birth", "3. First name(s)", "4. Date of birth (day-month-year)",
               "5. Place of birth", "6. Country of birth", "7. Current nationality", "Nationality at birth, if different",
               "Other nationalities"])
    options(d, "8. Sex", ["Male", "Female"])
    options(d, "9. Civil status", ["Single", "Married", "Registered partnership", "Separated", "Divorced", "Widow(er)", "Other"])
    fields(d, ["10. Parental authority / legal guardian (for minors): name, address, phone, e-mail, nationality",
               "11. National identity number"])
    options(d, "12. Type of travel document", ["Ordinary passport", "Other"])
    fields(d, ["13. Number of travel document", "14. Date of issue", "15. Valid until", "16. Issued by (country)"])
    d.add_paragraph("17 and 18 (EU, EEA or Swiss family member): NOT APPLICABLE")
    fields(d, ["19. Home address and e-mail", "Telephone"])
    options(d, "20. Residence in a country other than your nationality", ["No", "Yes"])
    fields(d, ["Residence permit number and validity", "21. Current occupation",
               "22. Employer or school: name, address, phone"])
    options(d, "23. Purpose of journey", ["Study", "Training", "Work", "Familiar Regrouping", "Youth mobility",
                                         "Medical", "Retired / Religious", "Internship / Volunteering", "Other"])
    fields(d, ["24. Additional information on purpose of stay"])
    d.add_paragraph("25. Member State of main destination: PORTUGAL")
    fields(d, ["26. Member State of first entry"])
    options(d, "27. Number of entries", ["Two entries (residency)", "Multiple entries (temporary stay)"])
    fields(d, ["Intended date of arrival", "Intended date of departure"])
    d.add_paragraph("28 and 29: NOT APPLICABLE")
    fields(d, ["30. Inviting person: surname and first name", "Their address and e-mail", "Their telephone",
               "31. Inviting company or organisation", "Company contact person and telephone"])
    options(d, "32. Costs are covered by", ["Myself", "A sponsor in field 30 or 31", "Other"])
    options(d, "Means of support", ["Cash", "Credit card", "Accommodation provided", "All expenses covered",
                                   "Pre-paid transport", "Other"])
    d.add_paragraph("The official form has a long declaration on page 3. Read it and sign on the official copy.")
    fields(d, ["Place and date"])
    signature(d, "Signature (for minors, parent or guardian)")
    d.save(PT / "portugal-national-visa-application-form.docx")


def pt_modelo4():
    d = new_doc("AIMA Modelo 4, statement of responsibility")
    d.add_heading("Termo de Responsabilidade / Statement of responsibility", 1)
    d.add_heading("Person responsible (sponsor)", 2)
    fields(d, ["1. Surname", "2. Given name(s)", "3. Nationality (country)", "4. Place of birth", "5. Date of birth"])
    options(d, "6. Sex", ["M", "F"])
    fields(d, ["7.1 Street", "7.2 Number", "7.3 Floor", "7.4 Location", "7.5 Postal code", "7.7 Telephone"])
    options(d, "Identity document", ["B.I.", "A.R. (residence permit)", "Passport", "C.R."])
    fields(d, ["Document number", "Date of issue", "Valid until", "Place of issue", "Visa type and date of issue",
               "Stay authorisation number", "Its place of issue and validity"])
    d.add_paragraph("I declare that I am responsible for the citizen below as to the conditions of stay in Portuguese "
                    "territory, removal expenses if applicable, and observance of Portuguese law.")
    d.add_heading("Family member", 2)
    fields(d, ["8. Surname", "9. Given name(s)", "10. Nationality (country)", "11. Place of birth", "12. Date of birth"])
    options(d, "13. Sex", ["M", "F"])
    d.add_paragraph("The official form also has a data protection notice and a fingerprint box.")
    signature(d, "Signature")
    d.save(PT / "portugal-aima-responsibility-statement-modelo-4.docx")


def pt_checklist():
    d = new_doc("D6 checklist of the Embassy of Portugal in New Delhi (06-2026)")
    d.add_heading("D6 family reunification: tick list for Nepali applicants", 1)
    d.add_paragraph("An English summary. Also fill in and sign the official checklist.")
    fields(d, ["Name", "Surname", "Passport number", "Date of birth", "E-mail", "Telephone"])
    for item in ["Signed visa application form, all pages",
                 "Passport: issued within 10 years, 3 months validity after return, 2 blank pages",
                 "Two photos, white background, 35-40 mm wide, under 6 months old",
                 "Travel insurance and payment receipt, both original, at least EUR 30,000, with QR code",
                 "Police clearance, original, legalised by MOFA and the Embassy of Nepal in New Delhi, under 3 months old",
                 "AIMA notification, submitted within 90 days of issue",
                 "Original birth or marriage certificate, legalised by MOFA and the Embassy of Nepal in New Delhi",
                 "Minors: notarised consent or custody proof, and parents' ID copies",
                 "Translations into English or Portuguese where needed",
                 "Copies of all documents"]:
        checkbox(d.add_paragraph(), item)
    d.save(PT / "portugal-d6-checklist-new-delhi.docx")


HR = DIR.parent / "croatia"


def hr_guarantee():
    d = new_doc("letter of guarantee of a natural person (Annex 5, Ordinance on Visas, OG 109/21, July 2026 copy)")
    d.add_heading("Jamstveno pismo / Letter of Guarantee (family or friend visit, up to 90 days)", 1)
    d.add_paragraph("For a short visit visa only, not for family reunification. Copy your answers onto the official form. "
                    "The guarantor\u2019s signature must be certified by a notary.")
    d.add_heading("Guarantor (person in Croatia)", 2)
    fields(d, ["Name and surname", "Date of birth", "Place and country of birth", "Nationality", "OIB",
               "Address and telephone", "Occupation", "Employer\u2019s name and address"])
    for n in (1, 2):
        d.add_heading(f"Invited person {n}", 2)
        fields(d, ["Name and surname", "Date and place of birth", "Nationality", "Passport number", "Issued by",
                   "Date of issue", "Valid until", "Current residence address", "Occupation",
                   "Employer\u2019s name and address", "Relationship to the guarantor"])
    d.add_heading("Visit", 2)
    fields(d, ["Number of visits (1, 2 or more)", "From", "Until", "Total days (1 to 90)", "Address in Croatia"])
    d.add_heading("Who pays", 2)
    for label in ("Accommodation", "Means of subsistence", "Travel expenses"):
        options(d, label, ["Visitor", "Guarantor", "Third party"])
    fields(d, ["Name of third party, if any", "Place and date"])
    signature(d, "Guarantor\u2019s signature (certified by notary)")
    d.save(HR / "croatia-letter-of-guarantee.docx")


def hr_visa_d():
    d = new_doc("field list of the Croatian long-stay visa (visa D) application form. This is a preparation sheet, not the official form")
    d.add_heading("Croatia visa D: preparation sheet for family reunification", 1)
    d.add_paragraph("Fill this first, then copy onto the official form. Only for use after your temporary stay is approved.")
    fields(d, ["1. Surname(s)", "2. Surname(s) at birth", "3. First name(s)", "4. Date of birth (day-month-year)",
               "5. Place of birth", "6. Country of birth", "7. Current nationality (and at birth, if different)"])
    options(d, "Sex", ["Male", "Female"])
    options(d, "Marital status", ["Single", "Married", "Life partnership", "Separated", "Divorced", "Widowed", "Other"])
    fields(d, ["Legal guardian (children only): name, address, phone, nationality", "National identity number"])
    options(d, "Type of travel document", ["Ordinary passport", "Other"])
    fields(d, ["Passport number", "Date of issue", "Valid until", "Issued by (country)", "Home address and e-mail",
               "Telephone", "Residence in another country (permit number and validity)", "Current occupation",
               "Employer or school"])
    d.add_heading("Purpose of stay: temporary stay granted for family reunification", 2)
    fields(d, ["Approval number", "Issued by", "Valid from / until", "Additional information",
               "Intended date of arrival", "Border crossing of first entry"])
    options(d, "Entries requested", ["Single", "Multiple"])
    options(d, "Fingerprints given before for a Croatian visa", ["No", "Yes"])
    d.add_heading("Family member in Croatia", 2)
    options(d, "Your relationship", ["Spouse", "Informal partner", "Life partner", "Minor child", "Other relative"])
    fields(d, ["Surname and first name", "Date of birth", "Nationality", "Type of permit", "Address, phone, e-mail",
               "Employer name, address, telephone, e-mail", "Address of accommodation in Croatia", "Place and date"])
    signature(d, "Signature (guardian signs for a child)")
    d.save(HR / "croatia-visa-d-preparation-sheet.docx")


def hr_checklist():
    d = new_doc("Croatian law and Ministry of Interior guidance. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Croatia family reunification: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s first residence permit date"])
    d.add_heading("Sponsor (in Croatia)", 2)
    for item in ["Two years of continuous temporary stay, or an exception applies",
                 "Stay and work permit issued or extended for at least one year",
                 "Six latest payslips or other proof of income",
                 "Accommodation: at least 14 m\u00b2 for the first person and 6 m\u00b2 for each extra person",
                 "Copy of passport and residence permit"]:
        checkbox(d.add_paragraph(), item)
    d.add_heading("Each applicant (from Nepal)", 2)
    for item in ["Form 1a (temporary stay application)",
                 "Colour photo (the Foreign Ministry says 35 x 45 mm, Form 1a shows 30 x 45 mm; ask)",
                 "Passport copy, valid at least 3 months beyond the permit",
                 "Marriage certificate (spouse) or birth certificate (child), legalised and translated into Croatian",
                 "Police clearance, legalised and translated (adults; ask about children)",
                 "Health insurance",
                 "Proof of means of subsistence",
                 "Proof of fee payment",
                 "Child with one parent: consent of the other parent or custody papers"]:
        checkbox(d.add_paragraph(), item)
    d.save(HR / "croatia-family-reunification-checklist.docx")


def hr_form_1a():
    d = new_doc("Form 1a (Obrazac 1a), application for approval of stay, Republic of Croatia")
    d.add_heading("Zahtjev / Application for approval of temporary stay (Form 1a)", 1)
    fields(d, ["Name of the authority (embassy or police administration)"])
    options(d, "Application for", ["Temporary stay", "Permanent stay", "Autonomous stay"])
    options(d, "Type", ["First issuance", "Extension"])
    fields(d, ["1. Surname", "2. Maiden surname (married women)", "3. Given name(s)"])
    options(d, "4. Sex", ["Male", "Female"])
    fields(d, ["OIB (only if issued)", "5. Father\u2019s given name", "5. Mother\u2019s given name",
               "6. Date, place and state of birth", "7. Nationality"])
    options(d, "8. Marital status", ["Single", "Married", "Widow(er)", "Divorced"])
    d.add_heading("9. Children", 2)
    for n in (1, 2, 3, 4):
        fields(d, [f"Child {n}: name, surname", f"Child {n}: date, place, state of birth and nationality"])
    fields(d, ["Name and place of school", "10. Address in Croatia", "11. Address abroad", "12. Purpose of stay"])
    d.add_heading("13. Family member on whose status the permit is requested", 2)
    fields(d, ["a) Surname and given name(s)", "b) Date, place and state of birth", "c) Nationality", "OIB"])
    options(d, "d) Status of family member", ["Conjugal community", "Family relationship"])
    fields(d, ["Date of marriage", "Family relationship", "e) Address", "f) If no joint address, reasons"])
    d.add_heading("14. Travel document of the applicant", 2)
    fields(d, ["Issuing authority", "Place and date of issue", "Number", "Valid until"])
    d.add_heading("15. Entry into Croatia", 2)
    options(d, "a) Visa required", ["Yes", "No"])
    fields(d, ["b) Visa number", "Visa valid until", "Visa issued by"])
    d.add_heading("16. Means of subsistence", 2)
    options(d, "A. Personal income from", ["Employment", "Self-employment"])
    fields(d, ["Employer or company name and address", "OIB", "Amount of income"])
    fields(d, ["B. Sponsor\u2019s employer name and address", "Employer\u2019s OIB", "Sponsor\u2019s income",
               "C. Other financial resources", "17. Health insurance", "18. Legal duty to support other persons",
               "19. Education and occupation", "20. Period of stay: from", "20. Period of stay: to",
               "21. Reasons for the application", "22. Military service"])
    d.add_heading("23. Final statement", 2)
    d.add_paragraph("Read and sign the statement on the official form. By signing you confirm that the information is "
                    "complete and true and that certificates in another language are attached in Croatian translation.")
    fields(d, ["Place and date"])
    signature(d, "Signature of the applicant")
    d.save(HR / "croatia-temporary-stay-form-1a.docx")


AE = DIR.parent / "uae"


def ae_checklist():
    d = new_doc("UAE government guidance. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("UAE family visa: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Emirate", "Monthly salary (AED)", "Accommodation provided by employer (yes / no)"])
    d.add_heading("Sponsor (in the UAE)", 2)
    for item in ["Valid residence visa and Emirates ID",
                 "Salary of AED 4,000, or AED 3,000 plus accommodation",
                 "Employment contract and, where asked, salary certificate",
                 "Registered tenancy contract (Ejari in Dubai, Tawtheeq in Abu Dhabi) or housing proof",
                 "Passport copy and latest utility bill if asked"]:
        checkbox(d.add_paragraph(), item)
    d.add_heading("Each family member (from Nepal)", 2)
    for item in ["Passport valid at least 6 months, and a copy",
                 "Photo with white background",
                 "Marriage or birth certificate: Nepal MOFA attested, then UAE attested, original",
                 "Certified Arabic translation where the certificate is not in Arabic",
                 "Health insurance as your emirate requires",
                 "Medical fitness test after arrival (18 and over)",
                 "Child of a wife sponsor: no objection from the father where asked",
                 "Stepchild: no objection from the other parent"]:
        checkbox(d.add_paragraph(), item)
    d.save(AE / "uae-family-visa-checklist.docx")


def ae_data_sheet():
    d = new_doc("usual details asked for a family visa application. This is an Apostille Sewa preparation sheet, not an official form")
    d.add_heading("UAE family visa: details to give the typing centre or Amer centre", 1)
    d.add_paragraph("Copy every name exactly as in the passport. Check the typed application before you pay.")
    d.add_heading("Sponsor", 2)
    fields(d, ["Full name", "Passport number", "Emirates ID number", "Residence expiry date", "Employer", "Job title",
               "Monthly salary (AED)", "Address and tenancy contract number", "UAE mobile", "E-mail"])
    for n in (1, 2, 3):
        d.add_heading(f"Family member {n}", 2)
        fields(d, ["Full name", "Relationship to sponsor", "Date and place of birth", "Passport number",
                   "Passport expiry date", "Mother\u2019s name", "Nepal address and phone"])
        options(d, "Where now", ["Outside the UAE", "Inside the UAE"])
    d.save(AE / "uae-family-visa-details-sheet.docx")


PL = DIR.parent / "poland"


def pl_visa_sheet():
    d = new_doc("Polish National Visa application form. This is an Apostille Sewa preparation sheet, not the official form")
    d.add_heading("Poland National (D) visa: preparation sheet", 1)
    d.add_paragraph("Numbers match the official form. Write here first, then type into the VFS online form.")
    fields(d, ["1. Surname", "2. Surname at birth", "3. First name(s)", "4. Date of birth (day-month-year)",
               "5. Place of birth", "6. Country of birth", "7. Current nationality (and at birth, if different)"])
    options(d, "8. Sex", ["Male", "Female"])
    options(d, "9. Marital status", ["Single", "Married", "Separated", "Divorced", "Widowed", "Other"])
    fields(d, ["10. For a child: parent or guardian name, address, nationality", "11. National ID number"])
    options(d, "12. Type of travel document", ["Ordinary passport", "Other"])
    fields(d, ["13. Passport number", "14. Date of issue", "15. Valid until", "16. Issued by",
               "17. Home address and e-mail; telephone"])
    options(d, "18. Living outside your country of nationality", ["No", "Yes (give permit number and validity)"])
    fields(d, ["19. Current occupation", "20. Employer or school, address and telephone"])
    options(d, "21. Main purpose", ["Visiting family or friends", "Other (write it)"])
    fields(d, ["22. Member State of destination (Poland)", "23. Member State of first entry"])
    options(d, "24. Entries requested", ["Single", "Two", "Multiple"])
    fields(d, ["25. Duration of stay (days)"])
    options(d, "26. National visa in the last three years", ["No", "Yes (give dates)"])
    options(d, "27. Schengen fingerprints taken before", ["No", "Yes (give date if known)"])
    fields(d, ["28. Entry permit for final destination (not applicable)", "29. Intended arrival date",
               "30. Intended departure date", "31. Inviting person in Poland: name, address, e-mail, telephone",
               "32. Inviting company (if any)", "33. Who pays travel and living costs, and how",
               "34. EU / EEA / Swiss family member (only if this applies)", "35. Relationship to that person",
               "36. Place and date"])
    signature(d, "37. Signature (sign twice on the real form)")
    d.save(PL / "poland-visa-preparation-sheet.docx")


def pl_cover_letter():
    d = new_doc("document checklist, which asks for a covering letter. This is an Apostille Sewa sample, not an official form")
    d.add_heading("Covering letter for a Polish national visa", 1)
    d.add_paragraph("To: The Consul, Embassy of the Republic of Poland, New Delhi")
    fields(d, ["Applicant name", "Passport number", "Address in Nepal", "Telephone and e-mail"])
    d.add_heading("Purpose of travel", 2)
    d.add_paragraph("I am applying for a national visa to join my ______________ (relationship), "
                    "______________ (name), who lives at ______________ in Poland.")
    d.add_paragraph("I plan to travel from ______________ to ______________.")
    d.add_heading("Documents attached", 2)
    for i in range(1, 11):
        d.add_paragraph(f"{i}. ______________________________________________")
    d.add_heading("Anything the Consul should know", 2)
    d.add_paragraph("______________________________________________\n______________________________________________")
    signature(d, "Signature of applicant")
    d.save(PL / "poland-cover-letter-sample.docx")


def pl_invitation():
    d = new_doc("document checklist, which asks for an invitation letter. This is an Apostille Sewa sample, not an official form and not the Voivodeship invitation (Zaproszenie)")
    d.add_heading("Personal invitation letter from a family member in Poland", 1)
    fields(d, ["My name", "My date of birth", "My passport number", "My permit or visa type, number and validity",
               "My address in Poland", "My telephone and e-mail", "My employer"])
    d.add_heading("The person I invite", 2)
    fields(d, ["Name", "Date of birth", "Passport number", "Relationship to me", "Dates of stay"])
    d.add_heading("What I will provide", 2)
    options(d, "Accommodation", ["At my address", "Elsewhere (give address)"])
    options(d, "Living costs", ["I cover all living expenses", "I cover part", "The visitor pays"])
    d.add_paragraph("I confirm that the information above is true.")
    signature(d, "Signature of inviting person")
    d.save(PL / "poland-invitation-letter-sample.docx")


SI = DIR.parent / "slovenia"


def si_checklist():
    d = new_doc("Slovenian government information. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Slovenia family reunification: tick list for Nepali families", 1)
    d.add_paragraph("A change in the law was before parliament in December 2026. Check the current rule before you spend money.")
    fields(d, ["Sponsor name", "Date residence in Slovenia began", "Permit valid until"])
    d.add_heading("Sponsor (in Slovenia)", 2)
    for item in ["One year on a temporary permit (check for changes), or permanent residence",
                 "Temporary permit valid for at least one more year, unless an exception applies",
                 "Proof of income for the previous six months and the current month",
                 "Passport and residence permit copy",
                 "Address in Slovenia"]:
        checkbox(d.add_paragraph(), item)
    d.add_heading("Each family member (from Nepal)", 2)
    for item in ["Passport or certified copy, valid at least 3 months beyond the intended stay",
                 "Personal photo",
                 "Marriage or birth certificate: Nepal MOFA, Nepal Embassy New Delhi, then Slovenian Embassy New Delhi",
                 "Police certificate: Nepal MOFA, Nepal Embassy New Delhi, then Slovenian Embassy New Delhi",
                 "Slovene translation by an accepted translator",
                 "Health insurance for emergency care"]:
        checkbox(d.add_paragraph(), item)
    d.save(SI / "slovenia-family-checklist.docx")


def si_details():
    d = new_doc("usual details asked in a residence permit application. This is an Apostille Sewa preparation sheet, not official form 14/1")
    d.add_heading("Details to prepare for the residence permit application", 1)
    d.add_heading("Sponsor", 2)
    fields(d, ["Full name", "Date and place of birth", "Passport number", "Residence permit number and validity",
               "Date residence began", "Address in Slovenia", "Employer", "Monthly net income (last six months)",
               "Telephone and e-mail"])
    for n in (1, 2, 3):
        d.add_heading(f"Family member {n}", 2)
        fields(d, ["Full name", "Relationship to sponsor", "Date and place of birth", "Passport number and validity",
                   "Address in Nepal", "Police certificate date"])
    d.save(SI / "slovenia-residence-details-sheet.docx")


MX = DIR.parent / "mexico"


def mx_checklist():
    d = new_doc("published Mexican Embassy requirements, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Mexico Family Reunification Tick List", 1)
    d.add_paragraph("Our own list to help you prepare. The Embassy of Mexico and INM may ask for more.")
    for head, items in (
        ("Sponsor in Mexico", [
            "Mexican ID, or resident card and passport (copies)",
            "Income or savings: 220 UMA for each family member",
            "Mexican salary slips, last 6 months (New Delhi route)",
            "Mexican bank statements, last 12 months (New Delhi route)",
            "Income tax return acknowledgment, one year (New Delhi route)",
            "INM authorisation (route that starts in Mexico)",
        ]),
        ("Each family member in Nepal", [
            "Passport valid at least six months, and a copy",
            "Visa application form and photo",
            "Marriage or birth certificate, original and copy",
            "Nepal MOFA attestation",
            "Embassy of Nepal, New Delhi attestation",
            "Embassy of Mexico, New Delhi legalisation",
            "Spanish translation",
            "Appointment confirmation from citas.sre.gob.mx",
            "Visa fee: US$56 in Indian rupees",
        ]),
        ("After arrival", ["Apply to INM for the resident card within 30 days"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Sponsor name", "Applicant name", "Passport number", "Appointment date"])
    MX.mkdir(parents=True, exist_ok=True)
    d.save(MX / "mexico-family-reunification-checklist.docx")


def mx_visa_form():
    d = new_doc("Mexico Visa Application Form, Secretar\u00eda de Relaciones Exteriores")
    d.add_heading("Visa Application Form, Mexico", 1)
    d.add_paragraph("Each applicant fills in their own form.")
    fields(d, ["Consular office"])
    options(d, "Type of visa", ["Visitor/Tourist", "Long-term Visitor/Tourist", "Work Visa",
            "Visitor conducting adoption proceedings", "Student", "Temporary Residence",
            "Permanent Residence", "Diplomatic", "Official", "Service"])
    options(d, "Passport type", ["Ordinary / Regular", "No Ordinary / Special", "Laissez-Passer"])
    d.add_heading("I. Personal Information", 2)
    fields(d, ["1. Given name(s)", "2. First surname", "3. Second surname"])
    options(d, "4. Sex", ["Female", "Male", "Choose no specification"])
    fields(d, ["5. Date of birth (DD/MM/YYYY)", "6. Age", "7. Country/territory of birth", "8. Nationality",
               "9. Passport/travel document number", "9a. Issuing country", "9b. Date issued",
               "9c. Date of expiry (DD/MM/YYYY)"])
    d.add_heading("II. Additional Information", 2)
    options(d, "10. Marital status", ["Single", "Married", "Common law"])
    fields(d, ["11. Current residential address", "12. Phone number", "13. E-mail address", "14. Occupation",
               "15. Company name or institution", "16. Country of residence"])
    options(d, "17. Legal migratory status", ["Yes", "No"])
    options(d, "18. Ever convicted of a criminal offence in Mexico or another country?", ["Yes", "No"])
    fields(d, ["19. If yes, explanation"])
    d.add_heading("III. Purpose and Information of your Travel", 2)
    fields(d, ["20. Date you plan to travel to Mexico (DD/MM/YYYY)", "21. City/state of entry"])
    options(d, "22. Length of stay", ["Less than 180 days", "Between 180 days and 4 years", "Definitive"])
    options(d, "23. Visited Mexico before?", ["Yes", "No"])
    options(d, "24. Ever been ordered to leave Mexico?", ["Yes", "No"])
    fields(d, ["25. If yes, explanation", "26. Purpose of your visit"])
    d.add_heading("Supporting documents attached", 2)
    fields(d, ["1)", "2)", "3)", "4)", "5)"])
    d.add_paragraph("Read the statements on page 2 of the official form. By signing you confirm that the "
                    "information is truthful, complete and correct.")
    fields(d, ["Place and date"])
    signature(d, "Applicant\u2019s name and signature")
    signature(d, "Parent/guardian 1 (minors only)")
    signature(d, "Parent/guardian 2 (minors only)")
    d.save(MX / "mexico-visa-application-form.docx")


AT = DIR.parent / "austria"


def at_checklist():
    d = new_doc("Austrian government information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Austria family reunification: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s permit type and expiry date"])
    d.add_heading("Sponsor (in Austria)", 2)
    for item in ["Residence permit that allows family members, and a copy",
                 "Passport copy",
                 "Payslips, employment contract or other proof of income",
                 "Rent and loan amounts written down",
                 "Rental contract or other proof of accommodation",
                 "Health insurance for the family"]:
        checkbox(d.add_paragraph(), "  " + item)
    d.add_heading("Each applicant (from Nepal)", 2)
    for item in ["Application form, signed only in front of the official",
                 "Passport photo 35 x 45 mm, not older than 6 months",
                 "Valid passport and copies",
                 "Marriage or birth certificate in English: MOFA, then Austrian Consulate Kathmandu (80 euros a paper)",
                 "Divorce or death certificate, if it applies",
                 "Police certificate, legalised (adults; ask about children)",
                 "German A1 certificate, less than 1 year old, unless an exception applies",
                 "Application fee: 218 euros"]:
        checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Embassy appointment date"])
    AT.mkdir(parents=True, exist_ok=True)
    d.save(AT / "austria-family-reunification-checklist.docx")


def at_details():
    d = new_doc("official application form for residence permits (form B). This is an Apostille Sewa preparation sheet, not the official form")
    d.add_heading("Austria residence permit: preparation sheet", 1)
    d.add_paragraph("Numbers follow the official explanation for the Red-White-Red Card plus. One sheet for each applicant.")
    d.add_heading("A. My data", 2)
    fields(d, ["8. Surname(s)", "9. First name(s)", "10. Former surnames"])
    options(d, "11. Sex", ["Male", "Female", "Other / not specified"])
    fields(d, ["12. Date of birth", "13. Country of birth", "14. Place of birth"])
    options(d, "15. Marital status", ["Single", "Married", "Divorced", "Widowed"])
    fields(d, ["16. Nationality", "17. Held since", "18. Former nationality", "19. Held until",
               "20. Current residence permit, if any", "21. Its expiry date", "22. Health insurance in Austria",
               "23. Austrian social security number, if any", "24. Current country of residence",
               "25. Postal code", "26. Street and house number", "27. Town", "28. Planned postal code in Austria",
               "29. Planned street address in Austria", "30. Planned town in Austria", "31. Phone", "32. E-mail",
               "33-39. Person who receives letters for you: name, address, phone, e-mail"])
    d.add_heading("C. Family members", 2)
    fields(d, ["40-46. Father (only for applicants under 18): name, birth date, nationality, permit",
               "47-53. Mother (only for applicants under 18): name, birth date, nationality, permit",
               "54-60. Husband or wife: name, birth date, nationality, permit",
               "61-65. Children: name, birth date, nationality, Austrian permit yes/no"])
    d.add_heading("D. Funds and expenses", 2)
    fields(d, ["66-67. Assets or property and value in euros", "68-69. Source of the money, and is it shared",
               "70. Type of regular income", "71. Monthly amount in euros", "72. Declaration of liability (yes / no)",
               "73-74. Regular expenses; monthly rent", "75-76. Loan payments; court-ordered payments",
               "77-78. Maintenance you pay; other regular payments"])
    AT.mkdir(parents=True, exist_ok=True)
    d.save(AT / "austria-application-preparation-sheet.docx")


def at_visa_d():
    d = new_doc("Austrian Visa D application form (Formular D1)")
    d.add_heading("Application for a visa for a stay exceeding 3 months (Visa D)", 1)
    d.add_paragraph("Each applicant fills in their own form.")
    fields(d, ["Surname (family name)", "Surname at birth", "First name(s)", "Date of birth (day-month-year)",
               "Place of birth", "Country of birth", "Current nationality", "Nationality at birth, if different"])
    options(d, "Sex", ["Male", "Female", "Other"])
    options(d, "Marital status", ["Single", "Married", "Separated", "Divorced", "Widowed", "Other"])
    fields(d, ["Under 18: parent or guardian name, address, nationality"])
    options(d, "Type of travel document", ["Ordinary", "Diplomatic", "Service", "Official", "Special", "Other"])
    fields(d, ["Number of travel document", "Date of issue", "Valid until", "Issued by",
               "Home address and e-mail", "Telephone"])
    options(d, "Residence in a country other than that of nationality", ["No", "Yes (give permit number and validity)"])
    fields(d, ["Current occupation", "Employer or school: name, address, telephone", "Purpose(s) of the journey",
               "Border crossing point"])
    options(d, "Number of entries requested", ["Single", "Multiple"])
    fields(d, ["Duration of intended stay (days)"])
    options(d, "Visas issued in the past three years", ["No", "Yes (give number and dates)"])
    options(d, "Fingerprints given before for an Austrian national visa", ["No", "Yes (date if known)"])
    fields(d, ["Entry permit for final destination, where applicable", "Intended date of arrival",
               "Intended date of departure", "Inviting person(s) or hotel", "Their address and e-mail",
               "Their telephone", "Inviting company, address and telephone", "Contact person in the company"])
    options(d, "Costs are covered", ["By the applicant", "By a sponsor (specify)", "Other (specify)"])
    options(d, "Means of support", ["Cash", "Traveller\u2019s cheques", "Credit card", "Free accommodation",
                                     "All expenses covered", "Pre-paid accommodation", "Pre-paid transport", "Other"])
    d.add_paragraph("Read the declaration on page 2 of the official form before you sign.")
    fields(d, ["Place and date"])
    signature(d, "Signature (parent or guardian for under 18)")
    d.save(AT / "austria-visa-d-form.docx")


def at_visit_checklist():
    d = new_doc("Austrian Embassy visa checklist for Nepal, updated August 2026 (family visit items only)")
    d.add_heading("Austria family visit visa: checklist", 1)
    d.add_paragraph("For a short visit. It is not the list for a family reunification residence permit.")
    fields(d, ["Name"])
    for head, items in (
        ("Documentation", ["Application form in English or German, signed",
            "Passport: valid 3 months beyond departure, 2 blank pages, issued within 10 years, no alterations",
            "One photograph to ICAO standard", "Copy of Nepalese citizenship certificate",
            "Copies of marriage and birth certificates, if relevant",
            "Non-Nepalese nationals: proof of legal stay in Nepal"]),
        ("Trip", ["Round-trip flight reservation", "Proof of accommodation",
            "Travel medical insurance, at least 30,000 euros, for the whole stay"]),
        ("Work and money", ["Employer letter, PAN and 6 months of statements, student letter, or pension statement",
            "Bank statements for the last 6 months, stamped and signed",
            "Other proof of solvency, such as Lal Purja and tax clearance",
            "Elektronische Verpflichtungserkl\u00e4rung number, if the host pays"]),
        ("Children", ["Travelling alone: notarised consent from both parents and passport copies",
            "With one parent: notarised consent from the other, or proof of sole custody",
            "ID document proving the parents\u2019 signatures"]),
        ("Private visit", ["Sponsorship form or written invitation with address, contact and dates",
            "Host\u2019s ID, passport or residence permit copy", "Proof of the host\u2019s home",
            "Proof of the host\u2019s means", "Official proof of the family link"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date"])
    signature(d, "Signature")
    d.save(AT / "austria-visit-visa-checklist.docx")


BE = DIR.parent / "belgium"


def be_checklist():
    d = new_doc("Embassy of Belgium, New Delhi checklist for a spouse visa D (art. 10 and 10bis), adapted for Nepal by Apostille Sewa. Not an official checklist")
    d.add_heading("Belgium spouse visa D: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s permit type and date it started"])
    for head, items in (
        ("Applicant", ["Passport valid more than 12 months, and copy of the identity page (VFS also asks for all pages)",
            "Visa On Web form, printed and signed, with one recent colour photo, white background",
            "Proof of payment of the contribution fee",
            "Proof of payment of the visa handling fee",
            "Document choosing the language of the decision",
            "Birth certificate",
            "Medical certificate from the listed doctor, plus 1 copy",
            "Police certificate, legalised, plus 1 copy"]),
        ("Both spouses", ["Marriage certificate",
            "Divorce certificate, if married before",
            "Death certificate of a former spouse or partner, if any"]),
        ("Sponsor in Belgium", ["Residence permit copy, front and back",
            "Proof of accommodation: ownership or registered rental contract",
            "Proof of stable income, at least the last 6 months",
            "Mutualite confirmation, or travel insurance of at least 30,000 euros for 3 months"]),
        ("Before you go", ["Official papers legalised: MOFA, then Belgian consulate in Kathmandu",
            "Sworn translation for papers not in English",
            "Originals and 2 copies, arranged in 2 files in list order"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["VFS New Delhi appointment date"])
    BE.mkdir(parents=True, exist_ok=True)
    d.save(BE / "belgium-spouse-visa-d-checklist-nepal.docx")


def be_sheet():
    d = new_doc("Visa On Web, the Belgian online visa application. This is an Apostille Sewa preparation sheet, not the official form. Do not write any password on it")
    d.add_heading("Belgium Visa On Web: preparation sheet", 1)
    d.add_paragraph("One sheet for each applicant. Copy names and numbers exactly as in the passport.")
    d.add_heading("Applicant", 2)
    fields(d, ["Surname", "Surname at birth", "First name(s)", "Date of birth", "Place and country of birth",
               "Nationality now, and at birth if different"])
    options(d, "Marital status", ["Single", "Married", "Divorced", "Widowed", "Other"])
    fields(d, ["Passport number", "Date of issue", "Valid until", "Issued by", "Home address", "E-mail", "Telephone",
               "Current job or studies", "Employer or school: name, address, phone", "Planned arrival date in Belgium"])
    d.add_heading("Sponsor in Belgium", 2)
    fields(d, ["Name exactly as on the permit", "Relationship to you", "Nationality and date of birth",
               "Residence permit type, number and expiry", "National register number, if on the card",
               "Address in Belgium", "Telephone and e-mail"])
    d.add_heading("Purpose", 2)
    fields(d, ["Box 23: purpose of stay (family reunification)", "Box 24: comment, for example who you join and when you married"])
    BE.mkdir(parents=True, exist_ok=True)
    d.save(BE / "belgium-visa-on-web-preparation-sheet.docx")


BG = DIR.parent / "bulgaria"


def bg_checklist():
    d = new_doc("Bulgarian law and Ministry of Foreign Affairs information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Bulgaria family reunification: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s permit type and date it started"])
    for head, items in (
        ("Sponsor (in Bulgaria): application to the Migration Directorate", [
            "One year of permitted residence (not needed for EU Blue Card or intra-company transfer)",
            "Application form for each family member",
            "Copy of family member\u2019s passport, valid at least 6 months",
            "Proof of accommodation",
            "Proof of stable income, without social assistance",
            "Marriage or birth certificate",
            "Police certificate of the family member (first application)"]),
        ("Each applicant: D visa in New Delhi (within 6 months of approval notice)", [
            "Visa D form, signed, with recent colour photo",
            "Passport valid 18 months, 2 empty pages, and copies",
            "Travel medical insurance, at least 30,000 euros, EU-licensed insurer",
            "Police certificate (18 and over): MOFA, then Bulgarian Embassy",
            "Marriage or birth certificate: MOFA, Nepal Embassy, Bulgarian Embassy",
            "Bulgarian translations",
            "Proof of funds and accommodation"]),
        ("After arrival (at least 14 days before the visa ends)", [
            "Passport, visa and entry stamp copies",
            "Health insurance valid in Bulgaria",
            "State fee for the residence permit"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date of approval notice", "Embassy appointment date"])
    BG.mkdir(parents=True, exist_ok=True)
    d.save(BG / "bulgaria-family-reunification-checklist.docx")


def bg_visa_d():
    d = new_doc("Bulgarian national visa (type D) application form")
    d.add_heading("Application for issuing a national visa (type D)", 1)
    d.add_paragraph("Each applicant fills in their own form. Write in Latin letters, as in the passport.")
    fields(d, ["1. Surname (family name)", "2. Surname at birth", "3. First name(s)", "4. Date of birth (day-month-year)",
               "5. Place of birth", "6. Country of birth", "7. Current nationality; at birth; other",
               "8. Previous nationalities (dates and reasons)"])
    options(d, "9. Sex", ["Male", "Female"])
    fields(d, ["10. Residence (exact address), e-mail, telephone"])
    options(d, "11. Type of travel document", ["Ordinary", "Diplomatic", "Service", "Official", "Special", "Other"])
    fields(d, ["12. Number of travel document", "13. Date of issue", "14. Valid until", "15. Issued by (country)",
               "16. National identity number, where applicable"])
    options(d, "17. Marital status", ["Single", "Married", "Registered partnership", "Separated", "Divorced", "Widow(er)", "Other"])
    fields(d, ["18. Spouse: names, former names, date of birth, nationality, former nationality, address",
               "19. Children: names, date and place of birth, nationality, address",
               "20. Parent or guardian (minors): name, address, phone, e-mail, nationality"])
    options(d, "21. Purpose of travel", ["Family reunion", "Work", "Education", "Other"])
    fields(d, ["22. Intended date of arrival", "23. Previous residence in Bulgaria (yes / no, dates, places)",
               "24. Residence in another country (permit, number, validity)", "25. Intended length of residence: from / to",
               "26. Place of residence in Bulgaria", "27. Also living outside Bulgaria? (yes / no)",
               "28. Family members travelling with you", "29. Current occupation",
               "30. Employer, inviting organisation or school", "31. Other information about the purpose",
               "32. Permit refused or entry refused before? (details)", "33. Convictions? (details)",
               "34. Expelled or deported from Bulgaria? (details)"])
    options(d, "35. Listed infectious diseases", ["No", "Yes"])
    options(d, "36. Costs covered", ["Own funds", "Sponsor", "Legal entity in field 30", "Other"])
    options(d, "36. Means of support", ["Cash", "Traveller\u2019s cheques", "Credit card", "Accommodation provided",
                                        "All expenses covered", "Pre-paid accommodation", "Pre-paid transport", "Other"])
    d.add_paragraph("Read the declarations on page 4 of the official form before you sign.")
    fields(d, ["Place and date"])
    signature(d, "Applicant\u2019s signature (parent or guardian for a child)")
    BG.mkdir(parents=True, exist_ok=True)
    d.save(BG / "bulgaria-visa-d-form.docx")


CZ = DIR.parent / "czech-republic"


def cz_checklist():
    d = new_doc("Czech Immigration Portal and Czech Embassy New Delhi information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Czech family reunification: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s permit type and arrival date"])
    for head, items in (
        ("Sponsor (in the Czech Republic)", [
            "Waiting time met (employee card: over 6 months; most others: over 15 months; Blue Card: none)",
            "Copy of residence card or visa",
            "Proof of accommodation (lease or owner\u2019s notarised confirmation)",
            "Proof of regular income for the whole family"]),
        ("Before booking", [
            "Marriage or birth certificate attested by MOFA",
            "Police certificate (15 and over) attested by MOFA",
            "Superlegalisation at the Czech Embassy, New Delhi",
            "Official Czech translations",
            "E-mail to newdelhi.family@mzv.gov.cz with passport, purpose proof and sponsor permit"]),
        ("At the appointment (two sets: originals and copies)", [
            "Correct official application form, signed",
            "Original passport and copy of data page",
            "One photograph 3.5 x 4.5 cm",
            "Certificates and translations",
            "Police certificate",
            "Proof of accommodation and funds, not older than 180 days",
            "Visa or permit fee"]),
        ("After approval", [
            "Medical insurance",
            "Entry visa in passport",
            "Report and give biometrics within 3 working days of arrival"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Date application submitted"])
    CZ.mkdir(parents=True, exist_ok=True)
    d.save(CZ / "czech-family-reunification-checklist.docx")


def cz_visa():
    d = new_doc("Czech application for long-stay visa")
    d.add_heading("Application for long-stay visa", 1)
    d.add_paragraph("Each passport needs its own application. Fill in block letters in the Czech language. Dates are day, month, year. This working copy is for preparing answers; submit the official form.")
    fields(d, ["1. Surname", "2. Surname at birth", "3. First names", "4. Date of birth", "5. Place and country of birth",
               "6. Nationality at birth (code)", "7. Current nationality (code)"])
    options(d, "8. Sex", ["Male", "Female"])
    options(d, "9. Marital status", ["Single", "Married", "Separated", "Divorced", "Widow(er)", "Registered", "Other"])
    fields(d, ["10. Father\u2019s surname and name", "11. Mother\u2019s surname and name", "12. Type of travel document",
               "13. Number", "14. Issued by (code)", "15. Date of issue", "16. Valid until",
               "17. Permission to return to country of residence (if not your own country)", "18. Current occupation",
               "19. Employer or school: name, address, phone", "20. Employer or school after entry",
               "21. Long-term residence abroad: address, phone", "22. Previous stay in the Czech Republic over 3 months",
               "23. Address of stay in the Czech Republic", "24. Postal address if different", "25. Days of visa requested",
               "26. Czech visas in the past three years", "27. Previous stays in Schengen states",
               "28. Purpose of stay (and details)", "29. Date of arrival", "30. Date of departure", "31. Place of entry",
               "32. Means of transport", "33. Inviting person or company: name, address, phone, e-mail",
               "34. Who pays for the stay", "35. Means of support and insurance", "36. Spouse: names, date and place of birth, nationality",
               "37. Children: names, place and date of birth", "38. Home address", "39. Telephone", "40. E-mail"])
    d.add_paragraph("Read the statements on page 5 of the official form before you sign.")
    fields(d, ["Place and date"])
    signature(d, "Applicant\u2019s signature (guardian for a minor)")
    CZ.mkdir(parents=True, exist_ok=True)
    d.save(CZ / "czech-long-stay-visa-form.docx")


DK = DIR.parent / "denmark"


def _dk_list(title, src, names, groups, tail, filename):
    d = new_doc(src)
    d.add_heading(title, 1)
    fields(d, names)
    for head, items in groups:
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, tail)
    DK.mkdir(parents=True, exist_ok=True)
    d.save(DK / filename)


def dk_checklist():
    _dk_list(
        "Denmark spouse family reunification: tick list",
        "New to Denmark and VFS Global information, December 2026. This is an Apostille Sewa tick list, not an official checklist",
        ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s citizenship or permit and date"],
        (
            ("Check first", [
                "Sponsor is a Danish or Nordic citizen, or has permanent residence for more than 3 years",
                "Both spouses are 24 or older",
                "Both were present at the wedding and were 18 or older",
                "Applicant has visited Denmark (ask if not)",
                "Integration points counted: 4 of 6"]),
            ("Nepal papers", [
                "Marriage certificate, attested by MOFA and legalised by the Danish Embassy",
                "Divorce decree or death certificate for any earlier marriage",
                "Translations to Danish or English",
                "English B1, education and work papers, if used"]),
            ("To submit", [
                "Case order ID and fee receipt",
                "Application Part 1, signed",
                "Passport copy, all pages and cover",
                "Originals and copies for VFS",
                "Biometrics given"]),
            ("Sponsor", [
                "Part 2 sent, normally within 14 days",
                "Home documents",
                "Self-support and education or work papers",
                "Financial guarantee when the Immigration Service asks"]),
        ),
        ["VFS appointment date", "Date application submitted"],
        "denmark-spouse-reunification-checklist.docx")


def dk_remarriage():
    _dk_list(
        "Divorce and remarriage papers for Denmark: tick list",
        "Agency of Family Law information, December 2026. This is an Apostille Sewa tick list, not an official checklist",
        ["Your name", "Passport number", "Partner name"],
        (
            ("Earlier marriage", [
                "Court divorce decision, every page (or death certificate)",
                "Divorce registration certificate from the ward office",
                "MOFA attestation",
                "Danish Embassy legalisation, New Delhi",
                "Translation to Danish, English or German"]),
            ("Never married before", [
                "Unmarried certificate from the ward office",
                "MOFA attestation and Danish Embassy legalisation"]),
            ("Marrying in Denmark", [
                "Passport, all pages including blank ones",
                "Proof both of you may lawfully enter and stay",
                "Children\u2019s birth certificates, if you have children together",
                "11b declaration, if needed",
                "Fee paid: DKK 2,100",
                "Wedding within 4 months of the certificate"]),
            ("Marrying in Nepal", [
                "Divorce final before the new wedding",
                "Both present in person",
                "Marriage registered, then legalised"]),
        ),
        ["Embassy appointment date", "Certificate issue date"],
        "denmark-divorce-remarriage-checklist.docx")


EE = DIR.parent / "estonia"


def ee_checklist():
    d = new_doc("Estonian Police and Border Guard Board information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Estonia spouse residence permit: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s citizenship or permit and date"])
    for head, items in (
        ("Check first", [
            "Sponsor is an Estonian citizen or holds a residence permit",
            "If a student (not doctoral): 2 years lived in Estonia on a permit",
            "Sponsor does not hold only a short-term employment permit"]),
        ("Nepal papers", [
            "Marriage certificate, attested by MOFA and legalised",
            "Police certificate (14 and over), issued within 6 months",
            "Police certificate from each other country lived in 3 months or more in the last 3 years",
            "Translations into Estonian or English"]),
        ("Forms", [
            "Application for temporary residence permit",
            "Close relatives and family members",
            "Biographical data",
            "Additional form 1, only if you served in the military or security services",
            "Spouse invitation from the sponsor"]),
        ("Appointment in New Delhi", [
            "Booked online in the applicant\u2019s own name",
            "Passport and copy",
            "Digital photo",
            "Proof of income for the last 6 months",
            "Health insurance",
            "State fee proof",
            "Fingerprints given"]),
        ("After arrival", [
            "Residence registered within one month"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Date application submitted"])
    EE.mkdir(parents=True, exist_ok=True)
    d.save(EE / "estonia-spouse-residence-permit-checklist.docx")


FI = DIR.parent / "finland"


def fi_checklist():
    d = new_doc("Finnish Immigration Service and Embassy of Finland information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Finland spouse residence permit: tick list for Nepali families", 1)
    fields(d, ["Applicant name", "Passport number", "Sponsor name", "Sponsor\u2019s citizenship or permit type"])
    for head, items in (
        ("Check first", [
            "Sponsor is a Finnish citizen or holds a residence permit",
            "Applicant is 21 or over (and the sponsor, if not a Finnish citizen)",
            "Income requirement checked for your family",
            "If the sponsor is a student: apply date and the one-year rule checked"]),
        ("Nepal papers", [
            "Marriage certificate, attested by MOFA",
            "Marriage certificate legalised by the Embassy of Finland",
            "English translation, if the paper is in Nepali",
            "Divorce or death certificate from any earlier marriage"]),
        ("Forms and attachments", [
            "Application in Enter Finland (or form OLE_PUOLISO on paper)",
            "Supplement form LIITE_PUOLISO signed by the sponsor",
            "Colour copy of your passport data page and pages with notes",
            "Colour copy of the sponsor\u2019s passport pages",
            "Photo under 6 months old, or photo retrieval code",
            "Sponsor\u2019s income evidence"]),
        ("At VFS Kathmandu", [
            "Appointment booked",
            "Printed pending-case certificate and application",
            "Passport and original documents",
            "Fees paid",
            "Fingerprints and photo given"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date application submitted online", "Identity visit date", "Case number"])
    FI.mkdir(parents=True, exist_ok=True)
    d.save(FI / "finland-spouse-residence-permit-checklist.docx")


FR = DIR.parent / "france"


def fr_checklist():
    d = new_doc("Service-Public, France-Visas and French Embassy information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("France family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor\u2019s permit type and date of arrival in France", "Family members applying"])
    for head, items in (
        ("Sponsor: check first", [
            "18 months of legal stay in France",
            "Residence permit of at least 1 year",
            "Average gross income for the last 12 months meets the level",
            "Housing is large enough"]),
        ("Sponsor: papers for OFII", [
            "Cerfa 11436 form or online application",
            "Copy of residence permit",
            "Last tax notice and proof of income",
            "Lease or ownership deed and proof of address",
            "Civil documents with French translation"]),
        ("Nepal papers", [
            "Full marriage certificate, attested by MOFA",
            "Birth certificate of each person, attested by MOFA",
            "French translation by Alliance Fran\u00e7aise Kathmandu",
            "Legalisation by the French Embassy",
            "Other parent\u2019s permission or custody order, where needed"]),
        ("Visa at VFS Kathmandu", [
            "OFII certificate of deposit and approval",
            "France-Visas form and receipt",
            "Passport and photos",
            "Fees paid"]),
        ("After arrival", [
            "Arrive within 3 months of the visa",
            "Validate the visa online within 3 months",
            "OFII medical visit",
            "Republican integration contract signed"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date filed with OFII", "Visa appointment date", "File number"])
    FR.mkdir(parents=True, exist_ok=True)
    d.save(FR / "france-family-reunification-checklist.docx")


DE = DIR.parent / "germany"


def de_checklist():
    d = new_doc("German Embassy Kathmandu information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Germany family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor\u2019s permit type and city in Germany", "Family members applying"])
    for head, items in (
        ("From the sponsor in Germany", [
            "Passport copy (A4)",
            "Residence permit copy, if not German",
            "Meldebescheinigung, under 6 months old",
            "Rental contract",
            "Employment contract (mandatory for EU citizens)"]),
        ("Applicant: originals and one copy", [
            "Passport, valid 1 more year, 2 blank pages",
            "Recent biometric photo (carry 3)",
            "VIDEX form, printed and signed",
            "Citizenship certificate",
            "Birth certificate",
            "School leaving certificate",
            "Degree certificate, if any",
            "Marriage certificate",
            "Divorce or death papers for former marriages",
            "Certified translations of Nepali parts",
            "German A1 certificate or proof of exemption",
            "Health insurance for the first 3 months"]),
        ("Extra for children", [
            "Signed by both parents, or consent of the other parent",
            "Custody or divorce papers, where needed",
            "German C1 if aged 16 or 17, unless an exemption applies"]),
        ("On the appointment day", [
            "Visa fee in Nepali rupees, cash",
            "Nothing stapled or clipped",
            "All originals"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Waiting list registration date", "Appointment date", "Case number"])
    DE.mkdir(parents=True, exist_ok=True)
    d.save(DE / "germany-family-reunification-checklist.docx")


GR = DIR.parent / "greece"


def gr_checklist():
    d = new_doc("Greek visa centre checklists, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Greece family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor\u2019s permit type and city in Greece", "Family members applying"])
    for head, items in (
        ("From the sponsor in Greece", [
            "Copy of residence permit",
            "Photocopies of all passports, all pages",
            "Rent agreement or proof of residence",
            "Employment contract or proof of employment",
            "Proof of money transfers, if any"]),
        ("Stage 1: verification", [
            "Verification application, signed",
            "1 recent colour photo, white background",
            "All passports, current and old",
            "Marriage certificate, attested",
            "Proof of marriage: photos, marriage card or other",
            "Children: birth certificate, attested",
            "Custody proof, attested, where needed",
            "English translations"]),
        ("Attestation in order", [
            "Nepal Ministry of Foreign Affairs",
            "Greek Honorary Consulate Kathmandu or Nepal Embassy New Delhi"]),
        ("Stage 2: visa", [
            "Visa application form, typed and signed",
            "Photos, 3.5 x 4 cm",
            "Passport copy, all pages",
            "Police clearance, under 3 months old, attested (age 12 and over)",
            "Travel insurance",
            "Medical certificate, if asked",
            "Visa fee and service fee",
            "Original passport for the interview"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date Embassy contacted you", "Interview date", "Case number"])
    GR.mkdir(parents=True, exist_ok=True)
    d.save(GR / "greece-family-reunification-checklist.docx")


HU = DIR.parent / "hungary"


def hu_checklist():
    d = new_doc("Hungarian Embassy and immigration information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Hungary family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor\u2019s permit type and city in Hungary", "Family members applying"])
    for head, items in (
        ("First check", ["The sponsor\u2019s permit allows family reunification"]),
        ("From the sponsor", [
            "Residence permit copy",
            "Passport copy",
            "Lease, property sheet or landlord consent",
            "Proof of job or business and income",
            "Bank statements, last 6 months",
            "Notarised statement of support"]),
        ("Applicant: originals and one full photocopy set", [
            "Application form, signed",
            "Appendix 9.23",
            "Passport and old passports",
            "2 recent photos",
            "Marriage or birth certificate, legalised",
            "Police clearance certificate",
            "Translations",
            "Health insurance"]),
        ("Legalisation", [
            "Nepal Ministry of Foreign Affairs",
            "Hungarian Embassy New Delhi"]),
        ("New Delhi day", [
            "Appointment confirmed by the Embassy",
            "Submit at VFS in the morning",
            "Card for payment",
            "Embassy interview, next working day"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Interview date", "Case number"])
    HU.mkdir(parents=True, exist_ok=True)
    d.save(HU / "hungary-family-reunification-checklist.docx")


IS = DIR.parent / "iceland"


def is_checklist():
    d = new_doc("Icelandic Directorate of Immigration information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Iceland spouse permit: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor\u2019s permit or citizenship", "Applicant name"])
    for head, items in (
        ("First check", [
            "Sponsor can bring a spouse",
            "Age and living-together rules in force today",
            "Money requirement met"]),
        ("From the sponsor", [
            "Signed consent on form D-101",
            "Proof of income or bank balance, originals",
            "Address in Iceland"]),
        ("Applicant", [
            "Form D-101, signed",
            "Passport copy: photo and signature pages",
            "Photo 35 x 45 mm",
            "Marriage certificate, legalised",
            "Translation, if needed",
            "Police clearance, not older than 12 months",
            "Health insurance, 6 months, 2,000,000 ISK",
            "Proof of fee payment"]),
        ("Legalisation", [
            "Nepal Ministry of Foreign Affairs",
            "Icelandic Embassy New Delhi"]),
        ("After approval", [
            "Entry visa through VFS Kathmandu",
            "Photo appointment in Iceland",
            "Notice of residence",
            "Medical exam, if it applies"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Date sent", "Date fee paid", "Case number"])
    IS.mkdir(parents=True, exist_ok=True)
    d.save(IS / "iceland-family-reunification-checklist.docx")


IT = DIR.parent / "italy"


def it_checklist():
    d = new_doc("Italian Consulate, Prefecture and VFS information, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Italy family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Nulla Osta number", "Nulla Osta issue date", "Applicant name"])
    for head, items in (
        ("From the sponsor", [
            "Nulla Osta, or its number",
            "Attested copy of passport, all pages",
            "Attested copy of Permesso di soggiorno",
            "Sworn declaration about the marriage"]),
        ("Applicant: originals and copies", [
            "National visa (D) form",
            "2 recent photos, white background",
            "Passport and old passports",
            "Marriage or birth certificate, legalised",
            "Italian translation",
            "Spouse name in both passports",
            "Photos together (optional)"]),
        ("Legalisation", [
            "Nepal Ministry of Foreign Affairs",
            "Honorary Consulate of Italy, Kathmandu"]),
        ("VFS Kathmandu day", [
            "Appointment confirmation",
            "Demand draft for the visa fee",
            "Cash for service and courier charges"]),
        ("After arrival", ["Residence permit application within 8 days"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Reference number"])
    IT.mkdir(parents=True, exist_ok=True)
    d.save(IT / "italy-family-reunification-checklist.docx")


LV = DIR.parent / "latvia"


def lv_checklist():
    d = new_doc("Latvian law and official pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Latvia family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor permit type", "OCMA call number", "Applicant name"])
    for head, items in (
        ("From the sponsor", [
            "Permit that allows family",
            "Call approved by OCMA",
            "Proof of income",
            "Documents in Latvian"]),
        ("Applicant: originals and copies", [
            "Residence permit application form",
            "Passport and copies of every used page",
            "Photo 35 x 45 mm",
            "Marriage or birth certificate, legalised",
            "Police certificate",
            "Proof of money",
            "State duty receipt",
            "Health insurance, 42,600 euros or more",
            "Other parent's consent for a child"]),
        ("Legalisation", [
            "Nepal Ministry of Foreign Affairs",
            "Latvian Embassy, New Delhi"]),
        ("After a positive decision", [
            "Visa application form",
            "Flight itinerary",
            "Travel insurance for 90 days",
            "Visa fee and service charge"]),
        ("After arrival", ["Declare your address", "Chest X-ray in Latvia", "Collect the permit card"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Reference number"])
    LV.mkdir(parents=True, exist_ok=True)
    d.save(LV / "latvia-family-reunification-checklist.docx")


LI = DIR.parent / "liechtenstein"


def li_checklist():
    d = new_doc("APA checklist and Liechtenstein law, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Liechtenstein family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor permit type", "Applicant name"])
    for head, items in (
        ("From the sponsor", [
            "Application form for each family member",
            "Lease or land registry extract",
            "Employment contract and/or Liechtenstein bank guarantee",
            "Last 3 pay slips",
            "Year-end payroll statement or last year's monthly slips"]),
        ("Applicant: originals and copies", [
            "Passport",
            "Personal Information form with passport photo and signature",
            "German A1 certificate (spouse)",
            "Marriage or birth certificate, original",
            "Copies of parents' marriage certificates",
            "Police certificate, under 1 month old, German translation",
            "National (type D) visa application form"]),
        ("Before you pay", [
            "Ask APA how to legalise Nepali documents",
            "Ask APA and the Swiss Embassy about fees"]),
        ("After arrival", ["Register within 8 days", "Health insurance proof", "School registration for children"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Reference number"])
    LI.mkdir(parents=True, exist_ok=True)
    d.save(LI / "liechtenstein-family-reunification-checklist.docx")


LT = DIR.parent / "lithuania"


def lt_checklist():
    d = new_doc("Lithuanian official pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Lithuania family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor permit type", "MIGRIS application number", "Applicant name"])
    for head, items in (
        ("From the sponsor", [
            "Passport and residence permit copy",
            "Proof of 2 years' residence, or the exception that applies",
            "Proof of income or savings",
            "Home with 7 square metres per adult"]),
        ("Applicant: originals and copies", [
            "MIGRIS application for each person",
            "Passport",
            "Photo 35 x 45 mm",
            "Marriage or birth certificate, legalised",
            "Police certificate, over 14, recent",
            "Health insurance, 6,000 euros or more",
            "List of trips abroad"]),
        ("Legalisation", [
            "Nepal Ministry of Foreign Affairs",
            "Nepal Embassy in Germany, if asked",
            "Lithuanian Embassy, New Delhi"]),
        ("Appointment in New Delhi", [
            "VFS Global booking within 4 months",
            "Legal entry to India",
            "State fee, card fee and service charge"]),
        ("After arrival", ["Collect the permit card", "Declare your address"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Reference number"])
    LT.mkdir(parents=True, exist_ok=True)
    d.save(LT / "lithuania-family-reunification-checklist.docx")


LU = DIR.parent / "luxembourg"


def lu_checklist():
    d = new_doc("Luxembourg official pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Luxembourg family reunion: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor residence permit", "Applicant name"])
    for head, items in (
        ("From the sponsor", [
            "Passport and residence documents",
            "Payslips or other income proof",
            "Lease or deed with floor area",
            "Signed consent form",
            "Health insurance for the family"]),
        ("Applicant: originals and copies", [
            "National visa form, signed",
            "1 recent photo pasted on the form",
            "Passport, copy of all pages",
            "Marriage or birth certificate",
            "Police certificate under 3 months old, or sworn affidavit",
            "Travel health insurance",
            "Sworn translation if not English, French or German",
            "Visa fee receipt, 50 euros"]),
        ("Before you pay", [
            "Ask the Embassy how to legalise Nepali documents",
            "Appointment for VFS Kathmandu"]),
        ("After arrival", ["Declare arrival within 3 days", "Medical check", "Apply for the residence permit"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Reference number"])
    LU.mkdir(parents=True, exist_ok=True)
    d.save(LU / "luxembourg-family-reunification-checklist.docx")


NL = DIR.parent / "netherlands"


def nl_checklist():
    d = new_doc("Official Dutch pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Netherlands partner application: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor residence permit", "Applicant name"])
    for head, items in (
        ("Before applying", [
            "Check if the Dutch exam applies",
            "Exam passed within the last year, if needed",
            "Marriage certificate translated and attested by Nepal MOFA"]),
        ("From the sponsor", [
            "Passport or residence permit copy",
            "Income documents from the Proof of income appendix",
            "Form B07001E, signed, or the employer's application"]),
        ("From the applicant", [
            "Passport copy, including pages with stamps",
            "Antecedents certificate",
            "TB test declaration"]),
        ("After approval, for the MVV", [
            "IND decision letter copy",
            "Passport valid 6 months with 2 empty pages",
            "Passport photo to Dutch standard",
            "Appointment within 3 months"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "V-number"])
    NL.mkdir(parents=True, exist_ok=True)
    d.save(NL / "netherlands-family-reunification-checklist.docx")


NO = DIR.parent / "norway"


def no_checklist():
    d = new_doc("Official Norwegian pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Norway family immigration: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor residence permit", "Applicant name"])
    for head, items in (
        ("Before paying", [
            "Check the 24-year rule",
            "Check the income amount for the sponsor's permit",
            "Marriage certificate attested by Nepal MOFA and translated"]),
        ("From the sponsor", [
            "Passport copy, all used pages",
            "Income documents from the UDI checklist"]),
        ("Applicant: originals and copies", [
            "Signed cover letter from the online application",
            "Passport and copies of used pages",
            "Photos as the checklist asks",
            "Marriage or birth certificates",
            "Copies stamped by the authorities or a notary public",
            "Parental consent for children, if needed"]),
        ("After approval", ["Do not travel before the permit", "Book the police appointment within 7 days of arrival"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["VFS appointment date", "UDI reference number"])
    NO.mkdir(parents=True, exist_ok=True)
    d.save(NO / "norway-family-reunification-checklist.docx")


SK = DIR.parent / "slovakia"


def sk_checklist():
    d = new_doc("Official Slovak pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Slovakia family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor residence permit", "Applicant name"])
    for head, items in (
        ("Legalise first", [
            "Marriage or birth certificate: Nepal MOFA",
            "Slovak Embassy New Delhi superlegalisation",
            "Police report: same two steps",
            "Official Slovak translation after superlegalisation"]),
        ("From the sponsor", [
            "Copy of residence document",
            "Certified support declaration and money evidence",
            "Certified accommodation papers, under 90 days old"]),
        ("Applicant", [
            "Passport and 2 photos, 3 x 3.5 cm",
            "Residence application form in Slovak",
            "For a D visa: national visa form, insurance, money, flight booking"]),
        ("After arrival", ["Residence card", "Health insurance", "Medical report on time"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Embassy appointment date", "Police report issue date"])
    SK.mkdir(parents=True, exist_ok=True)
    d.save(SK / "slovakia-family-reunification-checklist.docx")


ES = DIR.parent / "spain"


def es_checklist():
    d = new_doc("Official Spanish pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Spain family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor TIE number", "Applicant name"])
    for head, items in (
        ("Sponsor in Spain", [
            "Form EX-02 and passport",
            "Contract and last six months of payslips",
            "Housing report",
            "Health insurance",
            "Fee form 790, code 052",
            "Permit approval received"]),
        ("Legalise", [
            "Certificates: Nepal MOFA",
            "Embassy of Spain, New Delhi",
            "Spanish translation"]),
        ("Visa file", [
            "Visa form in blue ink, one photo",
            "Passport valid 12 months and data page copy",
            "Permit and certified TIE copy",
            "Police report, medical certificate, proof of address"]),
        ("After arrival", ["TIE card application within one month"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Permit notice date", "Visa appointment date"])
    ES.mkdir(parents=True, exist_ok=True)
    d.save(ES / "spain-family-reunification-checklist.docx")


SE = DIR.parent / "sweden"


def se_checklist():
    d = new_doc("Official Swedish pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Sweden family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor permit type and since when", "Applicant name"])
    for head, items in (
        ("Check first", ["Both over 21", "Two-year rule checked", "Income left after tax and housing", "Home large enough"]),
        ("Sponsor in Sweden", ["Passport or ID copy", "Rental contract or ownership papers", "Employment contract and payslips", "Form T104 income and housing questionnaire signed", "Questionnaire answered in time"]),
        ("Applicant", ["Passport copies and original", "Marriage or unmarried certificate", "Certified translation into English or Swedish", "Children's papers and consent", "Form 239011 family details"]),
        ("After applying", ["Fee paid", "Embassy interview booked in New Delhi"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Application date", "Interview date"])
    SE.mkdir(parents=True, exist_ok=True)
    d.save(SE / "sweden-family-reunification-checklist.docx")


CH = DIR.parent / "switzerland"


def ch_checklist():
    d = new_doc("Official Swiss pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Switzerland family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor permit type and canton", "Applicant name"])
    for head, items in (
        ("Check first", ["Deadline checked (5 years; 12 months for children over 12)", "Suitable home", "No social assistance", "Language A1 or course, if needed"]),
        ("From the sponsor", ["2 passport copies", "2 residence permit copies, if not Swiss", "Signed invitation letter, if needed"]),
        ("Applicant", ["3 signed D visa forms", "4 identical photos", "Passport and 2 copies", "Citizenship certificate, 2 copies and translation", "Marriage, birth and residence certificates", "Proof of status before marriage", "Police clearance and 1 copy"]),
        ("Verification", ["Verified by municipality or local registrar", "MOFA attestation", "Translation if needed", "Originals under six months old"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Appointment date", "Passport handed in for visa"])
    CH.mkdir(parents=True, exist_ok=True)
    d.save(CH / "switzerland-family-reunification-checklist.docx")


RS = DIR.parent / "serbia"


def rs_checklist():
    d = new_doc("Official Serbian pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Serbia family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor status in Serbia", "Applicant name"])
    for head, items in (
        ("Check first", ["Case chosen: spouse, partner or child", "eID account registered"]),
        ("From the sponsor", ["Verified invitation letter", "Proof of money, if needed", "Health insurance, if needed", "Landlord statement or lease", "Residence permit or ID copy"]),
        ("Applicant", ["Passport: under 10 years old, 2 blank pages together", "Colour photo under 6 months old", "Marriage or birth certificate", "Partner proofs, if unmarried", "Printed visa form and fee proof for the embassy"]),
        ("Legalisation", ["Verified by the issuing office", "MOFA attestation", "Embassy of Serbia, New Delhi", "Court interpreter translation"]),
        ("After arrival", ["Address registered within 24 hours", "Temporary residence applied for before the D visa ends"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Online application date", "Passport handed in at New Delhi", "D visa end date"])
    RS.mkdir(parents=True, exist_ok=True)
    d.save(RS / "serbia-family-reunification-checklist.docx")


BA = DIR.parent / "bosnia-and-herzegovina"


def ba_checklist():
    d = new_doc("Official Bosnian pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Bosnia and Herzegovina family reunification: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor status in Bosnia", "Applicant name"])
    for head, items in (
        ("Check first", ["Sponsor's permit allows family reunification", "Embassy appointment booked"]),
        ("From the sponsor", ["Certified invitation letter", "Proof of money and certified guarantee", "Home papers or rental contract", "Passport and residence decision copies", "Household statement"]),
        ("For the D visa", ["Signed visa form and photo", "Passport", "Marriage or birth certificate", "Travel health insurance", "Fee proof"]),
        ("For the residence permit", ["Medical certificate under 3 months old", "Police certificate under 6 months old", "Health insurance valid in Bosnia", "Registration white card", "Fee of BAM 150"]),
        ("Legalisation", ["Verified by the issuing office", "MOFA attestation", "Embassy stamps confirmed", "Certified translation"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Embassy appointment date", "D visa end date", "Latest day to apply for residence"])
    BA.mkdir(parents=True, exist_ok=True)
    d.save(BA / "bosnia-and-herzegovina-family-reunification-checklist.docx")


MY = DIR.parent / "malaysia"


def my_checklist():
    d = new_doc("Official Malaysian pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Malaysia family pass: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor's pass or status", "Applicant name"])
    for head, items in (
        ("Check first", ["Sponsor is not on the foreign worker pass (PLKS)", "Correct pass chosen: Dependant or Long-Term Social Visit"]),
        ("From the sponsor", ["Passport and pass or MyKad copy", "Employer support letter or proof of support", "Signed forms and declarations", "Bond, if asked"]),
        ("From the applicant", ["Passport valid more than 12 months", "Photos", "Marriage certificate", "Birth certificate for each child"]),
        ("Attestation", ["English version or translation", "MOFA or Notary attestation", "Malaysian Embassy attestation, in person"]),
        ("After approval", ["Entry visa", "Pass endorsed in passport", "Renewal date noted"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["Embassy submission date", "Approval date", "Pass expiry date"])
    MY.mkdir(parents=True, exist_ok=True)
    d.save(MY / "malaysia-family-reunification-checklist.docx")


JP = DIR.parent / "japan"


def jp_checklist():
    d = new_doc("Official Japanese pages, December 2026. This is an Apostille Sewa tick list, not an official checklist")
    d.add_heading("Japan family visa: tick list for Nepali families", 1)
    fields(d, ["Sponsor name", "Sponsor's status of residence", "Applicant name"])
    for head, items in (
        ("Check first", ["Sponsor's status allows family", "TB screening booked"]),
        ("For the COE, sent to Japan", ["TB clearance certificate", "Marriage or birth certificate", "Japanese translation", "Photo"]),
        ("From the sponsor", ["COE application", "Residence card or passport copy", "Employment or enrolment proof", "Tax certificates or bank balance"]),
        ("Visa in Kathmandu", ["Visa form, printed both sides", "Passport and three photo page copies", "Photo 45 x 35 mm", "COE original and copy", "Fee and service charge"]),
    ):
        d.add_heading(head, 2)
        for item in items:
            checkbox(d.add_paragraph(), "  " + item)
    fields(d, ["COE issue date", "Visa submission date", "Visa expiry date"])
    JP.mkdir(parents=True, exist_ok=True)
    d.save(JP / "japan-family-reunification-checklist.docx")


if __name__ == "__main__":
    checklist()
    form_g()
    visa_form()
    d_visa_form()
    declaration_of_proof()
    cvu_checklist()
    documentation_declaration()
    ro_d_visa()
    ro_authorization()
    ro_permit()
    ro_admission()
    pt_visa()
    pt_modelo4()
    pt_checklist()
    hr_guarantee()
    hr_visa_d()
    hr_checklist()
    hr_form_1a()
    ae_checklist()
    ae_data_sheet()
    pl_visa_sheet()
    pl_cover_letter()
    pl_invitation()
    si_checklist()
    si_details()
    print("Built:", *sorted(p.name for p in [*DIR.glob("*.docx"), *RO.glob("*.docx")]), sep="\n  ")
    mx_checklist()
    mx_visa_form()
    at_checklist()
    at_details()
    at_visa_d()
    at_visit_checklist()
    be_checklist()
    be_sheet()
    bg_checklist()
    bg_visa_d()
    cz_checklist()
    cz_visa()
    dk_checklist()
    dk_remarriage()
    ee_checklist()
    fi_checklist()
    fr_checklist()
    de_checklist()
    gr_checklist()
    hu_checklist()
    is_checklist()
    it_checklist()
    lv_checklist()
    li_checklist()
    lt_checklist()
    lu_checklist()
    nl_checklist()
    no_checklist()
    sk_checklist()
    es_checklist()
    se_checklist()
    ch_checklist()
    rs_checklist()
    ba_checklist()
    my_checklist()
    jp_checklist()
