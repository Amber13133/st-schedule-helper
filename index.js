// 这是一个异步函数，SillyTavern 加载扩展时会调用它
jQuery(async () => {
    // 通过 getContext() 获取 SillyTavern 的核心 API
    const context = SillyTavern.getContext();
    
    // 在浏览器控制台打印一条信息，验证扩展是否成功加载
    console.log(`[日程管家] 你好，${"thirteen"}！扩展已成功加载。`);
    
    // 这里可以添加更多功能，比如监听聊天消息等
});