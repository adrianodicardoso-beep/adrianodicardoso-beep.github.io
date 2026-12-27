// Conta de qual canal veio cada visita. Não usa cookie e não guarda nome, e-mail nem IP.
// Abrir o site com ?eu faz este aparelho deixar de ser contado.
(() => {
  if (navigator.webdriver || !/(github\.io|adrianomilagres\.com\.br)$/.test(location.hostname) || /bot|crawl|spider|preview|facebookexternalhit/i.test(navigator.userAgent)) return;
  const busca = new URLSearchParams(location.search);
  const veio = (() => { try { return new URL(document.referrer).hostname.replace(/^(www|m|l|lm|web|out)\./, ''); } catch { return ''; } })();
  const porSite = [[/instagram/, 'instagram'], [/youtu/, 'youtube'], [/facebook|fb\.com/, 'facebook'], [/whatsapp|wa\.me/, 'whatsapp'], [/linkedin|lnkd/, 'linkedin'], [/tiktok/, 'tiktok'], [/google|bing|duckduckgo/, 'busca']];
  let canal = busca.get('utm_source') || porSite.find(([r]) => r.test(veio))?.[1] || (veio && veio !== location.hostname ? 'outros-sites' : 'direto');
  const pagina = location.pathname.startsWith('/portal') ? 'portal' : 'landing';
  try {
    if (busca.has('eu')) localStorage.setItem('naoconta', '1');
    if (localStorage.getItem('naoconta')) return;
    if (sessionStorage.getItem('contou-' + pagina)) return; // uma vez por visita
    sessionStorage.setItem('contou-' + pagina, '1');
    canal = sessionStorage.getItem('canal') || canal; // quem passa de uma página para outra mantém o canal
    sessionStorage.setItem('canal', canal);
  } catch {}
  fetch('https://script.google.com/macros/s/AKfycbyky1FqwOb9c_AzgJaXIpGFzGDjBs3IPvge1oe4Odnu2inM7E9AqbIPHxAD18EEON4blw/exec', {
    method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    // "site" preenchido: enquanto a planilha não tiver o contador, ela ignora este envio
    body: JSON.stringify({ site: 'contador', tipo: 'clique', canal, pagina, veio, aparelho: /Mobi|Android/i.test(navigator.userAgent) ? 'celular' : 'computador' })
  }).catch(() => {});
})();
