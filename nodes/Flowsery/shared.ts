import type { ILoadOptionsFunctions, INodeProperties, INodePropertyOptions } from 'n8n-workflow';

import { flowseryApiRequest } from './transport';

interface Website {
	id: string;
	domain: string;
}

export async function getWebsites(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
	const { data } = await flowseryApiRequest.call(this, 'GET', '/websites');
	return (data as Website[]).map((website) => ({ name: website.domain, value: website.id }));
}

export const websiteSelect: INodeProperties = {
	displayName: 'Website Name or ID',
	name: 'websiteId',
	type: 'options',
	typeOptions: { loadOptionsMethod: 'getWebsites' },
	default: '',
	description:
		'Required with a workspace token, implied by a single-website key. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	routing: {
		send: { type: 'query', property: 'websiteId', value: '={{ $value || undefined }}' },
	},
};

export const dateWindowFields: INodeProperties[] = [
	{
		displayName: 'Start Date',
		name: 'startAt',
		type: 'dateTime',
		default: '',
		description: 'Defaults to 30 days ago',
		routing: {
			send: { type: 'query', property: 'startAt', value: '={{ $value || undefined }}' },
		},
	},
	{
		displayName: 'End Date',
		name: 'endAt',
		type: 'dateTime',
		default: '',
		description: 'Defaults to now',
		routing: {
			send: { type: 'query', property: 'endAt', value: '={{ $value || undefined }}' },
		},
	},
	{
		displayName: 'Timezone',
		name: 'timezone',
		type: 'string',
		default: '',
		description: 'IANA name such as Europe/Berlin, defaults to the website timezone',
		routing: {
			send: { type: 'query', property: 'timezone', value: '={{ $value || undefined }}' },
		},
	},
];

export const unwrapData = {
	output: {
		postReceive: [{ type: 'rootProperty' as const, properties: { property: 'data' } }],
	},
};

export const ISSUE_STATUS_OPTIONS: INodePropertyOptions[] = [
	{ name: 'In Progress', value: 'in_progress' },
	{ name: 'Open', value: 'open' },
	{ name: 'Resolved', value: 'resolved' },
	{ name: 'Suspended', value: 'suspended' },
];

export const ISSUE_SEVERITY_OPTIONS: INodePropertyOptions[] = [
	{ name: 'Critical', value: 'critical' },
	{ name: 'High', value: 'high' },
	{ name: 'Low', value: 'low' },
	{ name: 'Medium', value: 'medium' },
];
