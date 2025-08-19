import { PropsWithChildren } from "react";
import Container from "@mui/material/Container";
import TopNav from "@/app/components/nav/TopNav";
import BottomNav from "@/app/components/nav/BottomNav";

interface PageContainerProps extends PropsWithChildren {
  title: string;
  hideBottomNav?: boolean;
}

export default function PageContainer(props: PageContainerProps) {
  const { title, hideBottomNav, children } = props;
  return (
    <>
      <TopNav title={title} />
      <Container maxWidth="md">{children}</Container>
      {!hideBottomNav && <BottomNav />}
    </>
  );
}
