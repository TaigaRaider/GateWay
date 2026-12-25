/** The three personal stories, on the home and About pages. `flush` drops the outer margin when they stand alone. */
export default function Stories({ flush }: { flush?: boolean }) {
  return (
    <div className={flush ? "stories stories-flush" : "stories"}>
      <div data-reveal>
        <h3>Why software?</h3>
        <p>
          I love to imagine, to ponder and to think, and I also love tech. Ever since I was young, I&apos;ve watched
          phone reviews and teardowns. Software is just the starting point: I apply my understanding of programming
          languages and computer logic to engineer solutions to everyday problems, and even niche needs, on my
          journey into true full-stack engineering.
        </p>
      </div>
      <div data-reveal>
        <h3>Why voice acting?</h3>
        <p>
          My love for imagining meant I loved playing with my toys. The joy of giving each one its own voice and
          character made me love voice acting. It may sound childish, but I&apos;ve started to embrace that my voice
          is a gift from God, and I&apos;m not about to bury my talent.
        </p>
      </div>
      <div data-reveal>
        <h3>Beyond work</h3>
        <p>
          You&apos;d think a developer would have no life outside designing, coding and debugging. Well, I break
          chains. I love racing, art, perfumery and photography, especially cloud photography. I love worshipping
          my God, Yahweh (<bdi lang="he" dir="rtl">יהוה</bdi>), and spending quality time with my friends.
        </p>
      </div>
    </div>
  );
}
