import React from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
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
  Grid,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Assignment,
  People,
  BarChart,
  Logout,
} from "@mui/icons-material";

const drawerWidth = 240;

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut(auth);
  };

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "Complaints", icon: <Assignment />, path: "/complaints" },
    { text: "Users", icon: <People />, path: "/users" },
    { text: "Statistics", icon: <BarChart />, path: "/statistics" },
  ];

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
          Dashboard
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Complaints</Typography>
                <Typography variant="body2">Manage all complaints</Typography>
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/complaints")}>
                  View Complaints
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Users</Typography>
                <Typography variant="body2">View and manage users</Typography>
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/users")}>
                  View Users
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Statistics</Typography>
                <Typography variant="body2">View complaint statistics</Typography>
                <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate("/statistics")}>
                  View Statistics
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}
