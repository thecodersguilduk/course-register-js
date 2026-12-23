<?php

declare(strict_types=1);

use CourseRegister\Register;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

// Task 3 model answer for PHP
final class RegisterTest extends TestCase
{
    public function testReturnsOnTrackFor96Percent(): void
    {
        $attendance = 96.0;
        $status = Register::getStatus($attendance);
        $this->assertSame(Register::ON_TRACK, $status);
    }

    public function testReturnsZeroWhenNoSessionsHaveRun(): void
    {
        $this->assertSame(0.0, Register::calculateAttendance(0, 0));
    }

    public static function boundaries(): array
    {
        return [
            'exactly 95% is on track' => [95.0, Register::ON_TRACK],
            '94.9% is at risk' => [94.9, Register::AT_RISK],
            'exactly 90% is at risk' => [90.0, Register::AT_RISK],
            '89.9% needs support' => [89.9, Register::NEEDS_SUPPORT],
        ];
    }

    // This data provider found the bug: exactly 95% came back as At risk because the code used > 95
    #[DataProvider('boundaries')]
    public function testReturnsTheRightStatusAtEachBoundary(float $attendance, string $expected): void
    {
        $this->assertSame($expected, Register::getStatus($attendance));
    }

    public function testALearnerOnABreakIsOnABreakWhateverTheirAttendance(): void
    {
        $this->assertSame(Register::ON_BREAK, Register::getStatus(100.0, true));
    }

    public function testReturns91Point7For11Of12(): void
    {
        $this->assertSame(91.7, Register::calculateAttendance(11, 12));
    }

    public function testThrowsWhenMoreSessionsAttendedThanRun(): void
    {
        $this->expectException(InvalidArgumentException::class);
        Register::calculateAttendance(13, 12);
    }
}
