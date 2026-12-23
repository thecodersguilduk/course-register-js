-- Part 10: your queries
-- Run schema.sql and seed.sql first, then write each query under its question.
-- The "check" lines tell you what a correct answer looks like.

-- ============ Task 3: create, read, update, delete ============

-- 1. Show every cohort.
--    check: 4 rows (Kestrel hasn't started yet)


-- 2. Show the names of learners in the Hare cohort, in alphabetical order.
--    check: Katie Brennan first, Olivia Grant last


-- 3. Add a fictional learner to the Badger cohort.
--    check: SELECT the Badger learners afterwards: there should be 6


-- 4. Ella Hughes is back from her break. Update her record.
--    check: her on_break is now 0


-- 5. Maya Singh was marked absent from Hare's Session 10 by mistake. Fix it.
--    Hint: find the session's id first.
--    check: Maya has now attended 8 sessions, not 7


-- 6. Delete the learner you added in question 3.
--    check: Badger is back to 5 learners. What would happen to their attendance rows?


-- ============ Task 4: the dashboard in SQL ============

-- 1. How many learners are in each cohort? Include cohorts with no learners.
--    check: Otter 5, Badger 5, Hare 5, Kestrel 0


-- 2. Show each cohort with its coach's name.
--    check: Otter – Sam Rivers


-- 3. For each learner, show sessions attended and sessions run.
--    check: Ben Okafor 18 of 20 (the same as learners.json)


-- 4. Add each learner's attendance percentage, to 1 decimal place.
--    check: Ben Okafor 90.0, Harry Doyle 93.8


-- 5. Give each learner a status, the same rules as your dashboard:
--    on a break → "On a break"; 95+ → "On track"; 90 to under 95 → "At risk"; under 90 → "Needs support"
--    check: On track 6, At risk 3, Needs support 4, On a break 2


-- 6. Who needs support? Learners not on a break, under 90%, lowest first.
--    check: Maya Singh, Chloe Martin, Isla Murray, Grace Liu


-- 7. Stretch: the average attendance for each cohort, leaving out learners on a break.
--    check: Otter 90.0, Badger 91.3, Hare 87.5


-- 8. Stretch: each learner's most recent absence, most recent first.
--    check: Ella Hughes first
