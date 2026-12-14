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

Ever since the internet was created, social media has been an important platform for interaction: a place where anyone can share ideas without leaving their seat and without revealing their identity. This has given rise to trends and posts that are far more popular than others, especially on Reddit.

Its COO, Jen Wong, even described the platform as:

<div class="chat">
  <p class="chat__bubble"><a href="https://www.euronews.com/2026/11/26/the-taste-layer-of-the-internet-reddits-coo-on-why-ai-needs-humans">“The taste layer of the internet”</a></p>
  <div class="chat__speaker">
    <div class="chat__avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8z"/></svg></div>
    <span class="chat__name">Jen Wong</span>
    <span class="chat__role">Reddit COO</span>
  </div>
</div>

Yet this popularity does not escape excesses of negativity and hateful speech.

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

Let's start by exploring our data and becoming familiar with them. We began our analysis by examining the entire subreddit network. Since we wanted to analyze the negativity of the graph, we identified a subnetwork representing a substantial portion of the negativity. For the sake of brevity, we will analyze the entire network and the subnetwork together.

Therefore, to focus on negative links, we tried to identify a subnetwork. Since we wanted to find wars between subreddits, we first identified the largest strongly connected component of the negative subnetwork (the network containing only negative links). From that, we only kept nodes with more than five negative incoming AND outgoing edges. Why more than five? Honestly, it was difficult to decide how to keep only the "active" subreddits, but this subnetwork contains 50% of the total negative links. Considering edges with one end in the subnetwork, it goes up to almost 90%. We liked those statistics and kept the subnetwork. The selected subnetwork contains 704 subreddits, only about 1% of the 67,180 subreddits in the whole network.

[Read the main story →]({{ "/DataStory/" | relative_url }}#main-story)
