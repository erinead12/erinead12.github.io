---
title: "Portrait of a Subreddit on Fire: Does Toxicity Propagate?"
feature_text: |
  ## Portrait of a Subreddit on Fire
  Does toxicity propagate?
feature_image: "/assets/flames.jpg"
hide_title: true
excerpt: "A data story about whether toxicity spreads on Reddit"
---

<div class="summary" markdown="1">

## Summary {#summary}

1. [Introduction](#introduction)
2. [Research questions](#research-questions)
3. [Data presentation](#data-presentation)
4. [Main story]({{ "/DataStory/" | relative_url }})

</div>

## Introduction {#introduction}

<div class="guide">
  <img src="{{ '/assets/stickman-britney.png' | relative_url }}" alt="Stick figure">
  <p class="guide__bubble">Hi, I'm Britney!</p>
</div>

This is Britney. Britney always thought the internet was just a place for aesthetic coffee photos, curated brunch updates, and arguing with relatives in Facebook comments. That changed on a snowy Tuesday night of January 2014, when a hyper-specific question about word frequency and rank in Romeo and Juliet led her past the usual lifestyle blogs and straight into a sprawling, chaotic forum with a little orange alien mascot.

At first, she was baffled by the wall of plain text, the bizarre inside jokes, and the ruthless efficiency of the upvote button. Yet within an hour, she had fallen down a rabbit hole of hyper-niche communities: from earnest advice on indoor ferns to heated debates over obscure 90s cartoons. For the first time online, nobody cared about her lighting, her filter, or her follower count; they only cared about what she had to say, and Britney realized she had just stumbled into the loud, unfiltered basement of the internet.

She decided to go further and to explore how subreddits talk to each other, and the impact of negative comments. On this last point, she treated links between communities as vectors of disease transmission, to model how hateful or highly polarized language spreads across the platform.

## Research questions {#research-questions}

<ol class="questions">
  <li><a href="{{ "/DataStory/" | relative_url }}#neighbour">Are subreddits friendlier toward communities that look like them than toward distant ones?</a></li>
  <li><a href="{{ "/DataStory/" | relative_url }}#you-are-what-you-write">Can we group subreddits by the way they write (vocabulary and emotions), and are these groups linked to their hostility?</a></li>
  <li><a href="{{ "/DataStory/" | relative_url }}#hate-like-a-virus">Does toxic behaviour spread from one community to another through cross-links, and can an epidemic model like SIR reproduce the observed spread?</a></li>
</ol>

## Data presentation {#data-presentation}

<div class="guide">
  <img src="{{ '/assets/stickman-britney-explore.png' | relative_url }}" alt="Stick figure">
  <p class="guide__bubble">Let's explore our data!</p>
</div>

Let’s start by exploring our data and becoming familiar with them. Our data come from the Reddit Hyperlink Network. Each link is a post in one subreddit that mentions another subreddit, called positive or negative according to its sentiment. There are 67,180 subreddits in the whole network, and only a small part of the links are negative.

Since we wanted to analyze the negativity of the graph, we identified a subnetwork representing a substantial portion of the negativity. We first kept only the negative links and took the largest group of subreddits that can all reach each other through them. From that, we only kept nodes with more than five negative incoming AND outgoing edges. Why more than five? Honestly, it was difficult to decide how to keep only the “active” subreddits, but we liked the resulting statistics and kept the subnetwork. This leaves 707 subreddits, about 1% of the whole network, but they exchange 50% of all negative links among themselves. Counting the links with at least one end in the subnetwork, this rises to almost 90%.

The graph below compares three networks: the whole of Reddit, the links that touch our subnetwork (at least one end inside it), and the subnetwork itself. On Reddit, only about 1 link out of 10 is negative. Yet our subnetwork, with only 1% of the subreddits, holds a quarter of all the links and about half of the negative ones. Negativity is not spread everywhere: it lives in a small corner of Reddit.

{% include graphs/graph_data_comparison.html %}

How do these subreddits behave? In the next graph, each dot is a subreddit, placed by how many links it sends (left to right) and how many it receives (bottom to top). Our subnetwork removed most of the quiet subreddits: a typical one there sends and receives about 120 links, against only 1 on the whole of Reddit. And in the subnetwork, sending and receiving go together much more than on the whole of Reddit: the subreddits that talk a lot are also the ones others talk about.

{% include graphs/graph_data_source_target.html %}

Finally, who are the big names? The last graph shows the 10 biggest subreddits by links sent, links received and PageRank, a score of how central a subreddit is in the network. The ones that receive the most, like r/askreddit, r/iama or r/worldnews, are huge general subreddits. The ones that send the most, like r/subredditdrama, r/bestof or r/shitredditsays, exist mainly to talk about other subreddits. We will meet many of them again in the story.

{% include graphs/graph_data_top10.html %}

[Read the main story →]({{ "/DataStory/" | relative_url }})
