import Link from "next/link";
import ProjectVideo from "@/components/ProjectVideo";

export default function BornInLondon() {
  return (
    <>
      <main className="project-single">
        <div className="info">
          <div className="info-content">
            <div className="info-meta">
              <h1 className="info-title">Born In London</h1>
              <h2 className="info-client">HOUSE CAPTAIN</h2>
            </div>
            <div className="info-intro">
              <p className="intro">
                What happens when Masala Lasagne, Jerk Beef Wellington, Jollof
                Ramen, Dim Sum Enchiladas and Egusi Sushi walk into a restaurant?
                You realise you&apos;re in London Town.
              </p>
            </div>
          </div>
        </div>

        <div className="content" id="scroll-target">
          <ProjectVideo
            src="https://cdn.sanity.io/files/r11w86qm/production/03e109973bed02790386afe279be04b1839ef4ba.mp4"
            poster="https://cdn.sanity.io/images/r11w86qm/production/67881f00243ca0b00f08be2679a96b4e769485af-1300x1900.jpg?w=1200&q=80"
            ratio={0.6842105263157895}
          />

          <p className="hasPadding">
            That&apos;s the thinking behind our tagline and behind this film,
            which we made to express the essence of our brand. With London being
            an incredible culinary city, and food being most people&apos;s entry
            point into different cultures, we used food as a metaphor, crazy
            flavour mashups to be exact, to illustrate the breadth of London&apos;s
            cultural blends and beautifully blurred lines. Jollof Ramen
            (Nigerian x Japanese), Masala Lasagne (Indian x Italian), Jerk Beef
            Wellington (Jamaican x British), Dim Sum Enchiladas (Chinese x
            Mexican). You could only ever find a fine dining institution like a
            Gaffè in London, too. There&apos;s nowhere like London. The city&apos;s
            rich, diverse tapestry of cultures gives you an education like
            nowhere else, but one that&apos;s valid anywhere you go in the world.
          </p>
          <p className="hasPadding">
            But more than just the culture(s) that birthed us, &lsquo;Born In
            London&rsquo; digs into what House Captain stands for. As our main
            character Big Daz says: life is like a game of Ludo. Everybody has a
            colour. And therefore, everybody has something to contribute. Our
            mission is to make great work informed by cultural insights and the
            unique richness of the everyday experience. To pluck out the crazy
            in it. The hilarity. The wisdom. <strong>The stories. </strong>And
            this is not possible if there&apos;s a monopoly on what stories get
            told, or what ideas get approved. That&apos;s why we believe in{" "}
            <strong>ideacracy.</strong> An environment where the best idea wins
            and that&apos;s it. Simple.
          </p>
          <p className="hasPadding">
            We&apos;re called House Captain and not House Prefect for a reason.
            Everybody knows the prefect was a bought choice. A game of burnt
            ballot boxes, mysterious disappearances and huge &lsquo;charitable
            donations&rsquo; on election eve. But the House Captain?
          </p>
          <p className="hasPadding">Always the people&apos;s choice.</p>
          <p className="hasPadding">
            <strong>BORN IN LONDON, WITH SOMETHING FOR THE WORLD™. </strong>
          </p>

          <div className="image image--ready">
            <img
              className="image-src"
              src="https://cdn.sanity.io/images/r11w86qm/production/df0da61da407b34e7962c95bcb66de693ef299c3-6240x4160.jpg?w=1600&q=80"
              alt=""
            />
          </div>
          <div className="image image--ready">
            <img
              className="image-src"
              src="https://cdn.sanity.io/images/r11w86qm/production/fc9ce0d3a050665c19de68bbe5948432bab1db16-4160x6240.jpg?w=1600&q=80"
              alt=""
            />
          </div>
          <div className="image image--ready">
            <img
              className="image-src"
              src="https://cdn.sanity.io/images/r11w86qm/production/53a8d5ab8e490e3f32af7313e61b5d5ebeb21287-6240x4160.jpg?w=1600&q=80"
              alt=""
            />
          </div>
          <div className="image image--ready">
            <img
              className="image-src"
              src="https://cdn.sanity.io/images/r11w86qm/production/9e9c0ff115e5eceff0c4ab70afb0d3383947ef78-6240x4160.jpg?w=1600&q=80"
              alt=""
            />
          </div>

          <p className="intro hasPadding">
            <strong>Crew </strong>
          </p>
          <p className="hasPadding">Written and Directed by Damola Oladapo</p>
          <p className="hasPadding">Director of Photography - Natalja Safronova</p>
          <p className="hasPadding">Sound Recordist - Jacob Evans</p>
          <p className="hasPadding">Gaffer - Elena Arme</p>
          <p className="hasPadding">Editor - Jamie Robertson</p>
          <p className="hasPadding">Editor - Alina Travis</p>
          <p className="hasPadding">Colourist - Anibal Castano</p>
          <p className="hasPadding">Sound Mixing - Tom Lebeau</p>
          <p className="hasPadding">VFX - Roley Roko</p>
          <p className="hasPadding">BTS - Mohamed Ahmed</p>
          <p className="intro hasPadding">
            <strong>Cast </strong>
          </p>
          <p className="hasPadding">Big Daz - Damola Oladapo</p>
          <p className="hasPadding">Jamal - Tay Jordan</p>
          <p className="hasPadding">Danyal - Danyal Tye</p>
          <p className="hasPadding">Rachel - Rachel Dwyer</p>
          <p className="hasPadding">Ludo Player 1 - Carl Bourne</p>
          <p className="hasPadding">Ludo Player 2 - Charlotte Harding</p>
          <p className="hasPadding">Lanre - Lanre Agbetayo</p>
          <p className="hasPadding">Jermaine - Jermaine Ijieh</p>

          <dl className="content-footer">
            <dt>Client</dt>
            <dd>
              <span aria-hidden="true">→</span> HOUSE CAPTAIN
            </dd>
            <dt>Date</dt>
            <dd>
              <span aria-hidden="true">→</span> 2023-08-23
            </dd>
            <dt>Creative</dt>
            <dd>
              <ul>
                <li>
                  <span aria-hidden="true">→</span> Creative Direction
                </li>
                <li>
                  <span aria-hidden="true">→</span> Film Production
                </li>
                <li>
                  <span aria-hidden="true">→</span> Brand Storytelling
                </li>
              </ul>
            </dd>
          </dl>
        </div>
      </main>

      <Link
        className="next"
        href="/project/RTE25"
        aria-label="View project The Business of Distance"
      >
        <div className="next-image">
          <img
            className="next-image-src"
            src="https://cdn.sanity.io/images/r11w86qm/production/2603b61e59a249aa1526c0eeb9bdde98e9f13417-1116x1446.png?w=1200&q=80"
            alt=""
          />
        </div>
        <div className="next-content">
          <h4 className="next-content-label">
            <span>Next project</span>
            <svg
              aria-hidden="true"
              width="26"
              height="19"
              viewBox="0 0 26 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.2222 4.07143C20.2222 4.47857 20.3546 4.80655 20.6194 5.05536C20.8843 5.30417 21.2333 5.42857 21.6667 5.42857L23.1111 5.42857L23.1111 6.78571C23.1111 7.19286 23.2435 7.52083 23.5083 7.76964C23.7731 8.01845 24.1222 8.14286 24.5556 8.14286L26 8.14286L26 10.8571L24.5556 10.8571C24.1222 10.8571 23.7731 10.9815 23.5083 11.2304C23.2435 11.4792 23.1111 11.8071 23.1111 12.2143L23.1111 13.5714L21.6667 13.5714C21.2333 13.5714 20.8843 13.6958 20.6194 13.9446C20.3546 14.1935 20.2222 14.5214 20.2222 14.9286L20.2222 16.2857L18.7778 16.2857C18.3444 16.2857 17.9954 16.4101 17.7306 16.6589C17.4657 16.9077 17.3333 17.2357 17.3333 17.6429L17.3333 19L14.4444 19L14.4444 16.2857L15.8889 16.2857C16.3222 16.2857 16.6713 16.1613 16.9361 15.9125C17.2009 15.6637 17.3333 15.3357 17.3333 14.9286L17.3333 13.5714L18.7778 13.5714C19.2111 13.5714 19.5602 13.447 19.825 13.1982C20.0898 12.9494 20.2222 12.6214 20.2222 12.2143C20.2222 11.8071 20.0898 11.4792 19.825 11.2304C19.5602 10.9815 19.2111 10.8571 18.7778 10.8571L0 10.8571L0 8.14286L18.7778 8.14286C19.2111 8.14286 19.5602 8.01845 19.825 7.76964C20.0898 7.52083 20.2222 7.19286 20.2222 6.78571C20.2222 6.37857 20.0898 6.05059 19.825 5.80178C19.5602 5.55298 19.2111 5.42857 18.7778 5.42857L17.3333 5.42857L17.3333 4.07143C17.3333 3.66428 17.2009 3.33631 16.9361 3.0875C16.6713 2.83869 16.3222 2.71429 15.8889 2.71429L14.4444 2.71429L14.4444 0L17.3333 0L17.3333 1.35714C17.3333 1.76428 17.4657 2.09226 17.7306 2.34107C17.9954 2.58988 18.3444 2.71429 18.7778 2.71429L20.2222 2.71429L20.2222 4.07143Z"
                fill="currentColor"
              />
            </svg>
          </h4>
          <h3 className="next-content-title">The Business of Distance</h3>
        </div>
      </Link>
    </>
  );
}
