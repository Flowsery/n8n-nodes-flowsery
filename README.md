# n8n-nodes-flowsery

n8n community node for [Flowsery](https://flowsery.com). Read traffic, revenue and AI-detected issues from a workflow, record goals and payments, and start workflows when Flowsery finds a new issue in session recordings.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-flowsery`.

## Nodes

### Flowsery

| Resource | Operations |
| --- | --- |
| Analytics | Get Overview, Get Timeseries, Get Realtime Visitors, Get Breakdown (25 dimensions: page, referrer, country, device, UTM and so on) |
| Issue | Get Many, Get, Update Status |
| Goal | Get Many, Track |
| Payment | Track |
| Visitor | Get |
| Website | Get Many |

Reads take an optional Website (loaded from your workspace), Start Date, End Date and Timezone. Dates default to the last 30 days. Track Goal and Track Payment accept a Visitor UID or Session UID so the event lands on the right visitor timeline.

### Flowsery Trigger

Polls for new open issues and fires once per issue. Filter by website and severity. The first poll after activation only records what already exists, so old issues do not flood the workflow.

## Credentials

Either a workspace token from [flowsery.com/api-tokens](https://flowsery.com/api-tokens) (starts with `flow_ws_`, reaches every website in the workspace, so nodes take a Website field) or a single-website key from Settings > API (starts with `flow_`, no website needed). n8n tests the credential with `GET /websites`.

## Compatibility

Tested with n8n 1.100 and later.

## Resources

- [Flowsery API reference](https://flowsery.com/docs/api-introduction)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
