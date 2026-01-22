// Science content for the educational section

export const scienceContent = {
  overview: {
    title: 'The Research',
    summary: `Dr. Eric Topol and his team at Scripps Research studied 1,400 people who reached ages 80-105 without ever developing cancer, heart disease, or neurodegenerative conditions. They called them "the Wellderly." After extensive genome sequencing, they found almost nothing genetic to explain their remarkable healthspan. The conclusion? Genetics play a far smaller role than we thought. Simple, consistent lifestyle habits are what matter most.`,
  },
  movement: {
    title: 'Movement',
    icon: 'movement',
    summary: `Exercise variety matters as much as volume. A 2025 BMJ Medicine study of 93,000 adults found that engaging in multiple activity types reduced mortality by 19% compared to doing just one activity—even at the same total duration. Vigorous activity (≥6 METs) provides additional longevity benefits, and just one hour of resistance training per week can lower death risk by up to 25%.`,
    expanded: `The research shows that our bodies adapt to repetitive movement patterns, reducing benefits over time. By varying your activities—walking, strength training, swimming, racquet sports—you challenge different muscle groups, energy systems, and neural pathways.

Racquet sports show particularly strong associations with longevity (47% mortality reduction in some studies), likely due to the combination of aerobic exercise, interval training, balance, coordination, and social connection.

Key findings:
• BMJ Medicine 2025: Exercise variety independently associated with lower mortality
• Harvard T.H. Chan: Vigorous activity (running, HIIT) shows additional benefits beyond moderate exercise
• UK Biobank: Balance and grip strength are strong predictors of longevity
• Resistance training: 1 hour/week associated with 25% lower mortality risk`,
    sources: ['BMJ Medicine, Han et al., 2025', 'Harvard T.H. Chan School of Public Health', 'UK Biobank Studies'],
  },
  sleep: {
    title: 'Sleep',
    icon: 'sleep',
    summary: `Sleep consistency beats duration. A landmark 2024 study in the journal SLEEP analyzing 60,977 UK Biobank participants found that irregular sleep patterns increased mortality risk more than short sleep duration alone. Going to bed at roughly the same time each night—even if it's not perfectly early—is more protective than sleeping 8 hours with erratic timing.`,
    expanded: `The body's circadian rhythm governs thousands of biological processes. When sleep timing is erratic, these processes become desynchronized, leading to metabolic dysfunction, immune suppression, and accelerated cellular aging.

Late-night eating compounds the problem. Eating within 3 hours of bedtime impairs sleep quality by keeping the digestive system active and raising core body temperature when it should be dropping.

Key findings:
• SLEEP Journal 2024 (Windred et al.): Sleep regularity is a stronger predictor of mortality than sleep duration
• Circadian disruption accelerates biological aging markers
• Late eating associated with poorer sleep quality and metabolic disruption
• Sleep clears waste from the brain—chronic deprivation linked to dementia risk`,
    sources: ['SLEEP Journal, Windred et al., 2024', 'UK Biobank (60,977 participants)', 'Topol, Super Agers, 2025'],
  },
  diet: {
    title: 'Diet',
    icon: 'diet',
    summary: `The Mediterranean diet has the strongest randomized controlled trial evidence for longevity. The PREDIMED trial showed significant reductions in cardiovascular events and mortality. The key principles: abundant vegetables, fish and legumes over red meat, olive oil, and minimal ultra-processed foods—which a 2024 BMJ meta-analysis linked to accelerated biological aging.`,
    expanded: `Ultra-processed foods are the clearest dietary villain in longevity research. These are products with long ingredient lists, industrial additives, and minimal whole food components—packaged snacks, fast food, sugary drinks, most breakfast cereals.

Protein quality matters too. Fish and legumes consistently outperform red meat in longevity studies, while eggs—despite decades of demonization—show neutral to positive associations in recent research.

Key findings:
• PREDIMED Trial: Mediterranean diet reduced cardiovascular events by ~30%
• BMJ 2024 Meta-analysis: Ultra-processed foods associated with accelerated aging biomarkers
• Fish consumption: Strong inverse association with all-cause mortality
• Red meat: Higher consumption linked to increased mortality in multiple cohort studies
• Carbohydrate quality matters more than quantity—whole grains protective, refined carbs harmful`,
    sources: ['PREDIMED Trial', 'BMJ 2024 Ultra-processed Foods Meta-analysis', 'Topol, Super Agers, 2025'],
  },
  supplements: {
    title: 'Supplements',
    icon: 'supplements',
    summary: `The supplement industry is full of unfounded claims, but a few basics have solid evidence. Vitamin D (especially for those with limited sun exposure), omega-3 fatty acids, and a basic multivitamin to fill nutritional gaps are supported by research. The key is consistency with the basics rather than chasing the latest fad compound.`,
    expanded: `Most exotic supplements promising longevity benefits lack rigorous human trial data. The compounds that do have evidence—like vitamin D and omega-3s—work through well-understood mechanisms: reducing inflammation, supporting immune function, and maintaining cellular health.

Dr. Topol emphasizes that supplements should fill gaps in diet, not replace good eating habits. A Mediterranean diet rich in fish, vegetables, and olive oil naturally provides many of the compounds people seek in pill form.

Key findings:
• Vitamin D: Deficiency associated with increased mortality; supplementation beneficial for those with low levels
• Omega-3 fatty acids: Consistent evidence for cardiovascular and cognitive benefits
• Most "longevity" supplements (NMN, resveratrol, etc.) lack conclusive human trial data
• Consistency matters more than optimization—taking basics daily beats sporadic use of premium supplements`,
    sources: ['Topol, Super Agers, 2025', 'NIH Office of Dietary Supplements'],
  },
  alcohol: {
    title: 'Alcohol',
    icon: 'alcohol',
    summary: `The "moderate drinking is healthy" myth has been thoroughly debunked. A comprehensive 2024 meta-analysis in the Journal of Studies on Alcohol and Drugs found no longevity benefit at any level of consumption. The World Health Organization classifies alcohol as a Group 1 carcinogen—the same category as tobacco and asbestos.`,
    expanded: `Earlier studies suggesting moderate drinking was protective suffered from methodological flaws, particularly "sick quitter" bias—former drinkers who quit due to health problems were grouped with lifelong abstainers, making non-drinkers appear less healthy.

When researchers corrected for these biases, the J-curve disappeared. There is no safe level of alcohol for longevity optimization. Every drink increases cancer risk, particularly for breast, liver, and colorectal cancers.

Key findings:
• J Studies on Alcohol and Drugs, 2024 (Stockwell et al.): No mortality benefit at any consumption level
• WHO/IARC: Alcohol classified as Group 1 carcinogen
• Beverage type doesn't matter—wine is not protective; ethanol is the issue
• Even "moderate" drinking (1-2 drinks/day) associated with increased cancer risk
• The less you drink, the better—zero is optimal for longevity`,
    sources: ['J Studies on Alcohol and Drugs, Stockwell et al., 2024', 'WHO/IARC', 'Global Burden of Disease Study'],
  },
  social: {
    title: 'Social Connection',
    icon: null,
    summary: `Social isolation is as dangerous as smoking 15 cigarettes a day. Strong relationships—even just one or two close connections—buffer stress, improve immune function, and are consistently associated with longer, healthier lives. Dr. Topol considers social connection as important as any other pillar of longevity.`,
    expanded: `Humans evolved as social animals. Chronic loneliness triggers the same stress response as physical threat, keeping cortisol elevated and the immune system suppressed. Over time, this accelerates biological aging.

The quality of relationships matters more than quantity. A few deep, meaningful connections provide more longevity benefit than many superficial ones. Regular in-person contact is more protective than digital communication.

Key findings:
• Social isolation associated with 26% increased mortality risk
• Loneliness increases risk of dementia, heart disease, and stroke
• Blue Zones research: Strong social ties are a common factor in longevity hotspots
• In-person connection more beneficial than digital communication
• Even brief daily interactions provide some protective benefit`,
    sources: ['Topol, Super Agers, 2025', 'Blue Zones Research', 'Holt-Lunstad et al., Meta-analysis'],
  },
  logging: {
    title: 'Why Active Logging Works',
    icon: null,
    summary: `Wearables passively collect data, but research shows that active self-monitoring—deliberately reflecting on your behaviors—produces significantly better outcomes. A Penn State study found that participants who actively logged their activity took 30% more steps than those who only received passive feedback from devices.`,
    expanded: `For decades, behavioral scientists have known that self-monitoring is the key to behavior change. But there's a crucial difference between passive tracking (your watch counting steps) and active reflection (you recording what you did).

When you actively log your behaviors, you're forced to reflect on your choices. This keeps your goals at the front of your mind throughout the day. Simply receiving push notifications about your step count is passive—your brain doesn't engage the same way.

The act of daily check-ins creates what researchers call "implementation intentions"—mental links between situations and desired behaviors. Over time, this builds automaticity: the habits become second nature.

Key findings:
• Penn State 2024: Active self-monitoring prompts led to 30% increase in daily steps vs. passive feedback alone
• Manual tracking drives deeper mindfulness than auto-synced wearable data
• Reflection on behavior keeps goals salient and motivates same-day adjustments
• Combined approach (passive data + active reflection) shows best outcomes
• Most wearable users abandon tracking within months; active engagement improves retention`,
    sources: ['Penn State University, Conroy et al., 2024', 'Journal of Medical Internet Research', 'Behavioral Science & Policy'],
  },
};

export default scienceContent;
