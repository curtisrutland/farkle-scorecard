"use client";
import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import Stack from "@mui/material/Stack";
import { Player } from "@/app/store/game/models";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ConfirmDialog from "../dialogs/ConfirmDialog";
import PlayerNameDialog from "../dialogs/PlayerNameDialog";
import { useAppDispatch } from "@/app/store/hooks";
import { actions } from "@/app/store/game";
import { useRouter } from "next/navigation";

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard(props: PlayerCardProps) {
  const { player } = props;
  const dispatch = useAppDispatch();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showEditPlayer, setShowEditPlayer] = useState(false);
  const router = useRouter();

  function handleDeleteClick() {
    setShowConfirmDelete(true);
  }

  function handleDeletePlayerClose() {
    setShowConfirmDelete(false);
  }

  function handleDeletePlayerOk() {
    handleDeletePlayerClose();
    dispatch(actions.deletePlayer(player.id));
  }

  function handleEditClick() {
    setShowEditPlayer(true);
  }

  function handleEditPlayerClose() {
    setShowEditPlayer(false);
  }

  function handleEditPlayerOk(name: string) {
    handleEditPlayerClose();
    dispatch(actions.editPlayerName({ newName: name, playerId: player.id }));
  }

  function handleCardClick() {
    router.push(`/${player.id}`);
  }

  return (
    <>
      <Card variant="outlined">
        <CardActionArea onClick={handleCardClick}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h5" sx={{ flexGrow: 1 }}>
                {player.name}
              </Typography>
              <Typography sx={{ whiteSpace: "nowrap" }} variant="body2">
                Score: {player.totalScore}
              </Typography>
            </Stack>
          </CardContent>
        </CardActionArea>
        <CardActions>
          <Stack direction="row" gap={0}>
            <IconButton color="error" onClick={handleDeleteClick}>
              <DeleteIcon />
            </IconButton>
            <IconButton onClick={handleEditClick}>
              <EditIcon />
            </IconButton>
          </Stack>
        </CardActions>
      </Card>
      <ConfirmDialog
        open={showConfirmDelete}
        title="Delete Player?"
        text={`Are you sure you want to delete ${player.name}'s scorecard? This is permanent and cannot be undone.`}
        onCancel={handleDeletePlayerClose}
        onOk={handleDeletePlayerOk}
      />
      <PlayerNameDialog
        playerName={player.name}
        open={showEditPlayer}
        onOk={handleEditPlayerOk}
        onCancel={handleEditPlayerClose}
      />
    </>
  );
}
