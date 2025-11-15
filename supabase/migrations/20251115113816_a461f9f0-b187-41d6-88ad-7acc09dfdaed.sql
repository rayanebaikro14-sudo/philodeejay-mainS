-- Add explicit policy to deny anonymous access to orders table
-- This prevents unauthenticated users from accessing sensitive customer data
CREATE POLICY "Authenticated users only can access orders"
ON public.orders
FOR ALL
TO authenticated
USING (auth.uid() IS NOT NULL);