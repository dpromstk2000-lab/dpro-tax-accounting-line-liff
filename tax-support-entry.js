(() => {
'use strict';
const demoBase='https://dpromstk2000-lab.github.io/dpro-tax-demo/';
const routes={owner:'R117_DEMO_owner.html?demo=1',ipad:'R117_DEMO_owner-ipad.html?demo=1',member:'R117_DEMO_member.html?demo=1',public:'R117_DEMO_index.html?demo=1',check:'R117_DEMO_system-check.html?demo=1'};
const roles={cases:'owner',documents:'owner',appointments:'owner',inquiries:'owner',tasks:'owner',staff:'owner',settings:'owner',dashboard:'owner',clients:'owner',ipad:'ipad',member:'member',booking:'public',inquiry:'public',systemcheck:'check'};
const labels={owner:'オーナーPC管理',ipad:'スタッフiPad',member:'顧問先マイページ',public:'顧客受付・面談予約',check:'システム確認（内部担当）'};
function mount({host,role,current,begin}={}) {
 if(!host||document.querySelector('#tax-support-entry'))return;
 const local=typeof current==='function'&&typeof begin==='function';
 const base=local?new URL('./',location.href).href:demoBase;
 const button=document.createElement('button');button.type='button';button.id='tax-support-entry';button.className='tax-support-entry';button.textContent='？ 操作サポート';button.setAttribute('aria-haspopup','dialog');host.append(button);
 const dialog=document.createElement('dialog');dialog.id='tax-support-dialog';dialog.setAttribute('aria-labelledby','tax-support-heading');
 dialog.innerHTML='<div class="tax-support-head"><h2 id="tax-support-heading">操作サポート</h2><button type="button" data-tax-close aria-label="閉じる">×</button></div><p>目的に合わせてお選びください。</p><p id="tax-support-role"></p><div class="tax-support-grid"><a class="tax-card blue" id="tax-guide-link" target="_blank" rel="noopener noreferrer"><b>役割別操作ガイド</b><span>調べる｜必要な業務の手順を確認</span><small>別タブで開く ↗</small></a><a class="tax-card green" id="tax-tutorial-link"><b>体験型チュートリアル</b><span>覚える｜実際の画面で操作を学ぶ</span><small id="tax-tutorial-mode"></small></a><a class="tax-card yellow" id="tax-print-link" target="_blank" rel="noopener noreferrer"><b>印刷用操作マニュアル</b><span>印刷する｜かんたん操作・詳細操作</span><small>別タブで開く ↗</small></a></div><p class="tax-support-note">チュートリアルは完全架空データの独立DEMOのみ。実際の予約・送信・LINE連携は行いません。顧問先は閲覧プレビュー。職員・設定は架空データ内だけに反映されます。</p>';
 document.body.append(dialog);let prior;
 const find=id=>dialog.querySelector('#'+id);const tutorial=find('tax-tutorial-link');
 button.addEventListener('click',()=>{const active=local?roles[current()]:role;const r=routes[active]?active:'public';prior=button;find('tax-support-role').textContent='対象：'+labels[r];find('tax-guide-link').href=base+'tax-operation-guide.html?role='+r;find('tax-print-link').href=base+'tax-support-print.html?role='+r; tutorial.href=base+routes[r]+'&support=1';if(local){tutorial.removeAttribute('target');tutorial.removeAttribute('rel');find('tax-tutorial-mode').textContent='この画面で開始';}else{tutorial.target='_blank';tutorial.rel='noopener noreferrer';find('tax-tutorial-mode').textContent='架空DEMOを別タブで開く ↗';}dialog.showModal();dialog.querySelector('[data-tax-close]').focus({preventScroll:true});});
 dialog.querySelector('[data-tax-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>prior?.focus({preventScroll:true}));
 tutorial.addEventListener('click',e=>{dialog.close();if(local){e.preventDefault();begin();}});find('tax-guide-link').addEventListener('click',()=>dialog.close());find('tax-print-link').addEventListener('click',()=>dialog.close());
}
// Independent demo calls mount after the existing engine and URL guard pass.
window.DPRO_TAX_SUPPORT=Object.freeze({mount});
const page=document.body?.dataset.page;
const hostMap={owner:'#admin-sidebar',ipad:'#ipad-app .ipad-main > .button-row:last-child',member:'.site-footer .footer-row',public:'.site-footer .footer-row','system-check':'.site-footer .footer-row'};
if(hostMap[page])mount({host:document.querySelector(hostMap[page]),role:page==='system-check'?'check':page});
})();
