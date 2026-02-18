const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const domainRoutes = require("./routes/domainRoutes");
const domainJudgeRoutes = require("./routes/domainJudgeRoutes");
const judgeRoutes = require("./routes/judgeRoutes");
const teamRoutes = require("./routes/teamRoutes");
const allocationRoutes = require("./routes/allocationRoutes");
const scoreRoutes = require("./routes/scoreRoutes");
const resultRoutes = require("./routes/resultRoutes");
const roundTwoRoutes = require("./routes/roundTwoRoutes");
const selectiveAllocationRoutes = require("./routes/selectiveAllocationRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/domains", domainRoutes);
app.use("/api/domain-judges", domainJudgeRoutes);
app.use("/api/judges", judgeRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/allocations", allocationRoutes);
app.use("/api/scores", scoreRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/round-two", roundTwoRoutes);
app.use("/api/selective-allocations", selectiveAllocationRoutes);

app.use((req, res) => res.status(404).json({ message: "Not Found" }));

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).json({ message: "Server Error" });
});

module.exports = app;
