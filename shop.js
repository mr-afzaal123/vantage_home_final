/* Vantage Home shop. Fill in WHATSAPP (digits only, e.g. "32470123456") and
   WhatsApp buttons appear on every page. Leave "" to keep them hidden. */
const WHATSAPP = "";
const FORM = "https://formspree.io/f/xpqbybjd", GA = "G-LW2GQKDG3P", MAIL = "vantagehome1@gmail.com";
const PROMO = {"VH-ALI01": "Team Referral – Ali", "VH-OMAR02": "Team Referral – Omar", "VH-SARA03": "Team Referral – Sara", "VH-AHMED04": "Team Referral – Ahmed", "VH-FATIMA05": "Team Referral – Fatima", "VH-YUSUF06": "Team Referral – Yusuf", "VH-LAYLA07": "Team Referral – Layla", "VH-HASSAN08": "Team Referral – Hassan", "VH-NADIA09": "Team Referral – Nadia", "VH-TARIQ10": "Team Referral – Tariq", "VH-RANIA11": "Team Referral – Rania", "VH-BILAL12": "Team Referral – Bilal", "VH-HANA13": "Team Referral – Hana", "VH-KARIM14": "Team Referral – Karim", "VH-DINA15": "Team Referral – Dina", "VH-MALIK16": "Team Referral – Malik", "VH-AMIRA17": "Team Referral – Amira", "VH-FAISAL18": "Team Referral – Faisal", "VH-LEILA19": "Team Referral – Leila", "VH-ADAM20": "Team Referral – Adam"};
const L = document.documentElement.lang.slice(0,2), $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const X = {en:0,nl:1,fr:2}[L] || 0, U = {"cart": ["/cart.html", "/nl-winkelmandje.html", "/fr-panier.html"], "checkout": ["/checkout.html", "/nl-bestellen.html", "/fr-commande.html"], "beds": ["/beds.html", "/nl-bedden.html", "/fr-lits.html"], "privacy": ["/privacy.html", "/nl-privacy.html", "/fr-confidentialite.html"]}, eur = n => L==='fr' ? n+' €' : '€'+n;
const T = {
 day:[["","Monday","Tuesday","Wednesday","Thursday","Friday"],["","maandag","dinsdag","woensdag","donderdag","vrijdag"],["","lundi","mardi","mercredi","jeudi","vendredi"]],
 pc:["We drive to {p} on {d}. We confirm your exact date after you order.","We rijden naar {p} op {d}. Na je bestelling bevestigen we de juiste datum.","Nous livrons {p} le {d}. Nous confirmons la date exacte après votre commande."],
 bad:["Enter a Belgian postcode of four digits.","Vul een Belgische postcode van vier cijfers in.","Indiquez un code postal belge à quatre chiffres."],
 empty:["Your cart is empty.","Je winkelmandje is leeg.","Votre panier est vide."], beds:["See the beds","Bekijk de bedden","Voir les lits"],
 rm:["Remove","Verwijderen","Supprimer"], sub:["Products","Producten","Produits"], del:["Delivery","Levering","Livraison"], fl:["Floor charge","Verdiepingstoeslag","Supplément étage"], dis:["Discount","Korting","Réduction"], tot:["Pay at the door","Te betalen aan de deur","À payer à la porte"], free:["Free","Gratis","Gratuite"], next:["Choose a country","Kies een land","Choisissez un pays"], toco:["Go to order form","Naar het bestelformulier","Passer la commande"],
 promo:["Code applied","Code toegepast","Code appliqué"], nopromo:["This code is not valid","Deze code is niet geldig","Ce code n'est pas valable"],
 sending:["Sending…","Bezig met verzenden…","Envoi en cours…"], place:["Place order, pay at the door","Bestellen, betalen aan de deur","Commander, payer à la porte"],
 fail:["Your order was not sent. Your cart is saved. Check your internet connection and try again, or email ","Je bestelling is niet verstuurd. Je mandje is bewaard. Controleer je internetverbinding en probeer opnieuw, of mail naar ","Votre commande n'a pas été envoyée. Votre panier est conservé. Vérifiez votre connexion et réessayez, ou écrivez à "],
 fr:["In France we only deliver to postcodes starting with 02, 08, 54, 57, 59, 60 or 62.","In Frankrijk leveren we alleen aan postcodes die beginnen met 02, 08, 54, 57, 59, 60 of 62.","En France, nous livrons uniquement les codes postaux commençant par 02, 08, 54, 57, 59, 60 ou 62."],
 de:["In Germany we only deliver to postcodes starting with 4, 5, 6 or 7, except 48, 49, 54, 55 and 56.","In Duitsland leveren we alleen aan postcodes die beginnen met 4, 5, 6 of 7, behalve 48, 49, 54, 55 en 56.","En Allemagne, nous livrons uniquement les codes postaux commençant par 4, 5, 6 ou 7, sauf 48, 49, 54, 55 et 56."],
 okh:["Thank you, we have your order","Bedankt, we hebben je bestelling","Merci, nous avons votre commande"],
 okp:["We will contact you within 24 hours to agree the delivery day. You pay nothing now: check everything at the door, then pay.","We nemen binnen 24 uur contact op om de leverdag af te spreken. Je betaalt nu niets: controleer alles aan de deur en betaal daarna.","Nous vous contactons dans les 24 heures pour fixer le jour de livraison. Vous ne payez rien maintenant : vérifiez tout à la porte, puis payez."],
 ck:["May we use Google Analytics to see how the shop is used?","Mogen we Google Analytics gebruiken om te zien hoe de winkel gebruikt wordt?","Pouvons-nous utiliser Google Analytics pour voir comment la boutique est utilisée ?"], yes:["Accept","Aanvaarden","Accepter"], no:["Decline","Weigeren","Refuser"], pv:["Privacy","Privacy","Confidentialité"],
 wa:["Ask on WhatsApp","Vraag het via WhatsApp","Demander sur WhatsApp"], sent:["Thank you, your message was sent.","Bedankt, je bericht is verstuurd.","Merci, votre message est envoyé."]
}, t = k => T[k][X];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY = 'vh_cart2'; let cart = []; try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} count(); };
const count = () => $$('[data-count]').forEach(e => e.textContent = cart.reduce((a,i)=>a+i.q,0));
const ev = (n,p) => { if (window.gtag) gtag('event', n, p); };
const items = () => cart.map(i => ({item_id:i.id,item_name:i.n,item_variant:i.o.join(', '),price:i.p,quantity:i.q}));
count();
$('.mb')?.addEventListener('click', e => { const o = $('.nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });

/* consent + analytics */
(() => { let c; try { c = localStorage.getItem('vh_cookie_consent'); } catch {}
 const load = () => { window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', GA); const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id='+GA; document.head.append(s); };
 if (c === 'accepted') return load(); if (c === 'declined') return;
 const b = document.createElement('div'); b.className = 'ck'; b.setAttribute('role','region'); b.setAttribute('aria-label','Cookies');
 b.innerHTML = `${t('ck')} <a href="${U.privacy[X]}">${t('pv')}</a><div><button class="btn alt" data-v="declined">${t('no')}</button><button class="btn alt" data-v="accepted">${t('yes')}</button></div>`;
 b.addEventListener('click', e => { const v = e.target.dataset.v; if (!v) return; try { localStorage.setItem('vh_cookie_consent', v); } catch {} b.remove(); if (v === 'accepted') load(); });
 document.body.append(b); })();
if (WHATSAPP) $$('.wa').forEach(a => { a.href = 'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(document.title+' '+location.href); a.textContent = t('wa'); a.style.display = 'inline-flex'; a.addEventListener('click', () => ev('contact_whatsapp',{})); });

/* home size picker */
const pk = $('#pick'); if (pk) { const up = () => { const r = $('input:checked', pk); $('#pp').textContent = eur(r.dataset.p); $('#pg').href = $('#pg').dataset.u + '?size=' + r.value; }; pk.addEventListener('change', up); up(); }
/* delivery day by postcode */
const DAY = p => ({2:1,3:2,4:3,1:4,7:4,8:4,9:4,5:5,6:5})[p[0]];
$$('.pcf').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const p = $('input',f).value.trim(), o = $('output', f.parentNode); o.textContent = /^[1-9]\d{3}$/.test(p) ? t('pc').replace('{p}',p).replace('{d}',T.day[X][DAY(p)]) : t('bad'); }));

/* product page */
const pf = $('#pf'); if (pf) { const D = JSON.parse($('#pdata').textContent);
 const qs = new URLSearchParams(location.search).get('size'); if (qs && pf.size && [...pf.size.options].some(o => o.value === qs)) pf.size.value = qs;
 const calc = () => { let p = D.prices[pf.size ? pf.size.value : Object.keys(D.prices)[0]]; const o = []; if (pf.size) o.push(pf.size.selectedOptions[0].dataset.l); const c = $('input[name=color]:checked', pf); if (c) o.push(c.dataset.l);
  const gas = pf.gas?.value === '150'; $$('select[data-opt]', pf).forEach(s => { let v = +s.value; if (s.name === 'asm' && v === 50 && gas) v = 100; if (s.name === 'asm') { const y = s.options[1]; if (y.dataset.t) y.textContent = y.dataset.t + ' (+' + eur(y.value === '50' && D.gasAsm && gas ? 100 : y.value) + ')'; } p += v; if (s.selectedIndex > 0) o.push(s.selectedOptions[0].dataset.l + (v ? ' (+' + eur(v) + ')' : '')); });
  $$('[data-price]').forEach(e => e.textContent = eur(p)); return {p,o}; };
 pf.addEventListener('change', calc); calc();
 pf.addEventListener('submit', e => { e.preventDefault(); const {p,o} = calc(), q = +pf.qty.value || 1, k = D.id+'|'+o.join('|'); const x = cart.find(i => i.k === k); if (x) x.q += q; else cart.push({k,id:D.id,n:D.name,img:D.img,u:D.url,o,p,q}); save(); ev('add_to_cart',{currency:'EUR',value:p*q,items:[{item_id:D.id,item_name:D.name,price:p,quantity:q}]}); location.href = U.cart[X]; });
 $$('.th button').forEach(b => b.addEventListener('click', () => { const m = $('.main img'); m.removeAttribute('srcset'); m.src = b.dataset.src; $$('.th button').forEach(z => z.setAttribute('aria-pressed', z === b)); }));
 ev('view_item',{currency:'EUR',value:D.prices[Object.keys(D.prices)[0]],items:[{item_id:D.id,item_name:D.name}]}); }

/* cart */
const total = () => cart.reduce((a,i)=>a+i.p*i.q,0);
const cb = $('#cart'); if (cb) { const draw = () => { if (!cart.length) { cb.innerHTML = `<p>${t('empty')}</p><a class="btn" href="${U.beds[X]}">${t('beds')}</a>`; return; }
  cb.innerHTML = cart.map((i,n) => `<div class="it">${i.img?`<img src="${esc(i.img)}" alt="">`:'<span></span>'}<div><a href="${esc(i.u)}">${esc(i.n)}</a><small>${esc(i.o.join(', '))}</small><small>${i.q} × ${eur(i.p)}</small><button data-r="${n}">${t('rm')}</button></div><b>${eur(i.p*i.q)}</b></div>`).join('') + `<div class="row tot"><span>${t('sub')}</span><span>${eur(total())}</span></div><p style="margin-top:1.2rem"><a class="btn" href="${U.checkout[X]}">${t('toco')}</a></p>`; };
 cb.addEventListener('click', e => { if (e.target.dataset.r) { cart.splice(+e.target.dataset.r,1); save(); draw(); } }); draw(); }

/* checkout */
const cf = $('#cf'); if (cf) { let pr = null; const box = $('#sum'), btn = $('button[type=submit]', cf);
 const fee = () => { const c = cf.country.value, z = cf.postcode.value.replace(/\s/g,''); return !c ? null : c === 'BE' ? 0 : c === 'NL' && /^[78]/.test(z) ? 50 : 30; };
 const sums = () => { const d = fee(), f = +cf.floor.value, r = pr ? pr.d : 0; return {d,f,r,T: total()+(d||0)+f-r}; };
 const row = (a,b,c='') => `<div class="row ${c}"><span>${a}</span><span>${b}</span></div>`;
 const draw = () => { if (!cart.length) { box.innerHTML = `<p>${t('empty')}</p><a class="btn" href="${U.beds[X]}">${t('beds')}</a>`; btn.disabled = true; return; } const s = sums();
  box.innerHTML = cart.map(i => row(`${i.q} × ${esc(i.n)}<br><small>${esc(i.o.join(', '))}</small>`, eur(i.p*i.q))).join('') + row(t('del'), s.d === null ? t('next') : s.d ? eur(s.d) : t('free')) + (s.f ? row(t('fl'), eur(s.f)) : '') + (s.r ? row(t('dis'), '-'+eur(s.r)) : '') + row(t('tot'), eur(s.T), 'tot'); };
 const zone = () => { const c = cf.country.value, z = cf.postcode.value.replace(/\s/g,''); let m = ''; if (z && c === 'BE' && !/^[1-9]\d{3}$/.test(z)) m = t('bad'); if (z && c === 'FR' && !/^(02|08|54|57|59|60|62)/.test(z)) m = t('fr'); if (z && c === 'DE' && (!/^[4-7]/.test(z) || /^(48|49|54|55|56)/.test(z))) m = t('de'); cf.postcode.setCustomValidity(m); };
 cf.addEventListener('input', () => { zone(); draw(); }); draw(); if (cart.length) ev('begin_checkout',{currency:'EUR',value:total(),items:items()});
 $('#pa').addEventListener('click', () => { const c = cf.promo.value.trim().toUpperCase(); pr = PROMO[c] ? {c,d:10,l:PROMO[c]} : null; $('#pm').textContent = pr ? t('promo') : c ? t('nopromo') : ''; draw(); });
 cf.addEventListener('submit', async e => { e.preventDefault(); if (btn.disabled) return; zone(); if (!cf.reportValidity()) return; const s = sums(), v = n => cf[n].value.trim();
  const fd = new FormData(); Object.entries({_subject:`New COD order: ${v('firstName')} ${v('lastName')}`, language:L, firstName:v('firstName'), lastName:v('lastName'), phone:v('phone'), email:v('email'), address:v('address'), postcode:v('postcode'), city:v('city'), country:cf.country.value, floor:cf.floor.selectedOptions[0].text, notes:v('notes'), cart_items:cart.map(i=>`${i.q} x ${i.n} | ${i.o.join(' | ')} | EUR ${i.p*i.q}`).join('\n'), subtotal:'EUR '+total(), delivery_fee:s.d?'EUR '+s.d:'FREE', floor_surcharge:'EUR '+s.f, promo_code:pr?`${pr.c} (${pr.l})`:'None', promo_discount:pr?'-EUR 10':'None', order_total:'EUR '+s.T, payment_method:'Cash on delivery'}).forEach(([k,x])=>fd.append(k,x));
  if (v('email')) fd.append('_replyto', v('email')); btn.disabled = true; btn.textContent = t('sending'); $('.err')?.remove();
  try { const r = await fetch(FORM,{method:'POST',body:fd,headers:{Accept:'application/json'}}); if (!r.ok) throw 0; }
  catch { btn.disabled = false; btn.textContent = t('place'); const d = document.createElement('div'); d.className = 'err'; d.setAttribute('role','alert'); d.innerHTML = t('fail')+`<a href="mailto:${MAIL}">${MAIL}</a>.`; btn.before(d); return; }
  ev('purchase',{transaction_id:'VH-'+Date.now(),currency:'EUR',value:s.T,shipping:s.d||0,items:items()}); cart = []; save();
  $('main').innerHTML = `<div class="w sec done"><h1>${t('okh')}</h1><p class="lead">${t('okp')}</p><p><b>${t('tot')}: ${eur(s.T)}</b></p></div>`; scrollTo(0,0); }); }
/* contact form */
const mf = $('#mf'); mf?.addEventListener('submit', async e => { e.preventDefault(); const b = $('button',mf); b.disabled = true; $('.err')?.remove(); try { const r = await fetch(FORM,{method:'POST',body:new FormData(mf),headers:{Accept:'application/json'}}); if (!r.ok) throw 0; mf.innerHTML = `<p role="status"><b>${t('sent')}</b></p>`; } catch { b.disabled = false; const d = document.createElement('div'); d.className = 'err'; d.setAttribute('role','alert'); d.innerHTML = `<a href="mailto:${MAIL}">${MAIL}</a>`; b.before(d); } });
