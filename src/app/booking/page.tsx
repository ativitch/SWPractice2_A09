import DateReserve from "@/components/DateReserve";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import getUserProfile from "@/libs/getUserProfile";

export default async function BookingPage() {
  const session = await getServerSession(authOptions);

  let profile: any = null;

  if (session?.user?.token) {
    try {
      const profileJson = await getUserProfile(session.user.token);
      profile = profileJson.data;
    } catch (error) {
      profile = null;
    }
  }

  return (
    <main className="min-h-screen bg-[#f3f0ec]">
      <div className="flex justify-center px-4 py-10">
        <Box
          sx={{
            width: "100%",
            maxWidth: 500,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            backgroundColor: "white",
            padding: 4,
            borderRadius: 3,
            boxShadow: 3,
          }}
        >
          <h1 className="text-2xl font-semibold text-gray-800">
            Venue Booking
          </h1>

          {profile ? (
            <div className="mb-4 rounded-lg bg-slate-100 p-4 text-sm text-gray-800">
              <div><strong>Name:</strong> {profile.name}</div>
              <div><strong>Email:</strong> {profile.email}</div>
              <div><strong>Tel.:</strong> {profile.tel}</div>
              <div><strong>Member Since:</strong> {profile.createdAt}</div>
            </div>
          ) : null}

          <TextField
            name="Name-Lastname"
            label="Name-Lastname"
            variant="standard"
            fullWidth
          />

          <TextField
            name="Contact-Number"
            label="Contact-Number"
            variant="standard"
            fullWidth
          />

          <FormControl fullWidth variant="standard">
            <InputLabel id="venue-label">Venue</InputLabel>
            <Select labelId="venue-label" id="venue" label="Venue" defaultValue="">
              <MenuItem value="The Bloom Pavilion">The Bloom Pavilion</MenuItem>
              <MenuItem value="Spark Space">Spark Space</MenuItem>
              <MenuItem value="The Grand Table">The Grand Table</MenuItem>
            </Select>
          </FormControl>

          <DateReserve />

          <Button variant="contained">Book Venue</Button>
        </Box>
      </div>
    </main>
  );
}