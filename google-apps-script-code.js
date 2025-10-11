// Google Apps Script代码 - 部署为Web应用（按日期自动分表版本）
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
    
    // 获取今天的日期作为表格名称
    const today = new Date().toLocaleDateString("zh-CN", {
      timeZone: "Asia/Shanghai",
      year: 'numeric',
      month: '2-digit', 
      day: '2-digit'
    }).replace(/\//g, '-'); // 格式: 2025-10-11
    
    // 主表格ID（用于存放每日子表格的索引）
    const masterSpreadsheetId = '1sBYBUT2wvciYxDtK5Narink_Yd-nlr431X_IlUEy29M';
    
    // 获取或创建今日的数据表格
    const todaySheet = getTodaySheet(masterSpreadsheetId, today);
    
    // 添加数据到今日表格
    todaySheet.appendRow([beijingTime, url, userAgent, referrer]);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true, date: today}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getTodaySheet(masterSpreadsheetId, dateString) {
  const masterSpreadsheet = SpreadsheetApp.openById(masterSpreadsheetId);
  const sheetName = `访问记录_${dateString}`;
  
  // 检查今日表格是否已存在
  let todaySheet = masterSpreadsheet.getSheetByName(sheetName);
  
  if (!todaySheet) {
    // 创建新的日期表格
    todaySheet = masterSpreadsheet.insertSheet(sheetName);
    
    // 设置表头
    todaySheet.getRange(1, 1, 1, 4).setValues([
      ['时间', '页面URL', '用户代理', '来源页面']
    ]);
    
    // 设置表头样式
    const headerRange = todaySheet.getRange(1, 1, 1, 4);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('white');
    
    // 自动调整列宽
    todaySheet.autoResizeColumns(1, 4);
    
    // 冻结表头行
    todaySheet.setFrozenRows(1);
    
    console.log(`创建新的日期表格: ${sheetName}`);
  }
  
  return todaySheet;
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: "Analytics endpoint is working", 
      info: "Data will be stored in daily sheets"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

// 可选：清理旧数据的函数（手动运行）
function cleanOldSheets() {
  const masterSpreadsheetId = '1sBYBUT2wvciYxDtK5Narink_Yd-nlr431X_IlUEy29M';
  const masterSpreadsheet = SpreadsheetApp.openById(masterSpreadsheetId);
  const sheets = masterSpreadsheet.getSheets();
  
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - 90); // 保留90天的数据
  
  sheets.forEach(sheet => {
    const sheetName = sheet.getName();
    if (sheetName.startsWith('访问记录_')) {
      const dateStr = sheetName.replace('访问记录_', '');
      const sheetDate = new Date(dateStr);
      
      if (sheetDate < cutoffDate) {
        console.log(`删除过期表格: ${sheetName}`);
        masterSpreadsheet.deleteSheet(sheet);
      }
    }
  });
}