# Prototype threat model

Scope: fictional records only; no clinical deployment. This is an engineering inventory, not a completed security assessment.

| Boundary | Threat | Existing mitigation | Residual risk / next step |
|---|---|---|---|
| Browser to API | Untrusted question or patient identifier | Policy classifier and synthetic identifiers | Validate schemas and test session isolation |
| MCP client to tools | Incorrect tool selection or adversarial question | Source-limited tools and RED check | Test official clients and malformed requests |
| Service to model | Unsafe rewording or fabricated facts | Approved text only and lexical output filter | Semantic fidelity is not guaranteed; evaluate independently |
| Session store | Cross-session disclosure or state loss | Session-keyed memory | No production authentication; test isolation and concurrency |
| Logs and external services | Sensitive data disclosure | Fictional-data scope | Never submit real records; review redaction and retention before any expansion |

Regression tests cover selected examples, not all possible language. No test result constitutes clinical validation. See [SAFETY.md](SAFETY.md).
