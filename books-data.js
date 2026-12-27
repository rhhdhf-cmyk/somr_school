// قاعدة بيانات مناهج التعليم المهني - المراحل الثلاث (الأول، الثاني، الثالث)
// تدعم روابط Google Drive و OneDrive

function extractDriveId(url = "") {
  const match = String(url).trim().match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : "";
}

function isOneDriveUrl(url = "") {
  const clean = String(url).trim().toLowerCase();
  return clean.includes("1drv.ms") || clean.includes("onedrive.live.com") || clean.includes("sharepoint.com");
}

function toDrivePreview(url = "") {
  const clean = String(url).trim();
  if (!clean || clean === "ضع_الرابط_هنا") return "";
  if (isOneDriveUrl(clean)) return clean;
  const id = extractDriveId(clean);
  return id ? `https://drive.google.com/file/d/${id}/preview` : clean;
}

function toDriveView(url = "") {
  const clean = String(url).trim();
  if (!clean || clean === "ضع_الرابط_هنا") return "#";
  if (isOneDriveUrl(clean)) return clean;
  const id = extractDriveId(clean);
  return id ? `https://drive.google.com/file/d/${id}/view` : clean;
}

function toDriveDownload(url = "") {
  const clean = String(url).trim();
  if (!clean || clean === "ضع_الرابط_هنا") return "#";
  if (isOneDriveUrl(clean)) {
    return clean.includes("?") ? `${clean}&download=1` : `${clean}?download=1`;
  }
  const id = extractDriveId(clean);
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : clean;
}

const booksData = [
  // ================= الأول مهني - قسم الأمن السيبراني =================
  { id: "1-cyb-01", title: "إسلامية", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1fjEFoKwMWmM3MCMMpYgrMKDlSAurBS9A/view?usp=drive_link" },
  { id: "1-cyb-02", title: "عربي", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1ZYa54xIVuwj2EgDNzEkLHshuw21To_rA/view?usp=drive_link" },
  { id: "1-cyb-03", title: "انكليزي", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1qYOAKTZ61ngEno59o0QT1-5nPyjf6dyX/view?usp=drive_link" },
  { id: "1-cyb-04", title: "رياضيات", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1fYWw5Ry-YBjpWxTKfDbtAtFapgUFzaYy/view?usp=drive_link" },
  { id: "1-cyb-05", title: "طبيعيات", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1ORfmiADrcCd66quoA0cEMCZ9ZCb3Rli8/view?usp=drive_link" },
  { id: "1-cyb-06", title: "تجميع الحاسوب", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1mz705biWKAJ-iT60PNwEHw5UGwJZb0iH/view?usp=drive_link" },
  { id: "1-cyb-07", title: "تطبيقات الحاسوب", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1WOmhq3uB23HZsnN94gLpoISQg8sb_hhW/view?usp=drive_link" },
  { id: "1-cyb-08", title: "مبادى الاتصالات والشبكات", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1Kb98Va5em45oM934GbVkHACXfmTVKDKN/view?usp=drive_link" },
  { id: "1-cyb-09", title: "المبادى الاساسية للحاسوب", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1zmrDBeO5cI670C3OBAa0woVXBFsw_dDw/view?usp=drive_link" },
  { id: "1-cyb-10", title: "كردي", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/17iaX3o0SxfOj2qvIy-Dl9RjIwQywl3n6/view?usp=drive_link" },
  { id: "1-cyb-11", title: "اساسيات الكهرباء والالكترونيك", stage: "اول مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1fCF7hhYtnZKiCHSBLCv-FrBYGFXMrkaL/view?usp=drive_link" },

  // ================= الأول مهني - قسم تجميع وصيانة الحاسوب =================
  { id: "1-cs-01", title: "إسلامية", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1fjEFoKwMWmM3MCMMpYgrMKDlSAurBS9A/view?usp=drive_link" },
  { id: "1-cs-02", title: "عربي", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1ZYa54xIVuwj2EgDNzEkLHshuw21To_rA/view?usp=drive_link" },
  { id: "1-cs-03", title: "انكليزي", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1qYOAKTZ61ngEno59o0QT1-5nPyjf6dyX/view?usp=drive_link" },
  { id: "1-cs-04", title: "رياضيات", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1fYWw5Ry-YBjpWxTKfDbtAtFapgUFzaYy/view?usp=drive_link" },
  { id: "1-cs-05", title: "طبيعيات", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1ORfmiADrcCd66quoA0cEMCZ9ZCb3Rli8/view?usp=drive_link" },
  { id: "1-cs-06", title: "تجميع الحاسوب", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1mz705biWKAJ-iT60PNwEHw5UGwJZb0iH/view?usp=drive_link" },
  { id: "1-cs-07", title: "تطبيقات الحاسوب", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1WOmhq3uB23HZsnN94gLpoISQg8sb_hhW/view?usp=drive_link" },
  { id: "1-cs-08", title: "مبادى الاتصالات والشبكات", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1Kb98Va5em45oM934GbVkHACXfmTVKDKN/view?usp=drive_link" },
  { id: "1-cs-09", title: "المبادى الاساسية للحاسوب", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1zmrDBeO5cI670C3OBAa0woVXBFsw_dDw/view?usp=drive_link" },
  { id: "1-cs-10", title: "كردي", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/17iaX3o0SxfOj2qvIy-Dl9RjIwQywl3n6/view?usp=drive_link" },
  { id: "1-cs-11", title: "اساسيات الكهرباء والالكترونيك", stage: "اول مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1fCF7hhYtnZKiCHSBLCv-FrBYGFXMrkaL/view?usp=drive_link" },

  // ================= الثاني مهني - قسم الأمن السيبراني =================
  { id: "2-cyb-01", title: "اسلامية", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1mQZrqbUjzyC1ZolJKMeN0ECx92oSzkzI/view?usp=drive_link" },
  { id: "2-cyb-02", title: "عربي", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1WlPKbcq84Ktm0zdLnJ3Pvum_bXMtB_cu/view?usp=drive_link" },
  { id: "2-cyb-03", title: "انكليزي", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1B05D5lCJRyeqJ8ptLpGGjKuNgOmzcj_a/view?usp=drive_link" },
  { id: "2-cyb-04", title: "رياضيات", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1vtgXXTWrKDoHEbLBtxSPdVnu8IR8VDX1/view?usp=drive_link" },
  { id: "2-cyb-05", title: "طبيعيات", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1GwpbplXP65FcHP-QoAuEMD-NRJkiv8IT/view?usp=drive_link" },
  { id: "2-cyb-06", title: "تطبيقات الحاسوب", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1ItREW5_tA1SQ4ozEElxJCMthn1Td39rh/view?usp=drive_link" },
  { id: "2-cyb-07", title: "الكردي", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1xpomD-F55MtD5Zm3itxym0GZVY9Zgtx_/view?usp=drive_link" },
  { id: "2-cyb-08", title: "امن الشبكات", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1_juVX6Lku1lbUwxofPsmSg9zbjLZHISX/view?usp=drive_link" },
  { id: "2-cyb-09", title: "حماية انظمة", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1zTpkdo3bWs31CLJmIgWi9ix3Mkc_NzWn/view?usp=drive_link" },
  { id: "2-cyb-10", title: "اساسيات الامن السيبراني", stage: "ثاني مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/12R6Dwc4NSswdVe-FFDDsUoOJXpHwztUp/view?usp=drive_link" },

  // ================= الثاني مهني - قسم تجميع وصيانة الحاسوب =================
  { id: "2-cs-01", title: "اسلامية", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1mQZrqbUjzyC1ZolJKMeN0ECx92oSzkzI/view?usp=drive_link" },
  { id: "2-cs-02", title: "عربي", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1WlPKbcq84Ktm0zdLnJ3Pvum_bXMtB_cu/view?usp=drive_link" },
  { id: "2-cs-03", title: "انكليزي", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1B05D5lCJRyeqJ8ptLpGGjKuNgOmzcj_a/view?usp=drive_link" },
  { id: "2-cs-04", title: "رياضيات", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1vtgXXTWrKDoHEbLBtxSPdVnu8IR8VDX1/view?usp=drive_link" },
  { id: "2-cs-05", title: "طبيعيات", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1GwpbplXP65FcHP-QoAuEMD-NRJkiv8IT/view?usp=drive_link" },
  { id: "2-cs-06", title: "تطبيقات الحاسوب", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1ItREW5_tA1SQ4ozEElxJCMthn1Td39rh/view?usp=drive_link" },
  { id: "2-cs-07", title: "الكردي", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1xpomD-F55MtD5Zm3itxym0GZVY9Zgtx_/view?usp=drive_link" },
  { id: "2-cs-08", title: "تصميم منطقي", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1g_kTFbJ9KT2M2HgKQ0nyBqbD8CnN6L7y/view?usp=drive_link" },
  { id: "2-cs-09", title: "شبكات الحاسوب", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1HVPQ69f0NLyONNbJomgGzvYDxPv-5FJJ/view?usp=drive_link" },
  { id: "2-cs-10", title: "صيانة الحاسوب", stage: "ثاني مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1gUj7olBrfMqMDVo4bNH9qToivcAGb-Ix/view?usp=drive_link" },

  // ================= الثالث مهني - قسم الأمن السيبراني =================
  { id: "3-cyb-01", title: "اسلامية", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1CebK3n4XUwC8Fh5jmFTM0vC6rVHuT7tn/view?usp=drive_link" },
  { id: "3-cyb-02", title: "عربي", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1v71FZBrLr7Q4nJqp6-Z4FN1dMTuTo982/view?usp=drive_link" },
  { id: "3-cyb-03", title: "انكليزي", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1D7i_BpS6E-3GtZOuqWwaWAtFgn3dLTUy/view?usp=drive_link" },
  { id: "3-cyb-04", title: "رياضيات", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1hx8nJvYPpAi3FBKp45e5bDa50y62t1cA/view?usp=drive_link" },
  { id: "3-cyb-05", title: "طبيعيات", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1cSus6tz_vi3AMtKhTWGSUR6Ep7rw56FQ/view?usp=drive_link" },
  { id: "3-cyb-06", title: "التحقيق الجنائي الرقمي", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/19dz23v2GXZtklKt4lCeP1m9Ea5vT3mRU/view?usp=drive_link" },
  { id: "3-cyb-07", title: "نظم التشفير", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1SBXCvTJo6bo6Y_j93PpEBhmnJoUVGX-p/view?usp=drive_link" },
  { id: "3-cyb-08", title: "الذكاء الاصطناعي", stage: "ثالث مهني", department: "الامن السيبراني", url: "https://drive.google.com/file/d/1I6RHwXK8URKatzfTrQt8mh-MBkR1lMSX/view?usp=drive_link" },

  // ================= الثالث مهني - قسم تجميع وصيانة الحاسوب =================
  { id: "3-cs-01", title: "اسلامية", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1CebK3n4XUwC8Fh5jmFTM0vC6rVHuT7tn/view?usp=drive_link" },
  { id: "3-cs-02", title: "عربي", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1v71FZBrLr7Q4nJqp6-Z4FN1dMTuTo982/view?usp=drive_link" },
  { id: "3-cs-03", title: "انكليزي", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1D7i_BpS6E-3GtZOuqWwaWAtFgn3dLTUy/view?usp=drive_link" },
  { id: "3-cs-04", title: "رياضيات", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1hx8nJvYPpAi3FBKp45e5bDa50y62t1cA/view?usp=drive_link" },
  { id: "3-cs-05", title: "طبيعيات", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1cSus6tz_vi3AMtKhTWGSUR6Ep7rw56FQ/view?usp=drive_link" },
  { id: "3-cs-06", title: "المعالجات الدقيقة", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1fqKNQp-6_w5wC2h4Z3o2YRTRuJcW-t0W/view?usp=drive_link" },
  { id: "3-cs-07", title: "صيانة الحاسوب", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1NknC8TQu22J9QNigK2Rh8o_Esjiy9em8/view?usp=drive_link" },
  { id: "3-cs-08", title: "مختبر وشبكات الانترنت", stage: "ثالث مهني", department: "تجميع وصيانة الحاسوب", url: "https://drive.google.com/file/d/1ZG0DILvgExYP90GBrUYDrBFIpURgBNQq/view?usp=drive_link" }
];