export const kettlebellAndBagWorkouts = {
  zone2: {
    title: "Zone 2 Cardio - Heavy Bag Boxing",
    description: "Maintain conversational pace. You should be able to speak in full sentences but conversation is slightly strained. Heart rate: 70-75% of max.",
    exercises: [
      {
        exercise: "Heavy Bag - Light Continuous Boxing",
        duration: "30-60 minutes",
        intensity: "Zone 2 (70-75% max HR)",
        notes: "Focus on:\n- Light, continuous punching combinations (jab-cross-hook)\n- Keep moving around the bag (footwork)\n- Maintain steady rhythm, no power shots\n- Should be able to speak in full sentences\n- If breathing gets too hard, slow down and focus on technique\n- Mix in body shots and head shots\n- Stay loose and relaxed",
        tips: "Think of this as 'active recovery boxing' - you're building your aerobic base, not trying to knock out the bag. Keep hands up, maintain proper form, and focus on consistent movement."
      }
    ]
  },
  vo2max: {
    title: "VO2 Max - Heavy Bag HIIT",
    description: "Maximum intensity intervals. You should NOT be able to hold a conversation. Breathing very hard. 8-9/10 intensity.",
    workouts: [
      {
        type: "4x4 Protocol",
        exercises: [
          {
            exercise: "Heavy Bag - Max Intensity Rounds",
            sets: 4,
            duration: "4 minutes hard / 4 minutes easy",
            intensity: "8-9/10 intensity",
            notes: "Hard intervals:\n- All-out power combinations\n- Full power punches (cross, hooks, uppercuts)\n- Mix in speed combos\n- Move aggressively around bag\n- Push yourself to breathe very hard\n\nEasy intervals:\n- Light movement around bag\n- Shadow box with very light touches\n- Recover breathing\n- Stay moving (don't stop completely)",
            tips: "This is HARD work. Your heart should be pounding, you should be gasping for air. If you can talk during the hard interval, you're not going hard enough."
          }
        ]
      },
      {
        type: "Tabata Protocol (Week 25+)",
        exercises: [
          {
            exercise: "Heavy Bag - Tabata Intervals",
            sets: 8,
            duration: "20 seconds on / 10 seconds off",
            intensity: "Maximum intensity",
            notes: "20 seconds ON:\n- Explosive power combinations\n- Maximum speed and power\n- All-out effort\n\n10 seconds OFF:\n- Hands down, breathe\n- Shake out arms\n- Prepare for next round",
            tips: "8 rounds = 4 minutes total. This is one of the hardest protocols. You should feel completely exhausted by round 8."
          }
        ]
      }
    ]
  },
  strength: {
    title: "Strength Training - Kettlebell Focused",
    description: "Functional strength movements using kettlebells. Focus on movement quality and control.",
    workouts: {
      lowerBodyStrength: {
        title: "Lower Body Strength Day",
        exercises: [
          {
            exercise: "Kettlebell Goblet Squats",
            sets: 4,
            reps: "5-8 reps",
            notes: "- Hold kettlebell at chest (goblet position)\n- Squat deep, elbows between knees\n- Drive through heels\n- Control the descent (3-4 seconds down)\n- Start with 16kg-24kg, progress to 32kg+",
            tips: "Goal: Work up to 50% bodyweight for reps"
          },
          {
            exercise: "Kettlebell Romanian Deadlifts",
            sets: 3,
            reps: "8 reps",
            notes: "- Hold kettlebell(s) in front of body\n- Hip hinge movement\n- Keep back straight, shoulders back\n- Feel stretch in hamstrings\n- Control the eccentric (lowering) phase",
            tips: "Can use one or two kettlebells depending on weight needed"
          },
          {
            exercise: "Kettlebell Bulgarian Split Squats",
            sets: 3,
            reps: "8 per leg",
            notes: "- Hold kettlebell in goblet position or two at sides\n- Back foot elevated on bench/step\n- Focus on front leg doing the work\n- Control descent\n- Drive through front heel",
            tips: "This is excellent for single-leg stability and strength"
          },
          {
            exercise: "Kettlebell Farmer's Carry",
            sets: 2,
            duration: "90 seconds",
            notes: "- Heavy kettlebells in each hand\n- Stand tall, shoulders back and down\n- Walk with purpose\n- Don't let shoulders shrug up\n- Maintain perfect posture",
            tips: "Goal: Carry your bodyweight (split between hands) for 1 minute. This is the #1 longevity exercise."
          }
        ]
      },
      upperBodyPulling: {
        title: "Upper Body Pulling Day",
        exercises: [
          {
            exercise: "Kettlebell Deadlifts",
            sets: 4,
            reps: "5 reps",
            notes: "- Two kettlebells on ground\n- Hip hinge, grab bells\n- Drive through heels, extend hips\n- Squeeze glutes at top\n- Control descent (3 seconds)\n- Heavy weight",
            tips: "Alternative to barbell deadlifts. Can go heavy with 2x32kg or heavier kettlebells."
          },
          {
            exercise: "Kettlebell Bent-Over Rows",
            sets: 3,
            reps: "8 reps per arm",
            notes: "- Single arm row with one kettlebell\n- Free hand on bench for support\n- Pull kettlebell to hip\n- Squeeze shoulder blade\n- Control the descent\n- Keep core tight",
            tips: "Focus on pulling with your back muscles, not just your arm"
          },
          {
            exercise: "Dead Hangs (No Kettlebell)",
            sets: 3,
            duration: "Max time",
            notes: "- Hang from pull-up bar\n- Full dead hang (arms straight)\n- Shoulders engaged (slight scapular depression)\n- Hold as long as possible\n- Rest 2-3 minutes between sets",
            tips: "Goal: 2+ minutes. This is a key longevity marker for grip strength."
          },
          {
            exercise: "Kettlebell Suitcase Carries",
            sets: 3,
            duration: "30 seconds per side",
            notes: "- Heavy kettlebell in ONE hand only\n- Stand tall, don't lean to side\n- Resist side bend\n- Walk with control\n- Switch sides",
            tips: "This builds core stability and grip strength"
          }
        ]
      },
      lowerBodyPower: {
        title: "Lower Body Power/Eccentric Day",
        exercises: [
          {
            exercise: "Kettlebell Step-Ups (Slow Eccentric)",
            sets: 4,
            reps: "6 per leg",
            notes: "- Hold kettlebell(s) at sides or in goblet position\n- Step up onto 16-20\" box\n- Drive through heel\n- SLOW 3-4 second descent\n- Step down controlled\n- Focus on the eccentric (lowering) phase",
            tips: "Goal: Work up to 30-40% bodyweight (in each hand). This simulates carrying luggage, climbing stairs in old age."
          },
          {
            exercise: "Kettlebell Walking Lunges",
            sets: 3,
            reps: "10 per leg",
            notes: "- Hold kettlebell(s) at sides\n- Lunge forward\n- Back knee nearly touches ground\n- Drive through front heel\n- Step through to next lunge\n- Maintain upright posture",
            tips: "Control the descent, explode up"
          },
          {
            exercise: "Kettlebell Swings (Power Development)",
            sets: 3,
            reps: "10-15 reps",
            notes: "- Hip hinge movement\n- Explosive hip drive\n- Kettlebell swings to shoulder height\n- Don't use arms (this is a hip movement)\n- Powerful hip snap\n- Quick, explosive reps",
            tips: "This builds explosive power in the posterior chain - critical for longevity"
          },
          {
            exercise: "Single-Leg Kettlebell RDLs",
            sets: 3,
            reps: "8 per leg",
            notes: "- Hold one kettlebell in opposite hand to standing leg\n- Hinge at hip\n- Free leg extends back\n- Maintain balance\n- Feel stretch in standing leg hamstring\n- Control the movement",
            tips: "Excellent for single-leg stability and balance"
          }
        ]
      },
      upperBodyPushing: {
        title: "Upper Body Pushing Day",
        exercises: [
          {
            exercise: "Kettlebell Floor Press",
            sets: 4,
            reps: "6-10 reps",
            notes: "- Lie on floor with two kettlebells\n- Press kettlebells up\n- Lower until elbows touch floor\n- Press back up\n- Control the descent\n- Good alternative to bench press",
            tips: "Start with lighter weight to get used to the movement, then progress"
          },
          {
            exercise: "Kettlebell Overhead Press",
            sets: 4,
            reps: "6-8 reps per arm",
            notes: "- Clean kettlebell to shoulder (rack position)\n- Press overhead\n- Full lockout at top\n- Control descent to shoulder\n- Keep core tight\n- Don't lean back",
            tips: "This is critical for maintaining ability to lift objects overhead in old age"
          },
          {
            exercise: "Kettlebell Pushups (Hands on Bells)",
            sets: 3,
            reps: "8-12 reps",
            notes: "- Hands on kettlebell handles\n- Adds instability\n- Full range of motion\n- Control descent\n- Can also do renegade rows between reps",
            tips: "If too hard, do regular pushups on the floor"
          },
          {
            exercise: "Kettlebell Farmer's Carries",
            sets: 3,
            duration: "1 minute",
            notes: "- Heavy kettlebells in each hand\n- Stand tall, shoulders back\n- Walk with purpose\n- Maintain perfect posture\n- Don't let shoulders shrug up",
            tips: "Repeated from other days because it's that important!"
          },
          {
            exercise: "Kettlebell Renegade Rows",
            sets: 3,
            reps: "8 per side",
            notes: "- Pushup position with hands on two kettlebells\n- Row one kettlebell to hip\n- Keep hips stable (don't rotate)\n- Lower kettlebell\n- Alternate sides\n- Can add pushup between rows",
            tips: "This combines core stability, pushing, and pulling"
          }
        ]
      }
    }
  },
  stability: {
    title: "Daily Stability Work (10-15 minutes)",
    description: "Foundation for injury-free movement. Do this EVERY day.",
    exercises: [
      {
        exercise: "Diaphragmatic Breathing",
        duration: "2-3 minutes",
        notes: "- Lie on back or sit comfortably\n- Breathe deep into belly (not chest)\n- Belly should rise on inhale\n- Slow, controlled breaths\n- 4 seconds in, 6 seconds out",
        tips: "Proper breathing is the foundation of stability"
      },
      {
        exercise: "Single-Leg Balance",
        duration: "1 minute per leg",
        notes: "- Stand on one leg\n- Arms out for balance initially\n- Progress to arms at sides\n- Progress to eyes closed\n- Keep hips level",
        tips: "This prevents falls in old age"
      },
      {
        exercise: "Planks (Front and Side)",
        duration: "3 x 30-60 seconds",
        notes: "- Front plank: elbows under shoulders, body straight\n- Side plank: elbow under shoulder, hips up\n- Don't let hips sag\n- Breathe normally\n- Hold time, then rest",
        tips: "Core stability is essential for all movements"
      },
      {
        exercise: "Dead Bugs",
        reps: "10 per side",
        notes: "- Lie on back\n- Arms straight up, knees bent at 90°\n- Extend opposite arm and leg\n- Return to start\n- Keep lower back pressed to floor\n- Move slowly with control",
        tips: "Tests and builds core control"
      },
      {
        exercise: "Bird Dogs",
        reps: "10 per side",
        notes: "- Start on hands and knees\n- Extend opposite arm and leg\n- Keep hips level\n- Hold 2-3 seconds\n- Return to start\n- Don't let hips rotate",
        tips: "Builds stability through the posterior chain"
      },
      {
        exercise: "Hip Hinge Practice (Bodyweight)",
        reps: "15 reps",
        notes: "- Stand with slight knee bend\n- Hinge at hips (imagine closing car door with butt)\n- Keep back straight\n- Feel stretch in hamstrings\n- Return to standing\n- Squeeze glutes at top",
        tips: "Master this pattern before loading with kettlebells"
      }
    ]
  }
};

export const workoutPhases = [
  {
    phase: 1,
    weeks: [1, 2, 3, 4],
    name: "Foundation",
    focus: "Movement quality, Zone 2 base, stability foundation",
    structure: {
      zone2: { frequency: 3, duration: "30-40 min" },
      stability: { frequency: 6, duration: "10-15 min" },
      strength: { frequency: 2, notes: "Light weights, focus on form" },
      rest: 1
    }
  },
  {
    phase: 2,
    weeks: [5, 6, 7, 8],
    name: "Building Capacity",
    focus: "Increase Zone 2 volume, introduce VO2 max (weeks 7-8)",
    structure: {
      zone2: { frequency: 4, duration: "45 min" },
      stability: { frequency: 6, duration: "10-15 min" },
      strength: { frequency: 3, notes: "Full body, progressive overload" },
      vo2max: { frequency: 1, notes: "Weeks 7-8 only" },
      rest: 1
    }
  },
  {
    phase: 3,
    weeks: [9, 10, 11, 12],
    name: "Strength & Power",
    focus: "4-day strength split, consistent VO2 max",
    structure: {
      zone2: { frequency: 4, duration: "45-60 min" },
      vo2max: { frequency: 1, duration: "4x4 intervals" },
      strength: { frequency: 4, notes: "Split: Lower/Upper/Lower/Upper" },
      stability: { frequency: 7, duration: "10-15 min" },
      rest: 1
    }
  },
  {
    phase: 4,
    weeks: [13, 14, 15, 16, 17, 18],
    name: "Peak Performance",
    focus: "Progressive VO2 max, heavier weights with eccentric focus",
    structure: {
      zone2: { frequency: 4, duration: "60 min" },
      vo2max: { frequency: 1, notes: "Progressive intervals" },
      strength: { frequency: 4, notes: "Heavier weights, slower eccentrics" },
      stability: { frequency: 7, duration: "10-15 min" },
      rest: 1
    }
  },
  {
    phase: 5,
    weeks: [19, 20, 21, 22, 23, 24],
    name: "Consolidation",
    focus: "Test strength markers, varied VO2 max protocols",
    structure: {
      zone2: { frequency: 4, duration: "60 min" },
      vo2max: { frequency: 1, notes: "Rotate formats weekly" },
      strength: { frequency: 4, notes: "Continue progression" },
      stability: { frequency: 7, duration: "10-15 min" },
      rest: 1
    }
  },
  {
    phase: 6,
    weeks: [25, 26, 27, 28, 29, 30],
    name: "Peak & Sustain",
    focus: "Maintain and assess. Long-term sustainable routine.",
    structure: {
      zone2: { frequency: 4, duration: "45-60 min" },
      vo2max: { frequency: 1, notes: "Maintain intensity" },
      strength: { frequency: 4, notes: "Progressive overload" },
      stability: { frequency: 7, duration: "10-15 min" },
      rest: 1
    }
  }
];

export const goals = {
  strength: [
    { name: "Dead Hang", target: "2 minutes minimum", importance: "Key longevity marker for grip strength" },
    { name: "Farmer's Carry", target: "Body weight per hand for 1 minute", importance: "#1 functional strength exercise" },
    { name: "Step-up", target: "30-40% body weight per hand", importance: "Simulate stairs/carrying in old age" },
    { name: "Goblet Squat", target: "50% body weight for reps", importance: "Functional lower body strength" },
    { name: "Get Up from Floor", target: "Using maximum one arm for support", importance: "Critical for independence in old age" }
  ],
  aerobic: [
    { name: "VO2 Max", target: "Top 75th percentile minimum (top 25% better, top 5% best)", importance: "Strongest predictor of longevity" },
    { name: "Zone 2", target: "3-4 hours per week minimum", importance: "Mitochondrial health, metabolic flexibility" },
    { name: "Zone 2 Output", target: "2 W/kg (fit), 3 W/kg (very fit), 4+ W/kg (elite)", importance: "Measure of aerobic efficiency" }
  ],
  functional: [
    { name: "Hike 1.5 miles", target: "On hilly trail without stopping", importance: "Real-world endurance" },
    { name: "Carry Luggage", target: "Overhead into airplane bin", importance: "Upper body pushing strength" },
    { name: "Climb Stairs", target: "4 flights without stopping", importance: "Leg strength and cardiovascular fitness" },
    { name: "Open Jar", target: "Tightly sealed jar", importance: "Grip strength maintenance" },
    { name: "Pick Up Grandchild", target: "30 pounds from floor", importance: "Goblet squat pattern, functional strength" }
  ]
};

export const corePrinciples = [
  {
    title: "Zone 2 is Foundation",
    description: "3-4 hours per week minimum. Can speak but conversation is strained. Builds mitochondrial health and metabolic flexibility. Boring? Listen to podcasts or audiobooks."
  },
  {
    title: "Strength = Carrying Capacity",
    description: "Focus on farmer's carries and loaded carries. Functional movements over isolated exercises. Goal: carry your body weight (split between hands) for 1 minute."
  },
  {
    title: "Stability First, Always",
    description: "Never sacrifice form for weight. Master movement patterns before loading. Prevents injuries that stem from chronic weakness. Like a race car: stability transmits force efficiently."
  },
  {
    title: "Eccentric Strength Matters",
    description: "Control the 'down' phase of all movements (3-4 seconds). Builds strength and prevents injury. Especially important for stairs, hills, and daily activities."
  },
  {
    title: "Train for Century Life",
    description: "Ask yourself: 'Can I do this movement at 90?' Build a reserve now to account for inevitable decline. To do X at 80, you need to do 2X now."
  },
  {
    title: "Progressive Decline Without Training",
    description: "Muscle strength declines 8-17% per decade. VO2 max declines steadily after age 30-40. The time to prepare for old age is not when you're old - it's right now."
  }
];
