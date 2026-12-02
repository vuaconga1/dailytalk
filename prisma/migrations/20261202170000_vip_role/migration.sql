-- Learner role that skips checkout and studies on the 500k plan.
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'VIP';
