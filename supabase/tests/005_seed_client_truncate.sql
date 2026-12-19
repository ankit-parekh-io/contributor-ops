-- Disposable database only: reproduce Supabase's broad default table grants.
-- The following migration must remove both existing and future client TRUNCATE.
GRANT TRUNCATE ON ALL TABLES IN SCHEMA public TO anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  GRANT TRUNCATE ON TABLES TO anon, authenticated;
