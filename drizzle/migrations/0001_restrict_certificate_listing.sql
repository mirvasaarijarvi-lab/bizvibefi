DROP POLICY IF EXISTS "Public can read certificates" ON storage.objects;
CREATE POLICY "Admins read certificate files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'certificates' AND (public.has_role(auth.uid(), 'admin'::public.app_role) OR public.has_role(auth.uid(), 'superadmin'::public.app_role)));