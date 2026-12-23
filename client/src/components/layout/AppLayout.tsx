import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { getHealthStatus } from "../../services/healthService";
import "../../App.css";

import {
  Avatar,
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const navigationItems = [
  { label: "Dashboard", path: "/dashboard", icon: DashboardOutlinedIcon },
  { label: "My Passbook", path: "/passbook", icon: MenuBookOutlinedIcon },
  { label: "Upload Records", path: "/upload", icon: CloudUploadOutlinedIcon },
  {
    label: "Earnings Analytics",
    path: "/analytics",
    icon: BarChartOutlinedIcon,
  },
  {
    label: "Income & Expenses",
    path: "/finances",
    icon: AccountBalanceWalletOutlinedIcon,
  },
  {
    label: "Benefits & Schemes",
    path: "/benefits",
    icon: VolunteerActivismOutlinedIcon,
  },
  { label: "Earnings Coach", path: "/coach", icon: AutoAwesomeOutlinedIcon },
  { label: "Reports", path: "/reports", icon: DescriptionOutlinedIcon },
  { label: "My Profile", path: "/profile", icon: PersonOutlineOutlinedIcon },
];

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeSection =
    navigationItems.find((item) => item.path === location.pathname)?.label ??
    "Dashboard";

  const [apiStatus, setApiStatus] = useState<
    "checking" | "healthy" | "degraded" | "unreachable"
  >("checking");

  useEffect(() => {
    let isMounted = true;

    getHealthStatus()
      .then((data) => {
        if (isMounted) {
          setApiStatus(
            data.success && data.services.database === "connected"
              ? "healthy"
              : "degraded",
          );
        }
      })
      .catch(() => {
        if (isMounted) {
          setApiStatus("unreachable");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Box className="app-shell">
      <Box component="aside" className="sidebar">
        <Box className="brand">
          <Box className="brand-mark">G</Box>
          <Typography className="brand-name">GigPassbook</Typography>
        </Box>

        <Typography className="nav-caption">WORKSPACE</Typography>

        <List className="navigation-list">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const selected = location.pathname === item.path;

            return (
              <Tooltip
                key={item.label}
                title={item.label}
                placement="right"
                arrow
              >
                <ListItemButton
                  key={item.label}
                  selected={selected}
                  onClick={() => navigate(item.path)}
                  className="navigation-item"
                  aria-current={selected ? "page" : undefined}
                >
                  <ListItemIcon className="navigation-icon">
                    <Icon />
                  </ListItemIcon>

                  <ListItemText
                    primary={item.label}
                    className="navigation-text"
                  />
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>

        <Box className="sidebar-footer">
          <Divider />

          <Typography variant="caption">
            Your work. Your earnings. Your records.
          </Typography>

          <Typography variant="caption" className="version-text">
            GigPassbook · Foundation
          </Typography>
        </Box>
      </Box>

      <Box component="main" className="main-area">
        <Box component="header" className="topbar">
          <Box>
            <Typography variant="body2" color="text.secondary">
              WORKER WORKSPACE
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {activeSection}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Backend: {apiStatus}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box className="notification-icon">
              <NotificationsNoneOutlinedIcon />
            </Box>

            <Divider orientation="vertical" flexItem />

            <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
              <Avatar className="profile-avatar">A</Avatar>

              <Box className="profile-details">
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Worker account
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Personal workspace
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Box>

        <Outlet />
      </Box>
    </Box>
  );
}

export default AppLayout;
