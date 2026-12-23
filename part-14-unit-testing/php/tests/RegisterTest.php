<?php

declare(strict_types=1);

use CourseRegister\Register;
use PHPUnit\Framework\TestCase;

// Task 3 for PHP developers. Install with: composer install   Run with: composer test
final class RegisterTest extends TestCase
{
    public function testReturnsOnTrackFor96Percent(): void
    {
        $attendance = 96.0;                        // arrange
        $status = Register::getStatus($attendance); // act
        $this->assertSame(Register::ON_TRACK, $status); // assert
    }

    public function testReturnsZeroWhenNoSessionsHaveRun(): void
    {
        $this->assertSame(0.0, Register::calculateAttendance(0, 0));
    }

    // TODO Task 3:
    // 1. The boundaries: 95, 94.9, 90 and 89.9. Try a data provider: one test, many inputs.
    //    #[\PHPUnit\Framework\Attributes\DataProvider('boundaries')] above the test, and a
    //    public static function boundaries(): array that returns [[95.0, Register::ON_TRACK], ...]
    // 2. A learner on a break is "On a break" whatever their attendance.
    // 3. calculateAttendance(13, 12) throws an InvalidArgumentException ($this->expectException(...)).
}
