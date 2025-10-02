import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { doc, getDoc, collection, query, where, onSnapshot } from "firebase/firestore";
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Assignment,
  People,
  BarChart,
  Logout,
} from "@mui/icons-material";

const drawerWidth = 240;

export default function UserDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const dref = doc(db, "users", id);
      const snap = await getDoc(dref);
      if (snap.exists()) {
        setUser({ id: snap.id, ...snap.data() });
      }
    };
    fetchUser();
  }, [id]);

  useEffect(() => {
    const q = query(collection(db, "complaints"), where("userId", "==", id));
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setComplaints(list);
    });
    return () => unsub();
  }, [id]);

  const handleLogout = () => {
    signOut(auth);
  };

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Complaints", icon: <Assignment />, path: "/complaints" },
    { text: "Users", icon: <People />, path: "/users" },
    { text: "Statistics", icon: <BarChart />, path: "/statistics" },
  ];

  if (!user) {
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
          User Detail
        </Typography>
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h5">{user.name}</Typography>
            <Typography>Email: {user.email}</Typography>
            <Typography>Role: {user.role}</Typography>
            <Typography>Block: {user.block}</Typography>
            <Typography>House: {user.house}</Typography>
          </CardContent>
        </Card>
        <Typography variant="h5" gutterBottom>
          Complaints by User
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow
                  key={complaint.id}
                  hover
                  onClick={() => navigate(`/complaints/${complaint.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <TableCell>{complaint.title}</TableCell>
                  <TableCell>{complaint.category}</TableCell>
                  <TableCell>{complaint.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </div>
  );
}
