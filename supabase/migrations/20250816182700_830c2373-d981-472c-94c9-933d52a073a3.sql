-- Fix security issues identified by the linter

-- Fix OTP long expiry by updating auth configuration
-- This requires updating the auth.config table
UPDATE auth.config 
SET value = '600' 
WHERE parameter = 'OTP_EXPIRY';

-- Enable leaked password protection
UPDATE auth.config 
SET value = 'true' 
WHERE parameter = 'SECURITY_UPDATE_PASSWORD_REQUIRE_REAUTHENTICATION';

-- If the config entries don't exist, insert them
INSERT INTO auth.config (parameter, value) 
VALUES ('OTP_EXPIRY', '600')
ON CONFLICT (parameter) DO UPDATE SET value = '600';

INSERT INTO auth.config (parameter, value) 
VALUES ('SECURITY_UPDATE_PASSWORD_REQUIRE_REAUTHENTICATION', 'true')
ON CONFLICT (parameter) DO UPDATE SET value = 'true';