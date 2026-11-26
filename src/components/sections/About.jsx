
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

const focusAreas = [
  {
    icon: <CodeRoundedIcon />,
    title: "Software Development",
    description:
      "Building a strong programming foundation and learning to turn ideas into useful, reliable applications.",
    tags: ["Programming", "Problem Solving", "Web Development"],
  },
  {
    icon: <CloudRoundedIcon />,
    title: "Cloud & Infrastructure",
    description:
      "Exploring cloud computing, AWS services, Linux, networking and the foundations of modern infrastructure.",
    tags: ["AWS", "Linux", "Networking"],
  },
  {
    icon: <RocketLaunchRoundedIcon />,
    title: "Building & Experimenting",
    description:
      "Learning by doing — developing projects, experimenting with tools and improving through practical work.",
    tags: ["Projects", "Git", "Continuous Learning"],
  },
];

const facts = [
  ["01", "Currently pursuing", "B.Tech Computer Science"],
  ["02", "Academic year", "First Year"],
  ["03", "Primary interest", "Software & Cloud Technology"],
  ["04", "Mindset", "Learn. Build. Improve."],
];

export default function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: { xs: 7, md: 12 },
        background:
          "radial-gradient(ellipse at 85% 10%, rgba(42,59,245,0.13), transparent 38%)",
      }}
    >
      <Container maxWidth="lg">
        {/* INTRO */}
        <Box sx={{ mb: 8 }}>
          <Typography
            sx={{
              color: "#D6FF3D",
              fontFamily: "JetBrains Mono",
              letterSpacing: 3,
              fontSize: 13,
              mb: 2,
            }}
          >
            / GET TO KNOW ME
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 39, md: 64 },
              maxWidth: 850,
              lineHeight: 1.12,
              mb: 3,
            }}
          >
            More than a student.
            <Box component="span" sx={{ color: "#D6FF3D" }}>
              {" "}A builder in progress.
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 760,
              fontSize: { xs: 16, md: 19 },
              lineHeight: 1.9,
              color: "#A8AEC5",
            }}
          >
            I'm Aravind D., a first-year Computer Science engineering
            student at SRM Institute of Science and Technology.
            I'm interested in understanding how technology works,
            building practical solutions and developing the skills
            needed to create meaningful software.
          </Typography>

          <Typography
            sx={{
              maxWidth: 760,
              fontSize: { xs: 16, md: 19 },
              lineHeight: 1.9,
              color: "#A8AEC5",
              mt: 2,
            }}
          >
            My current learning journey spans programming, software
            development and cloud computing. I believe strong
            fundamentals, consistent experimentation and real-world
            projects matter more than simply collecting technologies
            or certificates.
          </Typography>
        </Box>

        {/* QUICK FACTS */}
        <Grid container spacing={2} sx={{ mb: 10 }}>
          {facts.map(([number, label, value]) => (
            <Grid item xs={12} sm={6} md={3} key={number}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: "100%",
                  bgcolor: "#11152B",
                  border: "1px solid #30385C",
                  borderRadius: 3,
                  transition: "all .3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: "#2A3BF5",
                    boxShadow: "0 12px 35px rgba(42,59,245,.12)",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "#D6FF3D",
                    fontFamily: "JetBrains Mono",
                    fontSize: 13,
                    mb: 2,
                  }}
                >
                  {number} /
                </Typography>
                <Typography color="text.secondary" fontSize={13}>
                  {label}
                </Typography>
                <Typography fontWeight={700} sx={{ mt: 1 }}>
                  {value}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* EDUCATION */}
        <Box sx={{ mb: 10 }}>
          <Stack direction="row" spacing={2} alignItems="center" mb={3}>
            <SchoolRoundedIcon sx={{ color: "#D6FF3D", fontSize: 30 }} />
            <Typography variant="h4" fontWeight={750}>
              Education
            </Typography>
          </Stack>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              bgcolor: "#11152B",
              border: "1px solid #30385C",
              borderRadius: 3,
              position: "relative",
              overflow: "hidden",
              "&::after": {
                content: '""',
                position: "absolute",
                width: 4,
                top: 0,
                bottom: 0,
                left: 0,
                bgcolor: "#D6FF3D",
              },
            }}
          >
            <Typography
              sx={{
                color: "#D6FF3D",
                fontFamily: "JetBrains Mono",
                fontSize: 12,
                mb: 1,
              }}
            >
              CURRENTLY PURSUING
            </Typography>
            <Typography variant="h5" fontWeight={750}>
              B.Tech — Computer Science and Engineering
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              SRM Institute of Science and Technology
            </Typography>
            <Chip
              label="First Year · CSE-D"
              sx={{
                mt: 2,
                color: "#D6FF3D",
                bgcolor: "rgba(214,255,61,.08)",
                border: "1px solid rgba(214,255,61,.2)",
              }}
            />
          </Paper>
        </Box>

        {/* FOCUS AREAS */}
        <Box sx={{ mb: 10 }}>
          <Typography
            sx={{
              color: "#D6FF3D",
              fontFamily: "JetBrains Mono",
              fontSize: 13,
              letterSpacing: 2,
              mb: 2,
            }}
          >
            / WHAT I'M EXPLORING
          </Typography>

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ mb: 4, fontSize: { xs: 30, md: 42 } }}
          >
            Areas of focus.
          </Typography>

          <Grid container spacing={3}>
            {focusAreas.map((item) => (
              <Grid item xs={12} md={4} key={item.title}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3.5,
                    height: "100%",
                    minHeight: 285,
                    bgcolor: "#11152B",
                    border: "1px solid #30385C",
                    borderRadius: 3,
                    transition: "all .3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      borderColor: "#D6FF3D",
                      boxShadow: "0 15px 40px rgba(0,0,0,.2)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      color: "#D6FF3D",
                      mb: 3,
                      "& svg": { fontSize: 32 },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography variant="h6" fontWeight={750} mb={1.5}>
                    {item.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    lineHeight={1.8}
                    fontSize={14}
                  >
                    {item.description}
                  </Typography>

                  <Stack
                    direction="row"
                    flexWrap="wrap"
                    gap={1}
                    sx={{ mt: 3 }}
                  >
                    {item.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: "#30385C",
                          color: "#A8AEC5",
                        }}
                      />
                    ))}
                  </Stack>
                     </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* PERSONAL PHILOSOPHY */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            bgcolor: "#191E38",
            border: "1px solid #30385C",
            borderRadius: 4,
            backgroundImage:
              "linear-gradient(120deg, rgba(42,59,245,.15), transparent 65%)",
          }}
        >
          <Typography
            sx={{
              color: "#D6FF3D",
              fontFamily: "JetBrains Mono",
              fontSize: 12,
              letterSpacing: 2,
              mb: 2,
            }}
          >
            / MY APPROACH
          </Typography>

          <Typography
            variant="h4"
            fontWeight={800}
            sx={{
              maxWidth: 800,
              lineHeight: 1.35,
              fontSize: { xs: 25, md: 38 },
            }}
          >
            "Don't just learn how something works.
            Understand it. Build with it. Make it better."
          </Typography>

          <Divider sx={{ borderColor: "#30385C", my: 3 }} />

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography color="text.secondary" fontSize={14}>
              The mindset behind my journey
            </Typography>
            <ArrowOutwardRoundedIcon
              sx={{ color: "#D6FF3D", fontSize: 18 }}
            />
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
