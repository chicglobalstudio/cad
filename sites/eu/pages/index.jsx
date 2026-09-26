import React, { useState, useEffect, useContext } from 'react'
import { linkClasses } from '@freesewing/utils'
import { imageStaticUrl } from '@freesewing/utils'
import { Link } from 'react-router'
import { randomReasonToJoin } from 'lib/random-reasons-to-join.mjs'
import { PageWrapper } from 'components/Layout'
import { recentBlogPosts } from 'prebuild/recent-blog-posts.mjs'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { ModalContext } from '@freesewing/react/context/Modal'
import { PostByline } from 'components/Post'
import {
  ChatIcon,
  DesignIcon,
  DocsIcon,
  FreeSewingIcon,
  HelpIcon,
  NewsletterIcon,
  NoIcon,
  OkIcon,
  ShowcaseIcon,
} from '@freesewing/react/components/Icon'
import { SignUp } from '@freesewing/react/components/SignUp'
import {
  HortensiaFront,
  HiFront,
  TeaganFront,
  AaronFront,
  AlbertFront,
  BruceFront,
  SimonFront,
} from '@freesewing/react/components/LineDrawing'
import { PleaseSubscribe } from '@freesewing/react/components/Patrons'
import { SplashLayout } from 'components/Layout'
import model0 from 'site/static/img/models/model-0.png'
import model1 from 'site/static/img/models/model-1.png'
import model2 from 'site/static/img/models/model-2.png'
import model3 from 'site/static/img/models/model-3.png'
import model4 from 'site/static/img/models/model-4.png'
import model5 from 'site/static/img/models/model-5.png'
import model6 from 'site/static/img/models/model-6.png'
import model7 from 'site/static/img/models/model-7.png'

const models = [model0, model1, model2, model3, model4, model5, model6, model7]

const Card = ({ title, children, icon }) => (
  <div className="px-8 bg-washed py-10 rounded-lg block shadow-lg grow prose">
    <h2 className="mb-4 text-inherit flex flex-row gap-4 justify-between items-center font-medium">
      {title}
      {icon}
    </h2>
    {children}
  </div>
)

const CardLink = ({ children, href, title, icon }) => (
  <Link
    href={href}
    to={href}
    className={`prose px-8 pt-4 pb-8 rounded-lg block
    bg-primary/10 hover:bg-primary/20 shadow-lg
    transition-color duration-300 grow hover:no-underline no-hover-decoration`}
  >
    <h2 className="mb-4 text-base-content flex flex-row gap-4 justify-between items-center">
      <span className="text-base-content">{title}</span>
      <span className="shrink-0 text-base-content">{icon}</span>
    </h2>
    <div className="text-base-content">{children}</div>
  </Link>
)

const lineDrawings = [
  <AaronFront key={1} className="h-72 xl:h-96" />,
  <HiFront key={2} className="h-72 xl:h-96" />,
  <TeaganFront key={3} className="h-72 xl:h-96" />,
  <AlbertFront key={4} className="h-72 xl:h-96" />,
  <BruceFront key={5} className="h-72 xl:h-96" />,
  <SimonFront key={6} className="h-72 xl:h-96" />,
  <HortensiaFront key={7} className="h-72 xl:h-96" />,
]

const patternTweaks = [
  <path
    key={1}
    d="M 0,121.4 L 0,705.1 L 253.46,705.1 C 253.46,474.02 281.12,307.05 281.12,307.05 C 187.15,307.05 128.12,163.24 163.07,19.43 L 119.46,8.83 C 92.11,121.4 92.11,121.4 0,121.4 z"
  />,
  <path
    key={2}
    d="M 0,121.4 L 0,705.1 L 253.46,705.1 C 253.46,481 279.96,321 279.96,321 C 184.87,321 126.42,170.22 163.07,19.43 L 119.46,8.83 C 92.11,121.4 92.11,121.4 0,121.4 z"
  />,
  <path
    key={3}
    d="M 0,121.4 L 0,705.1 L 253.46,705.1 C 253.46,481 273.47,321 273.47,321 C 181.62,321 126.42,170.22 163.07,19.43 L 119.46,8.83 C 92.11,121.4 92.11,121.4 0,121.4 z"
  />,
  <path
    key={4}
    d="M 0,121.4 L 0,742.92 L 253.46,742.92 C 253.46,481 273.47,321 273.47,321 C 181.62,321 126.42,170.22 163.07,19.43 L 119.46,8.83 C 92.11,121.4 92.11,121.4 0,121.4 z"
  />,
  <path
    key={5}
    d="M 0,121.4 L 0,742.92 L 253.46,742.92 C 253.46,481 273.47,321 273.47,321 C 181.62,321 126.42,170.22 163.07,19.43 L 119.46,8.83 C 95.69,106.65 80.04,121.4 0,121.4 z"
  />,
  <path
    key={6}
    d="M 0,152.02 L 0,742.92 L 253.46,742.92 C 253.46,481 273.47,321 273.47,321 C 181.62,321 126.42,170.22 163.07,19.43 L 119.46,8.83 C 89.22,133.26 73.57,152.02 0,152.02 z"
  />,
  <path
    key={7}
    d="M 0,152.02 L 0,742.92 L 253.46,742.92 C 253.46,481 273.47,321 273.47,321 C 183.55,321 130.16,170.66 166.7,20.31 L 123.1,9.71 C 93.04,133.38 76.92,152.02 0,152.02 z"
  />,
]

const slides = [0, 1, 2, 3, 4, 5, 6]

const PatternSvg = ({ i }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="-300 -20 850 850"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="fill-primary h-72 xl:h-96"
    strokeWidth="4"
    fillOpacity="0.25"
  >
    {patternTweaks[i]}
  </svg>
)

const Nr = ({ nr }) => (
  <div className="absolute top-8 w-full -ml-20">
    <span className="bg-primary text-primary-content font-bold rounded-full w-12 h-12 flex items-center justify-center m-auto text-3xl">
      {nr}
    </span>
  </div>
)

const Title = ({ txt }) => (
  <div className="absolute top-28 left-0 w-full">
    <h3
      className="text-2xl -rotate-12 w-48 text-center m-auto"
      style={{
        textShadow:
          '1px 1px var(--color-base-100), -1px -1px var(--color-base-100), -1px 1px var(--color-base-100), 1px -1px var(--color-base-100)',
      }}
    >
      {txt}
    </h3>
  </div>
)

const HowDoesItWorkAnimation = () => {
  const [step, setStep] = useState(0)
  const [halfStep, setHalfStep] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((s) => (s > 6 ? 0 : s + 1))
      setHalfStep((s) => (s > 7 ? 0 : s + 0.5))
    }, 800)
    return () => clearTimeout(timer)
  }, [step])

  return (
    <div className="flex flex-col xl:grid xl:grid-cols-3 my-12 bg-transparent">
      <div className="relative w-full">
        <div className="relative h-72 xl:h-96 overflow-hidden">
          {slides.map((i) => (
            <div
              key={i}
              className={`duration-700 ease-in-out transition-all ${step === i ? 'opacity-100' : 'opacity-0'} absolute top-0 text-center w-full`}
            >
              <div className="w-full flex flex-row items-center h-72 xl:h-96 justify-center">
                {lineDrawings[i]}
              </div>
            </div>
          ))}
        </div>
        <Nr nr={1} />
        <Title txt="Pick Any Design" />
      </div>
      <div className="relative w-full">
        <div className="relative h-72 xl:h-96 overflow-hidden">
          {slides.map((i) => (
            <div
              key={i}
              className={`duration-700 ease-in-out transition-all ${Math.floor(halfStep) === i ? 'opacity-100' : 'opacity-0'} absolute top-0 text-center w-full`}
            >
              <div className="w-full flex flex-row items-center h-72 xl:h-96 justify-center">
                <img src={models[i]} className="h-72 xl:h-96 shrink-0 px-8" />
              </div>
            </div>
          ))}
          <Nr nr={2} />
          <Title txt="Add a set of measurements" />
        </div>
      </div>
      <div className="relative w-full">
        <div className="relative h-96 overflow-hidden">
          <div className="w-full flex flex-row items-center h-72 xl:h-96 justify-center">
            <PatternSvg key={step} i={step} />
          </div>
          <Nr nr={3} />
          <Title txt="Customize your pattern" />
        </div>
      </div>
    </div>
  )
}

const reasonsToJoin = [
  'Generate bespoke sewing patterns.',
  'Store your patterns & measurements sets.',
  'Share your creations with the community.',
  'Open source. No ads. No nonsense.',
]

const BlogPostTeaser = ({ post }) => (
  <Link
    to={post.permalink}
    className="block p-4 lg:p-6 rounded-lg bg-primary/10 hover:bg-primary/20 no-underline text-base-content shadow"
  >
    <img src={post.img} className="rounded" />
    <h3 className="text-lg font-semibold m-0 pt-2">{post.title}</h3>
    <div>{post.intro}</div>
  </Link>
)

export default function HomePage() {
  const [rrtj, setRrtj] = useState(randomReasonToJoin())

  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper>
      <div className="max-w-7xl mx-auto my-12 px-4">
        <div className="text-center">
          <FreeSewingIcon className="w-48 h-48 mx-auto pr-3" />
          <h1 className="font-black text-5xl lg:text-7xl tracking-tighter mb-0 pb-0">FreeSewing</h1>
          <h2 className="text-xl lg:text-3xl font-medium tracking-tighter mt-0 pt-0">
            Free Bespoke Sewing Patterns
          </h2>
        </div>

        <div className="flex flex-col gap-4 xl:grid xl:grid-cols-2 mt-12 xl:mt-20 xl:px-4">
          <Card
            title="What is FreeSewing?"
            icon={<OkIcon className="w-12 h-12 text-success" stroke={4} />}
          >
            <p className="font-medium text-lg mb-4">
              FreeSewing is open source software to generate bespoke sewing patterns, loved by home
              sewers and fashion entrepreneurs alike.
            </p>
            <p className="font-medium text-lg mb-4">
              Industry sizing is a bunch of lies. Join the slow fashion revolution and enjoy clothes
              that fit you.
            </p>
          </Card>
          <Card
            title="What is FreeSewing not?"
            icon={<NoIcon className="w-12 h-12 text-error" stroke={3} />}
          >
            <p className="font-medium text-lg mb-4">
              FreeSewing is not a company. We do not sell anything. We do not get paid.
            </p>
            <p className="font-medium text-lg">
              Our website does not contain any advertising. We do not sell your personal data. We do
              not violate your privacy. We do not use AI.
            </p>
          </Card>
        </div>

        <div className="flex flex-col gap-4 mt-8  xl:px-4">
          <details className="bg-neutral rounded rounded-lg text-neutral-content">
            <summary className="flex text-center font-bold text-lg rounded my-2 w-full align-center justify-center hover:cursor-pointer">
              AI-Free Zone
            </summary>
            <div className="p-4 px-8 prose -mt-4">
              <h3>FreeSewing is a slop-free zone</h3>
              <p className="font-medium text-lg">
                You are looking at something that is increasingly rare on the internet:
              </p>
              <ul>
                <li>Our code is written by humans</li>
                <li>All our documentation is written by hand</li>
                <li>
                  All illustrations are created by{' '}
                  <a href="https://cargocollective.com/angrygirlsclub/Freesewing">real</a> human
                  artists
                </li>
              </ul>
              <p className="font-medium text-lg">
                We have been working on this since 2011, and will continue as long as people
                appreciate our work.
                <br />
                We will not pivot to AI, nor will we accept slop as contributions.
              </p>
            </div>
          </details>
        </div>

        {/* <div className="text-center mt-20"><HowDoesItWorkAnimation /></div> */}

        <div className="p-1 -mx-4 bg-washed mt-12 rounded-none xl:rounded-lg lg:rounded-xl xl:shadow-lg xl:mx-4 p-8 lg:px-12 xl:py-0 prose">
          <div className="flex flex-col xl:gap-12 xl:grid xl:grid-cols-2">
            <div className="-mx-4 xl:mx-0 xl:pt-8 pb-8 lg:py-12 grow m-auto">
              <SignUp embed Link={Link} />
            </div>
            <div className="-mx-4 xl:mx-0 xl:mt-0 pt-0 xl:pt-8 pb-8 lg:py-12 max-w-prose m-auto">
              <h2 className="text-inherit mb-4 hidden xl:block">Reasons to join</h2>
              <ul>
                {reasonsToJoin.map((reason, i) => (
                  <li className="flex flex-row gap-2 my-2" key={i}>
                    <OkIcon stroke={4} className="text-success w-6 h-6" />{' '}
                    <span className="font-medium">{reason}</span>
                  </li>
                ))}
                <li className="pl-8 flex mt-4">
                  <small>
                    How about this reason provided by <b>{rrtj[1]}</b>:
                  </small>
                </li>
                <li className="flex flex-row gap-2 my-2">
                  <OkIcon stroke={4} className="text-accent w-6 h-6 shrink-0" />
                  <span className="font-medium">{rrtj[0]}</span>
                </li>
                <li className="pl-8 flex">
                  <small>
                    <button
                      className="btn btn-link"
                      onClick={() => setRrtj(randomReasonToJoin(rrtj[2]))}
                    >
                      Show another reason
                    </button>
                    <span className="hidden lg:inline px-4">|</span>
                    <a
                      className="btn btn-link"
                      href="https://forum.freesewing.eu/t/why-did-you-join-freesewing/1124"
                    >
                      Share your own reason
                    </a>
                  </small>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="prose mt-12 mb-4">
          <h2 className="mt-16">Recent Blog Posts</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 max-w-7xl mb-16">
          {recentBlogPosts.map((post) => (
            <BlogPostTeaser
              key={post.slug}
              post={{
                permalink: `/blog/${post.slug}`,
                img: imageStaticUrl({ type: 'blog', id: post.slug }),
                ...post,
              }}
            />
          ))}
        </div>

        <div className="flex flex-col xl:grid xl:grid-cols-2 gap-4 max-w-7xl m-auto mb-24">
          <CardLink
            Link={Link}
            href="/designs"
            title="Designs"
            icon={<DesignIcon className="w-12 h-12 shrink-0" />}
            className="bg-washed"
          >
            <p className="font-medium text-inherit italic text-lg">
              Browse our collection of designs, and turn them into sewing patterns that are
              made-to-measure just for you.
            </p>
          </CardLink>
          <CardLink
            Link={Link}
            href="/showcase"
            title="Showcase"
            icon={<ShowcaseIcon className="w-12 h-12 shrink-0" />}
          >
            <p className="font-medium text-inherit italic text-lg">
              Get inspiration from the FreeSewing community, and see how others have applied their
              creativity to our designs.
            </p>
          </CardLink>
          <CardLink
            Link={Link}
            href="/docs/about"
            title="Getting Started"
            icon={<DocsIcon className="w-12 h-12 shrink-0" />}
          >
            <p className="font-medium text-inherit italic text-lg">
              FreeSewing.eu is unlike any sewing pattern website you know. Read this short guide to
              get the most out of our platform.
            </p>
          </CardLink>
          <CardLink
            Link={Link}
            href="/docs/about/faq"
            title="Frequently Asked Questions"
            icon={<HelpIcon className="w-12 h-12 shrink-0" />}
          >
            <p className="font-medium text-inherit italic text-lg">
              Some of the questions that come up often when people discover our platform are
              answered here.
            </p>
          </CardLink>
        </div>

        <div className="-ml-4 -mr-4 xl:ml-0 xl:mr-0 max-w-7xl mx-auto">
          <PleaseSubscribe />
        </div>

        <div className="flex flex-col xl:grid xl:grid-cols-2 gap-4 max-w-7xl m-auto mb-24">
          <CardLink
            href="/newsletter"
            title="FreeSewing Newsletter"
            icon={<NewsletterIcon className="w-12 h-12 shrink-0" />}
          >
            <p className="font-medium text-inherit italic text-lg">
              Subscribe to our newsletter and once every 3 months you&apos;ll receive an email from
              us with honest wholesome content. No tracking, no ads, no nonsense.
            </p>
          </CardLink>
          <CardLink
            href="/support"
            title="Need Help?"
            icon={<ChatIcon className="w-12 h-12 shrink-0" />}
          >
            <p className="font-medium text-inherit italic text-lg">
              While we are all volunteers, we have a good track record of helping people. So
              don&apos;t be shy to reach out.
            </p>
          </CardLink>
        </div>
      </div>
    </PageWrapper>
  )
}
