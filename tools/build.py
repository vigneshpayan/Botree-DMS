import sys,re,time
V=time.strftime('%Y%m%d%H%M%S')
root=sys.argv[1]
L=open(root+'/_reference/homepage.html',encoding='utf-8').read().split('\n')
g=lambda a,b:'\n'.join(L[a-1:b])
head=g(1,212)
head=head.replace('<title>Botree Software: Distributor Management &amp; SFA Solutions</title>','<title>Botree DMS: India’s #1 Distributor Management System | Botree Software</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Preferred by 6 of 10 Top CPG Companies to Accelerate Stock Movement and Drive Profitable Growth">',head)
head=re.sub(r'<meta property="og:title" content="[^"]*">','<meta property="og:title" content="India’s #1 Distributor Management System">',head)
head=re.sub(r'(<link rel="stylesheet" href="styles.css[^"]*">)',r'\1\n<link rel="stylesheet" href="dms.css?v='+V+'">',head)
main=open(root+'/site/_src/main.html',encoding='utf-8').read()
stack=g(896,922).replace('class="band-l container section ox"','class="band-l container section ox" id="stack"')
main=main.replace('@@LOGOS@@',g(229,374))
tst=g(924,1001).replace('Join the lead of 70+ <span class="nw">Blue-chip</span> Companies<br><span class="tone2">Simplifying RTM, Amplifying Growth.</span>','Leading companies power their distribution <br><span class="tone2">with Botree DMS</span>')
assert 'Leading companies' in tst
main=main.replace('@@TESTIMONIALS@@',tst)
cta=g(1002,1011).replace('Your next stage of growth starts with one conversation.','Make Your Distribution Smarter <br>with India’s No.1 DMS').replace('<span class="bd-label">Book a personalised demo</span>','<span class="bd-label">Request a Demo</span>')
assert 'Request a Demo' in cta and 'No.1 DMS' in cta
cta=cta.replace('Make Your Distribution Smarter <br>with India’s No.1 DMS','Make Your Distribution Smarter <span class="tone2">with India’s No.1 DMS</span>')
cta=cta.replace('</h2>','</h2>\n      <p class="cta-sub">Boost sales, empower distributors, and drive profitable growth.</p>',1)
cta=cta.replace('cta-hero-dark','cta-hero-dark cta-go').replace('cta-hero-light','cta-hero-light cta-talk')
i=cta.rindex('    </div>\n  </section>')
cta=cta[:i]+'      '+'<div class="cta-shot" aria-hidden="true"><div class="dev-lap"><div class="lap-lid"><span class="lap-cam"></span><div class="lap-glass"><div class="lap-ui" data-fit>\n<div class="fx">\n  <aside class="fx-side"><p class="fx-brand">Botree <b>DMS</b></p>\n    <nav><span class="on">Overview</span><span>Master</span><span>Order &amp; Return</span><span>Scheme &amp; Claims</span><span>Inventory</span><span>Tax &amp; GST</span></nav>\n    <p class="fx-user"><i class="fx-av"></i><span>Ravi Kumar<em>Sri Balaji Agencies</em></span></p></aside>\n  <main class="fx-main">\n    <header class="fx-top"><div><p class="fx-crumb">Overview / Today</p><p class="mh4">Distributor overview</p></div><span class="fx-pill"><i></i>Bu Date · 12/12/2024</span></header>\n    <div class="fx-kpis cta-k4"><div><p>Billing today</p><b>₹4.82L</b><em class="up">+9.1%</em></div><div><p>Orders</p><b>126</b><em class="up">+14</em></div><div><p>Claims pending</p><b>14</b><em>₹1.9L value</em></div><div><p>Stock cover</p><b>18 days</b><em>Top 50 SKUs</em></div></div>\n    <div class="cta-row">\n      <div class="ai-chart"><p class="ai-ch"><b>Secondary sales</b><span><i></i>This month</span></p>\n        <svg viewBox="0 0 520 180" preserveAspectRatio="none"><g stroke="#EEEBE5"><path d="M0 30H520M0 75H520M0 120H520M0 165H520"/></g><path d="M0 150 C40 138 70 120 110 124 S180 92 220 98 290 70 330 74 S420 40 520 30" fill="none" stroke="#7209B7" stroke-width="2.6"/></svg>\n        <p class="ai-x"><span>1</span><span>8</span><span>15</span><span>22</span><span>29</span></p></div>\n      <div class="fx-table cta-t">\n        <p class="th"><span>Recent invoices</span><span>Amount</span><span>Status</span></p>\n        <p><span>Anand General Store</span><span>₹4,820</span><span><em class="ok">Paid</em></span></p>\n        <p><span>Krishna Kirana</span><span>₹2,150</span><span><em class="ok">Paid</em></span></p>\n        <p><span>Laxmi Stores</span><span>₹6,340</span><span><em class="q">Due</em></span></p>\n        <p><span>Sai Traders</span><span>₹3,905</span><span><em class="ok">Paid</em></span></p>\n        <p><span>Ganesh Provisions</span><span>₹1,760</span><span><em class="ok">Paid</em></span></p>\n        <p><span>Om Super Mart</span><span>₹5,215</span><span><em class="q">Due</em></span></p>\n        <p><span>Sri Murugan Stores</span><span>₹2,980</span><span><em class="ok">Paid</em></span></p>\n      </div>\n    </div>\n  </main>\n</div></div></div></div><div class="lap-base"><i></i></div></div></div>'+'\n'+cta[i:]
assert 'cta-sub' in cta and 'cta-shot' in cta
main=main.replace('@@CTA@@',cta)
tail=g(1012,len(L)).replace('<script src="script.js?v=20261204174855" defer></script>','<script src="script.js?v=20261204174855" defer></script>\n<script src="dms.js?v='+V+'" defer></script>')
open(root+'/site/botree-dms.html','w',encoding='utf-8').write(head+'\n'+main+'\n'+tail)
