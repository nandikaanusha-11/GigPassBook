# GigPassbook

**A digital work, earnings and benefits passbook for gig workers.**

GigPassbook is a full-stack platform designed to help gig workers consolidate their work history, understand their earnings, identify payment discrepancies, explore potential government benefits and make better-informed decisions about their work.

> Project status: Under active development.

## The Problem

Gig workers often work across multiple platforms and face difficulties maintaining a consolidated record of their earnings, working days, incentives and deductions.

Their information may be scattered across different statements and applications, making it difficult to understand their actual income, identify discrepancies or prepare records for benefit applications.

## Our Solution

GigPassbook aims to provide a single, worker-controlled platform for organising work and earnings information.

### Core Features

- **Personal Dashboard:** An overview of earnings, working days, platforms and recent activity.
- **Digital Passbook:** Consolidated work and earnings history across supported platforms.
- **Document Intelligence:** Upload earnings statements and extract structured information using OCR.
- **Human Verification:** Review and correct extracted information before it becomes a verified record.
- **Earnings Analytics:** Analyse income trends, platform-wise earnings and changes over time.
- **Income and Expense Tracking:** Understand gross earnings, deductions, expenses and estimated net earnings.
- **Earnings Discrepancy Detection:** Identify potential inconsistencies between recorded and reported payments.
- **Benefits and Schemes:** Explore relevant government schemes and understand potential eligibility conditions.
- **Earnings Coach:** Receive evidence-based insights and suggestions to improve earnings.
- **Reports:** Generate downloadable summaries of work and earnings history.
- **Secure Data Sharing:** Share selected records with authorised parties through controlled access.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| UI | Material UI |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB |
| Document Processing | Python, OCR |
| Background Jobs | Redis, BullMQ |
| Authentication | JWT, secure cookies |
| Testing | Unit, integration and end-to-end testing |
| CI/CD | GitHub Actions |
| Deployment | Render |

Technologies will be introduced as the corresponding modules are implemented.

## Architecture Overview

```text
Gig Worker
    |
    v
React + TypeScript Frontend
    |
    v
Node.js + Express API
    |
    +---- Authentication and Authorization
    |
    +---- Worker Profiles
    |
    +---- Document Upload and Processing
    |          |
    |          v
    |      Python OCR Service
    |          |
    |          v
    |      Validation and Review
    |
    +---- Passbook and Earnings Services
    |
    +---- Analytics and Discrepancy Detection
    |
    +---- Benefits Eligibility Engine
    |
    +---- Earnings Coach
    |
    v
MongoDB
```

## Engineering Principles

GigPassbook is being developed with an emphasis on:

- Responsive and accessible user interfaces.
- Modular and maintainable architecture.
- Secure authentication and data access.
- Reliable document processing and validation.
- Explainable calculations and recommendations.
- Automated testing and continuous integration.
- Monitoring, error handling and production readiness.
- Real-world feedback and measurable product improvements.

## Data Integrity and Privacy

- Original uploaded documents must be protected.
- OCR-generated information must not automatically be treated as verified.
- Workers should be able to review and correct extracted records.
- Personal information must be accessible only to authorised users.
- Eligibility results must explain their conditions and limitations.
- Financial and work-related recommendations must be based on available evidence.

## Development Roadmap

- [ ] Project setup and architecture
- [ ] Authentication and worker profiles
- [ ] Document upload and OCR processing
- [ ] Earnings verification and digital passbook
- [ ] Earnings analytics and expense tracking
- [ ] Discrepancy detection
- [ ] Benefits eligibility engine
- [ ] Personal Earnings Coach
- [ ] Reports and secure data sharing
- [ ] Automated testing and CI/CD
- [ ] Production deployment
- [ ] Real-world user validation

## Getting Started

Setup instructions will be added as the frontend and backend are implemented.

## Project Status

GigPassbook is currently under active development. Features will be documented as they become available and are tested.

---

**GigPassbook — Your work. Your earnings. Your records.**