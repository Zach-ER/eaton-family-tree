// ============================================================================
// THE EATON WATERSHED — ILLUMINATED 500-YEAR GUIDED VOYAGE (1504–2015)
// Every node, tributary river, fork, history lesson, archival plate, and
// confidence badge is audited against primary manuscripts, MA Vital Records,
// colonial deeds/wills, and Archive.org / FamilySearch volumes.
// ============================================================================

window.EATON_WATERSHED = {
  world: { width: 2400, height: 3200 },

  // Plain-English evidence legend (replaces jargon Tier numbers everywhere)
  confidenceLevels: {
    primary: {
      label: "Primary Scan",
      short: "Primary",
      cls: "conf-primary",
      tip: "Directly verified in an original manuscript scan: census, vital certificate, naturalization paper, muster roll, or newspaper."
    },
    verified: {
      label: "Verified Colonial",
      short: "Verified",
      cls: "conf-verified",
      tip: "Proven via verbatim published town vital records (e.g. MA Tan Books), transcribed colonial wills/deeds, or peer-reviewed journals (NEHGR, TAG, Great Migration)."
    },
    circumstantial: {
      label: "Circumstantial",
      short: "Probable",
      cls: "conf-circumstantial",
      tip: "Strongly supported by geography and timing, but rests on one unconfirmed generational bridge (specifically the 1770 Edgecomb, ME Burnham link)."
    },
    open: {
      label: "Open Mystery",
      short: "Open",
      cls: "conf-open",
      tip: "Not yet documented—such as Joseph Eaton before ~1795 NH, or Ruth McDonald's biological parents prior to her ~1928 adoption."
    }
  },

  // 32 primary archival scans, historic portraits, and landmark/monument plates in ./images/
  plates: {
    kellogg16: {
      id: "kellogg16",
      src: "images/kellogg_1860_p16_hartford.jpg",
      title: "Elder John White & The Charter Oak (1860)",
      year: "1636 / pub. 1860",
      conf: "verified",
      citation: "Allyn S. Kellogg, Memorials of Elder John White (Hartford, 1860), p. 16.",
      caption: "Describes Elder John White's June 1636 trek with Rev. Thomas Hooker to settle Hartford and notes his Governor Street homelot stood in the evening shadow of the Charter Oak."
    },
    kellogg55: {
      id: "kellogg55",
      src: "images/kellogg_1860_p55_deborah_eaton.jpg",
      title: "Deborah White Marries David Eaton (1751)",
      year: "1751 / pub. 1860",
      conf: "verified",
      citation: "Allyn S. Kellogg, Memorials of Elder John White (Hartford, 1860), p. 55.",
      caption: "Entry 4: 'Deborah, b. May 19, 1732; m. Oct. 10, 1751, David Eaton of Tolland'—listing their six Connecticut-born children right before sailing to Nova Scotia in 1761."
    },
    arnold119: {
      id: "arnold119",
      src: "images/arnold_1935_p119_susanna.jpg",
      title: "The Arnold Memorial — William Arnold to Silas Weaver (1935)",
      year: "1716–1761 / pub. 1935",
      conf: "verified",
      citation: "Elisha Stephen Arnold, The Arnold Memorial (1935), p. 119, Entry #70.",
      caption: "Proves Susanna Arnold (Philip, Stephen, Stephen, William) married Jabez Greene Jr. (son of Jabez & Mary Barton Greene) in 1735, and their daughter Susanna Greene married Silas Weaver."
    },
    nsEatons32: {
      id: "nsEatons32",
      src: "images/ns_eatons_1885_p32_fanny.jpg",
      title: "Genealogical Sketch of the Nova Scotia Eatons (1885)",
      year: "1805–1836 / pub. 1885",
      conf: "verified",
      citation: "Arthur Wentworth Hamilton Eaton, Genealogical Sketch of the Nova Scotia Eatons (Halifax, 1885), p. 32.",
      caption: "Documents Frances 'Fanny' Eaton (daughter of James Eaton & Lucy Farnsworth) marrying James Huntley of Canning, Nova Scotia, naming their daughter Ruth [Ann Huntley]."
    },
    census1850: {
      id: "census1850",
      src: "images/census_1850_londonderry_eaton.jpg",
      title: "1850 U.S. Census — Londonderry, New Hampshire",
      year: "1850",
      conf: "primary",
      citation: "1850 U.S. Census, Londonderry, Rockingham County, NH (FamilySearch).",
      caption: "Captures three generations of Clif's direct paternal Eaton line under one roof: James G. Eaton (28), Almira (27), 2-year-old James Henry Eaton, and James G.'s widowed mother Abigail (Chase) Eaton (56)."
    },
    birth1902: {
      id: "birth1902",
      src: "images/birth_1902_clifton_t_eaton.jpg",
      title: "1902 Haverhill Birth Record — Clifton Theodore Eaton",
      year: "8 Sep 1902",
      conf: "primary",
      citation: "Massachusetts Vital Records, Haverhill Births 1902 (FamilySearch FXNG-DVH).",
      caption: "Primary proof that Clifton Theodore Eaton's biological mother was Helen Sophronia Brown (born South Boston, daughter of Rufus Brown of Kings County, Nova Scotia)."
    },
    death1923: {
      id: "death1923",
      src: "images/death_1923_james_henry_eaton.jpg",
      title: "1923 Death Certificate — Civil War Veteran James Henry Eaton",
      year: "26 Feb 1923",
      conf: "primary",
      citation: "New Hampshire Death Certificates, Derry, Rockingham County, 1923 (FamilySearch FSJ4-821).",
      caption: "Died on his 75th birthday in Derry, NH; names parents James G. Eaton & Almira Frost and confirms his Civil War Union service in the NH Volunteer Heavy Artillery."
    },
    wedding1925: {
      id: "wedding1925",
      src: "images/news_1925_clifton_ruth_wedding.jpg",
      title: "1925 Wedding — Clifton Theodore Eaton & Ruth Virginia Hoyt",
      year: "19 Nov 1925",
      conf: "primary",
      citation: "Newburyport Daily News, 19 November 1925, p. 8.",
      caption: "Married 18 November 1925 at 6 Park Street, Newburyport 'under an arch of pink chrysanthemums and a lighted wedding bell of pink and white rose petals.'"
    },
    baseball1945: {
      id: "baseball1945",
      src: "images/news_1945_wink_baseball.jpg",
      title: "Clif Eaton's Bylined Doubleheader Report (1945)",
      year: "2 Jun 1945",
      conf: "primary",
      citation: "Newburyport Daily News, 2 June 1945, p. 6.",
      caption: "Clif 'Wink' Eaton's own bylined game story ('DOUBLE WIN BY CLIPPER! / By CLIFTON H. EATON') from the day he caught Game 1 with 10 putouts and 0 errors during his .438 championship season."
    },
    grad1945: {
      id: "grad1945",
      src: "images/news_1945_wink_grad.jpg",
      title: "Newburyport High School Class of 1945 Graduation",
      year: "22 Jun 1945",
      conf: "primary",
      citation: "Newburyport Daily News, 22 June 1945, p. 1.",
      caption: "Front-page commencement coverage for the wartime Class of 1945, right before Clif enlisted in the U.S. Coast Guard."
    },
    frankHoyt1950: {
      id: "frankHoyt1950",
      src: "images/news_1950_frank_hoyt_obit.jpg",
      title: "Frank Hoyt Obituary — Newburyport's Beloved Pharmacist",
      year: "9 Sep 1950",
      conf: "primary",
      citation: "Newburyport Daily News, 9 September 1950, p. 1.",
      caption: "Front-page obituary for Frank Hoyt (1875–1950), founder of Hoyt's Drug Store on Pleasant Street—later remembered in a 28 Sep 1950 tribute letter as 'the man with a heart for the poor and unfortunate.'"
    },
    malcolm1955: {
      id: "malcolm1955",
      src: "images/news_1955_malcolm_hoyt_park.jpg",
      title: "Rezoning 900 Acres — Origin of Malcolm Hoyt Drive",
      year: "30 Mar 1955",
      conf: "primary",
      citation: "Newburyport Daily News, 30 March 1955, p. 1.",
      caption: "Covers the Newburyport Development & Industrial Commission—co-founded by Clif's uncle Malcolm Keith Hoyt—creating the park where Malcolm Hoyt Drive bears his name."
    },
    wedding1952: {
      id: "wedding1952",
      src: "images/news_1952_wink_ruth_wedding.jpg",
      title: "1952 Wedding — Clifton Hoyt Eaton & Ruth Leslie McDonald",
      year: "3 Apr 1952",
      conf: "primary",
      citation: "Brookline Chronicle, 3 April 1952, p. 7.",
      caption: "Reports their 29 March 1952 wedding at Harvard Congregational Church in Brookline—the exact church where Ruth's adoptive grandparents James & Margaret Stewart married 60 years earlier."
    },
    nat1888: {
      id: "nat1888",
      src: "images/nat_1888_james_stewart.jpg",
      title: "1888 Boston Naturalization — James Stewart (County Down)",
      year: "8 Oct 1888",
      conf: "primary",
      citation: "U.S. District Court, Boston, Naturalization Vol. 154, p. 68 (FamilySearch).",
      caption: "Confirms James Stewart's birth in County Down, Ireland (20 Sep 1862), arrival in NYC (3 Sep 1880 at age 17), and 1888 U.S. citizenship in Boston."
    },
    marriage1921: {
      id: "marriage1921",
      src: "images/marriage_1921_frank_mabel_mcdonald.jpg",
      title: "1921 Brookline Marriage — Frank McDonald & Mabel Stewart",
      year: "8 Oct 1921",
      conf: "primary",
      citation: "Massachusetts Marriages, Brookline 1921 (FamilySearch).",
      caption: "Marriage of Ruth Leslie McDonald's adoptive parents, linking PEI-descended Frank Lester McDonald and County Down-descended Mabel Moore Stewart."
    },
    census1930: {
      id: "census1930",
      src: "images/census_1930_brookline_ruth.jpg",
      title: "1930 Brookline Census — 155 Mason Terrace (Ruth, Age 2)",
      year: "Apr 1930",
      conf: "primary",
      citation: "1930 U.S. Census, Brookline, Norfolk County, MA (155 Mason Terrace).",
      caption: "Shows 2-year-old Ruth Leslie McDonald living with adoptive parents Frank & Mabel McDonald in the home owned by James & Margaret Stewart."
    },
    frankMcDonald1968: {
      id: "frankMcDonald1968",
      src: "images/news_1968_frank_mcdonald_obit.jpg",
      title: "1968 Obituary — Frank Lester McDonald of Brookline",
      year: "23 May 1968",
      conf: "primary",
      citation: "Brookline Chronicle-Citizen, 23 May 1968, p. 21.",
      caption: "Honors his 38-year textile career with Cone Mills, Brookline Town Meeting service (Precinct 6), and residence at 14 Welland Road."
    },
    clif1970Jun: {
      id: "clif1970Jun",
      src: "images/clif_1970_06_gillette_president.jpg",
      title: "1970 — Named President of Gillette Safety Razor Division & AIM Board",
      year: "11 Jun 1970",
      conf: "primary",
      citation: "Brookline Chronicle-Citizen / Allston-Brighton Citizen-Item, 11 June 1970, p. 8.",
      caption: "Reports Clifton H. Eaton (29 Thayer St., Brookline; Yale 1951) rose through Vice President & Director of Manufacturing, was named President of the Gillette Safety Razor Division in February 1970, and was elected to the Board of Directors of Associated Industries of Massachusetts."
    },
    clif1945ClassDay: {
      id: "clif1945ClassDay",
      src: "images/clif_1945_06_19_class_day.jpg",
      title: "1945 Class Day — 'Has Done Most for School' Portrait & Article",
      year: "19 Jun 1945",
      conf: "primary",
      citation: "Newburyport Daily News and Newburyport Herald, Tuesday, 19 June 1945, p. 1.",
      caption: "Front-page Class Day coverage: 'Clifton Eaton and Charlotte Reslewic received the title of the boy and the girl who have done the most for the school.' Also served as banquet master of ceremonies and gave the opening speech."
    },
    clif1945CoastGuard: {
      id: "clif1945CoastGuard",
      src: "images/clif_1945_07_coast_guard_portrait.jpg",
      title: "1945 WWII Portrait — 'Call to the Colors: In Coast Guard'",
      year: "31 Jul 1945",
      conf: "primary",
      citation: "Newburyport Daily News, 31 July 1945, p. 6.",
      caption: "Crisp wartime portrait of 17-year-old Clifton Hoyt Eaton just two weeks before V-J Day—sworn into the U.S. Coast Guard at 29 India Street, Boston before heading to boot training at Manhattan Beach."
    },
    clif1971Spiegel: {
      id: "clif1971Spiegel",
      src: "images/clif_1971_10_der_spiegel_trac2.jpg",
      title: "1971 Der Spiegel — Quoting Clifton Eaton on Gillette's Trac II Launch",
      year: "31 Oct 1971",
      conf: "primary",
      citation: "Der Spiegel, Issue 45/1971 ('Schatten um neun'), 31 October 1971.",
      caption: "Germany's flagship newsweekly covering Gillette's $12M launch of the revolutionary twin-blade Trac II razor quotes Clifton Eaton: 'We spend a lot of money on research and on developing things that the buyer doesn't even suspect he needs.'"
    },
    clif1977Portrait: {
      id: "clif1977Portrait",
      src: "images/clif_1977_03_portrait_group_vp.jpg",
      title: "1977 Portrait — Group Vice President of Gillette North America",
      year: "3 Mar 1977",
      conf: "primary",
      citation: "Brookline Chronicle-Citizen, 3 March 1977, p. 2 ('Local men elected to hospital board').",
      caption: "Studio portrait of Clifton H. Eaton, now Group Vice President of Gillette North America (overseeing Gillette's major U.S. divisions), re-elected Vice President of University Hospital's Board of Trustees, Trustee of Wentworth Institute, Director of Home Savings Bank & AIM, Yale graduate & Harvard Business School alumnus."
    },
    clif2016Obit: {
      id: "clif2016Obit",
      src: "images/clif_2016_01_falmouth_obit.jpg",
      title: "2016 Print Obituary — The Falmouth Enterprise",
      year: "15 Jan 2016",
      conf: "primary",
      citation: "The Falmouth Enterprise, 15 January 2016, p. 8.",
      caption: "Remembers his Newburyport High baseball & reporting, Coast Guard service, Yale Class of 1951, long career at Gillette and Cooper Canada, and West Falmouth retirement watching Cape Cod Baseball League and Yale football."
    },
    monHartford: {
      id: "monHartford",
      src: "images/monument_hartford_founders.jpg",
      title: "Hartford Founders Monument — 'JOHN WHITE' Carved in Granite",
      year: "Ancient Burying Ground, Hartford",
      conf: "verified",
      citation: "Founders Monument, Ancient Burying Ground, Hartford, CT (Wikimedia Commons).",
      caption: "Look closely on the left face just above George Wyllys: 'JOHN WHITE' is literally carved in stone among the 1636 original founders of Hartford."
    },
    monWidener: {
      id: "monWidener",
      src: "images/monument_widener_library.jpg",
      title: "Harvard's Widener Library — Site of Elder John White's 1633 Lot",
      year: "Harvard Yard, Cambridge, MA",
      conf: "verified",
      citation: "Widener Library (built on the site of Gore Hall), Harvard Yard; Kellogg (1860, p. 13) identifies this as Elder John White's 1633 Cow-Yard Row.",
      caption: "Before moving to Hartford in 1636, Elder John White lived on Cow-Yard Row in Cambridge (1632–36). As Kellogg's 1860 history notes, Harvard's Gore Hall—later replaced by Widener Library—was built right on his 1633 cow-yard."
    },
    monCharterOak: {
      id: "monCharterOak",
      src: "images/monument_charter_oak.jpg",
      title: "The Charter Oak (1857 Painting by Charles De Wolf Brownell)",
      year: "Hartford, Connecticut",
      conf: "verified",
      citation: "Charles De Wolf Brownell, The Charter Oak (1857, Public Domain / Wikimedia Commons).",
      caption: "Stood on Governor Wyllys's lot right beside Elder John White's Governor Street dwelling; Connecticut hid its royal charter inside its hollow trunk in 1687."
    },
    monMackworth: {
      id: "monMackworth",
      src: "images/monument_mackworth_island.jpg",
      title: "Mackworth Island, Casco Bay — Falmouth, Maine",
      year: "Falmouth, Maine",
      conf: "verified",
      citation: "Aerial view of Mackworth Island, Falmouth, ME (Wikimedia Commons).",
      caption: "The 100-acre Casco Bay island (now a Maine state park) granted to the Eaton sisters' 9× great-grandfather Arthur Mackworth (c. 1598–1658), first English resident on the east bank of the Presumpscot River."
    },
    monSalem: {
      id: "monSalem",
      src: "images/monument_salem_memorial.jpg",
      title: "Salem Witch Trials Memorial (1692–1992)",
      year: "Charter Street, Salem, MA",
      conf: "verified",
      citation: "Salem Witch Trials Memorial, Salem, MA (Wikimedia Commons).",
      caption: "Granite memorial honoring the 20 victims executed in 1692—the crisis fought by the Eaton sisters' 9× great-grandfather Rev. Francis Dane in Andover while their 8× great-grand-aunt Susannah Sheldon testified in Salem Village."
    },
    monPrescott: {
      id: "monPrescott",
      src: "images/monument_prescott_bunker_hill.jpg",
      title: "Statue of Col. William Prescott at Bunker Hill",
      year: "Charlestown, Boston, MA",
      conf: "verified",
      citation: "Bronze statue by William Wetmore Story at the Bunker Hill Monument (CC0 / Wikimedia Commons).",
      caption: "Honors the Eaton sisters' triple cousin Col. William Prescott ('JUNE 17 1775'), who commanded the American redoubt at the Battle of Bunker Hill."
    },
    monGreene: {
      id: "monGreene",
      src: "images/monument_nathanael_greene.jpg",
      title: "Equestrian Monument to Maj. Gen. Nathanael Greene",
      year: "Guilford Courthouse, NC",
      conf: "verified",
      citation: "Maj. Gen. Nathanael Greene Monument, Guilford Courthouse National Military Park (Wikimedia Commons).",
      caption: "Monument to the Eaton sisters' 1st cousin 7× removed, George Washington's chief deputy and commander of the Southern Campaign (carved with Washington's tribute on the granite base)."
    },
    monDickinson: {
      id: "monDickinson",
      src: "images/monument_dickinson_homestead.jpg",
      title: "The Emily Dickinson Homestead",
      year: "Amherst, Massachusetts",
      conf: "verified",
      citation: "Emily Dickinson Homestead, Main Street, Amherst, MA (CC BY-SA 3.0 / Wikimedia Commons).",
      caption: "Where the Eaton sisters' 8th cousin 3× removed Emily Dickinson wrote nearly 1,800 poems—in Amherst, a town originally carved out of Elder John White's Hadley."
    },
    monPugwash: {
      id: "monPugwash",
      src: "images/monument_thinkers_lodge.jpg",
      title: "Thinkers' Lodge — Site of the 1957 Pugwash Conferences",
      year: "Pugwash, Nova Scotia",
      conf: "verified",
      citation: "Thinkers' Lodge National Historic Site, Pugwash, Nova Scotia (CC BY-SA 4.0 / Wikimedia Commons).",
      caption: "Cyrus S. Eaton's Nova Scotia lodge where 22 scientists from East and West met in July 1957 following the Russell–Einstein Manifesto—launching the organization that won the 1995 Nobel Peace Prize."
    }
  },

  // Century horizontal strata bands on the 2400x3200 canvas
  eras: [
    { y: 120,  label: "1500s", name: "Tudor & Stuart England",        sub: "Yorkshire · Warwickshire · Somerset · Essex · London" },
    { y: 520,  label: "1629",  name: "The Great Migration Fleet",     sub: "2nd Mayflower · Lyon · Elizabeth · James" },
    { y: 1020, label: "1692",  name: "Salem & Frontier Wars",         sub: "Witch Trials · King William's War · Groton Raid" },
    { y: 1520, label: "1756",  name: "Seven Years' War & Revolution", sub: "Payzant Captivity · Nova Scotia Planters · HMS Falcon" },
    { y: 2040, label: "1860",  name: "Civil War & Return South",      sub: "Derry, NH · Newburyport · Brookline" },
    { y: 2660, label: "1952",  name: "Brookline & West Falmouth",     sub: "Clif Eaton & Ruth McDonald" }
  ],

  // 7 Hand-Tinted Antique Pigment River Streams + Engraved Side-Channel Forks
  // Coordinates live in 2400 x 3200 world space (top = 1504, bottom = 2015)
  streams: [
    // MAIN LINES
    { id: "white",    name: "Essex / White",         color: "#b87d1e", width: 7, kind: "main",
      d: "M 680 260 C 680 420, 690 500, 690 660 C 690 920, 740 1200, 970 1500" },
    { id: "prescott", name: "Yorkshire / Prescott",  color: "#a63a2b", width: 7, kind: "main",
      d: "M 860 190 C 860 360, 860 520, 860 690 C 860 800, 860 870, 860 960 C 860 1100, 870 1170, 870 1260 C 870 1520, 940 1720, 1040 1850" },
    // Triple-braid accent loops on Capt. Jonas Prescott (3× descent)
    { id: "prescott_b1", name: "Prescott Braid 2", color: "#a63a2b", width: 3.2, kind: "braid",
      d: "M 860 960 C 805 1060, 810 1320, 905 1600 C 950 1730, 1000 1800, 1040 1850" },
    { id: "prescott_b2", name: "Prescott Braid 3", color: "#a63a2b", width: 3.2, kind: "braid",
      d: "M 860 960 C 915 1060, 915 1300, 945 1580 C 970 1720, 1015 1790, 1040 1850" },

    { id: "eaton_ns", name: "Warwickshire / Eaton",  color: "#9c5a22", width: 7.5, kind: "main",
      d: "M 1030 220 C 1030 420, 1030 560, 1030 740 C 1030 1080, 970 1360, 970 1500 C 970 1620, 1020 1740, 1040 1850" },
    { id: "kimball",  name: "Suffolk / Kimball",     color: "#9c5a22", width: 4, kind: "braid",
      d: "M 1110 315 C 1110 490, 1100 610, 1090 740 C 1080 1050, 1050 1320, 970 1500" },

    { id: "ri",       name: "Rhode Island / Greene & Arnold", color: "#1f6f68", width: 7.5, kind: "main",
      d: "M 1240 240 C 1240 420, 1240 530, 1240 680 C 1240 880, 1240 1000, 1240 1140 C 1240 1320, 1220 1440, 1180 1560 C 1140 1690, 1090 1770, 1040 1850" },
    // Double-braid accent loop on Surgeon John Greene (via both sons James & Thomas)
    { id: "greene_b2", name: "Surgeon John Greene Double Braid", color: "#1f6f68", width: 3.5, kind: "braid",
      d: "M 1240 680 C 1185 800, 1185 1000, 1240 1140" },
    { id: "london",   name: "City of London / Maplet-Gorton", color: "#1f6f68", width: 4.5, kind: "braid",
      d: "M 1350 320 C 1340 500, 1320 620, 1300 760 C 1285 920, 1265 1040, 1240 1140" },
    { id: "payzant",  name: "Normandy / Payzant Huguenots", color: "#2b5d82", width: 5.5, kind: "main",
      d: "M 1475 1130 C 1500 1320, 1425 1560, 1310 1730 C 1245 1825, 1145 1845, 1040 1850" },

    // NOVA SCOTIA HUB COMBINED LINE -> FANNIE KATE BROWN -> NEWBURYPORT
    { id: "ns_main",  name: "Nova Scotia Hub → Newburyport", color: "#a86b1e", width: 12, kind: "main",
      d: "M 1040 1850 C 1040 2060, 1110 2220, 1260 2370 C 1330 2440, 1360 2520, 1410 2640" },

    // INGERSOLL / MACKWORTH / LURVEY / HOYT LINE
    { id: "hoyt",     name: "Ingersoll / Lurvey / Hoyt", color: "#2c528c", width: 7.5, kind: "main",
      d: "M 1570 280 C 1570 420, 1570 500, 1570 590 C 1570 960, 1570 1360, 1570 1670 C 1570 1980, 1520 2180, 1460 2290 C 1410 2370, 1340 2370, 1260 2370" },
    { id: "mackworth", name: "Falmouth ME / Mackworth", color: "#2c528c", width: 4.5, kind: "braid",
      d: "M 1675 630 C 1665 1000, 1640 1360, 1570 1670" },

    // SALEM SPLIT (REV. DANE vs SHELDON) -> MERGE -> PATERNAL EATON -> CIVIL WAR
    { id: "dane",     name: "Andover / Rev. Francis Dane", color: "#6b3f7d", width: 6.5, kind: "main",
      d: "M 1785 310 C 1785 520, 1785 840, 1785 1160 C 1785 1440, 1805 1620, 1845 1780" },
    { id: "sheldon",  name: "Salem / Sheldon Line", color: "#9c3f6b", width: 6, kind: "main",
      d: "M 1925 690 C 1925 880, 1925 1000, 1925 1160 C 1925 1440, 1895 1620, 1845 1780" },
    { id: "paternal_eaton", name: "Derry NH / Paternal Eaton (Civil War)", color: "#6b3f7d", width: 9, kind: "main",
      d: "M 1845 1780 C 1845 1940, 1780 2070, 1720 2200 C 1650 2350, 1560 2500, 1410 2640" },
    { id: "joseph_eaton", name: "Londonderry NH / Joseph Eaton (Open pre-1795)", color: "#6b3f7d", width: 4.5, kind: "open",
      d: "M 1715 1860 C 1715 2000, 1718 2100, 1720 2200" },

    // CLIFTON EATON COMBINED LINE -> CLIF & RUTH -> THE EATON SISTERS
    { id: "clif_final", name: "Clif 'Wink' Eaton", color: "#8f5414", width: 13.5, kind: "main",
      d: "M 1410 2640 C 1450 2725, 1495 2785, 1540 2845" },
    { id: "eaton_sisters", name: "The Eaton Sisters", color: "#8f5414", width: 14.5, kind: "main",
      d: "M 1540 2845 C 1540 2910, 1540 2970, 1540 3030" },

    // RUTH MCDONALD ADOPTIVE LINE + OPEN ADOPTION BRANCH
    { id: "ruth_adoptive", name: "Ruth McDonald Adoptive (Scotland · London · Cornwall · Co. Down)", color: "#2b6e49", width: 8.5, kind: "main",
      d: "M 2080 1575 C 2080 1850, 2060 2120, 2030 2340 C 1990 2560, 1930 2700, 1860 2765 C 1760 2825, 1640 2845, 1540 2845" },
    { id: "ruth_bio_open", name: "Ruth's Uncharted 1927 Biological Line", color: "#b87d1e", width: 4.5, kind: "open",
      d: "M 2180 2560 C 2120 2655, 1990 2725, 1860 2765" },

    // SIDE-FORKS (Famous Relatives & Historical Interludes)
    { id: "fork_dickinson", name: "Cousin Branch: Emily Dickinson", color: "#9c6814", width: 4.5, kind: "fork",
      d: "M 680 260 C 520 340, 380 500, 330 740" },
    { id: "fork_prescott",  name: "Cousin Branch: Col. William Prescott", color: "#a63a2b", width: 4.5, kind: "fork",
      d: "M 860 960 C 660 1010, 470 1070, 340 1160" },
    { id: "fork_lydia",     name: "Relative Branch: Sister Lydia Longley", color: "#a63a2b", width: 4.5, kind: "fork",
      d: "M 870 1260 C 680 1310, 490 1360, 350 1415" },
    { id: "fork_pugwash",   name: "Cousin Branch: Cyrus S. Eaton & Pugwash", color: "#9c6218", width: 4.5, kind: "fork",
      d: "M 1040 1850 C 780 1900, 540 1960, 360 2060" },
    { id: "fork_arnold",    name: "Cousin Branch: Benedict Arnold", color: "#9e2431", width: 4.5, kind: "fork",
      d: "M 1240 680 C 1340 730, 1400 790, 1420 880" },
    { id: "fork_greene",    name: "Cousin Branch: Maj. Gen. Nathanael Greene", color: "#1f6f68", width: 4.5, kind: "fork",
      d: "M 1240 1140 C 1340 1190, 1400 1250, 1420 1340" },
    { id: "fork_susannah",  name: "Relative Branch: Susannah Sheldon & John Proctor", color: "#9e2431", width: 4.5, kind: "fork",
      d: "M 1925 1160 C 2060 1200, 2160 1250, 2220 1340" }
  ],

  // Clickable medallions plotted on the chart (standardized dates: lifespans for people, m. YYYY for couples, explicit tags for arrivals/events/hubs)
  nodes: [
    // OLD ENGLAND ORIGINS (1504–1636)
    { id: "n_gawkroger", x: 860,  y: 190,  r: 13, color: "#a63a2b", kind: "seed", year: "c. 1504–1570", label: "Richard Gawkroger", sub: "Sowerby, Yorkshire · Oldest Ancestor", stopIdx: 4 },
    { id: "n_eaton_eng", x: 1030, y: 220,  r: 12, color: "#9c5a22", kind: "seed", year: "c. 1535–1571", label: "Thomas Eaton", sub: "Rowington, Warwickshire", stopIdx: 4 },
    { id: "n_somerset",  x: 1240, y: 240,  r: 12, color: "#1f6f68", kind: "seed", year: "Origins · 1543–1550", label: "Arnold & Greene", sub: "Ilchester & Dorset", stopIdx: 4 },
    { id: "n_white_eng", x: 680,  y: 260,  r: 13, color: "#b87d1e", kind: "seed", year: "m. 1585", label: "Robert White & Bridget Allgar", sub: "Shalford, Essex", stopIdx: 4 },
    { id: "n_ingersoll_eng", x: 1570, y: 280, r: 11, color: "#2c528c", kind: "seed", year: "1587–1644", label: "Richard Ingersoll", sub: "Edworth, Bedfordshire", stopIdx: 4 },
    { id: "n_dane_eng",   x: 1785, y: 310, r: 11, color: "#6b3f7d", kind: "seed", year: "Arr. c. 1636", label: "John & Francis Dane", sub: "Bishop's Stortford, Herts → MA", stopIdx: 4 },
    { id: "n_kimball",   x: 1110, y: 315,  r: 11, color: "#9c5a22", kind: "seed", year: "Arr. 1634", label: "Richard Kimball", sub: "Rattlesden, Suffolk · Elizabeth", stopIdx: 3 },
    { id: "n_london",    x: 1350, y: 320,  r: 11, color: "#1f6f68", kind: "seed", year: "bap. 1608/9", label: "Mary Maplet", sub: "City of London (Guildhall)", stopIdx: 4 },

    // GREAT MIGRATION (1629–1643)
    { id: "n_mayflower2", x: 1570, y: 590, r: 14, color: "#2c528c", kind: "milestone", year: "Arr. May 1629", label: "Richard Ingersoll", sub: "2nd Mayflower · Earliest Arrival", stopIdx: 3 },
    { id: "n_mackworth",  x: 1675, y: 630, r: 11, color: "#2c528c", kind: "milestone", year: "c. 1598–1658", label: "Arthur Mackworth", sub: "Falmouth / Mackworth Is., ME", stopIdx: 6 },
    { id: "n_elderwhite", x: 690,  y: 660, r: 14, color: "#b87d1e", kind: "milestone", year: "c. 1590–1683", label: "Elder John White", sub: "Hartford & The Charter Oak", stopIdx: 6 },
    { id: "n_ri_founders",x: 1240, y: 680, r: 14, color: "#1f6f68", kind: "milestone", year: "Founders · 1635–1643", label: "William Arnold & Surgeon Greene", sub: "Providence & Warwick (2× Ancestor)", stopIdx: 6 },
    { id: "n_prescott_sr",x: 860,  y: 690, r: 11, color: "#a63a2b", kind: "milestone", year: "c. 1604–1681", label: "John Prescott", sub: "Arr. 1640 · Lancaster, MA", stopIdx: 3 },
    { id: "n_sheldon_me", x: 1925, y: 690, r: 11, color: "#9c3f6b", kind: "seed", year: "ME → Salem · 1630–64", label: "Sheldon & Scadlock", sub: "Biddeford, Maine → Salem", stopIdx: 7 },
    { id: "n_johneaton",  x: 1030, y: 740, r: 11, color: "#9c5a22", kind: "milestone", year: "1590–1668", label: "John Eaton Sr.", sub: "Arr. 1639–40 · Salisbury & Haverhill", stopIdx: 3 },

    // COLONIAL BRAIDS, SALEM & FRONTIER WARS (1680–1756)
    { id: "n_jonas",      x: 860,  y: 960, r: 13, color: "#a63a2b", kind: "braid", year: "1648–1723", label: "Capt. Jonas Prescott", sub: "3× Direct Ancestor · Groton, MA", stopIdx: 9 },
    { id: "n_payzant_caen", x: 1475, y: 1130, r: 11, color: "#2b5d82", kind: "seed", year: "1632–1753 · Caen → Jersey", label: "Paisant & Noget", sub: "Caen, Normandy → Jersey", stopIdx: 8 },
    { id: "n_jabez",      x: 1240, y: 1140,r: 13, color: "#1f6f68", kind: "milestone", year: "m. 1698", label: "Jabez Greene Sr. & Mary Barton", sub: "Warwick, RI", stopIdx: 9 },
    { id: "n_dane",       x: 1785, y: 1160,r: 14, color: "#6b3f7d", kind: "milestone", year: "1615–1697", label: "Rev. Francis Dane", sub: "Andover Hero · Fought Witch Trials", stopIdx: 7 },
    { id: "n_ephraim",    x: 1925, y: 1160,r: 12, color: "#9c3f6b", kind: "milestone", year: "1670–1737", label: "Ephraim Sheldon Sr.", sub: "Salem Village", stopIdx: 7 },
    { id: "n_longley",    x: 870,  y: 1260,r: 14, color: "#a63a2b", kind: "milestone", year: "Raid · 1694", label: "Deacon John Longley", sub: "Groton Raid · Captive 4–5 yrs", stopIdx: 8 },
    { id: "n_deborah_e",  x: 970,  y: 1500,r: 12, color: "#b87d1e", kind: "confluence", year: "m. 1751", label: "David Eaton + Deborah White", sub: "Connecticut → Nova Scotia", stopIdx: 2 },
    { id: "n_ruth_origins", x: 2080, y: 1575, r: 12, color: "#2b6e49", kind: "seed", year: "Roots · 1775–1867", label: "Edinburgh, Cornwall & Co. Down", sub: "Thomson · Pooley · Stewart · Whigham", stopIdx: 13 },

    // REVOLUTION & NOVA SCOTIA HUB (1756–1880)
    { id: "n_lurvey",     x: 1570, y: 1670,r: 15, color: "#2c528c", kind: "war", year: "1739–1775", label: "Peter Lurvey", sub: "KIA 8 Aug 1775 · HMS Falcon", stopIdx: 9 },
    { id: "n_payzant",    x: 1310, y: 1730,r: 14, color: "#2b5d82", kind: "milestone", year: "Captivity · 1756", label: "Payzant Captivity", sub: "Covey's Is. → Quebec Birth", stopIdx: 8 },
    { id: "n_salem_merge",x: 1845, y: 1780,r: 12, color: "#6b3f7d", kind: "confluence", year: "m. c. 1810", label: "Dane + Sheldon Merge", sub: "Amos Sheldon m. Mary Phelps", stopIdx: 7 },
    { id: "n_ns_delta",   x: 1040, y: 1850,r: 18, color: "#a86b1e", kind: "delta", year: "Hub · 1760–1880", label: "Nova Scotia Hub", sub: "6 Lines Converge in Kings County", stopIdx: 2 },
    { id: "n_joseph",     x: 1715, y: 1860,r: 10, color: "#6b3f7d", kind: "open", year: "b. c. 1795", label: "Joseph Eaton ?", sub: "Londonderry NH · Open pre-1795", stopIdx: 1 },

    // CIVIL WAR, NEWBURYPORT & BROOKLINE (1848–1952)
    { id: "n_civilwar",   x: 1720, y: 2200,r: 16, color: "#6b3f7d", kind: "war", year: "1848–1923", label: "James Henry Eaton", sub: "Civil War Union Heavy Artillery", stopIdx: 11 },
    { id: "n_hoyt_brown", x: 1260, y: 2370,r: 14, color: "#a86b1e", kind: "confluence", year: "m. 1896", label: "Frank Hoyt & Fannie Brown", sub: "Newburyport Drugstore & Malcolm Hoyt Dr.", stopIdx: 12 },
    { id: "n_ruth_celtic",x: 2030, y: 2340,r: 13, color: "#2b6e49", kind: "milestone", year: "m. 1921", label: "McDonald & Stewart", sub: "Edinburgh · London · Cornwall · Co. Down", stopIdx: 13 },
    { id: "n_ruth_open",  x: 2180, y: 2560,r: 11, color: "#b87d1e", kind: "open", year: "Open · 1927", label: "Open Birth Record", sub: "Open via MA Form R-109", stopIdx: 13 },
    { id: "n_1925",       x: 1410, y: 2640,r: 13, color: "#8f5414", kind: "confluence", year: "m. 1925", label: "Clifton T. Eaton + Ruth Hoyt", sub: "Pink Chrysanthemum Wedding", stopIdx: 12 },
    { id: "n_wink_ruth",  x: 1540, y: 2845,r: 17, color: "#8f5414", kind: "confluence", year: "m. 1952", label: "Clif Eaton & Ruth McDonald", sub: "Brookline · Newburyport · West Falmouth", stopIdx: 0 },
    { id: "n_sisters",    x: 1540, y: 3030,r: 22, color: "#8f5414", kind: "home", year: "Starting Point", label: "The Eaton Sisters", sub: "Four Daughters of Clif & Ruth", stopIdx: 0 },

    // FAMOUS SIDE-FORK TERMINALS (Act II American History Descent)
    { id: "f_dickinson",  x: 330,  y: 740,  r: 15, color: "#9c6814", kind: "fork", year: "1830–1886", label: "Emily Dickinson", sub: "Eaton sisters' 8th Cousin 3× Removed", stopIdx: 10 },
    { id: "f_arnold",     x: 1420, y: 880,  r: 15, color: "#9e2431", kind: "fork", year: "1741–1801", label: "Benedict Arnold", sub: "Eaton sisters' 3rd Cousin 8× Removed", stopIdx: 9 },
    { id: "f_prescott",   x: 340,  y: 1160, r: 15, color: "#a63a2b", kind: "fork", year: "1726–1795", label: "Col. William Prescott", sub: "Eaton sisters' Triple Cousin · Bunker Hill", stopIdx: 9 },
    { id: "f_greene",     x: 1420, y: 1340, r: 15, color: "#1f6f68", kind: "fork", year: "1742–1786", label: "Maj. Gen. Nathanael Greene", sub: "Eaton sisters' 1st Cousin 7× Removed", stopIdx: 9 },
    { id: "f_susannah",   x: 2220, y: 1340, r: 15, color: "#9e2431", kind: "fork", year: "c. 1674–1697", label: "Susannah Sheldon", sub: "Eaton sisters' 8× Great-Grand-Aunt · Salem", stopIdx: 7 },
    { id: "f_lydia",      x: 350,  y: 1415, r: 15, color: "#a63a2b", kind: "fork", year: "1674–1758", label: "Sister Lydia Longley", sub: "Eaton sisters' 7× Great-Grand-Aunt · Nun", stopIdx: 8 },
    { id: "f_pugwash",    x: 360,  y: 2060, r: 16, color: "#9c6218", kind: "fork", year: "Pugwash · 1957 / 1995", label: "Cyrus S. Eaton & Pugwash", sub: "Eaton sisters' 4th Cousin 2× Removed", stopIdx: 15 }
  ],

  // Synced antique North Atlantic mini-map pin locations (1000x562 image space, verified against coastlines)
  geoPins: {
    capecod:    { x: 124, y: 352, label: "Brookline & West Falmouth" },
    derry:      { x: 108, y: 326, label: "Derry, NH & Newburyport" },
    gloucester: { x: 118, y: 332, label: "Gloucester, MA (1775)" },
    novascotia: { x: 246, y: 248, label: "Kings County, Nova Scotia" },
    quebec:     { x: 84,  y: 214, label: "Quebec City & Montreal" },
    salem:      { x: 113, y: 334, label: "Salem, Andover & Groton" },
    hartford:   { x: 82,  y: 355, label: "Hartford, RI & Falmouth, ME" },
    england:    { x: 866, y: 312, label: "Tudor & Stuart England" },
    atlantic:   { x: 500, y: 300, label: "500-Year Transatlantic Tree" },
    amherst:    { x: 96,  y: 344, label: "Hadley & Amherst, MA" },
    westpoint:  { x: 56,  y: 362, label: "Norwich, CT → West Point" },
    bunkerhill: { x: 113, y: 340, label: "Bunker Hill, Boston, MA" },
    warwick:    { x: 102, y: 364, label: "Warwick, RI → South" },
    pugwash:    { x: 262, y: 238, label: "Pugwash, Nova Scotia (1957)" }
  },

  // 17-STOP TWO-ACT GUIDED TOUR:
  // Part 1 (0..4): Going back in time from Clif & Ruth to the oldest ancestors (2015 -> 1504)
  // Overview (5): Full 500-year chart + pedigree math
  // Part 2 (6..15): Chronological tour forward through American History & Ruth's family (1630 -> 1995)
  // Finale (16): Back to Clif & Ruth + Free Explore
  stops: [
    // ========== PART 1: GOING BACK TO THE OLDEST ANCESTORS (2015 -> 1504) ==========
    {
      id: "home_start",
      phase: "Part 1 · Going Back ↑",
      dir: "start",
      num: "01",
      era: "Present ← 1927",
      title: "Start Here: The Eaton Sisters",
      subtitle: "Tracing Five Centuries Upward from Clif & Ruth’s Four Daughters",
      conf: "primary",
      camera: { x: 1640, y: 2875, zoom: 0.85 },
      focusNodes: ["n_sisters", "n_wink_ruth"],
      focusStreams: ["eaton_sisters", "clif_final", "ruth_adoptive", "ruth_bio_open"],
      geo: "capecod",
      story: [
        "We start at the base of the tree with <strong>the four Eaton sisters</strong> and their parents: <strong>Clif “Wink” Eaton</strong> (Clifton Hoyt Eaton, 1928–2015; Newburyport High baseball player, Coast Guard veteran, Yale ’51, President of Gillette’s Safety Razor Division & Group VP of Gillette North America) and <strong>Ruth Leslie McDonald</strong> (1927–1998; Mount Holyoke B.A., Yale M.A.).",
        "Every relationship in this chart is measured from the Eaton sisters. First, we’ll step back through five centuries to establish the oldest documented ancestors—then travel forward chronologically through the chapters of American history they lived through."
      ],
      historyLesson: {
        title: "Ruth’s Line & Her 1927 Adoption",
        text: "Ruth was adopted under age 2 by Brookline’s Frank McDonald & Mabel Stewart (whose families came from Edinburgh, East London, Cornwall, Prince Edward Island, and County Down). The dashed branch marks her biological parents—an open record any of the Eaton sisters can request under Massachusetts Form R-109."
      },
      plates: ["clif1977Portrait", "clif1945CoastGuard", "wedding1952", "census1930"]
    },
    {
      id: "up_mill_towns",
      phase: "Part 1 · Going Back ↑",
      dir: "up",
      num: "02",
      era: "1795 – 1925",
      title: "Derry, NH & Newburyport",
      subtitle: "Clif’s Paternal Eatons & Maternal Hoyts",
      conf: "primary",
      camera: { x: 1520, y: 2260, zoom: 0.78 },
      focusNodes: ["n_civilwar", "n_hoyt_brown", "n_1925", "n_joseph"],
      focusStreams: ["paternal_eaton", "ns_main", "hoyt", "joseph_eaton"],
      geo: "derry",
      story: [
        "Clif’s parents’ <strong>1925 wedding</strong> in Newburyport joined two distinct New England families.",
        "On his father’s side, the direct <em>Eaton</em> line runs through grandfather <strong>James Eugene Eaton</strong> and Civil War veteran <strong>James Henry Eaton</strong> (who married his own step-sister, Hannah Sheldon) back to <strong>Joseph Eaton</strong> (b. c. 1795, Londonderry, NH—currently the earliest proven paternal Eaton). On his mother’s side, Newburyport pharmacist <strong>Frank Hoyt</strong> married Nova Scotia-born <strong>Fannie Kate Brown</strong>."
      ],
      historyLesson: {
        title: "Key Record · The 1850 Londonderry Census",
        text: "The 1850 census catches three generations of Clif’s paternal Eatons in one household, while Frank & Fannie’s 1896 Newburyport marriage certificate connects straight back to Nova Scotia and colonial New England."
      },
      plates: ["census1850", "wedding1925", "frankHoyt1950"]
    },
    {
      id: "up_nova_scotia",
      phase: "Part 1 · Going Back ↑",
      dir: "up",
      num: "03",
      era: "1753 – 1880",
      title: "The Nova Scotia Hub: Kings County",
      subtitle: "Six Family Lines Within 15 Miles of Each Other",
      conf: "verified",
      camera: { x: 1120, y: 1740, zoom: 0.98 },
      focusNodes: ["n_ns_delta", "n_deborah_e", "n_payzant"],
      focusStreams: ["ns_main", "white", "eaton_ns", "ri", "payzant", "prescott"],
      geo: "novascotia",
      story: [
        "Tracing Fannie Kate Brown back across the Bay of Fundy leads to the main crossroads in this tree: <strong>Kings County, Nova Scotia</strong>.",
        "Between 1753 and 1761, six separate branches—<strong>Eaton</strong>, <strong>White</strong>, <strong>Greene</strong>, <strong>Arnold</strong>, <strong>Prescott/Longley</strong>, and French Huguenot <strong>Payzant</strong> (who first settled Lunenburg County in 1753 before joining the others after 1760)—converged within 15 miles of each other in Canning, Kingsport, Cornwallis, and Horton before their descendants moved back south to Massachusetts in the late 1800s."
      ],
      historyLesson: {
        title: "Both Grandmothers Were Kings County Browns",
        text: "Both of Clif’s grandmothers—Fannie Kate Brown (maternal) and Helen Sophronia Brown (paternal, via Horton Twp.)—came from Kings County, Nova Scotia Brown families."
      },
      plates: ["kellogg55", "nsEatons32"]
    },
    {
      id: "up_great_migration",
      phase: "Part 1 · Going Back ↑",
      dir: "up",
      num: "04",
      era: "1629 – 1643",
      title: "The First Arrivals in New England",
      subtitle: "Not the 1620 Mayflower—the 1629 Second Mayflower",
      conf: "verified",
      camera: { x: 1230, y: 580, zoom: 0.62 },
      focusNodes: ["n_kimball", "n_mayflower2", "n_mackworth", "n_elderwhite", "n_ri_founders", "n_prescott_sr", "n_johneaton"],
      focusStreams: ["white", "prescott", "eaton_ns", "kimball", "ri", "greene_b2", "hoyt", "mackworth"],
      geo: "hartford",
      story: [
        "Most of Clif’s colonial ancestors arrived in an 11-year window between <strong>1629 and 1640</strong> during the Puritan Great Migration.",
        "The earliest verified arrival is <strong>Richard Ingersoll</strong>, who landed at Salem on <strong>15 May 1629</strong> aboard a <em>second</em> ship named the <em>Mayflower</em>. He was followed by <strong>Arthur Mackworth</strong> (c. 1630, Casco Bay, Maine), <strong>Elder John White</strong> (1632, <em>Lyon</em>—whose first Cambridge homelot on Cow-Yard Row is where <strong>Harvard’s Widener Library</strong> now stands!), <strong>Richard Kimball</strong> (1634), <strong>Surgeon John Greene</strong> & <strong>William Arnold</strong> (June 1635), <strong>Samuel Gorton</strong> (1637), <strong>Sgt. John Hoyt</strong> & <strong>John Eaton Sr.</strong> (1639–40), and <strong>John Prescott</strong> (1640)."
      ],
      historyLesson: {
        title: "Repeated Ancestors on the Chart",
        text: "Because colonial New England towns were small, a few ancestors appear more than once: the Eaton sisters descend from Surgeon John Greene twice (through two of his sons) and from Capt. Jonas Prescott three separate times."
      },
      plates: ["monWidener", "monMackworth", "kellogg16", "arnold119"]
    },
    {
      id: "up_headwaters",
      phase: "Part 1 · Oldest Roots ★",
      dir: "summit",
      num: "05",
      era: "1504 – 1636",
      title: "Before America: Tudor & Stuart England",
      subtitle: "The Family’s Oldest Documented Ancestors (1504–1636)",
      conf: "verified",
      camera: { x: 1140, y: 290, zoom: 0.54 },
      focusNodes: ["n_gawkroger", "n_eaton_eng", "n_somerset", "n_white_eng", "n_ingersoll_eng", "n_dane_eng", "n_london"],
      focusStreams: ["white", "prescott", "eaton_ns", "kimball", "ri", "london", "hoyt", "dane"],
      geo: "england",
      story: [
        "At the top of the chart are the family’s oldest documented ancestors, living in England before any English colony existed in North America.",
        "They include <strong>Richard Gawkroger</strong> (b. c. <strong>1504–1508</strong>, Sowerby, West Yorkshire—oldest verified ancestor), <strong>Thomas Eaton & Isabel Baker</strong> (~1535, Rowington, Warwickshire, 10 miles from Stratford), <strong>Robert Greene</strong> of Dorset (1543), Somerset tailor <strong>Nicholas Arnold & Alice Gulley</strong> (~1550), Essex farmers <strong>Robert White & Bridget Allgar</strong> (m. 1585), and <strong>Mary Maplet</strong> (baptized 1608/9 at St. Lawrence Jewry in the City of London, right beside the Guildhall)."
      ],
      historyLesson: {
        title: "Why Records Stop Around 1538",
        text: "England only began requiring parish baptism, marriage, and burial registers in 1538. For ordinary farmers and tradespeople, tracing families to 1504–1550 is close to the hard documentary limit."
      },
      plates: []
    },

    // ========== OVERVIEW: FULL 500-YEAR VIEW ==========
    {
      id: "birdseye",
      phase: "Overview · Full Tree",
      dir: "overview",
      num: "06",
      era: "1504 – 2015",
      title: "The Full 500-Year Chart (And the Pedigree Math)",
      subtitle: "Zooming Out Before Walking Forward Through American History",
      conf: "verified",
      camera: { x: 1220, y: 1580, zoom: 0.30 },
      focusNodes: [],
      focusStreams: [],
      geo: "atlantic",
      story: [
        "Here is all 500 years in one view. Twelve generations back creates <strong>4,096 ancestor slots</strong> (2<sup>12</sup>), while the entire 1620–1640 Great Migration brought only ~20,000 English settlers to New England—which is why almost anyone with deep New England roots ends up sharing 1600s ancestors with a large share of early American history.",
        "Now hit <strong>Next</strong> to walk back <strong>forward in time</strong> from 1630 to 2015—stopping at each major chapter of American history: <strong>Colonial Foundings, Salem, Frontier Wars, Independence, the Civil War, World War II, and the Cold War</strong>."
      ],
      historyLesson: {
        title: "Part 2 · Chronological History Tour",
        text: "Next up: 1630s Hartford & Rhode Island → 1692 Salem → 1694 & 1756 Frontier Wars → 1775–83 Revolution → Emily Dickinson → Civil War → Newburyport & Ruth’s Brookline family → WWII Coast Guard → Gillette’s Trac II & the Pugwash Nobel Peace Prize."
      },
      plates: []
    },

    // ========== PART 2: AMERICAN HISTORY TOUR (1630 -> 2015) ==========
    {
      id: "hist_foundings",
      phase: "Part 2 · Colonial Foundings",
      dir: "down",
      num: "07",
      era: "1630 – 1643",
      title: "Colonial Foundings: Hartford, Rhode Island & Casco Bay",
      subtitle: "Early New England Towns & Religious Dissenters",
      conf: "verified",
      camera: { x: 1180, y: 660, zoom: 0.90 },
      focusNodes: ["n_elderwhite", "n_ri_founders", "n_mackworth", "n_prescott_sr", "n_johneaton"],
      focusStreams: ["white", "ri", "london", "mackworth", "prescott", "eaton_ns"],
      geo: "hartford",
      story: [
        "Early New England quickly split into rival colonies, and direct ancestors were among the earliest settlers of five towns across four colonial provinces.",
        "Before moving to Connecticut, <strong>Elder John White</strong> lived in Cambridge (1632–36) on Cow-Yard Row—the very ground where Harvard built Gore Hall and later <strong>Widener Library</strong>. In <strong>1636</strong> he walked with Rev. Thomas Hooker to settle <strong>Hartford</strong> (his name is carved on the <strong>Founders Monument</strong>, and his house stood next to the <strong>Charter Oak</strong>). That same year, <strong>William Arnold</strong> joined Roger Williams in <strong>Providence</strong>; <strong>Samuel Gorton</strong> & <strong>Surgeon John Greene</strong> settled <strong>Warwick</strong> (1643); and <strong>Arthur Mackworth</strong> built a frontier outpost on Casco Bay in <strong>Falmouth, Maine</strong> (c. 1630—distinct from Clif’s West Falmouth on Cape Cod)."
      ],
      historyLesson: {
        title: "American History · Early Self-Government",
        text: "Hooker’s Hartford settlers drafted the 1639 Fundamental Orders—often cited as America’s first written constitution—while Rhode Island became the first colony built around separation of church and state."
      },
      plates: ["monHartford", "monWidener", "monCharterOak", "monMackworth"]
    },
    {
      id: "hist_salem",
      phase: "Part 2 · Salem Witch Trials",
      dir: "fork",
      num: "08",
      era: "1692 → c. 1810",
      title: "The Salem Witch Trials: Both Sides of 1692",
      subtitle: "Rev. Francis Dane in Andover vs. Susannah Sheldon in Salem Village",
      conf: "verified",
      camera: { x: 1960, y: 1320, zoom: 0.66 },
      focusNodes: ["n_sheldon_me", "n_dane", "n_ephraim", "f_susannah", "n_salem_merge"],
      focusStreams: ["dane", "sheldon", "fork_susannah"],
      geo: "salem",
      story: [
        "In 1692, witchcraft accusations led to 20 executions in Massachusetts—and two branches of Clif’s tree ended up on opposite sides.",
        "In Andover, 77-year-old minister <strong>Rev. Francis Dane</strong> (the Eaton sisters’ 9× great-grandfather) publicly challenged the court’s use of ‘spectral evidence’ even while ~28 of his own relatives were accused (his daughter Abigail Faulkner was sentenced to hang, spared because she was pregnant). On the right branch, direct ancestor <strong>Ephraim Sheldon Sr.</strong>’s 18-year-old sister <strong>Susannah Sheldon</strong> (<strong>the Eaton sisters’ 8× great-grand-aunt</strong>) filed 24+ depositions as an accuser—including against <strong>John Proctor</strong> of <em>The Crucible</em> (the Eaton sisters’ probable 8× great-grand-uncle)—though neighbor Robert Moulton Jr. caught her in contradictions on 29 June 1692. Four generations later, the Dane and Sheldon lines married into each other."
      ],
      historyLesson: {
        title: "American History · What Fueled 1692",
        text: "Historians point to political instability after Massachusetts lost its charter plus frontier-war refugees flooding Essex County—Susannah’s family were impoverished Maine refugees whose brother Godfrey was killed in 1690 (a common historian theory, though not proven fact)."
      },
      plates: ["monSalem"]
    },
    {
      id: "hist_frontier_wars",
      phase: "Part 2 · Anglo-French Wars",
      dir: "fork",
      num: "09",
      era: "1689 – 1763",
      title: "Anglo-French Frontier Wars: Groton, Quebec & Acadia",
      subtitle: "King William’s War (1694) & Seven Years’ War (1756)",
      conf: "verified",
      camera: { x: 900, y: 1470, zoom: 0.56 },
      focusNodes: ["n_longley", "f_lydia", "n_payzant_caen", "n_payzant", "n_ns_delta"],
      focusStreams: ["prescott", "fork_lydia", "payzant", "ns_main"],
      geo: "quebec",
      story: [
        "Between 1689 and 1763, Britain and France fought four wars for North America. Along the frontier, French-allied raiders struck British settlements and marched captives north to New France for adoption or ransom.",
        "In the <strong>1694 Groton Raid</strong> (King William’s War), Abenaki raiders killed 12-year-old <strong>Deacon John Longley</strong>’s (the Eaton sisters’ 7× great-grandfather’s) parents and five siblings. Adopted into the Abenaki for 4–5 years, John grew so attached to Indigenous life that when he was ransomed around 1699 he refused to leave and reportedly had to be brought back to Groton by force—before eventually becoming the town’s deacon and legislator. Meanwhile, his captured sister <strong>Lydia Longley</strong> (<strong>the Eaton sisters’ 7× great-grand-aunt</strong>) converted in Montreal and became <strong>“The First American Nun.”</strong>",
        "Sixty-two years later during the <strong>Seven Years’ War (1756)</strong>, French Huguenot cloth merchant <strong>Louis Payzant</strong> (the Eaton sisters’ direct 6× great-grandfather, who had fled Caen, Normandy via Jersey to Lunenburg, Nova Scotia in 1753) was killed in a May 8 raid on his homestead on <strong>Covey’s Island</strong> in Mahone Bay. Raiders took his one-month-pregnant wife <strong>Marie Anne Noget</strong> and their four young children north as British prisoners of war to <strong>Quebec City</strong>. There, in captivity, Marie Anne gave birth to the Eaton sisters’ 5× great-grandmother <strong>Louise Catherine “Lisette” Payzant</strong> on <strong>26 December 1756</strong> (baptized the next day at Notre-Dame de Québec). After British troops captured Quebec in <strong>1759</strong>, Marie Anne and all five children were freed and returned to Nova Scotia in <strong>1760</strong>—an ordeal later recounted in Linda G. Layton’s <em>A Passion for Survival</em>."
      ],
      historyLesson: {
        title: "American History · Acadian Expulsion to 1775",
        text: "Britain’s 1755 expulsion of French Acadians opened Nova Scotia farmland to 8,000 ‘New England Planters’ (including the Eaton and White lines)—and Britain’s war debt from beating France in 1763 led directly to the colonial taxes behind the Revolution."
      },
      plates: ["kellogg55", "nsEatons32"]
    },
    {
      id: "hist_revolution",
      phase: "Part 2 · War of Independence",
      dir: "fork",
      num: "10",
      era: "1775 – 1783",
      title: "The War of Independence: Patriots, Generals & A Traitor",
      subtitle: "Gloucester Harbor, Bunker Hill, Yorktown & West Point",
      conf: "verified",
      camera: { x: 995, y: 1270, zoom: 0.50 },
      focusNodes: ["n_lurvey", "f_prescott", "f_greene", "f_arnold", "n_jonas", "n_jabez"],
      focusStreams: ["hoyt", "fork_prescott", "fork_greene", "fork_arnold", "ri", "prescott"],
      geo: "gloucester",
      story: [
        "The Eaton family tree intersects four distinct chapters of the <strong>American Revolution</strong>—one direct combat casualty and three famous commanders.",
        "On <strong>8 August 1775</strong>, direct ancestor <strong>Peter Lurvey</strong> (the Eaton sisters’ 5× great-grandfather) grabbed his musket when the British sloop <strong>HMS <em>Falcon</em></strong> attacked Gloucester Harbor and was killed helping repel the landing party (DAR <code>#A072444</code>). Branching off nearby are <strong>Col. William Prescott</strong> (<strong>the Eaton sisters’ triple cousin</strong>—1st cousin 8× removed three ways via Capt. Jonas Prescott, commander at <strong>Bunker Hill</strong>), <strong>Maj. Gen. Nathanael Greene</strong> (<strong>the Eaton sisters’ 1st cousin 7× removed</strong> via Warwick’s Jabez Greene Sr. & Mary Barton, Washington’s chief strategist in the South), and <strong>Benedict Arnold</strong> (<strong>the Eaton sisters’ 3rd cousin 8× removed</strong>—not a direct ancestor)."
      ],
      historyLesson: {
        title: "American History · 1775 to Yorktown",
        text: "Those four relatives cover the arc of the war: early coastal militia skirmishes in 1775, holding Bunker Hill against British regulars, Arnold’s 1780 defection, and Greene’s Southern Campaign wearing down Cornwallis before Yorktown."
      },
      plates: ["monPrescott", "monGreene", "arnold119"]
    },
    {
      id: "hist_dickinson",
      phase: "Part 2 · 19th-Century Literature",
      dir: "fork",
      num: "11",
      era: "1830 – 1886",
      title: "Antebellum New England & Emily Dickinson",
      subtitle: "Cousin Branch from 1585 Essex to Amherst, Massachusetts",
      conf: "verified",
      camera: { x: 520, y: 580, zoom: 0.94 },
      focusNodes: ["n_white_eng", "n_elderwhite", "f_dickinson"],
      focusStreams: ["white", "fork_dickinson"],
      geo: "amherst",
      story: [
        "Branching left from the family’s 1585 Essex ancestors (<strong>Robert White & Bridget Allgar</strong>) leads to poet <strong>Emily Dickinson</strong> (1830–1886).",
        "The Eaton line came down through their son <strong>Elder John White</strong> and eventually moved to Nova Scotia, while Emily descended through his sisters <strong>Anna White</strong> (Porter) and <strong>Mary White</strong> (Loomis)—making her <strong>the Eaton sisters’ 8th cousin 3× removed</strong>. Nice local detail: Amherst, where she spent her entire life, was originally part of Elder John White’s town of Hadley."
      ],
      historyLesson: {
        title: "American History · The Connecticut River Valley",
        text: "During the mid-1800s literary boom in Massachusetts, Dickinson wrote nearly 1,800 poems in quiet seclusion. Robert White & Bridget Allgar’s Connecticut Valley descendants also include Presidents U.S. Grant, Grover Cleveland, and Gerald Ford."
      },
      plates: ["monDickinson"]
    },
    {
      id: "hist_civil_war",
      phase: "Part 2 · American Civil War",
      dir: "down",
      num: "12",
      era: "1861 – 1865",
      title: "The Civil War: Union Heavy Artillery",
      subtitle: "James Henry Eaton of Londonderry & Derry, NH",
      conf: "primary",
      camera: { x: 1720, y: 2140, zoom: 1.05 },
      focusNodes: ["n_civilwar", "n_joseph"],
      focusStreams: ["paternal_eaton", "joseph_eaton"],
      geo: "derry",
      story: [
        "During the Civil War, Clif’s paternal great-grandfather <strong>James Henry Eaton</strong> (1848–1923, the Eaton sisters’ 2× great-grandfather) enlisted as a teenager in the <strong>Union Army’s New Hampshire Volunteer Heavy Artillery</strong>.",
        "After the war he returned to Derry and Londonderry, New Hampshire, married his step-sister <strong>Hannah Elizabeth Sheldon</strong> (joining the Eaton line with both the Dane and Sheldon Salem branches), and lived to 75—his Union service is recorded directly on his 1923 New Hampshire death certificate."
      ],
      historyLesson: {
        title: "American History · New England Heavy Artillery",
        text: "Heavy artillery regiments manned coastal defenses and the ring of forts around Washington, D.C. When Grant needed manpower during the brutal 1864 Virginia campaign, many New England ‘heavies’ were converted into frontline infantry."
      },
      plates: ["death1923", "census1850"]
    },
    {
      id: "hist_gilded_ww1",
      phase: "Part 2 · Gilded Age & WWI Era",
      dir: "down",
      num: "13",
      era: "1880 – 1925",
      title: "Return to Newburyport & The 1925 Wedding",
      subtitle: "Nova Scotia to ‘The Boston States’ — Frank Hoyt & Clif’s Parents",
      conf: "primary",
      camera: { x: 1340, y: 2490, zoom: 0.94 },
      focusNodes: ["n_hoyt_brown", "n_1925"],
      focusStreams: ["ns_main", "hoyt", "paternal_eaton"],
      geo: "derry",
      story: [
        "Between 1870 and 1920, booming Massachusetts factories and ports pulled tens of thousands of Nova Scotians south—bringing Clif’s Planter lines full circle back to New England.",
        "<strong>Fannie Kate Brown</strong> moved from Kings County, Nova Scotia to marry beloved Newburyport pharmacist <strong>Frank Hoyt</strong> in 1896 (remembered as <em>“the man with a heart for the poor”</em>; their son <strong>Malcolm Hoyt</strong> gave his name to Malcolm Hoyt Drive). Clif’s parents—<strong>Clifton Theodore Eaton & Ruth Virginia Hoyt</strong>—grew up through WWI and married in November 1925 at 6 Park Street under an arch of pink chrysanthemums."
      ],
      historyLesson: {
        title: "American History · ‘The Boston States’",
        text: "So many Nova Scotians and Prince Edward Islanders moved south for work in this era that Maritimers nicknamed New England ‘the Boston States.’"
      },
      plates: ["wedding1925", "frankHoyt1950", "malcolm1955", "birth1902"]
    },
    {
      id: "hist_ruth_brookline",
      phase: "Part 2 · Ruth McDonald’s Family",
      dir: "down",
      num: "14",
      era: "1775 – 1930",
      title: "Brookline, Ireland, Scotland & Cornwall: McDonald & Stewart",
      subtitle: "Ruth Leslie McDonald’s Adoptive Heritage & Open 1927 Chapter",
      conf: "primary",
      camera: { x: 2050, y: 2150, zoom: 0.64 },
      focusNodes: ["n_ruth_origins", "n_ruth_celtic", "n_ruth_open"],
      focusStreams: ["ruth_adoptive", "ruth_bio_open"],
      geo: "capecod",
      story: [
        "On the right side of the chart runs the adoptive family that raised <strong>Ruth Leslie McDonald</strong> in Brookline, Massachusetts—two separate Atlantic migration stories uniting at <strong>Frank Lester McDonald & Mabel Moore Stewart’s</strong> 1921 wedding.",
        "<strong>Mabel Stewart’s</strong> parents both traced to neighboring Mourne foothill parishes in <strong>County Down, Northern Ireland</strong> (Clonduff 1847 & Drumgooland 1867); her father <strong>James Stewart</strong> arrived at age 17 in 1880, naturalized in Boston (1888), and built a Brookline real-estate business at <strong>155 Mason Terrace</strong>. <strong>Frank McDonald’s</strong> Prince Edward Island roots trace to a retired Scottish soldier, <strong>Martha Pooley</strong> (baptized 1829 in <strong>Launceston, Cornwall</strong>), and <strong>David John Thomson</strong> (baptized 1790 in <strong>Stepney, East London</strong> to parents married in Currie/Edinburgh in 1775!)."
      ],
      historyLesson: {
        title: "The 1930 Brookline Census & Open 1927 Record",
        text: "The April 1930 census shows 2-year-old Ruth living with Frank & Mabel McDonald at 155 Mason Terrace, Brookline (adopted under age 2). Under M.G.L. c. 46, § 2C, any of the Eaton sisters can request Ruth’s original 1927 birth certificate via Massachusetts Form R-109."
      },
      plates: ["nat1888", "marriage1921", "census1930", "frankMcDonald1968"]
    },
    {
      id: "hist_ww2",
      phase: "Part 2 · World War II",
      dir: "down",
      num: "15",
      era: "1941 – 1945",
      title: "World War II: ‘Call to the Colors’ & Class of ’45",
      subtitle: "17-Year-Old Clif Eaton Enlists in the U.S. Coast Guard",
      conf: "primary",
      camera: { x: 1480, y: 2770, zoom: 0.98 },
      focusNodes: ["n_wink_ruth", "n_1925"],
      focusStreams: ["clif_final", "ns_main"],
      geo: "derry",
      story: [
        "In spring 1945, 17-year-old <strong>Clif “Wink” Eaton</strong> batted <strong>.438</strong> for Newburyport High’s championship baseball team, filed game stories for the <em>Daily News</em>, and was voted <em>“Has Done Most for School”</em> (Boys) in the Class of ’45 senior superlatives (<em>Newburyport Daily News</em>, 19 June 1945, p. 1).",
        "Weeks after graduating in June 1945, he swore into the <strong>U.S. Coast Guard</strong> at 29 India Street, Boston—appearing in the newspaper portrait below days before Hiroshima and two weeks before V-J Day (<em>“duty which will eventually bring the invading forces to the doorsteps of Tokio”</em>), before heading to Yale."
      ],
      historyLesson: {
        title: "American History · The GI Bill & Postwar Colleges",
        text: "Returning WWII veterans flooded universities under the GI Bill, reshaping American higher education and business. Clif graduated from Yale in 1951—where he met Mount Holyoke alumna and Yale M.A. student Ruth McDonald."
      },
      plates: ["clif1945ClassDay", "clif1945CoastGuard", "baseball1945", "grad1945"]
    },
    {
      id: "hist_cold_war",
      phase: "Part 2 · Cold War & Modern Era",
      dir: "fork",
      num: "16",
      era: "1955 – 1995",
      title: "The Cold War: Gillette’s Trac II & The Pugwash Nobel Peace Prize",
      subtitle: "Postwar Corporate R&D Meets Cousin Cyrus Eaton’s Nuclear Diplomacy",
      conf: "verified",
      camera: { x: 640, y: 1960, zoom: 0.88 },
      focusNodes: ["n_ns_delta", "f_pugwash"],
      focusStreams: ["ns_main", "fork_pugwash"],
      geo: "pugwash",
      story: [
        "In postwar Boston, Clif joined Gillette straight out of Yale, attended Harvard Business School, and rose to <strong>President of Gillette’s Safety Razor Division</strong> (Feb. 1970) and <strong>Group VP of Gillette North America</strong>. During the $12M launch of the twin-blade <strong>Trac II</strong>, Germany’s <em>Der Spiegel</em> (1971) quoted him directly: <em>“We spend a lot of money on research and on developing things that the buyer doesn’t even suspect he needs.”</em> (Meanwhile, uncle <strong>Malcolm Hoyt</strong> helped develop Newburyport’s industrial park.)",
        "On the Nova Scotia cousin branch, financier <strong>Cyrus S. Eaton</strong> (1883–1979, <strong>the Eaton sisters’ 4th cousin 2× removed</strong> via David Eaton) read the 1955 <strong>Russell–Einstein Manifesto</strong> and hosted the <strong>1957 Pugwash Conferences</strong>—bringing Western and Soviet scientists together to prevent nuclear war, later winning the <strong>1995 Nobel Peace Prize</strong>."
      ],
      historyLesson: {
        title: "American History · Scientists & Nuclear Risk (1957)",
        text: "Pugwash pioneered unofficial ‘track-two’ diplomacy among physicists at the height of the Cold War, helping lay the groundwork for the Partial Test Ban and Non-Proliferation Treaties."
      },
      plates: ["monPugwash", "clif1977Portrait", "clif1971Spiegel", "clif1970Jun"]
    },

    // ========== FINALE: BACK HOME + FREE EXPLORE ==========
    {
      id: "home_finale",
      phase: "Finale · Free Explore",
      dir: "home",
      num: "17",
      era: "1504 – Present",
      title: "Back Home: The Eaton Sisters — Explore Any Branch",
      subtitle: "Drag, Zoom, Click Any Medallion, or Open All 32 Primary Plates",
      conf: "primary",
      camera: { x: 1640, y: 2875, zoom: 0.85 },
      focusNodes: ["n_sisters", "n_wink_ruth"],
      focusStreams: ["eaton_sisters", "clif_final", "ruth_adoptive", "ruth_bio_open"],
      geo: "capecod",
      story: [
        "From 1504 Yorkshire to Hartford, Salem, Gloucester Harbor, Bunker Hill, Union heavy artillery, WWII Coast Guard service, Gillette’s Trac II, and the Pugwash Conferences—that’s the documented story leading down through <strong>Clif & Ruth</strong> to <strong>the Eaton sisters</strong>.",
        "From here you can drag and zoom anywhere on the chart, click any medallion for its quick bio, or open <strong>Vault &amp; 32 Plates</strong> to inspect every original clipping, portrait, census, monument photo, and colonial book page."
      ],
      historyLesson: {
        title: "The One Open Chapter · Ruth’s 1927 Origin",
        text: "Under Massachusetts law (M.G.L. c. 46, § 2C), any of the Eaton sisters—as adult children of a deceased MA-born adoptee—can request Ruth’s original pre-adoption 1927 birth certificate via Form R-109."
      },
      plates: ["clif2016Obit", "wedding1952", "frankMcDonald1968", "nat1888"]
    }
  ],

  // Dedicated person/waypoint spotlight cards shown immediately whenever you click ANY medallion on the map
  // All relationships consistently measured from the Eaton sisters (Clif & Ruth's daughters)!
  nodeDetails: {
    n_gawkroger:     { relation: "The Eaton sisters' 12× great-grandfather (three times)", conf: "verified", text: "Born c. 1504–1508 (bur. 18 Oct 1570) in Sowerby, West Yorkshire—the family's earliest documented ancestor anywhere. Great-granddaughter Mary Gawkroger married John Prescott at Halifax Parish Church in 1629." },
    n_eaton_eng:     { relation: "The Eaton sisters' 11× great-grandparents", conf: "verified", text: "Thomas Eaton (c. 1535–1571) & Isabel Baker of Rowington, Warwickshire—just 10 miles from Shakespeare's Stratford. Grandparents of 1639–40 immigrant John Eaton Sr." },
    n_somerset:      { relation: "The Eaton sisters' 11×+ great-grandparents", conf: "verified", text: "Ilchester tailor Nicholas Arnold & Alice Gulley (parents of Providence pioneer William Arnold) and Robert Greene of Bowridge Hill, Dorset (1543 Henry VIII Subsidy Roll)." },
    n_white_eng:     { relation: "The Eaton sisters' 10× great-grandparents", conf: "verified", text: "Married 24 June 1585 in Shalford, Essex. Parents of Hartford pioneer Elder John White—and gateway ancestors shared with poet Emily Dickinson and Presidents U.S. Grant, Grover Cleveland & Gerald Ford." },
    n_ingersoll_eng: { relation: "The Eaton sisters' 10× great-grandfather", conf: "verified", text: "Baptized 10 March 1587 in Edworth, Bedfordshire (d. July 1644, Salem); daughter Joanna baptized 1624/5 in Sutton before the family sailed to Salem in May 1629." },
    n_london:        { relation: "The Eaton sisters' 9× great-grandmother", conf: "verified", text: "Baptized 12 March 1608/9 at St. Lawrence Jewry in the City of London—right beside the Guildhall! Married Warwick pioneer Samuel Gorton in 1628." },
    n_kimball:       { relation: "The Eaton sisters' 9× great-grandparents", conf: "verified", text: "Richard Kimball (c. 1595–1675) & Ursula Scott of Rattlesden, Suffolk sailed April 1634 aboard the Elizabeth from Ipswich, England to Watertown and Ipswich, MA—ancestors of Nova Scotia Planter David Eaton via Rachel Kimball." },
    n_mayflower2:    { relation: "The Eaton sisters' 10× great-grandfather", conf: "verified", text: "The family's earliest verified American arrival! Landed at Salem on 15 May 1629 aboard the second ship named the Mayflower (Higginson Fleet)—just nine years after the 1620 Pilgrims." },
    n_mackworth:     { relation: "The Eaton sisters' 9× great-grandfather", conf: "verified", plates: ["monMackworth"], text: "First English resident on the east bank of the Presumpscot River in Casco Bay (c. 1630–35)—what became Falmouth, Maine (a frontier trading outpost, distinct from Cape Cod's West Falmouth). Mackworth Island still bears his name." },
    n_elderwhite:    { relation: "The Eaton sisters' 9× great-grandfather", conf: "verified", plates: ["monHartford", "monWidener", "monCharterOak"], text: "Elder John White (c. 1590–1683) sailed on the Lyon (Sep 1632). His first Cambridge homelot on Cow-Yard Row (1632–36) is where Harvard built Gore Hall and later Widener Library! In June 1636 he joined Rev. Thomas Hooker to settle Hartford—his name is carved on the Founders Monument and his house stood next to the Charter Oak." },
    n_ri_founders:   { relation: "The Eaton sisters' 9× & 10× great-grandfathers", conf: "verified", text: "William Arnold (1587–1675, Providence, 1636—alongside Roger Williams!) and Surgeon John Greene (Warwick, 1643) arrived three weeks apart in June 1635. The Eaton sisters descend twice from Surgeon John Greene via sons James and Thomas." },
    n_prescott_sr:   { relation: "The Eaton sisters' 9× great-grandfather (three times)", conf: "verified", text: "John Prescott (c. 1604–1681), blacksmith from Yorkshire/Lancashire who settled Lancaster, MA in the 1640s with wife Mary Gawkroger; father of triple-ancestor Capt. Jonas Prescott." },
    n_sheldon_me:    { relation: "The Eaton sisters' 9× & 10× great-grandparents", conf: "verified", text: "Early Maine settler William Scadlock (arr. c. 1630–1633, Biddeford/Cape Porpoise, ME), whose daughter Rebecca Scarlett Scadlock married William Sheldon (1622–1691)—parents of Ephraim Sheldon Sr. and Salem accuser Susannah Sheldon." },
    n_dane_eng:      { relation: "The Eaton sisters' 9× & 10× great-grandfathers", conf: "verified", text: "Hertfordshire tailor John Dane (Berkhamsted & Bishop's Stortford, author of a surviving Puritan memoir) and his son Rev. Francis Dane (baptized 20 Nov 1615, Bishop's Stortford; King's College, Cambridge), who emigrated to Roxbury & Ipswich, MA around 1636." },
    n_johneaton:     { relation: "The Eaton sisters' 9× great-grandfather", conf: "verified", text: "Baptized 26 Dec 1590 in Hatton, Warwickshire (d. 29 Oct 1668, Haverhill); settled Salisbury & Haverhill, MA (1639–40) and founded the lineage leading to Nova Scotia Planter David Eaton." },
    n_jonas:         { relation: "The Eaton sisters' triple ancestor (8× GGF three times)", conf: "verified", text: "The Eaton sisters descend from Capt. Jonas Prescott (1648–1723) THREE separate times at the same depth—once via daughter Sarah Prescott (m. Deacon John Longley) and twice via daughter Mary Loker Prescott (m. Benjamin Farnsworth)!" },
    n_payzant_caen:  { relation: "The Eaton sisters' 6×–8× great-grandparents (Normandy)", conf: "circumstantial", text: "Caen, Normandy Huguenot cloth merchants Samuel Paisant (b. c. 1632) & Judith Des Prés → Antoine Paisant (b. 1660) & Suzanne Lecocq (married 3 June 1685, four months before Louis XIV revoked the Edict of Nantes) → Louis Payzant, who fled France to St. Helier, Jersey and married Condé-sur-Noireau-born Marie Anne Noget (Jan. 1739/40) before sailing to Nova Scotia in June 1753. (Normandy generations above Louis come from published French Huguenot/Payzant research; not yet inspected directly in raw Calvados scans.)" },
    n_jabez:         { relation: "The Eaton sisters' 7× great-grandparents", conf: "verified", text: "Jabez Greene Sr. (1673–1741) & Mary Barton (1678–1713, granddaughter of Samuel Gorton) married 17 March 1697/98 in Warwick, RI—the literal paternal grandparents of Revolutionary War hero Maj. Gen. Nathanael Greene." },
    n_dane:          { relation: "The Eaton sisters' 9× great-grandfather", conf: "verified", text: "Andover's 77-year-old senior minister (1615–1697) who courageously rejected 'spectral evidence' in 1692 and petitioned to stop the Salem Witch Trials even while ~28 of his own family were accused." },
    n_ephraim:       { relation: "The Eaton sisters' 8× great-grandfather", conf: "verified", text: "Ephraim Sheldon Sr. (1670–1737), Maine war refugee who moved with his family to Salem Village; older brother of core Salem accuser Susannah Sheldon." },
    n_longley:       { relation: "The Eaton sisters' 7× great-grandfather", conf: "verified", text: "Deacon John Longley (c. 1682–1750), captured at age 12 in the 27 July 1694 Abenaki raid on Groton (which killed his parents and five siblings). After 4–5 years as an adopted Abenaki youth, he had grown so attached to Abenaki life that when ransomed around 1699 he was unwilling to leave and had to be brought back to Groton by force—later settling down to become Groton's town clerk, legislator, and church deacon." },
    n_deborah_e:     { relation: "The Eaton sisters' 5× great-grandparents", conf: "verified", text: "David Eaton (1729–1803) & Deborah White (1732–1790) married in Tolland, CT (10 Oct 1751) and sailed north to Cornwallis, Nova Scotia in 1761 as New England Planters." },
    n_payzant:       { relation: "The Eaton sisters' direct 6× great-grandparents", conf: "verified", text: "Caen, Normandy Huguenot cloth merchant Louis Payzant & Marie Anne Noget fled France via Jersey to Lunenburg, Nova Scotia (1753). Killed 8 May 1756 on Covey's Island, Mahone Bay; one-month-pregnant Marie Anne and their four children were taken as British POWs to Quebec City, where daughter Lisette Payzant was born 26 Dec 1756 (baptized next day at Notre-Dame de Québec). Freed after the 1759 Fall of Quebec, they returned to Nova Scotia in 1760 (subject of Linda G. Layton's A Passion for Survival). Line: Lisette Payzant → Martha Jess → Sarah Alice Weaver → Benjamin Brown → Fannie Kate Brown → Ruth Hoyt → Clif Eaton → the Eaton sisters." },
    n_ruth_origins:  { relation: "Ruth's earliest documented adoptive roots", conf: "primary", text: "Ruth Leslie McDonald's adoptive family traces across the British Isles: James Thomson & Hellen Bell (m. 22 Oct 1775, Currie/Edinburgh → son David John Thomson b. 1790 Stepney, East London), Thomas & Mary Pooley (1829, Launceston, Cornwall), and John Stewart, Henry Moore & James Stanfield (1847 & 1867 marriages in Clonduff and Drumgooland, County Down, Northern Ireland)." },
    n_lurvey:        { relation: "The Eaton sisters' 5× great-grandfather", conf: "verified", text: "Dogtown farmer & Revolutionary War patriot (1739–1775, DAR #A072444). Grabbed his musket on 8 August 1775 when British sloop HMS Falcon attacked Gloucester Harbor and was killed helping capture 35 British sailors." },
    n_salem_merge:   { relation: "The Eaton sisters' 4× great-grandparents", conf: "verified", text: "Four generations after 1692, Amos Sheldon (b. 1785, Ephraim's descendant) married Mary Phelps (b. 1786, Rev. Francis Dane's descendant) around 1810—uniting the accuser's family and the anti-trial minister's family!" },
    n_ns_delta:      { relation: "Six-Family Hub (Kings County, Nova Scotia)", conf: "verified", text: "Between 1753 and 1761, six separate ancestral lines (Eaton, White, Greene, Arnold, Prescott/Longley & Payzant—the latter arriving first in Lunenburg County in 1753 before joining Kings County after 1760) converged within 15 miles of each other in Nova Scotia's Annapolis Valley." },
    n_joseph:        { relation: "The Eaton sisters' 4× great-grandparents", conf: "open", text: "Joseph Eaton (b. c. 1795 NH) & Abigail Chase in Londonderry, NH. Solidly proven back to 1795 via the 1850 Census & 1923 death certificate; Joseph's parents remain an open brick wall." },
    n_civilwar:      { relation: "The Eaton sisters' 2× great-grandfather", conf: "primary", text: "James Henry Eaton (1848–1923, Clif's paternal great-grandfather) enlisted as a teenager in the Union Army's New Hampshire Volunteer Heavy Artillery during the Civil War, later returning to Derry, NH and marrying his step-sister Hannah Elizabeth Sheldon." },
    n_hoyt_brown:    { relation: "The Eaton sisters' great-grandparents", conf: "primary", text: "Newburyport pharmacist Frank Hoyt ('the man with a heart for the poor') married Nova Scotia-born Fannie Kate Brown in 1896. Their son Malcolm Keith Hoyt gave his name to Newburyport's Malcolm Hoyt Drive." },
    n_ruth_celtic:   { relation: "Ruth's Adoptive Heritage", conf: "primary", plates: ["nat1888", "marriage1921", "census1930"], text: "Ruth Leslie McDonald's adoptive parents Frank Lester McDonald & Mabel Moore Stewart (m. 8 Oct 1921, Brookline) trace to Currie/Edinburgh (1775), Stepney East London (1790), Launceston Cornwall (1829), Prince Edward Island, and County Down, Northern Ireland (1847/1867)." },
    n_ruth_open:     { relation: "Open Chapter · 1927 Adoption", conf: "open", text: "Ruth was adopted under age 2 (shown age 2 at 155 Mason Terrace, Brookline in April 1930). Under M.G.L. c. 46, § 2C, any of the Eaton sisters can request Ruth's original pre-adoption 1927 birth certificate via Massachusetts Form R-109." },
    n_1925:          { relation: "The Eaton sisters' paternal grandparents", conf: "primary", text: "Clifton Theodore Eaton (1902–1962) & Ruth Virginia Hoyt (1901–1989), married 18 Nov 1925 at 6 Park Street, Newburyport 'under an arch of pink chrysanthemums and a lighted wedding bell of pink and white rose petals.'" },
    n_wink_ruth:     { relation: "The Eaton sisters' parents", conf: "primary", text: "Clif 'Wink' Eaton (Clifton Hoyt Eaton, 1928–2015; WWII Coast Guard, Yale '51, HBS, President of Gillette Safety Razor Division & Group VP of Gillette North America, Cooper Canada) & Ruth Leslie McDonald (1927–1998; Mount Holyoke B.A., Yale M.A.), married 29 March 1952 in Brookline." },
    n_sisters:       { relation: "Starting point of this tree", conf: "primary", text: "The four daughters of Clif 'Wink' Eaton (1928–2015) and Ruth Leslie McDonald (1927–1998). Every relationship and generation count across this five-century chart is measured upward from the Eaton sisters." },
    f_dickinson:     { relation: "The Eaton sisters' 8th cousin 3× removed", conf: "verified", plates: ["monDickinson"], text: "Poet Emily Dickinson (1830–1886) shares Robert White & Bridget Allgar (the Eaton sisters' 10× great-grandparents; Emily's 7× GGPs via Elder John White's sisters Anna Porter & Mary Loomis). Amherst was originally part of Elder John White's town of Hadley." },
    f_arnold:        { relation: "The Eaton sisters' 3rd cousin 8× removed (NOT direct!)", conf: "verified", plates: ["arnold119"], text: "Revolutionary general turned West Point traitor Benedict Arnold (1741–1801) descended from William Arnold's elder son (Gov. Benedict Arnold), whereas the Eaton line descends cleanly from loyal younger brother Deputy Gov. Stephen Arnold." },
    f_prescott:      { relation: "The Eaton sisters' triple cousin (1st cousin 8× removed, three ways)", conf: "verified", plates: ["monPrescott"], text: "Col. William Prescott (1726–1795) commanded the colonial redoubt at the Battle of Bunker Hill (17 June 1775)—'Don't fire until you see the whites of their eyes!' The Eaton sisters descend three separate times from his grandfather Capt. Jonas Prescott." },
    f_greene:        { relation: "The Eaton sisters' 1st cousin 7× removed", conf: "verified", plates: ["monGreene"], text: "Maj. Gen. Nathanael Greene (1742–1786) was George Washington's chief deputy and victor of the Southern Campaign. The Eaton sisters' 5× great-grandmother Susannah (Greene) Weaver was literally General Greene's first cousin!" },
    f_susannah:      { relation: "The Eaton sisters' 8× great-grand-aunt (sister of Ephraim Sheldon Sr.)", conf: "verified", plates: ["monSalem"], text: "18-year-old Susannah Sheldon (c. 1674–1697) filed 24+ Salem depositions in 1692 (including against the Eaton sisters' probable 8× great-grand-uncle John Proctor of The Crucible), though neighbor Robert Moulton Jr. caught her in contradictions on 29 June 1692." },
    f_lydia:         { relation: "The Eaton sisters' 7× great-grand-aunt (sister of Deacon John Longley)", conf: "verified", text: "Captured alongside her 12-year-old brother John (the Eaton sisters' 7× great-grandfather) in the 1694 Groton Raid, 20-year-old Lydia Longley (1674–1758) was ransomed in Montreal, converted to Catholicism, joined Congrégation de Notre-Dame as Sister Sainte-Madeleine, and became known as 'The First American Nun.'" },
    f_pugwash:       { relation: "The Eaton sisters' 4th cousin 2× removed", conf: "verified", plates: ["monPugwash"], text: "Financier & philanthropist Cyrus S. Eaton (1883–1979) descended from David Eaton (1729–1803, the Eaton sisters' 5× great-grandfather). Inspired by the 1955 Russell–Einstein Manifesto, he hosted the 1957 Pugwash Conferences in Pugwash, Nova Scotia bringing East & West scientists together to avert nuclear catastrophe—winner of the 1995 Nobel Peace Prize." }
  },

  // Complete Plain-English Audited Pedigree Table for the Vault Modal (consistently from the Eaton sisters' perspective)
  pedigree: [
    { ancestor: "Richard Gawkroger (c. 1504–1570)", place: "Sowerby, West Yorkshire, England", line: "Clif's Maternal (Brown / Prescott)", conf: "verified",
      proof: "Earliest documented ancestor anywhere; vetted in The American Genealogist (TAG 40:22–29) via Mary Gawkroger m. John Prescott (1629)." },
    { ancestor: "Thomas Eaton (c. 1535–1571) & Isabel Baker", place: "Rowington, Warwickshire, England", line: "Clif's Maternal (Nova Scotia Eaton)", conf: "verified",
      proof: "Established by Douglas Richardson (TAG Vol. 68, 1993) as grandparents of 1639–40 immigrant John Eaton Sr." },
    { ancestor: "Robert Greene of Bowridge Hill (1543)", place: "Gillingham, Dorset, England", line: "Clif's Maternal (Weaver / Greene)", conf: "verified",
      proof: "1543 Henry VIII Subsidy Roll; ancestor of 1635 immigrant Surgeon John Greene (double descent via sons James & Thomas)." },
    { ancestor: "Nicholas Arnold & Alice Gulley (c. 1550–1623)", place: "Ilchester & Northover, Somerset, England", line: "Clif's Maternal (Weaver / Arnold)", conf: "verified",
      proof: "NEHGR Vol. 69 & Ilchester parish register signed by son William Arnold's own hand (26 Jan 1622/3)." },
    { ancestor: "Robert White & Bridget Allgar (m. 1585)", place: "Shalford & Messing, Essex, England", line: "Clif's Maternal (Eaton / White)", conf: "verified",
      proof: "NEHGR Vol. 55 (1901) & Great Migration Begins; shared ancestors with poet Emily Dickinson." },
    { ancestor: "John Maplet & Mary Maplet (bap. 1608/9)", place: "St. Lawrence Jewry, City of London", line: "Clif's Maternal (Greene / Gorton)", conf: "verified",
      proof: "St. Lawrence Jewry parish register (beside the Guildhall); Mary married Warwick founder Samuel Gorton in 1628." },
    { ancestor: "Richard Ingersoll (1587–1644, arr. 15 May 1629)", place: "Bedfordshire → Salem, MA (2nd Mayflower)", line: "Clif's Maternal (Hoyt / Pettingill)", conf: "verified",
      proof: "Earliest verified American arrival! Sutton 1624/5 baptism of Joanna, 1644 Essex will, Mathew Pettingell 1714 will, Newbury VR." },
    { ancestor: "Arthur Mackworth (c. 1598–1658, arr. c. 1630)", place: "Falmouth / Mackworth Island, Maine", line: "Clif's Maternal (Hoyt / Lurvey / Wharfe)", conf: "verified",
      proof: "1666 York Deed, Jane Mackworth's 1676 will, and Gloucester VR p. 754 ('Arthar Wharff, s. Nathanaell and Anna, Mar. 5, 1693-4')." },
    { ancestor: "Elder John White (c. 1590–1683, arr. Sep 1632)", place: "Cambridge, MA → Hartford, CT & Hadley, MA", line: "Clif's Maternal (Eaton / White)", conf: "verified",
      proof: "Hartford Founders Monument; Kellogg's Memorials of Elder John White (1860, pp. 16, 55) & Nova Scotia Eatons (1885)." },
    { ancestor: "William Arnold & Surgeon John Greene (Jun 1635)", place: "Providence & Warwick, Rhode Island", line: "Clif's Maternal (Weaver / Greene / Arnold)", conf: "verified",
      proof: "Arnold Memorial (1935, p. 119), Greenes of RI (1903), Jabez Greene Jr. 1753 will, James Brown 1868 will." },
    { ancestor: "Rev. Francis Dane (1615–1697) & 8× Great-Grand-Aunt Susannah Sheldon", place: "Andover & Salem Village, MA (1692)", line: "Clif's Paternal (Hannah Sheldon / Phelps)", conf: "verified",
      proof: "Rev. Dane's 1697 will, Andover VR Vol. 1 ('Francis Phelps, bp. Jan. 17, 1720'), Salem Witchcraft Papers (incl. Robert Moulton Jr. 29 Jun 1692)." },
    { ancestor: "Deacon John Longley (c. 1682–1750) & Sister Lydia Longley", place: "Groton, MA → Montreal (1694 Raid)", line: "Clif's Maternal (Eaton / Farnsworth)", conf: "verified",
      proof: "Groton VR, Prescott Memorial (1870), Farnsworth Memorial (1897); triple descent from Capt. Jonas Prescott." },
    { ancestor: "Louis Payzant (c. 1698–1756) & Marie Anne Noget", place: "Caen, Normandy → Lunenburg, Nova Scotia → Quebec", line: "Clif's Maternal (Weaver / Jess / Payzant)", conf: "verified",
      proof: "27 Dec 1756 Notre-Dame de Québec baptismal transcript (ANQ CN301, S1/36, p. 91v), 1770/1778 Nova Scotia Probate." },
    { ancestor: "Peter Lurvey (1739–8 Aug 1775)", place: "Gloucester, MA (Battle vs. HMS Falcon)", line: "Clif's Maternal (Hoyt / Phipps / Lurvey)", conf: "verified",
      proof: "Gloucester VR, 19 Jul 1775 Rev. War muster roll (QGNX-B4FM), Babson's History of Gloucester (1860), DAR #A072444." },
    { ancestor: "William Dodge Sr. (1629), John Perkins Sr. (1631) & John Proctor", place: "Salem & Ipswich, MA (The Crucible)", line: "Clif's Paternal (Helen Brown / Burnham)", conf: "circumstantial",
      proof: "Colonial lines above 1770 are proven, but rest on the strong circumstantial 1770 Edgecomb, ME Joseph Burnham bridge." },
    { ancestor: "Joseph Eaton (b. c. 1795) & Abigail Chase", place: "Londonderry, New Hampshire", line: "Clif's Direct Paternal Eaton", conf: "open",
      proof: "Proven to 1795 via 1850 Londonderry Census & 1923 death cert; parents above 1795 remain an open brick wall." },
    { ancestor: "James Henry Eaton (1848–1923) & Hannah Elizabeth Sheldon", place: "Londonderry & Derry, NH (Civil War)", line: "Clif's Direct Paternal Eaton", conf: "primary",
      proof: "19 Oct 1858 Salem NH marriage (FLF6-WM2) proving step-sibling marriage; 1923 Derry, NH death cert (FSJ4-821); NH Vol. Heavy Artillery." },
    { ancestor: "Frank Hoyt (1875–1950) & Fannie Kate Brown (1878–1946)", place: "Kings County, Nova Scotia → Newburyport, MA", line: "Clif's Maternal (Hoyt / Brown)", conf: "primary",
      proof: "12 Mar 1896 Newburyport marriage, 1881 Canning, Nova Scotia census, 1950 Newburyport Daily News tribute & 1955 Malcolm Hoyt park article." },
    { ancestor: "Ruth Leslie (McDonald) Eaton (1927–1998)", place: "Brookline ← PEI, Cornwall, London, Co. Down", line: "Mother (Adoptive + Open Birth)", conf: "primary",
      proof: "1930 Brookline Census (age 2), 1921 marriage, 1888 naturalization, 1847/1867 Co. Down marriages, 1829 Cornwall & 1790 Stepney baptisms. Biological birth open via MA Form R-109." }
  ]
};
