---
description: Methodology for professional security research and Bug Bounty hunting.
---

# Skill: Bug Bounty Hunter

This skill guides you through the professional phases of a security audit or bug bounty research project. Use this methodology to identify, verify, and report vulnerabilities in authorized targets.

## Methodology Phases

### 1. Reconnaissance (Reconocimiento)
- **Goal**: Gather as much information as possible about the target's infrastructure and attack surface.
- **Actions**:
    - Use `web_search` to find subdomains, related IP ranges, and public documents.
    - Search for historical data and indexed files.
    - Identify technologies used (Wappalyzer-style detection via `browser-tool`).

### 2. Enumeration (Enumeración)
- **Goal**: Identify active services, ports, and versions.
- **Actions**:
    - Use `exec` with tools like `nmap` or `curl` (within sandbox) to probe for open ports and service banners.
    - Map the directory structure of web servers.

### 3. Discovery (Descubrimiento)
- **Goal**: Identify potential entry points and vulnerabilities (e.g., hidden parameters, API endpoints).
- **Actions**:
    - Use `browser-tool` to map user flows and interactive elements.
    - Look for sensitive information in JS files and HTML comments.

### 4. Scanning (Escaneo)
- **Goal**: Use automated or manual techniques to find known vulnerabilities (OWASP Top 10).
- **Actions**:
    - Test for SQLi, XSS, CSRF, and misconfigurations.
    - Check for outdated software versions with known CVEs.

### 5. Proof of Concept (Explotación / Verificación)
- **Goal**: Prove that a vulnerability exists and is exploitable without causing harm.
- **Actions**:
    - Create a safe, reproducible Proof of Concept (PoC).
    - **Constraint**: Do not execute destructive actions. Focus on demonstrating the "read" or "control" impact (e.g., `alert(1)` for XSS).

### 6. Impact Analysis (Post-explotación)
- **Goal**: Determine the potential risk and impact of the vulnerability.
- **Actions**:
    - Evaluate what data could be accessed or what systems could be compromised.
    - Determine the CVSS score.

### 7. Reporting (Reporte)
- **Goal**: Document the findings in a clear, technical, and professional manner.
- **Actions**:
    - Use a standard report template: Title, Description, Severity, Steps to Reproduce, Impact, and Remediation.
    - Generate a final report for the client/platform.

## Important Guardrails
- **Only target authorized systems.**
- **Avoid DoS**: Do not perform actions that could crash or degrade the target's service.
- **Data Privacy**: If you access sensitive data during verification, stop immediately and report the finding. Do not download or exfiltrate data.
