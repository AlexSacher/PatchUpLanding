// src/content/blog/posts/problem-with-one-time-snapshots.tsx
import type { BlogPost, BlogPostMeta } from "@/components/blog/types"

const meta: BlogPostMeta = {
  slug: "problem-with-one-time-snapshots",
  title: "A Matter of Time",
  excerpt:
    "Measuring What Matters, Part 1 of 3. How much can a single survey tell us about student well-being, something that is constantly changing?",
  categories: ["Product", "SEL"],
  date: "2026-11-26",
  readTime: "5 min read",
  author: "The PatchUp Team",
  image:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  imageAlt:
    "Golden wheat field stretching to the horizon under a low sun and clear sky.",
}

const linkClass = "text-primary underline underline-offset-4 break-words"

// This file intentionally pairs a component with post metadata in one
// default-exported object, so it does not qualify for React Fast Refresh.
// eslint-disable-next-line react-refresh/only-export-components
function Content() {
  return (
    <>
      <p>
        <h2>Measuring a Moving Target</h2>
        <em>Measuring What Matters, Part 1 of 3</em>
      </p>
      <p>
        If we were interested in understanding the climate of our city, we
        probably wouldn't place much confidence in a single temperature
        reading (especially here in the Prairies). Depending on when we took
        that measurement, we might come away with a very different impression
        of what it's like to live here.
      </p>
      <p>
        While admittedly a simplified example, it illustrates a challenge that
        also applies to the measurement of well-being: how much can be
        determined from a single observation of something that is constantly
        changing?
      </p>
      <p>
        In this three-part series, we'll explore some of the statistical and
        practical challenges of understanding mental health outcomes,
        beginning with the timing and frequency of measurement.
      </p>
      <h2>When we measure matters</h2>
      <p>
        Imagine administering a student well-being survey after returning from
        winter holidays versus the end of the school year. Would we expect the
        results to be the same?
      </p>
      <p>
        In a 2019 study using data from the Canadian Community Health Survey,
        researchers at the University of Calgary identified significant
        seasonal variation in depressive symptoms among young people aged 12
        to 24.[1] A subsequent analysis identified seasonal patterns in most of
        the depressive symptoms examined among youth.[2]
      </p>
      <p>
        Beyond seasonal fluctuations, recent events, both positive and
        negative, can also influence responses to well-being surveys. This
        sort of variability is unavoidable, but with infrequent measurements,
        it becomes difficult to distinguish the influence of temporary
        circumstances from more meaningful, sustained changes in student
        well-being.
      </p>
      <p>
        A well-designed survey can provide an accurate picture of student
        well-being at a particular point in time, but how different might that
        picture have looked had we conducted the same survey a week earlier or
        later? And how might that change the conclusions we draw from the
        results?
      </p>
      <h2>What happens between measurements?</h2>
      <p>
        Consider a hypothetical school that administers a student well-being survey at the beginning and end of a semester, with both surveys returning the same average score of 3.2 out of 5.
      </p>
      <p>
        One interpretation is that student well-being remained relatively
        stable. However, students may have experienced considerable
        improvements or difficulties between these two measurements.
      </p>
      <p>
        This becomes particularly interesting when evaluating student support
        programming. An initiative might be followed by an improvement that
        gradually diminishes, or its benefits might emerge gradually rather
        than immediately. Depending on when we measure, these patterns could
        go entirely unnoticed.
      </p>
      <p>
        Similarly, when we observe a decline between two surveys, it can be
        difficult to determine whether we're seeing the beginning of a broader
        trend or simply a temporary fluctuation.
      </p>
      <p>
        Interestingly, even increasing the number of students completing a
        survey doesn't necessarily address this challenge. A larger,
        representative sample may provide a more precise estimate of student
        experiences at a particular time, but it doesn't tell us how those
        experiences fluctuated over time.
      </p>
      <p>
        How many students we hear from and how often we hear from them address
        two completely different dimensions of measurement.
      </p>
      <h2>Finding the right balance</h2>
      <p>
        There are, of course, practical reasons why schools don't continuously
        measure student well-being. Educators have limited time, students can experience survey fatigue, and schools may not have the capacity to process and make use of additional data.
      </p>
      <p>
        Perhaps the opportunity is to consider how these approaches might
        complement one another, and how the frequency of measurement might
        reflect the nature of what we're trying to understand.
      </p>
      <p>
        Ultimately, more data isn't necessarily better data. What's important
        is whether the information we collect allows us to answer the
        questions we're asking.
      </p>
      <p>
        A snapshot can tell us a great deal about a moment in time.
        Understanding the moments in between may be equally valuable.
      </p>
      <p>
        <em>
          In Part 2 of Measuring What Matters, we'll explore how group-level
          outcomes can obscure meaningful differences in individual student
          experiences.
        </em>
      </p>
      <h2>References</h2>
      <p>
        [1] Lukmanji et al. (2019). Seasonal variation in symptoms of
        depression: A Canadian population based study. Journal of Affective
        Disorders.{" "}
        <a
          className={linkClass}
          href="https://pubmed.ncbi.nlm.nih.gov/31150944/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://pubmed.ncbi.nlm.nih.gov/31150944/
        </a>
      </p>
      <p>
        [2] Lukmanji et al. (2020). Seasonal variation in specific depressive
        symptoms: A population based study. Journal of Affective Disorders.{" "}
        <a
          className={linkClass}
          href="https://pubmed.ncbi.nlm.nih.gov/31630036/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://pubmed.ncbi.nlm.nih.gov/31630036/
        </a>
      </p>
    </>
  )
}

const post: BlogPost = { meta, Content }
export default post
