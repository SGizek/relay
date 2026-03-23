async function test() {
  const registerRes = await fetch('http://localhost:3000/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'tautology',
      version: '1.0.0',
      source: 'github',
      repo: 'user/repo',
      file: 'dist/index.js'
    })
  });
  console.log('Register Response:', await registerRes.json());

  const resolveRes = await fetch('http://localhost:3000/tautology@1.0.0', {
    method: 'GET',
    redirect: 'manual'
  });
  console.log('Resolve Status:', resolveRes.status);
  console.log('Resolve Redirect To:', resolveRes.headers.get('location'));

  const resolveLatestRes = await fetch('http://localhost:3000/tautology@latest', {
    method: 'GET',
    redirect: 'manual'
  });
  console.log('Resolve Latest Status:', resolveLatestRes.status);
  console.log('Resolve Latest Redirect To:', resolveLatestRes.headers.get('location'));
}

test();
