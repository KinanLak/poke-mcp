# poke-mcp

A Model Context Protocol (MCP) server for GitLab and Mattermost, designed to run locally and bridge a VPN.

## Features

### Mattermost (Read-only)
- `mattermost_get_unread_posts`: Retrieves unread messages and channels.
- `mattermost_get_thread_context`: Retrieves full thread context for a post.

### GitLab
- `gitlab_list_merge_requests`: List MRs.
- `gitlab_list_issues`: List issues.
- `gitlab_get_discussion_comments`: Get discussions for MRs or issues.

## Setup

1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Run `npm run build` to compile the TypeScript code.
4. Configure your MCP client to use the built server (e.g., via `node build/index.js`).
