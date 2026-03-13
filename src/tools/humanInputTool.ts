import { createTool } from '@iqai/adk';
import * as readline from 'readline';
import { z } from 'zod';

export const humanApprovalTool = createTool({
  name: 'requestHumanApproval',
  description: 'Pauses workflow and waits for human to approve or reject',
  schema: z.object({
    context: z.string(),
    details: z.string(),
    options: z.array(z.string()).default(['approve', 'reject', 'modify']),
  }),
  fn: async ({ context, details, options }) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    console.log(`\n${"=".repeat(60)}`);
    console.log(`HUMAN APPROVAL REQUIRED: ${context}`);
    console.log(`${"=".repeat(60)}`);
    console.log(details);
    console.log(`\nOptions: ${options.join(" | ")}`);

    const decision = await new Promise<string>((resolve) => {
      rl.question('Your decision: ', (answer) => {
        rl.close();
        resolve(answer.trim().toLowerCase());
      });
    });

    return {
      decision,
      approved: decision === "approve"
    };
  }
});