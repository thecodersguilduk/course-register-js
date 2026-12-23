<?php

declare(strict_types=1);

namespace CourseRegister;

// The Course Register rules in PHP – the same as src/register.js.
// Model answer: getStatus() used > 95, so exactly 95% showed as At risk. Fixed to >= 95.
final class Register
{
    public const ON_BREAK = 'On a break';
    public const ON_TRACK = 'On track';
    public const AT_RISK = 'At risk';
    public const NEEDS_SUPPORT = 'Needs support';

    // Attendance as a percentage, to one decimal place. 0 if no sessions have run yet.
    public static function calculateAttendance(int $sessionsAttended, int $sessionsRun): float
    {
        if ($sessionsRun < 0 || $sessionsAttended < 0 || $sessionsAttended > $sessionsRun) {
            throw new \InvalidArgumentException('Sessions attended must be from 0 to the number of sessions run');
        }
        if ($sessionsRun === 0) {
            return 0.0;
        }
        return round($sessionsAttended / $sessionsRun * 100, 1);
    }

    // On a break → "On a break"; 95 and over → "On track"; 90 to under 95 → "At risk"; under 90 → "Needs support"
    public static function getStatus(float $attendance, bool $onBreak = false): string
    {
        if ($onBreak) {
            return self::ON_BREAK;
        }
        if ($attendance >= 95) {
            return self::ON_TRACK;
        }
        if ($attendance >= 90) {
            return self::AT_RISK;
        }
        return self::NEEDS_SUPPORT;
    }
}
