-- Add template types for sports not covered by original enum
ALTER TYPE template_type ADD VALUE IF NOT EXISTS 'team_simple';
ALTER TYPE template_type ADD VALUE IF NOT EXISTS 'individual_head2head';
