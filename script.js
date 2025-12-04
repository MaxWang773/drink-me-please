// 品牌数据数组
const brands = [
    // 奶茶类
    { name: "蜜雪冰城", type: "奶茶类" },
    { name: "喜茶", type: "奶茶类" },
    { name: "奈雪的茶", type: "奶茶类" },
    { name: "茶百道", type: "奶茶类" },
    { name: "一点点", type: "奶茶类" },
    { name: "古茗", type: "奶茶类" },
    { name: "CoCo都可", type: "奶茶类" },
    { name: "书亦烧仙草", type: "奶茶类" },
    
    // 快餐类
    { name: "华莱士", type: "快餐类" },
    { name: "肯德基", type: "快餐类" },
    { name: "麦当劳", type: "快餐类" },
    { name: "德克士", type: "快餐类" },
    { name: "汉堡王", type: "快餐类" },
    { name: "赛百味", type: "快餐类" },
    { name: "乡村基", type: "快餐类" },
    
    // 火锅类
    { name: "海底捞", type: "火锅类" },
    { name: "小龙坎", type: "火锅类" },
    { name: "大龙燚", type: "火锅类" },
    { name: "呷哺呷哺", type: "火锅类" },
    { name: "巴奴毛肚火锅", type: "火锅类" },
    { name: "谭鸭血", type: "火锅类" },
    
    // 咖啡类
    { name: "星巴克", type: "咖啡类" },
    { name: "瑞幸咖啡", type: "咖啡类" },
    { name: "Costa Coffee", type: "咖啡类" },
    { name: "库迪咖啡", type: "咖啡类" },
    { name: "Tims咖啡", type: "咖啡类" },
    
    // 披萨类
    { name: "必胜客", type: "披萨类" },
    { name: "达美乐", type: "披萨类" },
    { name: "棒约翰", type: "披萨类" },
    { name: "尊宝披萨", type: "披萨类" },
    
    // 麻辣烫类
    { name: "杨国福", type: "麻辣烫类" },
    { name: "张亮麻辣烫", type: "麻辣烫类" },
    { name: "觅姐汤可以喝的麻辣烫", type: "麻辣烫类" },
    
    // 烧烤类
    { name: "木屋烧烤", type: "烧烤类" },
    { name: "很久以前羊肉串", type: "烧烤类" },
    { name: "丰茂烤串", type: "烧烤类" },
    
    // 日韩料理类
    { name: "吉野家", type: "日韩料理类" },
    { name: "味千拉面", type: "日韩料理类" },
    { name: "争鲜寿司", type: "日韩料理类" },
    { name: "汉拿山", type: "日韩料理类" },
    
    // 中式快餐类
    { name: "真功夫", type: "中式快餐类" },
    { name: "永和大王", type: "中式快餐类" },
    { name: "老娘舅", type: "中式快餐类" },
    { name: "乡村基", type: "中式快餐类" },
    
    // 甜品烘焙类
    { name: "好利来", type: "甜品烘焙类" },
    { name: "元祖", type: "甜品烘焙类" },
    { name: "味多美", type: "甜品烘焙类" },
    { name: "85°C", type: "甜品烘焙类" }
];

// DOM 元素
const card = document.getElementById('card');
const singleDrawBtn = document.getElementById('singleDraw');
const resetBtn = document.getElementById('reset');
const goldBrandInput = document.getElementById('goldBrand');
const brandTypeSelect = document.getElementById('brandType');
const resultName = document.getElementById('resultName');
const resultType = document.getElementById('resultType');
const rarity = document.getElementById('rarity');
const historyList = document.getElementById('historyList');

// 历史记录数组
let history = [];

// 初始化页面
function init() {
    // 绑定事件
    singleDrawBtn.addEventListener('click', handleSingleDraw);
    resetBtn.addEventListener('click', handleReset);
    
    // 更新历史记录显示
    updateHistoryDisplay();
}

// 单抽处理函数
function handleSingleDraw() {
    // 获取用户指定的金色品牌和类型
    const goldBrand = goldBrandInput.value.trim();
    const brandType = brandTypeSelect.value;
    
    // 如果用户没有输入金色品牌，使用默认值
    const targetBrand = goldBrand || "蜜雪冰城";
    const targetType = brandType || "奶茶类";
    
    // 执行抽卡
    drawCard(targetBrand, targetType);
}

// 抽卡逻辑
function drawCard(targetBrand, targetType) {
    // 重置卡片状态
    resetCard();
    
    // 模拟抽卡动画延迟
    setTimeout(() => {
        // 计算概率
        const random = Math.random();
        let resultBrand, resultRarity;
        
        if (random < 0.1) {
            // 10% 金色：指定品牌
            resultBrand = { name: targetBrand, type: targetType };
            resultRarity = 'gold';
        } else if (random < 0.3) {
            // 20% 紫色：同类品牌
            const sameTypeBrands = brands.filter(brand => brand.type === targetType && brand.name !== targetBrand);
            if (sameTypeBrands.length > 0) {
                resultBrand = sameTypeBrands[Math.floor(Math.random() * sameTypeBrands.length)];
            } else {
                // 如果没有同类品牌，随机选择
                resultBrand = brands[Math.floor(Math.random() * brands.length)];
            }
            resultRarity = 'purple';
        } else {
            // 70% 蓝色：其他品牌
            const otherBrands = brands.filter(brand => brand.type !== targetType && brand.name !== targetBrand);
            if (otherBrands.length > 0) {
                resultBrand = otherBrands[Math.floor(Math.random() * otherBrands.length)];
            } else {
                // 如果没有其他品牌，随机选择
                resultBrand = brands[Math.floor(Math.random() * brands.length)];
            }
            resultRarity = 'blue';
        }
        
        // 显示抽卡结果
        showResult(resultBrand, resultRarity);
        
        // 添加到历史记录
        addToHistory(resultBrand, resultRarity);
    }, 1000);
}

// 重置卡片
function resetCard() {
    // 移除所有稀有度类
    card.classList.remove('flipped');
    const cardBack = card.querySelector('.card-back');
    cardBack.className = 'card-back';
    
    // 重置卡片内容
    resultName.textContent = '品牌名称';
    resultType.textContent = '售卖类型';
    rarity.textContent = '稀有度';
}

// 显示抽卡结果
function showResult(brand, rarityLevel) {
    // 更新卡片内容
    resultName.textContent = brand.name;
    resultType.textContent = brand.type;
    
    // 设置稀有度文本和样式
    let rarityText, rarityClass;
    switch (rarityLevel) {
        case 'gold':
            rarityText = '🌟 金色';
            rarityClass = 'gold';
            break;
        case 'purple':
            rarityText = '💎 紫色';
            rarityClass = 'purple';
            break;
        case 'blue':
            rarityText = '🔷 蓝色';
            rarityClass = 'blue';
            break;
    }
    
    rarity.textContent = rarityText;
    
    // 添加稀有度类和翻转卡片
    const cardBack = card.querySelector('.card-back');
    cardBack.classList.add(rarityClass);
    card.classList.add('flipped');
    
    // 播放抽卡音效（如果有）
    // playDrawSound();
}

// 添加到历史记录
function addToHistory(brand, rarityLevel) {
    const historyItem = {
        brand: brand,
        rarity: rarityLevel,
        timestamp: new Date()
    };
    
    // 添加到历史记录数组开头
    history.unshift(historyItem);
    
    // 限制历史记录数量
    if (history.length > 20) {
        history.pop();
    }
    
    // 更新历史记录显示
    updateHistoryDisplay();
}

// 更新历史记录显示
function updateHistoryDisplay() {
    // 清空历史记录
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        // 显示暂无记录
        historyList.innerHTML = '<p class="no-history">暂无抽取记录</p>';
        return;
    }
    
    // 创建历史记录项
    history.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${item.rarity}`;
        
        let rarityText;
        switch (item.rarity) {
            case 'gold':
                rarityText = '🌟 金色';
                break;
            case 'purple':
                rarityText = '💎 紫色';
                break;
            case 'blue':
                rarityText = '🔷 蓝色';
                break;
        }
        
        historyItem.innerHTML = `
            <div class="history-info">
                <div class="history-name">${item.brand.name}</div>
                <div class="history-type">${item.brand.type}</div>
            </div>
            <div class="history-rarity ${item.rarity}">${rarityText}</div>
        `;
        
        historyList.appendChild(historyItem);
    });
}

// 重置处理函数
function handleReset() {
    // 重置卡片
    resetCard();
    
    // 清空历史记录
    history = [];
    updateHistoryDisplay();
    
    // 清空输入框
    goldBrandInput.value = '';
    brandTypeSelect.value = '';
}

// 播放抽卡音效（可选）
function playDrawSound() {
    // 这里可以添加音效播放逻辑
    // 例如：创建 Audio 对象并播放
}

// 初始化页面
init();