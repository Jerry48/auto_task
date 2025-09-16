const axios = require('axios');

const list = [
    '你的贴吧', // 贴吧名
];

const BDUSS = ''; // 配置你的 BDUSS

async function getTbs() {
  const tbsUrl = 'http://tieba.baidu.com/dc/common/tbs';

  try {
    const response = await axios.get(tbsUrl, { headers: {} });
    const data = response.data;

    console.log(data.tbs);

    return data.tbs;
  } catch (e) {
    return null;
  }
}

async function signTieba(tiebaName) {
  // 首先获取 tbs
  const tbs = await getTbs(); // 或者使用 await getTbsFromPage();
  if (!tbs) {
    console.log(`获取TBS失败，无法为贴吧 "${tiebaName}" 签到`);
    return;
  }

  const url = 'http://tieba.baidu.com/sign/add'; // 贴吧签到接口
  const headers = {
    'Cookie': `BDUSS=${BDUSS}`,
    'Content-Type': 'application/x-www-form-urlencoded',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', // 模拟浏览器
  };

  const formData = new FormData();
  formData.append('tbs', tbs);
  formData.append('kw', tiebaName);
  formData.append('ie', 'utf-8');

  try {
    const response = await axios.post(url, formData, { headers });
    if (response.data.data.errmsg === 'success') {
      console.log(`贴吧 "${tiebaName}" 签到成功！`);
    } else {
      console.log(`贴吧 "${tiebaName}" 签到失败，原因：${response.data.error}`);
    }
  } catch (error) {
    console.error('签到请求出错：', error.message);
  }
}

async function signAllTiebas() {
  //   const tiebaList = await getAllFollowedTiebas();
  for (const tieba of list) {
    await signTieba(tieba);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // 延迟1秒，避免请求过于频繁
  }
}

// 执行批量签到
signAllTiebas();
