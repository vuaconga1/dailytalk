# Literature and math teacher curriculum

## Goal

Classroom teachers tell the onboarding form why they want English and which grade they teach. A literature teacher or a math teacher then studies one of eight authored 30-day tracks (subject × grade). Other classroom teachers stay on the existing education track. The selected grade only renames the class when that teacher did not already have a fixed class name.

Purpose chooses which lessons are in the 30 days. A colleague lesson is in the plan only when `talk_colleagues` is selected. The same rule applies to parent lessons (`talk_parents`) and manager lessons (`report_manager`). When one of those boxes is off, that slot is a lesson about teaching students, as long as the teacher selected at least one of `teach_lesson`, `guide_practice`, or `give_feedback`. Checking "đồng nghiệp quốc tế" in the older audience list does not put a colleague lesson back.

English stays elementary: short sentences, the same shape as `src/data/curriculum/education.ts`. The subject word is the difficult part. Each track stops at the vocabulary ceiling for its grade.

## Who sees the new questions

Show both questions only when industry is `education` and position is one of:

| Label | Position id | Cluster |
|---|---|---|
| Giáo viên | `giao_vien` | existing `education` |
| Giáo viên Văn | `giao_vien_van` | new `literature` |
| Giáo viên Toán | `giao_vien_toan` | new `math` |
| Giảng viên | `giang_vien` | existing `education` |
| Giáo viên tiếng Anh | `giao_vien_tieng_anh` | existing `education` |
| Giáo viên IELTS | `giao_vien_ielts` | existing `education` |
| Trợ giảng | `tro_giang` | existing `education` |
| Gia sư | `gia_su` | existing `education` |

Add the two new labels to the education sector in `src/domain/profile-options.ts` and map them in `src/domain/curriculum/members.ts`.

Do not show the questions for admissions, academic affairs, centre manager, "Khác", or teachers outside this industry (including PE). A free-text "Khác" job stays on the education fallback and does not receive a literature or math track.

## Form

After the position field, when the rules above match, show:

1. **Bạn muốn học tiếng Anh để làm gì?** Multi-select, at least one.
   - `teach_lesson` — Giảng bài cho học sinh
   - `guide_practice` — Hướng dẫn bài tập
   - `give_feedback` — Nhận xét và động viên
   - `talk_parents` — Trao đổi với phụ huynh
   - `talk_colleagues` — Giao tiếp với đồng nghiệp
   - `report_manager` — Báo cáo với quản lý
2. **Bạn đang dạy học sinh cấp nào?** Single choice, required.
   - `preschool` — Mầm non
   - `primary` — Tiểu học
   - `lower_secondary` — Trung học cơ sở
   - `upper_secondary` — Trung học phổ thông

Keep the existing audience chips and goal chips. The confirm screen shows the new answers. Changing position away from a teaching role clears both fields. The form uses the same inline error line as the other onboarding checks, and the submit button stays disabled while the request is in flight.

## Profile

Store the answers on the JSON profile. No new database column.

```ts
grade_level?: "preschool" | "primary" | "lower_secondary" | "upper_secondary";
teaching_purposes?: Array<
  "teach_lesson" | "guide_practice" | "give_feedback" | "talk_parents" | "talk_colleagues" | "report_manager"
>;
```

`readProfileInput` is the source of truth:

- A teaching position requires `grade_level` and at least one known purpose. Unknown ids fail.
- Any other position ignores these keys and stores neither field.
- Profiles saved before this change have neither field and keep today's education roadmap.

Onboard already returns `{ error: message }`. Follow that contract. Messages:

- Missing or unknown grade: `Hãy chọn cấp học bạn đang dạy.`
- Missing or unknown purpose: `Hãy chọn ít nhất một mục đích học tiếng Anh.`

Trial learners can change the answers by editing onboarding before payment. That rebuilds the plan. After payment, onboard already refuses a new plan, so the grade stays with the saved roadmap.

## How a track is chosen

Add cluster ids `literature` and `math`. Each cluster has four tracks. `buildPlan` and `renderLesson` both take the 30 days from `assemble(track, profile)`, not from a raw array. The ref stays `literature:{index}:{audience}` or `math:{index}:{audience}`. Grade and purposes are read from the profile when the lesson is rendered. They are not encoded in the ref.

For these two clusters, `cluster.days` is the lower-secondary student base, so any caller that still reads `.days` gets a valid 30-day array. A literature or math profile without a grade uses `lower_secondary`. New signups cannot reach that state.

### Which lessons are included

Each literature or math track authors a student base of 30 days, plus three optional packs. `assemble` starts from the student base. A pack replaces its slots only when that purpose is selected.

| Purpose | Slots replaced | Lesson |
|---|---|---|
| `talk_parents` | 15 | Update a parent on progress |
| `talk_parents` | 16 | Discuss one concern with a parent |
| `talk_parents` | 21 | Review shell aimed at a parent |
| `talk_parents` | 25 | Handle a complaint from a parent |
| `talk_colleagues` | 17 | Plan the next lesson with a colleague |
| `talk_colleagues` | 20 | Cover a colleague's class |
| `talk_colleagues` | 27 | Share one teaching idea in a team meeting |
| `report_manager` | 18 | Report the week to a manager |
| `report_manager` | 19 | Ask a manager for materials |

Student lessons on those slots, used when the pack is off:

| Slot | Student lesson |
|---|---|
| 15 | Look over today's work with the student |
| 16 | Help a student who is stuck |
| 17 | Put the class into groups for the task |
| 18 | Show a model answer |
| 19 | Explain one step on the board |
| 20 | Teach the same idea with a new example |
| 21 | Review: the last six lessons, with the class |
| 25 | Talk with a student about late work |
| 27 | Lead a short class discussion |

A teacher who selects `teach_lesson` and does not select `talk_colleagues` has no lesson on days 17, 20, or 27 whose listener is a colleague, and none whose situation is about đồng nghiệp. Days 15–16 and 25 stay parent lessons only when `talk_parents` is selected. Days 18–19 stay manager lessons only when `report_manager` is selected.

If the teacher selects no student-facing purpose, the student base still fills every slot that an adult pack did not replace. The plan stays 30 days. Adult packs never expand past the slots in the table.

The education cluster keeps today's 30 days for every profile that has no `teaching_purposes` (sports coaches and the other education jobs that do not see the new questions). For a teaching profile that has purposes, `assemble` uses those same days, then applies the same slot rule. The current education days on slots 15, 16, 17, 18, 19, 20, 21, 25, and 27 are the adult lessons. Day 21's current situation is a parent meeting, so it belongs to the parent pack. Nine new student lessons, stored beside the cluster, fill any of those slots whose purpose is off. Their headwords do not appear anywhere in the current education 30. Day 28 stays the current education review for every education learner.

On a teaching profile, `pickAudience` ignores `colleagues` unless `talk_colleagues` is selected, ignores `partners` unless `talk_parents` is selected, and ignores `managers` unless `report_manager` is selected. A day that is not replaced, such as day 1 or day 10, then stays with the student when the adult box is off.

Days 19–20 still swap to the travel module when the learner selected travel. Days 26–27 still swap to the interview module when the learner selected recruiters. Those module lessons are not colleague, parent, or manager lessons. Travel on day 20 replaces the colleague-or-student slot. Interview on day 27 does the same. The study screen still rebuilds days 7, 14, 21, 28, and 30 from earlier lessons. Day 21's shell is the parent review only when `talk_parents` is selected. Otherwise it is the class review, so a teacher who did not choose parents does not get a parent meeting on the review day either.

### Class name and grade label

`varsFor` sets `{grade}` and, when the member did not already set `{class}`, `{class}`:

| Grade | `{grade}` | Literature `{class}` | Math `{class}` | Generic teacher `{class}` |
|---|---|---|---|---|
| preschool | preschool | the story time | the counting time | the preschool class |
| primary | grade 3 | the grade 3 reading class | the grade 3 math class | the primary class |
| lower_secondary | grade 8 | the grade 8 literature class | the grade 8 math class | the lower-secondary class |
| upper_secondary | grade 11 | the grade 11 literature class | the grade 11 math class | the upper-secondary class |

Giảng viên, Giáo viên IELTS, and Gia sư already set `{class}` (`the lecture`, `the IELTS class`, `the lesson`). Those values stay. English teacher has no class override, so the grade name applies.

Job titles: `literature teacher`, `math teacher`.

### Listeners

Default people, overridable per track:

| Audience | English | Vietnamese |
|---|---|---|
| customers | student | học sinh |
| partners | parent | phụ huynh |
| managers | academic manager | quản lý học thuật |
| colleagues | colleague | đồng nghiệp |

Preschool tracks use `child` / `bé` for customers. The other three grades use `student` / `học sinh`.

Student-facing purposes are `teach_lesson`, `guide_practice`, and `give_feedback`. They keep the student base. They do not each turn on a different set of days.

| Days | `with` | When it is used |
|---|---|---|
| 1 | customers, partners | Always. Partners is ignored unless `talk_parents` is selected |
| 2–14, 22–24, 26, 28–30 | customers | Always, the student base |
| 15, 16, 21, 25 | partners | Only when `talk_parents` is selected; otherwise the student lesson |
| 17, 20, 27 | colleagues | Only when `talk_colleagues` is selected; otherwise the student lesson |
| 18, 19 | managers | Only when `report_manager` is selected; otherwise the student lesson |

An adult lesson lists only its own audience. A student slot lists only `customers`.

## The eight tracks

Every track uses the same 30 communicative jobs. Subject matter changes. Review days in the product are 7, 14, 21, 28, and 30: the study screen rebuilds vocabulary and frames from earlier days, while the authored day still supplies the title, situation, role, and opening, and must still pass the curriculum checker.

| Day | Job |
|---|---|
| 1 | Introduce yourself to a new listener |
| 2 | Start class on time |
| 3 | Give step-by-step instructions |
| 4 | Check real understanding |
| 5 | Explain the new idea |
| 6 | Praise a specific success |
| 7 | Review |
| 8 | Give feedback on the learner's work |
| 9 | Correct one mistake kindly |
| 10 | Answer a student's question |
| 11 | Catch up a student who missed class |
| 12 | Set practice for next time |
| 13 | Get the group's attention |
| 14 | Review |
| 15 | Parent pack, or look over today's work with the student |
| 16 | Parent pack, or help a student who is stuck |
| 17 | Colleague pack, or put the class into groups |
| 18 | Manager pack, or show a model answer |
| 19 | Manager pack, or explain one step on the board |
| 20 | Colleague pack, or teach the idea with a new example |
| 21 | Parent review shell, or review the last six lessons with the class |
| 22 | Explain rules and safety |
| 23 | Motivate a student who wants to stop |
| 24 | Run a short check on this track's ideas |
| 25 | Parent pack, or talk with a student about late work |
| 26 | Announce a schedule change to the class |
| 27 | Colleague pack, or lead a short class discussion |
| 28 | Review: rules, motivation and support |
| 29 | A student feels unwell or upset during the activity |
| 30 | Final: the authored shell of a full session |

One thread runs through each track. Later days refer back to it. Day 24 checks that thread. It does not introduce the next grade's concepts.

| Track | Thread | Ceiling, do not go past |
|---|---|---|
| Literature, preschool | One picture-book story about a kind animal | picture, story, character, rhyme, feelings |
| Math, preschool | Counting to 5 and naming circle and square | count, shape, more/less, pattern, size |
| Literature, primary | One grade-3 story with a beginning, middle, and end | character, setting, sentence, page |
| Math, primary | Addition and subtraction within 20, one shop word problem, then one half | add, subtract, word problem, place value, half |
| Literature, lower secondary | One grade-8 story: plot, character, theme, one paragraph with a quote | plot, character, theme, quote, paragraph |
| Math, lower secondary | One grade-8 equation, then a percent of a price, a bar graph, and the area of a rectangle | equation, variable, fraction, percent, graph, area |
| Literature, upper secondary | One grade-11 excerpt: narrator, one symbol, tone, one paragraph with a thesis and evidence | thesis, evidence, narrator, symbol, tone, essay paragraph |
| Math, upper secondary | One grade-11 linear function, its graph, intercept, and domain, then one exam-style question | function, graph, intercept, domain, exam-style question |

Subject words that must appear as headwords somewhere in that track:

- Literature preschool: picture book, character, rhyme, feeling, puppet
- Math preschool: count, circle, square, more than, pattern
- Literature primary: beginning, character, setting, sentence, page
- Math primary: add, subtract, word problem, place value, half
- Literature lower secondary: plot, character, theme, quote, paragraph
- Math lower secondary: equation, variable, fraction, percent, bar graph, area
- Literature upper secondary: thesis, evidence, narrator, symbol, tone
- Math upper secondary: function, graph, intercept, domain

The other headwords are classroom chunks in the style of the education cluster. Inside one track, headwords are unique across the student base and all three packs together, so every combination of purposes passes the checker. The same chunk may appear in another grade or the other subject.

## Authoring rules

Match `CurriculumDay` and `scripts/check-curriculum.ts`:

- The student base is exactly 30 days. Each pack day is a full day with the same shape. Every assembled plan is exactly 30 days. Exactly 5 headwords and 4 frames each authored day. Dialogue is exactly 8 lines, each at most 250 characters. Odd lines are the other person. Even lines are the teacher.
- Each frame's English contains `…`, is at most 120 characters, and contains no `/` or parentheses. Every frame is used in an even line, in order, via `usesFrame`.
- Each headword appears in that day's dialogue, contains no `{placeholder}`, and does not repeat inside the track. IPA is US, without slashes, and uses only symbols the checker allows (no `c`, `q`, `x`, or `y`).
- Part of speech is one of `n`, `v`, `adj`, `adv`, `prep`, `phr`, `phrv`.
- `with` lists only the audience in the inclusion table. Adult pack days list one audience.
- Situations, focus, goals, frame notes, and roleplay tasks are Vietnamese. Titles and dialogue are English. Placeholders are limited to `{person}`, `{person_vi}`, `{a_person}`, `{job}`, `{a_job}`, `{job_vi}`, `{class}`, `{grade}`, and capitalized forms of those keys.

## Files

- `src/domain/profile-options.ts` — new position labels, `GRADE_LEVELS`, `TEACHING_PURPOSES`, `TEACHING_POSITIONS`
- `src/domain/profile.ts` and `src/domain/types.ts` — read and store the two fields. `profileLabels` adds the Vietnamese grade label and purpose labels when present
- `src/server/ai/config.ts` — `learnerContext` includes those labels so coaching knows the grade and the purposes
- `src/app/(app)/onboarding/result/page.tsx` — the context line includes grade and purposes when the profile has them
- `src/components/onboarding/onboarding-form.tsx` — conditional questions and confirm rows
- `src/domain/curriculum/types.ts` — cluster ids, `GradeId`, optional `tracks`
- `src/domain/curriculum/members.ts` — the two new members
- `src/domain/curriculum/index.ts` — loaders, `assemble`, purpose-aware listener, grade vars
- `src/data/curriculum/literature/` — one file per grade, each exporting the student base and the three packs, plus `index.ts`
- `src/data/curriculum/math/` — the same
- `src/data/curriculum/education.ts` — nine student lessons for the conditional slots, including the day-21 class review. The current 30 days stay in place for profiles with no teaching purposes
- `scripts/check-curriculum.ts` — validate each assembled combination; assert the two new positions resolve; assert a preschool literature plan and an upper-secondary math plan do not share day-5 titles; assert `teach_lesson` without `talk_colleagues` has no colleague lesson on days 17, 20, and 27

No settings-page change. No payment or reminder change.

## Verification

- `npm run check:curriculum` passes, including all eight tracks.
- A teaching position without a grade or a purpose is rejected. A non-teaching position is accepted without those fields and does not store them.
- Literature plus `upper_secondary` renders the grade-11 class name. Math plus `preschool` renders the counting-time class name. Giáo viên plus `primary` stays on the education cluster and uses `the primary class`. Giảng viên keeps `the lecture`.
- Literature with only `teach_lesson`: days 17, 20, and 27 are the student lessons, and no assembled situation mentions a colleague. Adding `talk_colleagues` switches those three days to the colleague pack and leaves day 5 as a student lesson.
- Literature with only `teach_lesson`: days 15, 16, and 25 are student lessons. Adding `talk_parents` switches those three to the parent pack. Days 18 and 19 follow the same rule for `report_manager`.
- A sports-coach profile with no `teaching_purposes` keeps today's education titles, including "Cover for a sick colleague" and "Review: talk with parents and plan support".
- In the browser, choose Giáo dục → Giáo viên Văn, select only "Giảng bài cho học sinh" and THPT, and confirm the roadmap has no colleague, parent, or manager day. Go back, add "Giao tiếp với đồng nghiệp", and confirm days 17, 20, and 27 are colleague lessons. Switch to a non-teaching position and confirm the two questions disappear and are not required. Repeat the grade check for Giáo viên Toán and Mầm non.

## Out of scope

Rewriting education lessons outside the nine conditional slots. Adding tracks for English or IELTS teachers, PE teachers, university lecturers, or a free-text subject. Removing student lessons when an adult purpose is left unchecked. Authoring a separate 30-day plan for a teacher who selects only colleagues, only parents, or only a manager.
