import { Suspense } from "react";
import { connection } from "next/server";
import PortfolioClient from "@/components/PortfolioClient";
import { getPortfolioData } from "@/lib/db";
import { DEFAULT_PORTFOLIO_DATA } from "@/lib/default-data";

async function PortfolioLoader() {
  await connection();
  const { data, storage } = await getPortfolioData();
  const currentYear = new Date().getFullYear();
  return (
    <PortfolioClient
      initialData={data}
      initialStorage={storage}
      currentYear={currentYear}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <PortfolioClient
          initialData={DEFAULT_PORTFOLIO_DATA}
          initialStorage="local"
        />
      }
    >
      <PortfolioLoader />
    </Suspense>
  );
}
