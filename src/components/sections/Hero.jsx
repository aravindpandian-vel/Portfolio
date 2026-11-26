
import { Box, Container, Typography, Button, Stack, Chip } from "@mui/material";
import { NavLink } from "react-router-dom";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import profileImage from "../../assets/profilee.png";

const colors = {
  cobalt: "#2A3BF5",
  snow: "#F6F4EE",
  lime: "#D6FF3D",
  background: "#090B18",
  surface: "#11152B",
  border: "#30385C",
  muted: "#A8AEC5",
};

export default function Hero() {
  return (
    <Box
      component="section"
      sx={{
        minHeight: { xs: "auto", md: "calc(100vh - 76px)" },
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        py: { xs: 8, md: 5 },
        background: `
          radial-gradient(ellipse at 78% 45%, rgba(42,59,245,0.19), transparent 42%),
          linear-gradient(rgba(48,56,92,0.10) 1px, transparent 1px),
          linear-gradient(90deg, rgba(48,56,92,0.10) 1px, transparent 1px),
          ${colors.background}
        `,
        backgroundSize: "auto, 48px 48px, 48px 48px, auto",

        "&::before": {
          content: '""',
          position: "absolute",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: colors.cobalt,
          filter: "blur(160px)",
          opacity: 0.16,
          right: "5%",
          top: "15%",
          pointerEvents: "none",
        },

        "@keyframes heroReveal": {
          from: { opacity: 0, transform: "translateY(25px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },

        "@keyframes portraitFloat": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-9px)" },
        },

        "@keyframes orbit": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
            alignItems: "center",
            gap: { xs: 7, md: 5 },
          }}
        >
          {/* INTRODUCTION */}
          <Box sx={{ animation: "heroReveal .8s ease both" }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 3 }}
            >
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
                  fontSize: { xs: 10, sm: 11 },
                  letterSpacing: 2,
                }}
              >
                INTRODUCING / ARAVIND D.
              </Typography>
            </Stack>

            <Chip
              label="FIRST-YEAR COMPUTER SCIENCE STUDENT"
              variant="outlined"
              sx={{
                color: colors.lime,
                borderColor: "rgba(214,255,61,0.35)",
                background: "rgba(214,255,61,0.05)",
                fontFamily: "JetBrains Mono",
                fontSize: "0.64rem",
                letterSpacing: "0.06em",
                mb: 3,
                height: 32,
              }}
            />

            <Typography
              sx={{
                color: colors.snow,
                fontSize: {
                  xs: "3.25rem",
                  sm: "4.2rem",
                  md: "5rem",
                  lg: "5.8rem",
                },
                fontWeight: 850,
                letterSpacing: "-0.075em",
                lineHeight: 0.98,
              }}
            >
              Building
              <br />
              beyond the
              <br />
              <Box
                component="span"
                sx={{
                  color: colors.lime,
                  textShadow: "0 0 35px rgba(214,255,61,0.18)",
                }}
              >
                ordinary.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: colors.muted,
                fontSize: { xs: "0.98rem", md: "1.08rem" },
                lineHeight: 1.9,
                maxWidth: 510,
                mt: 3,
              }}
            >
              I'm Aravind — a Computer Science student exploring software,
              cloud technology, and the systems that power the digital world.
              Learning by building. Growing through experimentation.
            </Typography>

            <Typography
              sx={{
                color: colors.snow,
                fontFamily: "JetBrains Mono",
                fontSize: { xs: 11, md: 12 },
                letterSpacing: "0.04em",
                mt: 2.5,
              }}
            >
              CLOUD ENGINEERING
              <Box component="span" sx={{ color: colors.lime, mx: 1 }}>
                /
              </Box>
              SOFTWARE DEVELOPMENT
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                mt: 4,
                alignItems: { xs: "stretch", sm: "center" },
              }}
            >
              <Button
                component={NavLink}
                to="/projects"
                variant="contained"
                color="secondary"
                size="large"
                endIcon={<ArrowOutwardIcon />}
                sx={{
                  color: colors.background,
                  py: 1.7,
                  px: 3,
                  fontWeight: 750,
                  "&:hover": {
                    backgroundColor: "#E5FF75",
                    transform: "translateY(-3px)",
                  },
                  transition: "all .25s ease",
                }}
              >
                Explore my work
              </Button>

              <Button
                component={NavLink}
                to="/contact"
                variant="outlined"
                size="large"
                sx={{
                  color: colors.snow,
                  borderColor: colors.border,
                  py: 1.7,
                  px: 3,
                  "&:hover": {
                    borderColor: colors.lime,
                    color: colors.lime,
                    backgroundColor: "rgba(214,255,61,0.04)",
                  },
                }}
              >
                Let's connect
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={2.5}
              sx={{
                mt: 5,
                flexWrap: "wrap",
                rowGap: 1.5,
              }}
            >
              {["CURIOUS MIND", "CONTINUOUS LEARNING", "BUILDING IN PUBLIC"].map(
                (item) => (
                  <Typography
                    key={item}
                    sx={{
                      color: "#707995",
                      fontFamily: "JetBrains Mono",
                      fontSize: "0.6rem",
                      letterSpacing: "0.05em",
                    }}
                  >
                    / {item}
                  </Typography>
                )
              )}
            </Stack>
          </Box>

          {/* PROFILE PORTRAIT */}
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: 440, sm: 530, md: 570 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "heroReveal 1s ease .2s both",
            }}
          >
            {/* Background glow */}
            <Box
              sx={{
                position: "absolute",
                width: { xs: 270, sm: 390, md: 470 },
                height: { xs: 270, sm: 390, md: 470 },
                borderRadius: "50%",
                background: colors.cobalt,
                filter: "blur(115px)",
                opacity: 0.19,
              }}
            />

            {/* Decorative orbit */}
            <Box
              sx={{
                position: "absolute",
                width: { xs: 300, sm: 440, md: 510 },
                height: { xs: 300, sm: 440, md: 510 },
                borderRadius: "50%",
                border: "1px solid rgba(42,59,245,0.4)",
                animation: "orbit 35s linear infinite",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  bgcolor: colors.lime,
                  top: "17%",
                  left: "15%",
                  boxShadow: "0 0 20px rgba(214,255,61,.8)",
                },
              }}
            />

            {/* Portrait frame */}
            <Box
              sx={{
                position: "relative",
                width: { xs: 270, sm: 350, md: 390 },
                height: { xs: 350, sm: 455, md: 500 },
                zIndex: 2,
                borderRadius: {
                  xs: "135px 135px 22px 22px",
                  md: "195px 195px 24px 24px",
                },
                padding: "1px",
                background: `
                  linear-gradient(
                    155deg,
                    rgba(214,255,61,.8),
                    rgba(42,59,245,.65) 45%,
                    rgba(48,56,92,.6)
                  )
                `,
                boxShadow: "0 30px 100px rgba(0,0,0,.45)",
                animation: "portraitFloat 6s ease-in-out infinite",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: "inherit",
                  position: "relative",
                  bgcolor: colors.surface,
                }}
              >
                <Box
                  component="img"
                  src={profileImage}
                  alt="Portrait of Aravind D."
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",
                    objectPosition: "center top",
                    filter: "grayscale(100%) contrast(1.08)",
                    transition: "transform .7s ease, filter .7s ease",
                    "&:hover": {
                      transform: "scale(1.045)",
                      filter: "grayscale(55%) contrast(1.08)",
                    },
                  }}
                />

                {/* Bottom portrait gradient */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: `
                      linear-gradient(
                        to top,
                        rgba(9,11,24,.96) 0%,
                        rgba(9,11,24,.35) 24%,
                        transparent 55%
                      )
                    `,
                    pointerEvents: "none",
                  }}
                />

                {/* Name overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    p: { xs: 2.5, md: 3 },
                  }}
                >
                  <Typography
                    sx={{
                      color: colors.lime,
                      fontFamily: "JetBrains Mono",
                      fontSize: 10,
                      letterSpacing: 2,
                      mb: 1,
                    }}
                  >
                    THE JOURNEY
                  </Typography>

                  <Typography
                    sx={{
                      color: colors.snow,
                      fontWeight: 850,
                      fontSize: { xs: 25, md: 31 },
                      letterSpacing: "-0.05em",
                    }}
                  >
                    Aravind D.
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(246,244,238,.75)",
                      fontSize: 12,
                      mt: 0.5,
                    }}
                  >
                    Cloud & Software Engineering Enthusiast
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Floating identity label */}
            <Box
              sx={{
                position: "absolute",
                zIndex: 3,
                top: { xs: "7%", md: "10%" },
                right: { xs: 0, md: "-1%" },
                p: 1.7,
                bgcolor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 2,
                boxShadow: "0 12px 35px rgba(0,0,0,.3)",
              }}
            >
              <Typography
                sx={{
                  color: colors.lime,
                  fontFamily: "JetBrains Mono",
                  fontSize: 10,
                  letterSpacing: 1,
                }}
              >
                01 / THE BUILDER
              </Typography>

              <Typography
                sx={{
                  color: colors.snow,
                  fontSize: 11,
                  mt: 0.7,
                }}
              >
                Curious by design.
              </Typography>
            </Box>

            {/* Bottom floating label */}
            <Box
              sx={{
                position: "absolute",
                zIndex: 3,
                bottom: { xs: "5%", md: "8%" },
                left: { xs: 0, md: "-2%" },
                px: 2,
                py: 1.5,
                bgcolor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 2,
                boxShadow: "0 12px 35px rgba(0,0,0,.3)",
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    bgcolor: colors.lime,
                    boxShadow: "0 0 12px rgba(214,255,61,.7)",
                  }}
                />

                <Typography
                  sx={{
                    color: colors.snow,
                    fontFamily: "JetBrains Mono",
                    fontSize: 10,
                    letterSpacing: 1,
                  }}
                >
                  ALWAYS LEARNING
                </Typography>
              </Stack>
            </Box>
          </Box>
        </Box>

        {/* Bottom scroll indicator */}
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={1}
          sx={{ mt: { xs: 4, md: 1 }, color: "#707995" }}
        >
          <ArrowDownwardRoundedIcon sx={{ fontSize: 15 }} />
          <Typography
            sx={{
              fontFamily: "JetBrains Mono",
              fontSize: 9,
              letterSpacing: 2,
            }}
          >
            SCROLL TO EXPLORE
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
