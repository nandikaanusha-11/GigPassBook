import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";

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

function Dashboard() {
  return (
    <Box className="page-content">
      <Box className="welcome-section">
        <Box>
          <Typography variant="h4" className="welcome-title">
            Your work, all in one place.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Track your earnings, understand your work history and stay informed
            about your benefits.
          </Typography>
        </Box>

        <Box className="sample-label">SAMPLE DASHBOARD DATA</Box>
      </Box>

      <Box className="overview-grid">
        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <Card key={card.label} className="overview-card">
              <CardContent>
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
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
              Your consolidated earnings will appear here once records are
              uploaded and verified.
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
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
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

              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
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

              <Stack
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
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
    </Box>
  );
}

export default Dashboard;
