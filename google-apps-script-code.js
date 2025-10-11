// Google Apps Script代码 - 部署为Web应用
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const url = data.url;
    const userAgent = data.userAgent || '';
    const referrer = data.referrer || '';
    
    // 获取北京时间
    const beijingTime = new Date().toLocaleString("zh-CN", {
      timeZone: "Asia/Shanghai",
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    // 打开Google表格（替换为你的表格ID）
    const spreadsheetId = '1sBYBUT2wvciYxDtK5Narink_Yd-nlr431X_IlUEy29M'; // 你的表格ID
    const sheet = SpreadsheetApp.openById(spreadsheetId).getActiveSheet();
    
    // 添加数据到表格
    sheet.appendRow([beijingTime, url, userAgent, referrer]);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({message: "Analytics endpoint is working"}))
    .setMimeType(ContentService.MimeType.JSON);
}