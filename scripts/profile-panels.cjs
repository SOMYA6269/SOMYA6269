// Layout sources are split by purpose; all factual copy stays in profile-content.json.
module.exports = k => { require('./render-founder.cjs')(k); require('./digital-world.cjs')(k); };
