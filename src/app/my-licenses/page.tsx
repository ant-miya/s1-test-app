// src/app/my-licenses/page.tsx

// S1シミュレーターのAPIエンドポイント（★ご自身の値に書き換えてください）
const S1_API_ENDPOINT = 'https://3fp9lh5bya.execute-api.ap-northeast-1.amazonaws.com/default/s1-mock-api-python';

// ライセンスの型定義
type License = {
  id: string;
  name: string;
  expiry: string;
};

async function getLicensesFromS1(): Promise<License[]> {
  // わざとキャッシュを無効化し、毎回S1に問い合わせる
  const res = await fetch(S1_API_ENDPOINT, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch data from S1');
  }
  return res.json();
}

export default async function MyLicensesPage() {
  const licenses = await getLicensesFromS1();

  return (
    <main style={{ padding: '2rem' }}>
      <h1>My Licenses (from S1)</h1>
      <p>This data is fetched from our S1 system simulator.</p>
      <ul style={{ marginTop: '1rem' }}>
        {licenses.map((license) => (
          <li key={license.id}>
            <strong>{license.name}</strong> (ID: {license.id}) - Expires on: {license.expiry}
          </li>
        ))}
      </ul>
    </main>
  );
}
