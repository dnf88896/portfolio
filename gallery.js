const photos={
0:[['phone.jpg','手机端发出桌面文件创建指令'],['result.png','执行与核对结果 · 录屏末帧']],
1:[['match.jpg','聊天记录 · 主动发送比赛进展'],['post.jpg','跨平台动态 · 比赛结束后的复盘'],['memory.jpg','对话片段 · 询问过去的互动经历']],
2:[['reason.jpg','推演截图 · 比较候选组合'],['timeline.jpg','实际对局 · 按阶段整理信息'],['clock.png','逻辑推理配置界面']],
3:[['aoe1.jpg','游戏运行约 27 秒 · 采集、建造和村民调度'],['aoe2.jpg','运行约 64 秒 · 仓库建成，日志同时记录了位置冲突']],
4:[['speech.png','本地模型实测 · 按实际输出排版的流式转写记录']],
6:[['forum.png','社区首页 · 分区、搜索和帖子列表']],
7:[['engine.png','引擎运行截图 · 网格、坐标与立方体']],
8:[['sky12.png','主岛与建筑群'],['sky21.png','云层与岛屿之间的空间关系'],['sky28.png','浮岛底部视角'],['sky35.png','建筑入口与台阶']]
};
const statusText=['个人自用 · 手机录屏','连续运行一个月 · 已关停','个人自用 · 开发中','独立编写 · 实机截图','本地模型实测','实验流程','可访问 · 课程项目','实机截图','场景截图'];
const steps={
 3:[['资源充足','单位状态 · 空闲','遍历资源列表，按目标资源类型筛选，再比较单位和资源之间的距离。'],['准备建造','木材 ≥ 480','检查住房和粮仓是否已存在，再切换到码头建造准备阶段。'],['升级条件','食物 ≥ 501','向中心建筑发出升级指令，等到时代状态更新后进入下一阶段。']],
 5:[['准备素材','素材整理','筛选适合训练的语音片段，按批次组织数据。'],['分轮微调','GPT-SoVITS v2','分两轮进行模型微调和续训，保留对应权重。'],['文本推理','本地试听','输入文本，检查合成声音的发音与停顿。这里仅展示流程，不发布角色音频或模型。']],
};
function preview(i){
 if(!photos[i])return art(i);
 const [file,label]=photos[i][0];
 return '<img loading="lazy" alt="'+label+'" src="./assets/'+file+'">'
}
function gallery(i){
 const root=document.createElement('section');root.className='demo';
 const contribution=$('#detail').querySelectorAll('h3')[1];contribution.before(root);
 if(i===0)root.innerHTML='<div class="film"><video controls muted playsinline preload="metadata" poster="./assets/result.png" src="./assets/remote.webm"></video><div><b>手机发起，电脑执行</b><p>我在手机上要求 Claude Code 在电脑桌面新建一个测试文件。手机端依次显示目录检查、文件写入和结果验证。</p><small>约 10 秒 · 已隐藏本地用户名</small></div></div>';
 if(i===6)root.innerHTML='<a class="button" href="https://dnf88896.site/" target="_blank" rel="noopener">浏览社区首页 ↗</a>';
 if(i===4)root.innerHTML='<p>测试原句　“大家好，欢迎来到我的个人作品集。现在正在测试中文语音转文字。”</p>';
 if(photos[i]){
  for(const [file,label] of photos[i]){
   if(file==='result.png')continue;
   root.insertAdjacentHTML('beforeend','<a class="shot" href="./assets/'+file+'" target="_blank" rel="noopener"><img loading="lazy" alt="'+label+'" src="./assets/'+file+'"><small>'+label+'　↗</small></a>')
  }
  if(i!==3)return
 }
 root.insertAdjacentHTML('beforeend','<small>'+(i<2?'交互示例 · 虚构数据，非运行记录':'项目流程示意')+'</small><div class="choices"></div><div aria-live="polite" class="sample"></div>');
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
