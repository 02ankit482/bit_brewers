import { humanApprovalTool } from "./tools/humanInputTool";

async function test() {
  const result = await humanApprovalTool.fn({
    context: "Deploy new feature",
    details: "Tests passed. Security review completed.",
    options: ["approve", "reject"]
  });

  console.log("Result:", result);
}

test();