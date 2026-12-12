# ThreatLens AI – Conversational SIEM Assistant

**An AI-powered conversational SIEM assistant for threat reporting and investigation management using NLP.**

## About the Project

ThreatLens AI is an intelligent cybersecurity log analysis and investigation platform designed to simplify the process of identifying and understanding potential security threats. It allows users to interact with security logs using natural-language queries instead of writing complex search queries manually.

The system uses Natural Language Processing (NLP), Retrieval-Augmented Generation (RAG), and Large Language Models (LLMs) to retrieve relevant security events and generate evidence-based explanations. It helps security teams understand suspicious activities, examine supporting evidence, and organize investigation findings.

## Key Features

- **Conversational AI Assistant:** Ask questions about cybersecurity logs using natural language.
- **Intelligent Log Search:** Converts natural-language queries into Elasticsearch Query DSL.
- **RAG-Based Analysis:** Retrieves relevant context from ChromaDB to support AI-generated responses.
- **Evidence Explanation:** Displays supporting security log records for threat analysis.
- **Investigation Timeline:** Presents related security events in chronological order.
- **Persona-Based Responses:** Provides responses tailored to Managers, SOC Analysts, and Security Engineers.
- **Intelligent Follow-up Questions:** Suggests relevant questions for further investigation.
- **Investigation Management:** Save investigations and review previous findings.
- **PDF Reports:** Generate reports containing investigation findings.
- **Knowledge Assistant:** Retrieves cybersecurity information using Tavily.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime environment |
| Express.js | Backend API development |
| PostgreSQL (NeonDB) | Stores user and investigation data |
| Elasticsearch | Security log indexing and searching |
| Elasticsearch Query DSL | Structured log search queries |
| ChromaDB | Vector database for contextual retrieval |
| LangChain | Coordinates LLM and RAG components |
| Groq LLM | Generates AI-powered responses |
| NLP | Understands natural-language queries |
| Tavily | Retrieves cybersecurity knowledge from the web |

## System Workflow

1. The user submits a security-related question through the AI Assistant.
2. NLP processes the question and helps convert it into Elasticsearch Query DSL.
3. Elasticsearch retrieves relevant security log records.
4. ChromaDB retrieves relevant contextual information using RAG.
5. LangChain coordinates the retrieval and LLM processing workflow.
6. Groq LLM analyzes the retrieved information and generates an evidence-based response.
7. The application displays the response, supporting evidence, timeline, and suggested follow-up questions.

## Dataset

**Dataset Name:** Cybersecurity Threat Detection Logs

**Source:** [Kaggle – Cybersecurity Threat Detection Logs](https://www.kaggle.com/datasets/aryan208/cybersecurity-threat-detection-logs)

The dataset contains cybersecurity events with attributes such as:

- Timestamp
- Source IP and Destination IP
- Network Protocol
- Action (Allowed/Blocked)
- Threat Label (Benign/Suspicious/Malicious)
- Log Type
- Bytes Transferred
- User Agent
- Request Path

## Project Objectives

- Simplify cybersecurity log analysis through natural-language interaction.
- Reduce the effort required to search and investigate security events.
- Generate understandable, evidence-supported threat explanations.
- Improve investigation organization and reporting.
- Assist security teams in exploring security events more efficiently.

## Future Enhancements

- Integration with real-time security log sources.
- Support for additional SIEM platforms.
- Advanced threat correlation and anomaly detection.
- Improved investigation automation.
- Integration with more cybersecurity intelligence sources.

## Project Information

**Project:** ThreatLens AI – Conversational SIEM Assistant for Threat Reporting and Investigation Management using NLP

**Domain:** Artificial Intelligence and Cybersecurity

**Technologies:** NLP, RAG, LLM, React, Node.js, Elasticsearch, ChromaDB and PostgreSQL.

---

*ThreatLens AI aims to make cybersecurity investigation more accessible through conversational AI and evidence-based analysis.*
