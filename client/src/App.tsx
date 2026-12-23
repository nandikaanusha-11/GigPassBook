import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getHealthStatus } from "./services/healthService";
import "./App.css";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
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
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";

const navigationItems = [
  { label: "Dashboard", path: "/dashboard", icon: DashboardOutlinedIcon },
  { label: "My Passbook", path: "/passbook", icon: MenuBookOutlinedIcon },
  { label: "Upload Records", path: "/upload", icon: CloudUploadOutlinedIcon },
  { label: "Earnings Analytics", path: "/analytics", icon: BarChartOutlinedIcon },
  { label: "Income & Expenses", path: "/finances", icon: AccountBalanceWalletOutlinedIcon },
  { label: "Benefits & Schemes", path: "/benefits", icon: VolunteerActivismOutlinedIcon },
  { label: "Earnings Coach", path: "/coach", icon: AutoAwesomeOutlinedIcon },
  { label: "Reports", path: "/reports", icon: DescriptionOutlinedIcon },
  { label: "My Profile", path: "/profile", icon: PersonOutlineOutlinedIcon },
];

const overviewCards = [
  {
    label: "Total earnings",
    value: "₹24,850",
    note: "Across connected records",
    icon: AccountBalanceOutlinedIcon,
  },
  {
    label: "Working days",
    value: "22 days",
    note: "Recorded this month",
    icon: AccessTimeOutlinedIcon,
  },
  {
    label: "Earnings trend",
    value: "+12.8%",
    note: "Compared with last month",
    icon: TrendingUpOutlinedIcon,
  },
];

function App() {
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
            : "degraded"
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
            const selected = activeSection === item.label;

            return (
              <ListItemButton
                key={item.label}
                selected={location.pathname === item.path}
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

        <Box className="page-content">
          <Box className="welcome-section">
            <Box>
              <Typography variant="h4" className="welcome-title">
                Your work, all in one place.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Track your earnings, understand your work history and stay
                informed about your benefits.
              </Typography>
            </Box>
            <Box className="sample-label">SAMPLE DASHBOARD DATA</Box>
          </Box>

          {activeSection === "Dashboard" ? (
            <>
              <Box className="overview-grid">
                {overviewCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <Card key={card.label} className="overview-card">
                      <CardContent>
                        <Stack
                           direction="row"
                           sx={{ justifyContent: "space-between", alignItems: "center" }}
                           >
                          <Typography color="text.secondary" variant="body2">
                            {card.label}
                          </Typography>
                          <Box className="overview-icon">
                            <Icon />
                          </Box>
                        </Stack>
                        <Typography variant="h4" className="overview-value">
                          {card.value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {card.note}
                        </Typography>
                      </CardContent>
                    </Card>
                  );
                })}
              </Box>

              <Box className="content-grid">
                <Card className="content-card">
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Earnings overview
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      Your consolidated earnings will appear here once records
                      are uploaded and verified.
                    </Typography>

                    <Box className="empty-chart">
                      <BarChartOutlinedIcon />
                      <Typography sx={{ fontWeight: 600 }}>
                        Earnings analytics
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        No verified earnings data yet.
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>

                <Card className="content-card">
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Get started
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      Build your digital work passbook.
                    </Typography>

                    <Stack spacing={2} sx={{ mt: 3 }}>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <CloudUploadOutlinedIcon color="primary" />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Upload earnings records
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Add statements from your work platforms.
                          </Typography>
                        </Box>
                      </Stack>

                      <Divider />

                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <MenuBookOutlinedIcon color="primary" />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Build your passbook
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Review your consolidated work history.
                          </Typography>
                        </Box>
                      </Stack>

                      <Divider />

                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <VolunteerActivismOutlinedIcon color="primary" />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Explore benefits
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Understand schemes and eligibility.
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Box>
            </>
          ) : (
            <Card className="section-placeholder">
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {activeSection}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  This section will be implemented as part of the GigPassbook
                  development phases.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default App;

