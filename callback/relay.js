'use strict';
const query = new URLSearchParams(location.search);
const state = query.getAll('state');
const code = query.getAll('code');
const error = query.getAll('error');
if (state.length === 1 && state[0] && ((code.length === 1 && code[0] && !error.length) || (error.length === 1 && error[0] && !code.length))) {
  const callback = new URL('https://43.155.234.68/oauth/callback');
  callback.searchParams.set('state', state[0]);
  if (code.length) callback.searchParams.set('code', code[0]);
  if (error.length) callback.searchParams.set('error', error[0]);
  location.replace(callback.href);
} else {
  document.getElementById('notice').textContent='로그인 응답을 확인할 수 없습니다. Even 앱에서 다시 시작하세요.';
}
