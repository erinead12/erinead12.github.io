---
layout: page
title: "Data Story"
permalink: /DataStory/
feature_text: |
  ## Data Story
feature_image: "/assets/flames.jpg"
---

[← Back to the initial description]({{ "/" | relative_url }}#summary)

After a few weeks of scrolling, Britney noticed the shadows lurking beneath the surface. What initially felt like harmless chitchat often sharpened into genuine hostility, and entire comment sections seemed to ignite with inexplicable rage. She started treating the platform like a living ecosystem, sketching out questions on the back of her notebooks to understand online toxicity.

As she clicked from one niche board to the next, she noticed the tribal nature of the platform. Communities seemed protective of their own kind while treating outsiders with suspicion. It made her question the boundaries of digital empathy: are subreddits friendlier toward communities that look and act like them than toward distant, unfamiliar ones?

## Being nice with the neighbour {#neighbour}

<div class="guide">
  <img src="{{ '/assets/stickman-britney-friends.png' | relative_url }}" alt="Stick figure">
  <p class="guide__bubble">I hate everyone but my neighbour!</p>
</div>

To answer, Britney needed a way to measure how close two subreddits are. She used their users: two subreddits are neighbours if the same people post in both. For example, the closest neighbours of r/nba are r/lakers and r/warriors, and those of r/politics are r/politicaldiscussion and r/progressive. She then sorted all the links of her network into ten groups, from the most distant pairs to the closest ones, and counted how many of them were negative.

The first graph compares how close the two ends of each link are, for friendly links (green) and hostile ones (orange). Friendly links connect slightly closer subreddits on average, but the two curves overlap a lot: the difference only shows among very close pairs.

{% include graphs/graph_homophily_kde.html %}

The second graph shows, for each of the ten groups, the share of links that are negative.

{% include graphs/graph_homophily_deciles.html %}

The answer is yes, but mostly for close family. Between the most distant subreddits, 1 link out of 5 is negative (20%). Between the closest neighbours, it falls to about 1 out of 11 (9%). Yet the drop is not gradual: for most pairs, hostility barely moves and stays around 18 to 20%. It only really falls among the closest neighbours.

Could it just be the big drama subreddits attacking everyone far away? Britney removed the 20 subreddits that send half of all the negative links, like r/subredditdrama. Hostility went down everywhere, but the closest neighbours were still about twice as kind as the most distant ones. And looking at each subreddit on its own, most of them (59%) send their friendly links to closer communities than their hostile ones.

In this graph, the orange line uses all the links, the blue one removes the 20 biggest haters, and the green one counts each pair of subreddits only once, however many links they exchange. In all three, the closest neighbours are the least hostile.

{% include graphs/graph_homophily_robustness.html %}

Subreddits that share more users tend to exchange fewer negative links, especially among the closest pairs. They save their kindness for their own family.

Britney worked hard. She needed a bit of rest, and decided to open her favourite (and famous) music app. As it was the beginning of December, she discovered a beautiful best-of of her music!

## Reddit Wrapped {#reddit-wrapped}

*All the numbers of this Wrapped are counted across all of Reddit, except the last one, counted only within the 707 subreddits of our network.*

<div class="wrapped-deck">
  <div class="wrapped">
    <div class="wrapped__card">
      <span class="wrapped__brand">Reddit Wrapped</span>
      <span class="wrapped__title">Biggest hater</span>
      <span class="wrapped__value">8987</span>
      <span class="wrapped__unit">negative links sent</span>
      <span class="wrapped__name">r/subredditdrama</span>
    </div>
    <div class="wrapped__card wrapped__card--orange">
      <span class="wrapped__brand">Reddit Wrapped</span>
      <span class="wrapped__title">Most hated</span>
      <span class="wrapped__value">3366</span>
      <span class="wrapped__unit">negative links received</span>
      <span class="wrapped__name">r/askreddit</span>
    </div>
    <div class="wrapped__card">
      <span class="wrapped__brand">Reddit Wrapped</span>
      <span class="wrapped__title">Biggest feud</span>
      <span class="wrapped__value">548</span>
      <span class="wrapped__unit">negative links in one direction</span>
      <span class="wrapped__name">r/trendingsubreddits → r/changelog</span>
    </div>
    <div class="wrapped__card wrapped__card--orange">
      <span class="wrapped__brand">Reddit Wrapped</span>
      <span class="wrapped__title">Most talked about</span>
      <span class="wrapped__value">11940</span>
      <span class="wrapped__unit">links received in the 707 subreddits</span>
      <span class="wrapped__name">r/askreddit</span>
    </div>
  </div>
  <div class="wrapped__controls">
    <button class="wrapped__btn wrapped__prev">&#8592;</button>
    <span class="wrapped__counter">1 / 4</span>
    <button class="wrapped__btn wrapped__next">&#8594;</button>
  </div>
</div>
<script src="{{ '/assets/wrapped.js' | relative_url }}" defer></script>

Digging deeper, Britney realized she could close her eyes and still guess which forum a post came from just by its rhythm, slang, and emotional temperature. Every board had a distinct linguistic fingerprint. She began to wonder if she could map the entire platform by its voice: could subreddits be grouped purely by the way they write—their vocabulary and underlying emotions—and would those linguistic clusters reveal a clear link to their levels of hostility?

## You are what you write {#you-are-what-you-write}

<div class="guide">
  <img src="{{ '/assets/stickman-britney-groups.png' | relative_url }}" alt="Stick figure">
  <p class="guide__bubble">What are the different groups?</p>
</div>

To find out, Britney used LIWC, a tool that counts the words of a text by category such as angry words, swear, sad or anxious words, "I", "you", "they". Each of the active subreddits of her network got its own writing profile, telling how much more or less than an average subreddit it uses each kind of word. Then she let the K-means algorithm sort the subreddits into groups with similar profiles. The algorithm only looks at the tone, never at the topic. For instance, it has no idea that r/nba is about basketball.

Different ways of writing came out:

The one with shared interests (382 subreddits, like r/overwatch, r/nba, r/pokemongo or r/canada). This is the biggest group. It writes calmly, with fewer emotions and swear words than average.

The one speaking of ideology or politics. With 229 subreddits, like r/the_donald, r/atheism, r/anarchism or r/vegan, it is the angriest group: Britney found more negative emotion, more anger, more swearing, and more talk about "they" than about "I". It is also very sure of itself and rarely hesitates.

Finally, a last one that we could call Personal / identity. It has 95 subreddits, like r/self, r/casualconversation or r/aspergers, and it is the most personal group. It says "I" far more than anyone else, talks to "you", hesitates a lot, and shows more anxiety and sadness, but no more anger than average.

{% include graphs/graph_clusters_map.html %}

On this map, each dot is a subreddit, and two close dots write in a similar way. Tone alone was enough to put gaming and basketball side by side, while r/the_donald and r/mentalhealth ended up far apart. The groups overlap a bit at their borders: a subreddit there mixes two styles, so its group is a tendency more than a strict label.

Looking at the map, Britney was surprised to find r/politics in the calm group.

One possible explanation is that r/politics is a huge, general subreddit where people from every side meet, so its tone may average out, while the smaller, more militant communities sound angrier.

{% include graphs/graph_clusters_profile.html %}

This heatmap shows how each group writes: orange means the group uses these words more than an average subreddit, blue means less. The Personal / identity group says "I" far more than anyone else (+1.6), while the Ideology / politics group shows the most anger (+0.9).

Writing angrily also goes with fighting more. In the Ideology / politics and Personal / identity groups, 17% of the links sent are negative, against 6% in the calm Shared interests group, and the Ideology / politics group is the most negative of all.

#### Who fights whom?

Britney wanted to see these angry voices in action. She looked for feuds. Feuds are pairs of subreddits that exchanged at least 10 negative links in total, with at least one of them in the Ideology / politics group. She found 275 of them.

The biggest feuds of this group are not random. They oppose communities built against each other: r/amrsucks and r/againstmensrights, r/exmuslim and r/islam, r/buttcoin and r/btc, r/gamerghazi and r/kotakuinaction. Some even seem to exist mainly to mock the other side.

But feuds rarely seem to be a fair fight. r/amrsucks sent 89 negative links to r/againstmensrights and only got 8 back. In most of them, one side attacks and the other barely answers, or never does.

{% include graphs/graph_feuds.html %}

Some subreddits are only targets: r/news has the most enemies (21 feuds) and received 402 negative links from them, yet it almost never fights back. Others are pure attackers, like r/shitstatistssay, which sent 438.

Britney tried another way of grouping subreddits: not by how they write, but by where they send their links. Two subreddits are close if they link to the same communities. Without reading a single post, the algorithm found clear topics: the 20 NFL teams ended up together, the video games formed their own group, and so did the cities. But the most surprising group was politics. r/sandersforpresident, r/hillaryclinton, r/altright and r/enoughtrumpspam all landed in the same cluster. Enemies talk about the same things, and point at the same places. Being close on the map does not mean being friends.

{% include graphs/graph_clusters_links.html %}

In this map, each dot is a subreddit, and two dots are close when they send links to the same communities. The colours show the 8 groups found by the algorithm. The big labelled dots are some of the best-known subreddits. The axes have no meaning of their own: they only help to draw the groups on a flat map.

Britney then grouped the same subreddits a third way: by the users they share. Two subreddits are close when the same people post in both. The families are clear again: the gamers, the sports fans, the people looking for advice, the politics subreddits and the drama subreddits each have their own corner. But this time, r/the_donald and r/politics end up in different groups. They point at the same places, but they are not the same people. Talking about the same things does not mean belonging to the same crowd.

{% include graphs/graph_clusters_users.html %}

Whatever the method, subreddits fall into clear families. And the way they write says a lot about how hostile they are. You are what you write.

Finally, the most unsettling pattern emerged late one night. She was watching her favorite TV show when she started feeling bad. Stomach cramps, headache... She went to Doctor Luke the day after, and asked herself while sitting in the waiting room: what if toxic behaviour actually spread from one community to another through cross-links, and looked like a classic epidemic model, like SIR?

## Hate like a virus {#hate-like-a-virus}

<div class="guide">
  <img src="{{ '/assets/virus.png' | relative_url }}" alt="Virus">
</div>

Britney decided to stop guessing and start modeling. If hostility really traveled like a virus through cross-links, she figured she could map it using the tools of epidemiology. Treating subreddits like populations, negative links like contagious contact, and the classic SIR (Susceptible–Infected–Recovered) model as her microscope.

#### Finding "Patient Zero"

Before she could simulate an outbreak across the 707 subreddits in her curated network, Britney needed to find the ultimate superspreader. She couldn't just look at total link volume; she wanted a community with reach, persistence, and sheer activity. So, she crafted a heuristic spread score (combining unique targets, active days, and the log of total links) and ran it on the negative links alone.

One name dominated all communities in the dark-mode glow of her screen: r/subredditdrama. On its own, this single subreddit fired 5,872 negative links at 556 different communities over 1,192 active days. It was the undisputed epicentre of cross-link conflict. If a toxicity epidemic was going to start anywhere, it would start there.

#### Theory vs. Reality

First, Britney ran a classic theoretical SIR simulation starting from r/subredditdrama. She assumed a generous contagion: a 50% chance of transmission per negative exposure (β = 0.5) and an average recovery time of about a month (γ = 1/30). The resulting curve looked terrifyingly familiar: a steep drop in susceptible communities, a dramatic wave of infections, and a quick march toward saturation.

But Britney was sceptical of pure probability. Real subreddits don't catch a virus just by rolling a dice; they show symptoms. So, she rebuilt her simulation with a stricter, data-driven rule: a targeted subreddit only counted as "infected" if it turned around and sent out its own negative link within 7 days of being hit. Under that rule, with a week-long recovery (γ = 1/7), the roaring wave collapsed into a quiet ripple. Most communities simply absorbed the hit and moved on.

<div class="side-by-side">
{% include graphs/graph_sir_1.html %}
{% include graphs/graph_sir_2.html %}
</div>

Even when she gave the "fever" four times longer to linger (keeping the 7-day transmission window but stretching recovery out to a full month (γ = 1/30)), the outcome barely budged. The curve dragged out slightly longer as subreddits took more time to recover, yet the contagion still failed to spark a network-wide outbreak.

{% include graphs/graph_sir_3.html %}

Then she wondered: what if recovery isn't random, either? She tweaked the model again, declaring that a subreddit only "recovers" if it goes completely silent, meaning sending no negative links for 7 days (and later testing a 30-day quiet window). Suddenly, the curves told a very different story. With a 7-day quiet rule, communities stayed chronically "infected" before eventually cooling off. When she stretched the required silence to 30 days, the infected count stayed stubbornly high, revealing that many subreddits weren't catching a passing fever from r/subredditdrama, they just never stopped sending negative links in the first place.

<div class="side-by-side">
{% include graphs/graph_sir_4.html %}
{% include graphs/graph_sir_5.html %}
</div>

#### The Control Test: Can Positivity Go Viral?

To make sure she wasn't fooling herself, Britney checked a subreddit that didn't sit at the top of the negative spreaders: r/hailcorporate, running the exact same 7-day infection simulations on positive and neutral links instead. The plots showed a similar structural pattern of cascading connections, suggesting that what looked like "contagion" in the SIR curves might actually just be the normal background hum of Reddit's busiest communities talking to each other.

<div class="side-by-side">
{% include graphs/graph_sir_6.html %}
{% include graphs/graph_sir_7.html %}
</div>

#### The Peak That Wasn't

Britney needed a real-world stress test. She plotted the weekly negative link count of r/subredditdrama to find its most violent moment in history. The spike jumped off the chart: the week of February 8, 2015.

{% include graphs/graph_sir_8.html %}

She zoomed in on that single peak week and pulled the list of its top victims. Leading the pack was r/todayilearned, hit three times, followed closely by r/european, r/ainbow, r/movies, and r/askreddit (each hit twice). She overlaid all five victims' weekly negative link counts on top of r/subredditdrama's towering spike and held her breath, waiting to see the shockwave of retaliatory hostility ripple out after February 8.

Nothing happened.

In fact, when she looked closely at r/todayilearned (the subreddit attacked the most during r/subredditdrama's absolute peak), its outgoing negativity didn't spike at all. It was actually one of the calmest periods in its timeline.

{% include graphs/graph_sir_9.html %}

#### The Verdict

What had started as a late-night rabbit hole about word frequency and rank in Romeo and Juliet had led her all the way to the invisible architecture of the internet. That left her with a far more surprising truth than the one she expected to find.

Does toxic language spread across Reddit like an epidemic? On paper, the classic SIR model makes it easy to believe it does: feed a network enough assumptions, and the curves will always look like a plague. Yet when Britney compared these predictions with the actual data, the widespread contagion predicted by the simple SIR model failed to emerge. Instead, many communities continued sending negative links independently of any clear transmission from a single source. And when the platform's loudest drama hub hit its absolute peak, its primary target didn't retaliate but stayed remarkably calm.

## Conclusion {#conclusion}

Britney had started with a simple question: *is Reddit toxic?* After weeks of digging, she realized that the answer was far more complicated than a simple yes or no.

First, she discovered that **hostility is not distributed equally across communities**. Subreddits sharing many users tend to exchange fewer negative links, especially when they are very close. But this friendliness has its limits: for most communities, sharing a few more users makes little difference. It is only among the closest neighbours that hostility noticeably drops.

Then, she found that **the way communities write reflects how they interact**. Subreddits characterized by anger, negative emotions, and assertive language tend to send more hostile links than those with calmer linguistic profiles. Yet these patterns describe associations, not causes. Angry language does not necessarily make a community hostile, just as belonging to a political subreddit does not automatically mean engaging in conflict.

Finally, Britney explored perhaps the most intriguing question: **can hostility spread from one community to another, like a virus?** The theoretical SIR model suggested that a single highly connected subreddit could trigger a widespread outbreak. But when she introduced the actual timing of negative interactions, the epidemic-like pattern largely disappeared. Even during r/subredditdrama's most active week, its main targets showed no clear surge in retaliatory hostility.

This does not prove that online hostility never spreads. It suggests something more subtle: **the interactions observed in this dataset do not provide convincing evidence of the kind of widespread contagion predicted by a simple epidemic model.**

Of course, Britney knew her investigation had its limits. Her network was not a random sample of Reddit: it focused on 707 highly active subreddits already involved in negative interactions. Moreover, negative links were identified through sentiment classification, meaning that criticism or disagreement could sometimes be mistaken for hostility. And while the patterns she observed revealed interesting associations, they could not establish causality.

Still, one picture emerged from her journey. Within this particularly conflict-heavy corner of Reddit, negative interactions appeared to be associated with community proximity and linguistic characteristics, while the temporal analysis provided little evidence of widespread epidemic-like propagation.

**Perhaps online hostility is not simply something that spreads from one community to another. Understanding it may require looking more closely at the communities involved, the language they use, and the relationships connecting them.**

And as Britney finally closed her laptop, she realized that the most interesting discovery was not how easily hostility could spread, but how often it seemed to stop.
