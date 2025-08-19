"use client";
import { useState, ChangeEvent, useEffect, KeyboardEvent } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

interface PlayerNameDialogProps {
  onOk: (newName: string) => void;
  onCancel: () => void;
  playerName?: string;
  open: boolean;
}

export default function PlayerNameDialog(props: PlayerNameDialogProps) {
  const { onCancel, onOk, playerName = "Player", open } = props;
  const [name, setName] = useState(playerName);

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.currentTarget.value);
  }

  function handleSubmit() {
    onOk(name);
  }

  useEffect(() => {
    if (open) setName(playerName);
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      onOk(name);
    }
  }

  return (
    <Dialog open={open} onClose={onCancel} fullWidth>
      <DialogTitle>Player Name</DialogTitle>
      <DialogContent>
        <DialogContentText>Enter Player Name:</DialogContentText>
        <TextField
          fullWidth
          autoFocus
          onFocus={(e) => e.target.select()}
          required
          margin="dense"
          value={name}
          onChange={handleNameChange}
          onKeyDown={handleKeyDown}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSubmit}>Submit</Button>
      </DialogActions>
    </Dialog>
  );
}
