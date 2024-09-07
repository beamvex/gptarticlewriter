import { SSMClient, GetParameterCommand } from "@aws-sdk/client-ssm";

// Function to get a parameter from Parameter Store
export async function getParameter(
  name: string,
  withDecryption: boolean = false
): Promise<string | undefined> {
  // Create an SSM client
  const client = new SSMClient({}); // specify your AWS region

  try {
    // Create a command to get the parameter
    const command = new GetParameterCommand({
      Name: name,
      WithDecryption: withDecryption,
    });

    // Send the command and get the response
    const response = await client.send(command);

    // Return the parameter value
    return response.Parameter?.Value;
  } catch (error) {
    console.error(`Error fetching parameter ${name}:`, error);
    return undefined;
  }
}
