import { Box, Typography, Paper } from "@mui/material";

const Section = ({ title, children }) => {
  return (
    <Paper sx={{ padding: 3, marginBottom: 3 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {title}
      </Typography>
      <Box>{children}</Box>
    </Paper>
  );
};

export default Section;
