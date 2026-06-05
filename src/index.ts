import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  {
    name: "poke-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * List available tools.
 * GitLab: Read tools for MRs, Issues, and Discussions.
 * Mattermost: Read-only tools for unread posts and thread context.
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "mattermost_get_unread_posts",
        description: "Retrieves unread messages and channels from Mattermost.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "mattermost_get_thread_context",
        description: "Retrieves other messages in a thread if a post is part of one.",
        inputSchema: {
          type: "object",
          properties: {
            postId: { type: "string", description: "The ID of the post to get context for." },
          },
          required: ["postId"],
        },
      },
      {
        name: "gitlab_list_merge_requests",
        description: "Lists merge requests (MRs) from GitLab.",
        inputSchema: {
          type: "object",
          properties: {
            projectId: { type: "string", description: "Optional project ID or path." },
          },
        },
      },
      {
        name: "gitlab_list_issues",
        description: "Lists issues from GitLab.",
        inputSchema: {
          type: "object",
          properties: {
            projectId: { type: "string", description: "Optional project ID or path." },
          },
        },
      },
      {
        name: "gitlab_get_discussion_comments",
        description: "Retrieves associated comments/discussions on MRs or issues from GitLab.",
        inputSchema: {
          type: "object",
          properties: {
            projectId: { type: "string", description: "Project ID or path." },
            issueIid: { type: "string", description: "The IID of the issue (if applicable)." },
            mergeRequestIid: { type: "string", description: "The IID of the MR (if applicable)." },
          },
          required: ["projectId"],
        },
      },
    ],
  };
});

/**
 * Handle tool calls.
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "mattermost_get_unread_posts":
      // TODO: Implement Mattermost API call
      return { content: [{ type: "text", text: "Skeleton for mattermost_get_unread_posts" }] };

    case "mattermost_get_thread_context":
      // TODO: Implement Mattermost API call
      return { content: [{ type: "text", text: `Skeleton for mattermost_get_thread_context for post ${args?.postId}` }] };

    case "gitlab_list_merge_requests":
      // TODO: Implement GitLab API call
      return { content: [{ type: "text", text: "Skeleton for gitlab_list_merge_requests" }] };

    case "gitlab_list_issues":
      // TODO: Implement GitLab API call
      return { content: [{ type: "text", text: "Skeleton for gitlab_list_issues" }] };

    case "gitlab_get_discussion_comments":
      // TODO: Implement GitLab API call
      return { content: [{ type: "text", text: `Skeleton for gitlab_get_discussion_comments for project ${args?.projectId}` }] };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
