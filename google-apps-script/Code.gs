/**
 * Google Apps Script for Rotary Story: First Batch Registration
 *
 * Receives POST requests from /rotarystory on the Rotary Bangalore Social site
 * and appends rows to either "Registrations" or "Inquiries" in the bound Google Sheet.
 */

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "Rotary Story Registration API" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var timestamp = new Date();

    if (data.submissionType === "inquiry") {
      var inquirySheet = getOrCreateSheet_(ss, "Inquiries", [
        "Submitted At (IST)",
        "Full Name",
        "Rotary Club",
        "Mobile Number (WhatsApp)",
        "Question / Details",
      ]);

      inquirySheet.appendRow([
        Utilities.formatDate(timestamp, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"),
        data.fullName || "",
        data.rotaryClub || "",
        data.whatsapp || "",
        data.question || "",
      ]);
    } else {
      var regSheet = getOrCreateSheet_(ss, "Registrations", [
        "Submitted At (IST)",
        "Full Name",
        "Rotary Club",
        "Mobile Number (WhatsApp)",
        "Email",
        "Transaction Reference (UTR)",
        "Paid Rs 6,000?",
        "Commitments Confirmed",
      ]);

      var commitmentsText = Array.isArray(data.commitments)
        ? data.commitments.join(" | ")
        : (data.commitments || "");

      regSheet.appendRow([
        Utilities.formatDate(timestamp, "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"),
        data.fullName || "",
        data.rotaryClub || "",
        data.whatsapp || "",
        data.email || "",
        data.paymentReference || "",
        data.paidStatus || "",
        commitmentsText,
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0B2340");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}
