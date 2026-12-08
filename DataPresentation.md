---
layout: page
title: "Data Presentation"
permalink: /DataPresentation/
feature_text: |
  ## Data Presentation
feature_image: "/assets/flames.jpg"
hide_title: true
---

[← Back to the summary]({{ "/" | relative_url }}#summary)

## Our dataset {#our-dataset}

Our story is based on the [Reddit Hyperlink Network](https://snap.stanford.edu/data/soc-RedditHyperlinks.html), published by Stanford University. It records every time a post in one subreddit (the *source*) contains a link to another subreddit (the *target*), from January 2014 to April 2017.

## Key figures {#key-figures}

| | Links in post titles | Links in post bodies | Total |
|---|---|---|---|
| Links between subreddits | 571,927 | 286,561 | **858,488** |
| Subreddits | 54,075 | 35,776 | **67,180** |
| Negative links | 61,140 | 21,070 | **82,210** |
| Share of negative links | 10.7% | 7.4% | **9.6%** |

A subreddit can appear in both titles and bodies, so the total number of subreddits is smaller than the sum of the two columns.

## What each link tells us {#variables}

| Variable | Meaning |
|---|---|
| Source subreddit | The community where the post was published |
| Target subreddit | The community the post links to |
| Post ID | The identifier of the post |
| Timestamp | The date and time of the post |
| Link sentiment | -1 if the post is negative toward the target, 1 if it is neutral or positive |
| Properties | 86 measures describing the text of the post, such as its length |

[Read the main story →]({{ "/DataStory/" | relative_url }}#main-story)
