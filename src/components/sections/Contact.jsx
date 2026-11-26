
import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Divider,
  Alert,
} from "@mui/material";

import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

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

const contactDetails = [
  {
    label: "EMAIL",
    value: "aravindsjourney07@gmail.com",
    href: "mailto:aravindsjourney07@gmail.com",
    icon: <EmailRoundedIcon />,
  },
  {
    label: "GITHUB",
    value: "Explore my repositories",
    href: "https://github.com/aravindpandian-vel",
    icon: <GitHubIcon />,
  },
  {
    label: "LINKEDIN",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/aravind-pandian-956549429",
    icon: <LinkedInIcon />,
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setError("Please complete all fields before continuing.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `Hello Aravind,\n\n${form.message}\n\nRegards,\n${form.name}\nReply to: ${form.email}`
    );

    window.location.href = `mailto:aravindsjourney07@gmail.com?subject=${subject}&body=${body}`;
  };

  const fieldStyles = {
    "& .MuiOutlinedInput-root": {
      color: colors.snow,
      bgcolor: colors.background,
      borderRadius: 2,
      "& fieldset": {
        borderColor: colors.border,
      },
      "&:hover fieldset": {
        borderColor: colors.cobalt,
      },
      "&.Mui-focused fieldset": {
        borderColor: colors.lime,
      },
    },
    "& .MuiInputLabel-root": {
      color: colors.muted,
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: colors.lime,
    },
  };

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
        {/* INTRODUCTION */}
        <Box sx={{ pt: { xs: 9, md: 13 }, pb: { xs: 6, md: 8 } }}>
          <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
            <Box sx={{ width: 28, height: 2, bgcolor: colors.lime }} />
            <Typography
              sx={{
                color: colors.lime,
                fontFamily: "JetBrains Mono",
                fontSize: 12,
                letterSpacing: 2,
              }}
            >
              CONTACT / LET'S CONNECT
            </Typography>
          </Stack>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: 43, sm: 60, md: 76 },
              fontWeight: 800,
              letterSpacing: "-0.055em",
              lineHeight: 1.05,
              maxWidth: 850,
            }}
          >
            Good things start with a
            <Box component="span" sx={{ color: colors.lime }}>
              {" "}conversation.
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
            Interested in technology, cloud computing or software
            engineering? Have an idea worth discussing? I'm always open
            to meaningful conversations, learning opportunities and
            professional connections.
          </Typography>
        </Box>

        {/* CONTACT CONTENT */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "0.85fr 1.15fr",
            },
            gap: 3,
            alignItems: "stretch",
          }}
        >
          {/* LEFT COLUMN */}
          <Stack spacing={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 4 },
                bgcolor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: 3,
              }}
            >
              <Typography variant="h5" fontWeight={800} mb={1}>
                Let's connect.
              </Typography>

              <Typography
                sx={{
                  color: colors.muted,
                  fontSize: 14,
                  lineHeight: 1.9,
                  mb: 3,
                }}
              >
                The best conversations begin with curiosity. Reach out
                through any of the channels below.
              </Typography>

              <Stack spacing={2.5}>
                {contactDetails.map((item) => (
                  <Box
                    key={item.label}
                    component="a"
                    href={item.href}
                    target={item.label === "EMAIL" ? undefined : "_blank"}
                    rel={
                      item.label === "EMAIL"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      textDecoration: "none",
                      color: "inherit",
                      p: 1.5,
                      borderRadius: 2,
                      transition: "background .2s ease",
                      "&:hover": {
                        bgcolor: colors.card,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                        color: colors.lime,
                        bgcolor: "rgba(214,255,61,0.08)",
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: "JetBrains Mono",
                          fontSize: 10,
                          color: colors.muted,
                          letterSpacing: 1.5,
                        }}
                      >
                        {item.label}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 600,
                          mt: 0.5,
                          overflowWrap: "anywhere",
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>

                    <ArrowOutwardRoundedIcon
                      sx={{ color: colors.muted, fontSize: 18 }}
                    />
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: colors.card,
                border: `1px solid ${colors.border}`,
                borderRadius: 3,
                backgroundImage:
                  "radial-gradient(circle at 100% 0%, rgba(42,59,245,0.25), transparent 65%)",
              }}
            >
              <LocationOnRoundedIcon
                sx={{ color: colors.lime, fontSize: 27, mb: 1 }}
              />

              <Typography fontWeight={750} mb={1}>
                Based in Chennai
              </Typography>

              <Typography
                sx={{
                  color: colors.muted,
                  fontSize: 13,
                  lineHeight: 1.8,
                }}
              >
                Studying at SRM Institute of Science and Technology,
                exploring opportunities to learn, build and grow.
              </Typography>
            </Paper>
          </Stack>

          {/* RIGHT COLUMN - FORM */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              bgcolor: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: 3,
            }}
          >
            <Typography variant="h5" fontWeight={800} mb={1}>
              Send a message.
            </Typography>

            <Typography
              sx={{
                color: colors.muted,
                fontSize: 14,
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              Have something specific in mind? Write a message below.
            </Typography>

            <Divider sx={{ borderColor: colors.border, mb: 3 }} />

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  required
                  name="name"
                  label="Your name"
                  value={form.name}
                  onChange={handleChange}
                  sx={fieldStyles}
                />

                <TextField
                  fullWidth
                  required
                  type="email"
                  name="email"
                  label="Your email address"
                  value={form.email}
                  onChange={handleChange}
                  sx={fieldStyles}
                />

                <TextField
                  fullWidth
                  required
                  name="subject"
                  label="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  sx={fieldStyles}
                />

                <TextField
                  fullWidth
                  required
                  multiline
                  minRows={5}
                  name="message"
                  label="Your message"
                  value={form.message}
                  onChange={handleChange}
                  sx={fieldStyles}
                />

                {error && (
                  <Alert severity="error">{error}</Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<SendRoundedIcon />}
                  sx={{
                    py: 1.6,
                    bgcolor: colors.cobalt,
                    color: colors.snow,
                    borderRadius: 2,
                    fontWeight: 750,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#4050FF",
                      transform: "translateY(-2px)",
                    },
                    transition: "all .2s ease",
                  }}
                >
                  Continue to email
                </Button>

                <Typography
                  sx={{
                    color: colors.muted,
                    fontSize: 11,
                    textAlign: "center",
                    lineHeight: 1.7,
                  }}
                >
                  This opens your email application with your message
                  prepared. You will need to send it there.
                </Typography>
              </Stack>
            </Box>
          </Paper>
        </Box>

        {/* CLOSING STATEMENT */}
        <Box sx={{ textAlign: "center", mt: { xs: 9, md: 12 } }}>
          <Typography
            sx={{
              color: colors.lime,
              fontFamily: "JetBrains Mono",
              fontSize: 11,
              letterSpacing: 2,
              mb: 2,
            }}
          >
            UNTIL THEN
          </Typography>

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: 25, md: 36 },
              letterSpacing: "-0.04em",
            }}
          >
            Stay curious. Keep building.
          </Typography>

          <Typography
            sx={{
              color: colors.muted,
              fontSize: 13,
              mt: 2,
            }}
          >
            Aravind D. · Cloud & Software Engineering Enthusiast
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
