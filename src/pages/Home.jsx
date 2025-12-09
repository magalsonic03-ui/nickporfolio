import {
  Box,
  Typography,
  Chip,
  Avatar,
  Paper,
  Grid,
  Card,
  CardContent,
  Link,
} from "@mui/material";

const Home = () => {
  return (
    <Box
      sx={{
        padding: 4,
        maxWidth: 1100,
        margin: "0 auto",
        background: "linear-gradient(135deg, #0f1c2e, #1d2b44)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          padding: 5,
          textAlign: "center",
          borderRadius: 5,
          mb: 5,
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Avatar
  src="/logo.jpg"
  alt="Profile Picture"
  sx={{
    width: 150,
    height: 150,
    margin: "0 auto",
    mb: 2,
    border: "4px solid #6AB8FF",
  }}
/>

        <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
          Nick Magalso
        </Typography>
        <Typography color="#c9d1d9" variant="h6">
          Tech Learner • Creative Thinker
        </Typography>
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              padding: 3,
              borderRadius: 3,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
              Skills
            </Typography>

            <Chip
              label="JavaScript"
              sx={{ mr: 1, mb: 1, background: "#6AB8FF", color: "#0f1c2e" }}
            />
            <Chip
              label="React"
              sx={{ mr: 1, mb: 1, background: "#7DD3FC", color: "#0f1c2e" }}
            />
            <Chip
              label="SQL"
              sx={{ mr: 1, mb: 1, background: "#93E9BE", color: "#0f1c2e" }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              padding: 3,
              borderRadius: 3,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
              Interests
            </Typography>

            <Chip
              label="Web Development"
              sx={{ mr: 1, mb: 1, background: "#D6BCFA", color: "#0f1c2e" }}
            />
            <Chip
              label="UI/UX Design"
              sx={{ mr: 1, mb: 1, background: "#F6CBA0", color: "#0f1c2e" }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              padding: 3,
              borderRadius: 3,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
              Education
            </Typography>
            <Typography fontWeight="bold">BSIT – CTU Argao</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              padding: 3,
              borderRadius: 3,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
              About
            </Typography>
            <Typography sx={{ lineHeight: 1.8, color: "#d0d7e0" }}>
              I am passionate about building useful digital solutions,
              learning modern technologies, and constantly improving through
              hands-on practice and real experiences.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ mb: 3, mt: 3, textAlign: "center" }}
          >
            Featured Projects
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  borderRadius: 4,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <CardContent>
                  <Typography
                    fontWeight="bold"
                    variant="h6"
                    sx={{ mb: 1, color: "#6AB8FF" }}
                  >
                    Personal Portfolio
                  </Typography>
                  <Typography sx={{ mb: 1, color: "#cfd6e3" }}>
                    A personal portfolio website built using React and MUI with
                    a modern UI and smooth theme.
                  </Typography>
                  <Link href="#" target="_blank" sx={{ color: "#7DD3FC" }}>
                    View Project
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
