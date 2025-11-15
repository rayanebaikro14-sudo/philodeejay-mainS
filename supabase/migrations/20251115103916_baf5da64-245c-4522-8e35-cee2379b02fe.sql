-- Drop existing policies on orders table
DROP POLICY IF EXISTS "Admins can delete orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can view all orders" ON public.orders;
DROP POLICY IF EXISTS "Users can create orders" ON public.orders;
DROP POLICY IF EXISTS "Users can view their own orders" ON public.orders;

-- Recreate stronger RLS policies for orders table
-- SELECT policies: Admins see all, users only see their own
CREATE POLICY "Admins can view all orders"
  ON public.orders
  FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can only view their own orders"
  ON public.orders
  FOR SELECT
  USING (auth.uid() = user_id);

-- INSERT policy: Users can only create orders for themselves
CREATE POLICY "Users can only create their own orders"
  ON public.orders
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- UPDATE policy: Only admins can update orders (for status changes)
CREATE POLICY "Admins can update orders"
  ON public.orders
  FOR UPDATE
  USING (has_role(auth.uid(), 'admin'))
  WITH CHECK (has_role(auth.uid(), 'admin'));

-- DELETE policy: Only admins can delete orders
CREATE POLICY "Admins can delete orders"
  ON public.orders
  FOR DELETE
  USING (has_role(auth.uid(), 'admin'));