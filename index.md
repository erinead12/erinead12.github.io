---
title: "Portrait of a Subreddit on Fire: How Toxicity Propagates"
feature_text: |
  ## Portrait of a Subreddit on Fire
  How toxicity propagates
feature_image: "/assets/flames.jpg"
hide_title: true
excerpt: "A data story about how toxicity spreads on Reddit"
---

<div class="summary" markdown="1">

## Summary {#summary}

1. [Introduction](#introduction)
2. [Research questions](#research-questions)
3. [Data presentation](#data-presentation)
4. [Main story]({{ "/DataStory/" | relative_url }}#main-story)

</div>

## Introduction {#introduction}

Ever since the internet was created, social media has been an important platform for interaction: a place where anyone can share ideas without leaving their seat and without revealing their identity. This has given rise to trends and posts that are far more popular than others, especially on Reddit. Its COO, Jen Wong, even described the platform as ["the taste layer of the internet"](https://www.euronews.com/2026/11/26/the-taste-layer-of-the-internet-reddits-coo-on-why-ai-needs-humans). Yet this popularity does not escape excesses of negativity and hateful speech.

Our goal is to discover how a subreddit's popularity depends on different factors, such as the number of inbound and outbound links or the impact of negative comments. On this last point, we treat links between communities as vectors of disease transmission, to model how hateful or highly polarized language spreads across the platform.

## Research questions {#research-questions}

<ol class="questions">
  <li>How does a subreddit’s overall sentiment of the links it sends and receives relate to the influence in the network (its PageRank)?</li>
  <li>Are some subreddits immune, i.e. repeatedly exposed to hateful language through incoming links but never adopting it? What do they have in common / what are their characteristics?</li>
  <li>Are subreddits friendlier toward communities with similar interests than toward distant ones? If hostility mostly comes from “highly different” communities, which topic pairs clash the most?</li>
  <li>Are there “super-spreader” subreddits whose toxicity is followed by toxicity in the communities they link to?</li>
  <li>Does toxic language spread from one community to another through cross-links, and can an epidemic model like SIR reproduce the observed spread?</li>
</ol>

## Data presentation {#data-presentation}

<div class="guide">
  <img src="{{ '/assets/stickman.png' | relative_url }}" alt="Stick figure">
  <p class="guide__bubble">Let's explore our data!</p>
</div>

Let’s start by exploring our data and becoming familiar with them. Our data come from the Reddit Hyperlink Network. Each link is a post in one subreddit that mentions another subreddit, called positive or negative according to its sentiment. There are 67,180 subreddits in the whole network, and only a small part of the links are negative.

Since we wanted to analyze the negativity of the graph, we identified a subnetwork representing a substantial portion of the negativity. We first kept only the negative links and took the largest group of subreddits that can all reach each other through them. From that, we only kept nodes with more than five negative incoming AND outgoing edges. Why more than five? Honestly, it was difficult to decide how to keep only the “active” subreddits, but we liked the resulting statistics and kept the subnetwork. This leaves 707 subreddits, about 1% of the whole network, but they exchange 50% of all negative links among themselves. Counting the links with at least one end in the subnetwork, this rises to almost 90%.

{% include graphs/graph_links.html %}

{% include graphs/graph_subnetwork.html %}

[Read the main story →]({{ "/DataStory/" | relative_url }}#main-story)
