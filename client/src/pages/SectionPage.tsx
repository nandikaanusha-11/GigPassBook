import { Card, CardContent, Typography } from "@mui/material";

interface SectionPageProps {
  title: string;
}

function SectionPage({ title }: SectionPageProps) {
  return (
    <Card className="section-placeholder">
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          This section will be implemented as part of the GigPassbook
          development phases.
        </Typography>
      </CardContent>
    </Card>
  );
}

export default SectionPage;
