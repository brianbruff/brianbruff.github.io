import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import OutboundLink from "../components/outbound-link"
import { links } from "../site/links"
import { mountPortraitGreeting } from "../site/portrait-greeting"
import { mountEmbers } from "../site/embers"
import "../styles/resume.css"

const skills = [
  {
    title: "Cloud platforms",
    body: "Azure Certified AI Engineer, AWS Certified Solutions Architect, Amazon EKS, Step Functions, EventBridge, Glue, SQS, SNS",
  },
  {
    title: "Programming languages",
    body: ".NET (C#), Python, TypeScript, Java",
  },
  {
    title: "Web development",
    body: "Modern web applications with React, Angular and TypeScript, increasingly built with AI-assisted development",
  },
  {
    title: "Backend & databases",
    body: "ASP.NET Core, Spring Boot, FastAPI, Node, REST APIs, serverless (AWS Lambda), Drools, Camel, MongoDB, DynamoDB",
  },
  {
    title: "AI",
    lit: true,
    body: "Agentic coding, AI agent development, Claude Agent SDK, agent harnesses, AWS Strands, Amazon Bedrock, Amazon Bedrock AgentCore (Memory, Code Interpreter), FastMCP",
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
  "AI-first design thinking and innovation leveraging custom harness frameworks & LLMs",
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

const pad = n => String(n).padStart(2, "0")

const ResumePage = () => {
  React.useEffect(() => mountPortraitGreeting(), [])
  React.useEffect(() => mountEmbers(), [])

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
          <div className="resume__sun" aria-hidden="true" />
          <div className="resume__mist" aria-hidden="true" />
          <canvas
            className="resume__embers"
            data-embers="70"
            data-embers-from="0.55"
            aria-hidden="true"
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

      <section className="band ground ground--cream">
        <SectionHead
          title="Technical skills"
          count={`${skills.length} areas`}
        />
        <div className="skills">
          {skills.map((skill, i) => (
            <article
              className={`skills__item resume__rise${
                skill.lit ? " skills__item--lit ground--umber" : ""
              }`}
              key={skill.title}
            >
              {skill.lit && (
                <canvas
                  className="resume__embers"
                  data-embers="26"
                  data-embers-from="0.35"
                  aria-hidden="true"
                />
              )}
              <span className="resume__index">{pad(i + 1)}</span>
              <h3 className="skills__title">{skill.title}</h3>
              <p className="skills__body">{skill.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band ground ground--umber">
        <SectionHead title="Proud but rusty" count={`${rusty.length} areas`} />
        <p className="resume__note">
          Things I was once seriously good at. I’d need a weekend and a strong
          coffee to get back up to speed.
        </p>
        <div className="rusty">
          {rusty.map(skill => (
            <article className="rusty__item resume__rise" key={skill.title}>
              <h3 className="rusty__title">{skill.title}</h3>
              <p>{skill.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="band resume__pair ground ground--cream">
        <section>
          <SectionHead title="Professional strengths" />
          <ul className="strengths">
            {strengths.map(item => (
              <li className="strengths__item resume__rise" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHead
            title="Achievements"
            count={`${achievements.length} logged`}
          />
          <ol className="achievements">
            {achievements.map((item, i) => (
              <li className="achievements__item resume__rise" key={item}>
                <span className="resume__index" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="band ground ground--umber resume__night">
        <h2 className="owned__heading">Product ownership</h2>
        <ul className="owned">
          {ownership.map(item => (
            <li className="owned__item" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="band ground ground--umber resume__night resume__close">
        <div className="resume__dawn" aria-hidden="true" />
        <h2 className="resume__ctaHeading">
          Want the <span className="masthead__lit">long version?</span>
        </h2>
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
