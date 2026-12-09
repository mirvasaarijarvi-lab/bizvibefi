DROP POLICY IF EXISTS "Only admins can delete showcase-files admin folder" ON storage.objects;
DROP POLICY IF EXISTS "Only admins can update showcase-files admin folder" ON storage.objects;
DROP POLICY IF EXISTS "Only admins can write to showcase-files admin folder" ON storage.objects;

CREATE POLICY "Only admins can delete showcase-files admin folder" ON storage.objects
AS RESTRICTIVE FOR DELETE TO authenticated
USING ((bucket_id <> 'showcase-files') OR ((storage.foldername(name))[1] <> 'admin') OR public.has_role(auth.uid(),'admin'::public.app_role) OR public.has_role(auth.uid(),'superadmin'::public.app_role));

CREATE POLICY "Only admins can update showcase-files admin folder" ON storage.objects
AS RESTRICTIVE FOR UPDATE TO authenticated
USING ((bucket_id <> 'showcase-files') OR ((storage.foldername(name))[1] <> 'admin') OR public.has_role(auth.uid(),'admin'::public.app_role) OR public.has_role(auth.uid(),'superadmin'::public.app_role))
WITH CHECK ((bucket_id <> 'showcase-files') OR ((storage.foldername(name))[1] <> 'admin') OR public.has_role(auth.uid(),'admin'::public.app_role) OR public.has_role(auth.uid(),'superadmin'::public.app_role));

CREATE POLICY "Only admins can write to showcase-files admin folder" ON storage.objects
AS RESTRICTIVE FOR INSERT TO authenticated
WITH CHECK ((bucket_id <> 'showcase-files') OR ((storage.foldername(name))[1] <> 'admin') OR public.has_role(auth.uid(),'admin'::public.app_role) OR public.has_role(auth.uid(),'superadmin'::public.app_role));