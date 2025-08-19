import { PageProps } from "@/app/pageProps";
import type { Metadata } from "next";
import TestPlayerComponent from "../components/player/TestPlayerComponent";
import Link from "next/link";
import PageContainer from "../components/page/PageContainer";

export const metadata: Metadata = {
  title: "Alt Page",
};

interface PageParameters {
  playerId: string;
}

export default async function Page(props: PageProps<PageParameters>) {
  const { params } = props;
  const { playerId } = await params;
  return (
    <PageContainer title="Test" hideBottomNav>
      <TestPlayerComponent id={playerId} />
      <Link href="/">Home</Link>
    </PageContainer>
  );
}
