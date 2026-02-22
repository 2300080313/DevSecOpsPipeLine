const PIPELINE_STAGES = [
    { id: 'commit', name: 'Code Commit', icon: 'git-commit-horizontal', status: 'completed', duration: '2s' },
    { id: 'build', name: 'Build & Test', icon: 'package', status: 'completed', duration: '45s' },
    { id: 'sast', name: 'SAST Scan', icon: 'shield-check', status: 'completed', duration: '2m 10s', findings: 3 },
    { id: 'deps', name: 'Dependency Scan', icon: 'box', status: 'completed', duration: '1m 30s', findings: 12 },
    { id: 'docker', name: 'Containerize', icon: 'container', status: 'in-progress', duration: 'Running...' },
    { id: 'staging', name: 'Deploy Staging', icon: 'server', status: 'pending', duration: '-' },
    { id: 'dast', name: 'DAST Scan', icon: 'scan-search', status: 'pending', duration: '-' },
    { id: 'approval', name: 'Approval Gate', icon: 'user-check', status: 'pending', duration: '-' },
    { id: 'prod', name: 'Deploy Prod', icon: 'rocket', status: 'pending', duration: '-' }
];

const SECURITY_ISSUES = {
    sast: [
        { id: 1, severity: 'High', title: 'SQL Injection Vulnerability', file: 'src/api/auth.js', line: 42 },
        { id: 2, severity: 'Medium', title: 'Weak Cryptography', file: 'src/utils/crypto.js', line: 15 },
        { id: 3, severity: 'Low', title: 'TODO Comment Left', file: 'src/App.js', line: 10 }
    ],
    deps: [
        { id: 1, severity: 'Critical', title: 'Log4j RCE', package: 'log4j-core', version: '2.14.1' },
        { id: 2, severity: 'High', title: 'Prototype Pollution', package: 'lodash', version: '4.17.15' }
    ],
    docker: [
         { id: 1, severity: 'High', title: 'Run as Root', description: 'Container running as root user' }
    ]
};

const LOGS = [
    "[INFO] Initializing pipeline...",
    "[INFO] Checkout code from repository...",
    "[INFO] Installing dependencies (npm install)...",
    "[SUCCESS] Dependencies installed.",
    "[INFO] Running linting checks...",
    "[INFO] Running unit tests...",
    "[SUCCESS] 42/42 tests passed.",
    "[INFO] Starting SAST scan (SonarQube)...",
    "[WARN] Found 1 High severity issue.",
    "[INFO] Starting Dependency scan (Snyk)...",
    "[WARN] Found 2 Critical vulnerabilities.",
    "[INFO] Building Docker image..."
];