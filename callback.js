// Menampilkan hasil redirect Login Kit. Tidak menyimpan atau mengirim apa pun.
(function () {
  const params = new URLSearchParams(location.search); // nilai otomatis di-URL-decode
  const el = (id) => document.getElementById(id);
  const code = params.get('code');
  const error = params.get('error');

  if (error) {
    el('message').textContent = 'TikTok returned an error. Start the sign-in again.';
  } else if (code) {
    el('message').textContent = 'Sign-in approved. Check that state matches the value you sent, then copy the code into the uploader.';
    el('code').textContent = code;
    el('code-box').hidden = false;
  } else {
    el('message').textContent = 'No authorization code found. This page is opened by TikTok after sign-in.';
  }

  for (const name of ['state', 'scopes', 'error', 'error_description']) {
    if (!params.has(name)) continue;
    const row = document.createElement('p');
    const label = document.createElement('strong');
    const value = document.createElement('code');
    label.textContent = name;
    value.textContent = params.get(name);
    row.append(label, value);
    el('details').append(row);
    el('details').hidden = false;
  }

  el('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code);
      el('copied').textContent = 'Copied.';
    } catch {
      el('copied').textContent = 'Copy failed. Select the code and copy it manually.';
    }
  });

  // Hapus code dari address bar dan riwayat browser.
  if (location.search) history.replaceState(null, '', location.pathname);
})();
