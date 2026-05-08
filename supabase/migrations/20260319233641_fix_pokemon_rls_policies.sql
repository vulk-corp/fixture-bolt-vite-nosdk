/*
  # Fix Pokemon RLS Policies

  Updates the RLS policies to allow public inserts while keeping data readable by everyone.
  The previous policy was too restrictive and required authentication with a specific user ID.

  Changes:
  - UPDATE INSERT policy to allow anyone to add Pokemon
  - Keep SELECT policy allowing public read access
  - Keep UPDATE and DELETE policies for users who created the Pokemon
*/

DROP POLICY IF EXISTS "Authenticated users can add Pokemon" ON pokemon;

CREATE POLICY "Anyone can add Pokemon"
  ON pokemon FOR INSERT
  WITH CHECK (true);