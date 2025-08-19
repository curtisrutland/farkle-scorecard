"use client";
import { useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Paper from "@mui/material/Paper";
import { useAppDispatch } from "@/app/store/hooks";
import { actions } from "@/app/store/game";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import AddIcon from "@mui/icons-material/Add";
import ConfirmDialog from "../dialogs/ConfirmDialog";
import PlayerNameDialog from "../dialogs/PlayerNameDialog";

export default function BottomNav() {
  const dispatch = useAppDispatch();
  const [confirmNewGameOpen, setConfirmNewGameOpen] = useState(false);
  const [newPlayerDialogOpen, setNewPlayerDialogOpen] = useState(false);

  function handleNewGameClick() {
    setConfirmNewGameOpen(true);
  }

  function handleNewGameDialogClose() {
    setConfirmNewGameOpen(false);
  }

  function handleNewGameDialogOk() {
    handleNewGameDialogClose();
    dispatch(actions.newGame());
  }

  function handleAddPlayerClick() {
    setNewPlayerDialogOpen(true);
  }

  function handleAddPlayerClose() {
    setNewPlayerDialogOpen(false);
  }

  function handleAddPlayerOk(newPlayerName: string) {
    dispatch(actions.addPlayer(newPlayerName));
    handleAddPlayerClose();
  }

  return (
    <>
      <Paper
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
        }}
        elevation={3}
      >
        <BottomNavigation showLabels>
          <BottomNavigationAction
            label="Add Player"
            icon={<AddIcon />}
            onClick={handleAddPlayerClick}
          />
          <BottomNavigationAction
            label="New Game"
            icon={<RestartAltIcon />}
            onClick={handleNewGameClick}
          />
        </BottomNavigation>
      </Paper>
      {/* Confirmation Dialog for resetting game */}
      <ConfirmDialog
        onCancel={handleNewGameDialogClose}
        onOk={handleNewGameDialogOk}
        open={confirmNewGameOpen}
        title="New Game?"
        text="Are you sure you want to play a new game? This will reset the current game and all scores will be permanently lost."
      />
      <PlayerNameDialog
        onCancel={handleAddPlayerClose}
        onOk={handleAddPlayerOk}
        open={newPlayerDialogOpen}
        playerName="Player"
      />
    </>
  );
}
