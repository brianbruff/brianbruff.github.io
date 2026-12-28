import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import OutboundLink from "../components/outbound-link"
import { links } from "../site/links"
import { mountPortraitGreeting } from "../site/portrait-greeting"
import "../styles/resume.css"

const skills = [
  {
    title: "Cloud platforms",
    body: "Azure Certified AI Engineer, AWS Certified Solutions Architect",
  },
  {
    title: "Programming languages",
    body: ".NET (C#), Python, TypeScript, Java",
  },
  { title: "Web development", body: "Angular, NGRX, RxJS, NestJS" },
  {
    title: "Backend development",
    body: "ASP.net, FastAPI, Spring Boot, Drools, Camel, Node",
  },
  {
    title: "AI",
    body: "Agentic coding, AI agent development, Claude Agent SDK, agent harnesses, AWS Strands, Amazon Bedrock, Amazon Bedrock AgentCore, LangGraph",
  },
  {
    title: "DevOps & infrastructure",
    body: "Terraform, ARM, CloudFormation, SAM, CI/CD pipelines, Docker, Kubernetes (EKS/AKS)",
  },
  {
    title: "Real-time systems",
    body: "WebSockets, stream processing, event-driven architecture",
  },
  {
    title: "Application architecture",
    body: "Microservices, SOA, SaaS, workflow and BPM systems",
  },
  {
    title: "Business domains",
    body: "Workforce management, real-time data platforms, trading & risk, power & renewables",
  },
]

const rusty = [
  { title: "Native Windows", body: "VC++, MFC, ATL, WTL, COM+" },
  {
    title: "Rich desktop & XAML",
    body: "WPF, Silverlight, Expression Blend, MVVM",
  },
  {
    title: "Microsoft services stack",
    body: "WCF, RIA Services, Windows Workflow",
  },
  {
    title: "Early web",
    body: "ASP.NET MVC, jQuery, Knockout, Kendo UI, AngularJS",
  },
  {
    title: "Mobile",
    body: "Objective-C / iOS, Xamarin, Windows Phone 7, Ionic 2",
  },
]

const strengths = [
  "Cloud adoption & Well-Architected Frameworks",
  "End-to-end product lifecycle: scoping → architecture → delivery",
  "Technical leadership with Agile/SCRUM, TDD, BDD, SecDevOps",
  "Scalable CI/CD automation and containerised deployment",
  "AI-first design thinking and innovation leveraging LangGraph & LLMs",
]

const achievements = [
  "Cloud adoption using Azure/AWS Well-Architected Frameworks",
  "Container & Kubernetes rollout (EKS, AKS, AKS ARM templates)",
  "Enterprise CI/CD pipeline automation",
  "International project deliveries with distributed teams",
  "Angular & real-time data platform implementation at scale",
  "GenAI rollout using RAG for intelligent data discovery, and promoting AI-first development with coding agents",
  "PileupBuster.com — ham radio pileup platform built entirely with AI assistance",
  "Founded and grew OpenHPSDR Zeus into a massively successful multiplatform SDR solution",
]

const ownership = [
  "Web stack modernisation & real-time data platforms",
  "Workflow business process automation",
  "HR time tracking solutions",
  "Ticket management systems",
  "PileupBuster.com — AI-built ham radio training platform",
]

const SectionHead = ({ title, count }) => (
  <div className="section-head">
    <h2 className="section-head__title">{title}</h2>
    {count && <span className="section-head__count">{count}</span>}
  </div>
)

const Section = ({ title, count, children }) => (
  <section className="band ground ground--umber">
    <SectionHead title={title} count={count} />
    {children}
  </section>
)

const Marks = ({ items }) => (
  <ul className="marks">
    {items.map(item => (
      <li className="marks__item" key={item}>
        {item}
      </li>
    ))}
  </ul>
)

const ResumePage = () => {
  React.useEffect(() => mountPortraitGreeting(), [])

  return (
    <Layout>
      <header className="masthead resume__masthead ground ground--umber">
        <div className="resume__scene">
          <img
            className="resume__summit"
            src="/images/resume-summit.jpg"
            alt="Cloaked figure on a mountain peak against an orange sunset"
            width="1002"
            height="482"
            loading="eager"
            decoding="async"
          />
          {/* The still is the clip's final frame, so the plate reads the
                same whether the greeting plays, is refused, or never runs. */}
          <div className="resume__portrait">
            <img
              className="resume__portrait-still"
              src="/images/brian-portrait.jpg"
              alt="Brian Keating"
              width="620"
              height="846"
              loading="eager"
              decoding="async"
            />
            <video
              className="resume__portrait-clip"
              data-portrait-clip=""
              data-src="/assets/video/greeting.mp4"
              data-src-mobile="/assets/video/greeting.mobile.mp4"
              poster="/images/brian-portrait.jpg"
              playsInline
              muted
              preload="none"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
        </div>
        <div className="resume__identity">
          <p className="eyebrow">Résumé / Practice</p>
          <h1 className="masthead__title">
            Brian <span className="masthead__lit">Keating</span>
          </h1>
          <p className="resume__role">AI Systems Architect</p>
          <p className="masthead__intro">
            Cloud Solutions Architect certified in Azure and AWS, specialising
            in AI-first architectures and complex software solutions. Proven
            experience as Product Owner, Engineering Lead, and Consultant across
            global teams and domains. Passionate technologist with hands-on
            expertise spanning full-stack development, microservices, and
            distributed systems.
          </p>
        </div>
      </header>

      <Section title="Technical skills" count={`${skills.length} areas`}>
        <div className="skills">
          {skills.map((skill, i) => (
            <article className="skills__item" key={skill.title}>
              <span className="skills__index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="skills__title">{skill.title}</h3>
              <p className="skills__body">{skill.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Proud but rusty" count={`${rusty.length} areas`}>
        <p className="resume__note">
          Things I was once seriously good at. I’d need a weekend and a strong
          coffee to get back up to speed.
        </p>
        <div className="skills skills--rusty">
          {rusty.map(skill => (
            <article className="skills__item" key={skill.title}>
              <h3 className="skills__title">{skill.title}</h3>
              <p className="skills__body">{skill.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <div className="band resume__pair ground ground--umber">
        <section>
          <SectionHead title="Professional strengths" />
          <Marks items={strengths} />
        </section>
        <section>
          <SectionHead
            title="Achievements"
            count={`${achievements.length} logged`}
          />
          <Marks items={achievements} />
        </section>
      </div>

      <Section title="Product ownership">
        <ul className="skills resume__owners">
          {ownership.map(item => (
            <li className="skills__item resume__owned" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <section className="band ground ground--umber">
        <h2 className="resume__ctaHeading">Want the long version?</h2>
        <div className="actions">
          <OutboundLink className="btn" href={links.email}>
            Start a conversation&nbsp;↗
          </OutboundLink>
          <Link className="link" to="/blog/">
            Read the writing&nbsp;→
          </Link>
        </div>
      </section>
    </Layout>
  )
}

export const Head = ({ location }) => (
  <Seo
    pathname={location.pathname}
    title="Résumé"
    description="Brian Keating — AI Systems Architect. Cloud, distributed systems, and multi-agent AI delivery."
  />
)

export default ResumePage
