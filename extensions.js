(() => {
  const form = document.getElementById('landing-form');
  const notice = document.getElementById('landing-notice');
  const preview = document.getElementById('landing-preview');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  function https(value) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch {}
    return '';
  }
  function landing(data) {
    const {brand, title, description, price, cta} = data;
    const link = https(data.link);
    const photo = https(data.photo);
    const color = /^#[\da-f]{6}$/i.test(data.color) ? data.color : '#ad1c30';
    const benefits = data.benefits.split('\n').map(line => line.trim()).filter(Boolean);
    return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title || 'Landing page')}</title><style>
*{box-sizing:border-box}body{margin:0;background:#f5f5f7;color:#1b1c22;font:17px/1.55 system-ui,sans-serif}
main{max-width:1050px;margin:auto;padding:clamp(22px,6vw,64px);overflow-wrap:anywhere}
header{border-bottom:3px solid ${color};padding-bottom:12px;font-weight:750}article{display:grid;gap:24px;margin-top:26px}h1{font-size:clamp(30px,5vw,58px);line-height:1.1;margin:0}
img{width:100%;max-height:500px;object-fit:contain;border-radius:16px;background:white}.description{white-space:pre-line}
.price{font-size:1.5rem;font-weight:750}a{display:inline-block;background:#171922;border-bottom:5px solid ${color};color:white;padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none}
@media(min-width:720px){article.with-photo{grid-template-columns:1fr 1fr;align-items:start}}
</style></head><body><main><header>${escape(brand)}</header><article${photo ? ' class="with-photo"' : ''}>
${photo ? `<img src="${escape(photo)}" alt="${escape(title)}" referrerpolicy="no-referrer">` : ''}
<div><h1>${escape(title || 'Tên sản phẩm')}</h1><p class="description">${escape(description)}</p>
${benefits.length ? `<ul>${benefits.map(line => `<li>${escape(line)}</li>`).join('')}</ul>` : ''}
${price ? `<p class="price">${escape(price)}</p>` : ''}
${link && cta ? `<a href="${escape(link)}" rel="sponsored nofollow noreferrer">${escape(cta)}</a>` : ''}
</div></article></main></body></html>`;
  }
  const fields = () => Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
  function render() {
    preview.srcdoc = landing(fields());
    notice.textContent = '';
  }
  form.addEventListener('input', render);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = fields();
    if (!data.brand || !data.title || !data.description || !data.cta || !https(data.link) || (data.photo && !https(data.photo))) {
      notice.textContent = 'Điền đủ nội dung bắt buộc và dùng đường dẫn HTTPS hợp lệ.';
      return;
    }
    const download = document.createElement('a');
    download.href = URL.createObjectURL(new Blob([landing(data)], {type: 'text/html;charset=utf-8'}));
    download.download = 'landing-page.html';
    download.click();
    setTimeout(() => URL.revokeObjectURL(download.href), 1000);
    notice.textContent = 'Đã tạo tệp HTML.';
  });
  render();

  const socialNotice = document.getElementById('social-notice');
  const providers = ['tiktok', 'facebook'];
  async function refresh() {
    try {
      const response = await fetch('./api/connections', {cache: 'no-store'});
      if (!response.ok) throw new Error();
      const status = await response.json();
      for (const provider of providers) {
        const profile = status.connections[provider];
        document.getElementById(provider + '-profile').textContent = profile?.name ||
          (status.available[provider] ? 'Chưa kết nối' : 'Chưa cấu hình ứng dụng');
        document.querySelector(`[data-connect="${provider}"]`).disabled = !status.available[provider];
        document.querySelector(`[data-disconnect="${provider}"]`).classList.toggle('hide', !profile);
      }
      const pages = status.connections.facebook?.pages || [];
      document.getElementById('facebook-pages').replaceChildren(...pages.map(page => {
        const item = document.createElement('li');
        item.textContent = page.name;
        return item;
      }));
    } catch {
      socialNotice.textContent = 'Kết nối tài khoản cần chạy phần mềm cùng máy chủ Node.js.';
    }
  }
  for (const provider of providers) {
    document.querySelector(`[data-connect="${provider}"]`).onclick = () => {
      location.href = './auth/' + provider + '/start';
    };
    document.querySelector(`[data-disconnect="${provider}"]`).onclick = async event => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        const response = await fetch('./api/connections/' + provider, {method: 'DELETE'});
        if (!response.ok) throw new Error();
        socialNotice.textContent = 'Đã ngắt kết nối trong phần mềm.';
        await refresh();
      } catch {
        socialNotice.textContent = 'Không thể ngắt kết nối. Vui lòng thử lại.';
      } finally {
        button.disabled = false;
      }
    };
  }
  const result = new URLSearchParams(location.search).get('social');
  if (result) {
    socialNotice.textContent = {
      success: 'Đã kết nối tài khoản.',
      denied: 'Chưa cấp quyền hoặc phiên kết nối đã hết hạn.',
      error: 'Kết nối thất bại. Kiểm tra cấu hình và các quyền được cấp.'
    }[result] || '';
    const clean = new URL(location.href);
    clean.searchParams.delete('social');
    history.replaceState(null, '', clean);
  }
  refresh();
})();
