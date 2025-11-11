import { Suspense } from "react";
import { connection } from "next/server";

export async function generateStaticParams() {
  return [{ dynamic: "1" }];
}

async function getData(params) {
  const res = await fetch(`https://api.tvmaze.com/shows/${params.id}`, {
    next: {
      tags: [`show-${params.id}`],
    },
  });
  await new Promise((res) => setTimeout(res, 3000));
  return res.json();
}

function ShowContent({ params, data }) {
  return (
    <dl>
      <dt>Show</dt>
      <dd>{data.name}</dd>
      <dt>Param</dt>
      <dd>{params.id}</dd>
      <dt>Time</dt>
      <dd data-testid="date-now">{new Date().toISOString()}</dd>
    </dl>
  );
}

async function Content(params) {
  await connection();
  const data = await getData(params);

  return (
    <>
      <h2>&lt;NotCachedContent&gt;</h2>
      <ShowContent params={params} data={data} />
    </>
  );
}

async function CachedContent(params) {
  "use cache";

  const data = await getData(params);

  return (
    <>
      <h2>&lt;CachedContent&gt;</h2>
      <ShowContent params={params} data={data} />
    </>
  );
}

export default async function DynamicPage({ params }) {
  const { dynamic } = await params;

  return (
    <main>
      <h1>Dynamic Page: {dynamic}</h1>
      <Suspense fallback={<div>loading...</div>}>
        <Content id={dynamic} />
      </Suspense>
      <CachedContent id={dynamic} />
    </main>
  );
}
