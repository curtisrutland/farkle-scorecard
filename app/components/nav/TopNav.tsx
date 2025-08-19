"use client";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";

interface TopNavProps {
  title: string;
}

export default function TopNav(props: TopNavProps) {
  const { title } = props;
  return (
    <AppBar position="sticky" color="secondary">
      <Toolbar sx={{ justifyContent: "center" }}>
        <Typography
          color="inherit"
          variant="h6"
          component={Link}
          href="/"
          sx={{ textDecoration: "none" }}
        >
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
