const photos={
 2:[['clock','钟楼推演 · 逻辑推理配置界面']],
 7:[['engine','引擎运行截图 · 网格、坐标与立方体']],
 8:[['sky12','主岛与建筑群'],['sky21','云层与岛屿之间的空间关系'],['sky28','浮岛底部视角'],['sky35','建筑入口与台阶']]
};
const steps={
 0:[['桌面发起','电脑 · 任务 07','检查项目中哪些链接还未更新。'],['手机接续','手机 · 同一任务 07','已收到检查结果。继续发送指令「只修改首页的链接」。'],['断线重连','手机 · 核对进度','假设上次已读到第 12 条，重连时应从第 13 条继续，避免重放已有内容。']],
 1:[['记下约定','周二 · 私聊','「周六下午三点，在南门见。」'],['追问细节','周五 · 同一私聊','「我们几点见？」→ 从近期记忆或历史原文找回「周六下午三点」。'],['切到群聊','另一会话 · 隐私检查','群成员问「你们几点见？」→ 不应引用私聊中的时间或地点。']],
 3:[['资源充足','单位状态 · 空闲','遍历资源列表，按目标资源类型筛选，再比较单位和资源之间的距离。'],['准备建造','木材 ≥ 480','检查住房和粮仓是否已存在，再切换到码头建造准备阶段。'],['升级条件','食物 ≥ 501','向中心建筑发出升级指令，等到时代状态更新后进入下一阶段。']],
 4:[['音频输入','Windows 系统输出','采集当前正在播放的音频流，送入本地识别流程。'],['中文识别','sherpa-onnx / SenseVoice','项目提供两条启动路径。对比时可使用同一段语音，观察停顿处的重复字与漏字。'],['保存文字','本地 TXT','将识别结果写入文本，方便用户边听边查看和检索。']],
 5:[['准备素材','素材整理','筛选适合训练的语音片段，按批次组织数据。'],['分轮微调','GPT-SoVITS v2','分两轮进行模型微调和续训，保留对应权重。'],['文本推理','本地试听','输入文本，检查合成声音的发音与停顿。这里仅展示流程，不发布角色音频或模型。']],
 6:[['发帖','选择分区','将「如何整理自己的游戏收藏」发布在讨论区。'],['添加标签','同一篇帖子，多个标签','分区决定帖子放在哪里，标签用于描述内容。一篇帖子可同时有多个标签。'],['查找','按标签浏览','从标签进入帖子列表，查看内容、评论和通知。']]
};
function preview(i){
 if(photos[i])return '<img loading="lazy" alt="'+photos[i][0][1]+'" src="./assets/'+photos[i][0][0]+'.png">';
 if(i===0||i===1)return '<div class="mock"><small>交互示例　/　0'+(i+1)+'</small><b>'+(i?'周六约在几点见？':'电脑上的任务完成了吗？')+'</b><b>'+(i?'下午三点，在南门。':'检查完成，等待下一条指令。')+'</b></div>';
 return art(i)
}
function gallery(i){
 const root=document.createElement('section');root.className='demo';
 $('#detail').querySelector('h3').before(root);
 if(photos[i]){
  root.innerHTML=photos[i].map(([id,name])=>'<a href="./assets/'+id+'.png" target="_blank" rel="noopener"><img loading="lazy" alt="'+name+'" src="./assets/'+id+'.png"><small>'+name+'　↗</small></a>').join('');return
 }
 root.innerHTML='<small>'+(i<2?'交互示例 · 虚构数据，非运行记录':'项目流程示意')+'</small><div class="choices"></div><div aria-live="polite" class="sample"></div>';
 const btns=root.querySelector('.choices');
 steps[i].forEach(([label,title,body])=>{let btn=document.createElement('button');btn.textContent=label;btns.append(btn);btn.onclick=()=>{for(let c of btns.children)c.setAttribute('aria-pressed',c===btn);root.querySelector('.sample').innerHTML='<b>'+title+'</b><p>'+body+'</p>'}});
 btns.firstChild.click();
 if(i===3){const code=document.createElement('pre');code.textContent=`// UsrAI.cpp · 目标选择片段
if(dis > tempDistance)
{
    dis = tempDistance;
    targetResSN = info.resources[i].SN;
}`;root.append(code)}
}
