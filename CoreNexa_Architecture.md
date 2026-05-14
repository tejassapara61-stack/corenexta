# CoreNexa: Autonomous AI Recruitment Engine

Below is the modern system architecture flowchart for the CoreNexa platform.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#1e293b', 'primaryTextColor': '#f8fafc', 'primaryBorderColor': '#3b82f6', 'lineColor': '#38bdf8', 'secondaryColor': '#0f172a', 'tertiaryColor': '#334155'}}}%%
flowchart TD
    classDef layer stroke:#475569,stroke-width:2px,stroke-dasharray: 5 5,fill:none,color:#94a3b8;
    classDef inputNode fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#e0f2fe,shadow:true;
    classDef gatewayNode fill:#1e1b4b,stroke:#8b5cf6,stroke-width:2.5px,color:#ede9fe;
    classDef aiNode fill:#3b0764,stroke:#d946ef,stroke-width:2px,color:#fae8ff;
    classDef dbNode fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#d1fae5;
    classDef outputNode fill:#78350f,stroke:#f59e0b,stroke-width:2px,color:#fef3c7;

    subgraph Input ["1. Input Layer (React Frontend)"]
        A["Candidate Application Form"]:::inputNode
        B["HR Admin Dashboard"]:::inputNode
    end

    subgraph Integration ["2. Integration Layer (n8n API Gateway)"]
        C{"n8n Webhook Receiver<br/>(Central Brain)"}:::gatewayNode
    end

    subgraph AICore ["3. Multi-Agent AI Core (OpenAI/Llama)"]
        D["Agent 1: Resume Parser<br/>(Extracts Skills, Experience, Contact)"]:::aiNode
        E["Agent 2: Evaluator<br/>(Compares vs JD ➔ Match Score)"]:::aiNode
        F["Agent 3: HR Executive Action<br/>(Payroll Calc & Offer Drafting)"]:::aiNode
    end

    subgraph Database ["4. Database Layer"]
        G[("Airtable / Supabase<br/>(States: Pending, Hired, Rejected)")]:::dbNode
    end

    subgraph Output ["5. Output Layer"]
        H["Automated Gmail<br/>(Offer Letter / Rejection)"]:::outputNode
        I["Slack Notification<br/>(Alert to HR Team)"]:::outputNode
    end

    %% High-contrast connections
    A ==>|Submits Application| C
    B ==>|Triggers Actions| C

    C ==>|Routes Payload| D
    D ==>|Passes Extracted Profile| E
    E ==>|Passes Match Data| F

    D -.->|Stores Parsed Data| G
    E -.->|Stores Score & Verdict| G
    F -.->|Stores Final State| G

    F ==>|Triggers Email| H
    F ==>|Triggers Alert| I
    E -.->|Triggers Rejection Email| H

    class Input,Integration,AICore,Database,Output layer;
```

## Flow Breakdown:
1. **Input Layer**: React frontend serves either candidates applying or the HR Admin using dashboards. Both channel into `. . .`
2. **Integration Layer**: The `. . . webhook receiver` in n8n catches these requests and orchestrates the entire intelligence pipeline.
3. **Multi-Agent Core**: 
   - **Parser Agent** shreds the resume into clean JSON.
   - **Evaluator Agent** judges the candidate against the role requirements.
   - **Executive Agent** calculates numbers (payroll/CTC) and drafts the final PDF offer.
4. **Database Layer**: Airtable/Supabase acts as the memory bank, continuously updated by the AI nodes at every step.
5. **Output Layer**: Once the intelligence loop is done, the system acts—firing off beautiful emails to candidates and Slack alerts to the team.
