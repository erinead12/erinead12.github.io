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
3. [Data presentation]({{ "/DataPresentation/" | relative_url }})
4. [Main story]({{ "/DataStory/" | relative_url }}#main-story)

</div>

## Introduction {#introduction}

Ever since the internet was created, social media has been an important platform for interaction: a place where anyone can share ideas without leaving their seat and without revealing their identity. This has given rise to trends and posts that are far more popular than others, especially on Reddit.

Our goal is to discover how a subreddit's popularity depends on different factors, such as the number of inbound and outbound links or the impact of negative comments. On this last point, we treat links between communities as vectors of disease transmission, to model how hateful or highly polarized language spreads across the platform.

## Research questions {#research-questions}

<ol class="questions">
  <li>How does the overall sentiment of the links a subreddit sends and receives relate to its influence in the network (its PageRank)?</li>
  <li>Does popularity make a subreddit a target? Do the most influential subreddits (by PageRank) receive a larger share of hostile links than smaller ones?</li>
  <li>What are the most common reasons why a subreddit would be more susceptible to toxic rhetoric?</li>
  <li>Are some subreddits immune, i.e. repeatedly exposed to hateful language through incoming links but never adopting it? What do they have in common?</li>
  <li>Are subreddits friendlier toward communities with similar interests than toward distant ones? If hostility mostly comes from highly different communities, which topic pairs clash the most?</li>
  <li>Are there "super-spreader" subreddits whose toxicity is followed by toxicity in the communities they link to?</li>
  <li>Does toxic language spread from one community to another through cross-links, and can an epidemic model like SIR reproduce the observed spread?</li>
</ol>

[Discover the data →]({{ "/DataPresentation/" | relative_url }})
