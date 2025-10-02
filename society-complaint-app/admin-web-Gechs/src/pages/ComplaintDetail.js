import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Container,
  Card,
  CardContent,
  Button,
  Chip,
  Box,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Assignment,
  People,
  BarChart,
  Logout,
} from "@mui/icons-material";

const drawerWidth = 240;

export default function ComplaintDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    const fetchComplaint = async () => {
      const dref = doc(db, "complaints", id);
      const snap = await getDoc(dref);
      if (snap.exists()) {
        setComplaint({ id: snap.id, ...snap.data() });
      }
    };
    fetchComplaint();
  }, [id]);

  const handleLogout = () => {
    signOut(auth);
  };

  const changeStatus = async (newStatus) => {
    try {
      const ref = doc(db, "complaints", id);
      await updateDoc(ref, { status: newStatus, updatedAt: serverTimestamp() });
      setComplaint({ ...complaint, status: newStatus });
    } catch (err) {
      console.log("Update error", err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "In Progress":
        return "info";
      case "Resolved":
        return "success";
      default:
        return "default";
    }
  };

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Complaints", icon: <Assignment />, path: "/complaints" },
    { text: "Users", icon: <People />, path: "/users" },
    { text: "Statistics", icon: <BarChart />, path: "/statistics" },
  ];

  if (!complaint) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ display: "flex" }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            GECHS Admin Panel
          </Typography>
          <div style={{ flexGrow: 1 }} />
          <IconButton color="inherit" onClick={handleLogout}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <List>
          {menuItems.map((item) => (
            <ListItem button key={item.text} onClick={() => navigate(item.path)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Container sx={{ mt: 10, ml: `${drawerWidth}px` }}>
        <Typography variant="h4" gutterBottom>
          Complaint Detail
        </Typography>
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h5">{complaint.title}</Typography>
            <Chip label={complaint.status} color={getStatusColor(complaint.status)} sx={{ mt: 1 }} />
          </CardContent>
        </Card>
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">Category</Typography>
            <Typography>{complaint.category}</Typography>
          </CardContent>
        </Card>
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">Submitted by</Typography>
            <Typography>{complaint.userName}</Typography>
            <Typography>Block {complaint.userBlock} • House {complaint.userHouse}</Typography>
          </CardContent>
        </Card>
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">Description</Typography>
            <Typography>{complaint.description}</Typography>
          </CardContent>
        </Card>
        {complaint.imageUrl && (
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6">Attached Image</Typography>
              <img src={complaint.imageUrl} alt="Complaint" style={{ maxWidth: "100%" }} />
            </CardContent>
          </Card>
        )}
        <Box sx={{ mt: 2 }}>
          <Button variant="contained" color="primary" onClick={() => changeStatus("In Progress")} sx={{ mr: 2 }}>
            Set In Progress
          </Button>
          <Button variant="contained" color="success" onClick={() => changeStatus("Resolved")}>
            Mark as Resolved
          </Button>
        </Box>
      </Container>
    </div>
  );
}
