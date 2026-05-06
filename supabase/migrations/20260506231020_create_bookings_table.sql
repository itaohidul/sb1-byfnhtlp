/*
  # Create Bookings Table for Kacchi Bhai Restaurant

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `name` (text) - customer full name
      - `email` (text) - customer email
      - `phone` (text) - customer phone number
      - `date` (date) - reservation date
      - `time` (text) - reservation time slot
      - `guests` (integer) - number of guests
      - `occasion` (text) - special occasion (optional)
      - `notes` (text) - special requests (optional)
      - `status` (text) - booking status: pending, confirmed, cancelled
      - `created_at` (timestamptz) - record creation time

  2. Security
    - Enable RLS on `bookings` table
    - Public can insert bookings (anyone can make a reservation)
    - Only authenticated users can read bookings (staff access)
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  guests integer NOT NULL DEFAULT 2,
  occasion text DEFAULT '',
  notes text DEFAULT '',
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create a booking"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);
