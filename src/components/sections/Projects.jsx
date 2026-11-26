import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Chip,
  Stack,
  Button,
  Divider,
  Collapse,
  IconButton,
} from "@mui/material";

import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import GitHubIcon from "@mui/icons-material/GitHub";

const colors = {
  cobalt: "#2A3BF5",
  lime: "#D6FF3D",
  snow: "#F6F4EE",
  background: "#090B18",
  surface: "#11152B",
  card: "#191E38",
  border: "#30385C",
  muted: "#A8AEC5",
};

const explorations = [
  {
    number: "01",
    title: "Cloud Infrastructure",
    description:
      "Exploring AWS services, cloud architecture, infrastructure fundamentals and the systems behind scalable applications.",
    technologies: ["AWS", "Networking", "Cloud Computing"],
    icon: <CloudRoundedIcon />,
  },
  {
    number: "02",
    title: "Python & Systems",
    description:
      "Strengthening Python programming and exploring how software can automate tasks and solve practical problems.",
    technologies: ["Python", "Programming", "Automation"],
    icon: <TerminalRoundedIcon />,
  },
  {
    number: "03",
    title: "Computer Science Foundations",
    description:
      "Building a stronger foundation in C, data structures, algorithms and problem-solving.",
    technologies: ["C", "DSA", "Problem Solving"],
    icon: <AccountTreeRoundedIcon />,
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: colors.background,
        color: colors.snow,
        pb: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        {/* PAGE INTRODUCTION */}
        <Box sx={{ pt: { xs: 9, md: 13 }, pb: { xs: 6, md: 9 } }}>
          <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
            <Box
              sx={{
                width: 28,
                height: 2,
                bgcolor: colors.lime,
              }}
            />
            <Typography
              sx={{
                color: colors.lime,
                fontFamily: "JetBrains Mono",
                fontSize: 12,
                letterSpacing: 2,
              }}
            >
              SELECTED WORK & EXPLORATIONS
            </Typography>
          </Stack>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: 43, sm: 58, md: 76 },
              fontWeight: 800,
              letterSpacing: "-0.055em",
              lineHeight: 1.05,
              maxWidth: 850,
            }}
          >
            Ideas into
            <Box component="span" sx={{ color: colors.lime }}>
              {" "}
              experience.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 3,
              maxWidth: 650,
              color: colors.muted,
              fontSize: { xs: 15, md: 17 },
              lineHeight: 1.9,
            }}
          >
            A growing collection of things I build, concepts I explore and
            technical directions I pursue. Each step is part of becoming a
            better engineer.
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            sx={{ mt: 4 }}
          >
            <Chip
              label="Personal projects"
              variant="outlined"
              sx={{ color: colors.snow, borderColor: colors.border }}
            />
            <Chip
              label="Cloud computing"
              variant="outlined"
              sx={{ color: colors.snow, borderColor: colors.border }}
            />
            <Chip
              label="Software development"
              variant="outlined"
              sx={{ color: colors.snow, borderColor: colors.border }}
            />
          </Stack>
        </Box>

        {/* FEATURED PROJECT */}
        <Box sx={{ mb: 10 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 3 }}
          >
            <Typography
              sx={{
                fontFamily: "JetBrains Mono",
                fontSize: 12,
                color: colors.muted,
                letterSpacing: 1.5,
              }}
            >
              01 / FEATURED PROJECT
            </Typography>

            <Chip
              label="Personal project"
              size="small"
              sx={{
                color: colors.lime,
                bgcolor: "rgba(214,255,61,0.08)",
                border: "1px solid rgba(214,255,61,0.2)",
              }}
            />
          </Stack>

          <Paper
            elevation={0}
            sx={{
              overflow: "hidden",
              bgcolor: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: 4,
            }}
          >
            <Box
              sx={{
                p: { xs: 3, md: 5 },
                background:
                  "radial-gradient(ellipse at 90% 10%, rgba(42,59,245,0.24), transparent 50%)",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", md: "center" }}
                spacing={3}
              >
                <Box sx={{ maxWidth: 650 }}>
                  <Typography
                    sx={{
                      color: colors.lime,
                      fontFamily: "JetBrains Mono",
                      fontSize: 12,
                      mb: 2,
                    }}
                  >
                    WEB DEVELOPMENT / PERSONAL BRAND
                  </Typography>

                  <Typography
                    variant="h2"
                    sx={{
                      fontSize: { xs: 30, md: 44 },
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                    }}
                  >
                    Personalised Portfolio
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.muted,
                      mt: 2,
                      lineHeight: 1.9,
                      fontSize: 15,
                    }}
                  >
                    A personal digital space designed to present my
                    engineering interests, technical direction, projects and
                    journey through a distinctive, modern web experience.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: { xs: "100%", md: 190 },
                    minHeight: 150,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 3,
                    border: "1px solid rgba(214,255,61,0.2)",
                    bgcolor: "rgba(42,59,245,0.12)",
                  }}
                >
                  <CodeRoundedIcon
                    sx={{ fontSize: 76, color: colors.lime }}
                  />
                </Box>
              </Stack>

              <Stack
                direction="row"
                flexWrap="wrap"
                useFlexGap
                spacing={1}
                sx={{ mt: 4 }}
              >
                {["React", "Vite", "Material UI", "JavaScript", "Responsive UI"].map(
                  (technology) => (
                    <Chip
                      key={technology}
                      label={technology}
                      size="small"
                      sx={{
                        color: colors.snow,
                        bgcolor: colors.card,
                        border: `1px solid ${colors.border}`,
                      }}
                    />
                  )
                )}
              </Stack>

              <Divider sx={{ borderColor: colors.border, my: 3 }} />

              <Button
                onClick={() => setExpanded(!expanded)}
                endIcon={
                  expanded ? (
                    <ExpandLessRoundedIcon />
                  ) : (
                    <ExpandMoreRoundedIcon />
                  )
                }
                sx={{
                  color: colors.lime,
                  fontWeight: 700,
                  textTransform: "none",
                  px: 0,
                  "&:hover": { bgcolor: "transparent", opacity: 0.8 },
                }}
              >
                {expanded ? "Show less" : "Explore project"}
              </Button>

              <Collapse in={expanded} unmountOnExit>
                <Box
                  sx={{
                    mt: 2,
                    pt: 3,
                    borderTop: `1px solid ${colors.border}`,
                  }}
                >
                  <Typography fontWeight={700} mb={1}>
                    The idea behind it
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.muted,
                      lineHeight: 1.9,
                      fontSize: 14,
                    }}
                  >
                    More than an online introduction, this portfolio is
                    designed as a structured representation of my interests
                    and development as an aspiring cloud and software
                    engineer. It brings together professional presentation,
                    responsive design and interactive elements.
                  </Typography>

                  <Typography fontWeight={700} mt={3} mb={1}>
                    What it brings together
                  </Typography>

                  <Stack spacing={1}>
                    {[
                      "A consistent visual identity and professional presentation.",
                      "Dedicated pages for projects, skills, interests and contact.",
                      "Responsive layouts for desktop, tablet and mobile.",
                      "An evolving space to showcase future technical work.",
                    ].map((item) => (
                      <Stack
                        key={item}
                        direction="row"
                        spacing={1.5}
                        alignItems="flex-start"
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            bgcolor: colors.lime,
                            mt: 1,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          sx={{
                            color: colors.muted,
                            fontSize: 14,
                            lineHeight: 1.7,
                          }}
                        >
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Collapse>
            </Box>
          </Paper>
        </Box>

        {/* ENGINEERING EXPLORATIONS */}
        <Box sx={{ mb: 10 }}>
          <Typography
            sx={{
              color: colors.muted,
              fontFamily: "JetBrains Mono",
              fontSize: 12,
              letterSpacing: 1.5,
              mb: 2,
            }}
          >
            02 / AREAS OF EXPLORATION
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 29, md: 40 },
              letterSpacing: "-0.04em",
              mb: 2,
            }}
          >
            What I'm exploring.
          </Typography>

          <Typography
            sx={{
              color: colors.muted,
              maxWidth: 620,
              lineHeight: 1.8,
              mb: 4,
            }}
          >
            Beyond individual projects, these are the technical areas I'm
            actively developing my understanding of.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2.5,
            }}
          >
            {explorations.map((item) => (
              <Paper
                key={item.number}
                elevation={0}
                sx={{
                  p: 3,
                  minHeight: 260,
                  bgcolor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 3,
                  transition: "transform .25s ease, border-color .25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: colors.cobalt,
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  mb={3}
                >
                  <Box sx={{ color: colors.lime }}>{item.icon}</Box>
                  <Typography
                    sx={{
                      color: colors.muted,
                      fontFamily: "JetBrains Mono",
                      fontSize: 12,
                    }}
                  >
                    {item.number}
                  </Typography>
                </Stack>

                <Typography variant="h6" fontWeight={750} mb={1.5}>
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: colors.muted,
                    fontSize: 14,
                    lineHeight: 1.8,
                    mb: 3,
                  }}
                >
                  {item.description}
                </Typography>

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  useFlexGap
                  spacing={0.8}
                >
                  {item.technologies.map((technology) => (
                    <Chip
                      key={technology}
                      label={technology}
                      size="small"
                      variant="outlined"
                      sx={{
                        color: colors.muted,
                        borderColor: colors.border,
                        fontSize: 11,
                      }}
                    />
                  ))}
                </Stack>
              </Paper>
            ))}
          </Box>
        </Box>

        {/* CLOSING SECTION */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            bgcolor: colors.card,
            border: `1px solid ${colors.border}`,
            backgroundImage:
              "radial-gradient(ellipse at 100% 0%, rgba(42,59,245,0.2), transparent 55%)",
          }}
        >
          <Typography
            sx={{
              color: colors.lime,
              fontFamily: "JetBrains Mono",
              fontSize: 12,
              letterSpacing: 1.5,
              mb: 2,
            }}
          >
            THE WORK CONTINUES
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 27, md: 36 },
              letterSpacing: "-0.035em",
              maxWidth: 600,
            }}
          >
            Still learning. Still building. Always moving forward.
          </Typography>

          <Typography
            sx={{
              color: colors.muted,
              lineHeight: 1.8,
              mt: 2,
              maxWidth: 600,
              fontSize: 14,
            }}
          >
            This collection will grow as I turn what I learn into practical
            engineering work. The next project is always an opportunity to
            understand something better.
          </Typography>

          <Button
            component="a"
            href="https://github.com/aravindpandian-vel"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            startIcon={<GitHubIcon />}
            endIcon={<ArrowOutwardRoundedIcon />}
            sx={{
              mt: 3,
              color: colors.snow,
              borderColor: colors.border,
              borderRadius: 2,
              px: 2.5,
              py: 1.2,
              textTransform: "none",
              "&:hover": {
                borderColor: colors.lime,
                bgcolor: "rgba(214,255,61,0.05)",
              },
            }}
          >
            Visit my GitHub
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}