/* badges.js: the skill behind each badge, and the four projects. */
const rnd = a => a[Math.random() * a.length | 0];
const SKILL = { eco: 'Teamwork, outdoors', haivision: 'Playwright', valsoft: 'FastAPI', intact: 'Spring Boot', robotics: 'Code review', broccolini: 'MCP', sap: 'Jenkins', mila: 'Benchmarking' };
/* id: [name, building, picture, one line, which page] */
const PROJ = { agent: ['IntelliAgent', 'lab', 'agent', 'Breaks a request into steps, then does them.', 'p1'], fraudfrog: ['FraudFrog', 'lab', 'fraudfrog', 'First of 60 teams at MPC Hacks. Explains every alert.', 'p0'], bencho: ['afrobench-gen', 'mila', 'bars', 'Tests language models on 17 to 26 languages per task.', 'p0'], rover: ['Mars Rover', 'robotics', 'rover', 'McGill Robotics. I led four backend developers for it.', 'ship'] };
