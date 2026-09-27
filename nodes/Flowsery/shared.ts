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

const reportFilter = (
	displayName: string,
	name: string,
	description: string,
	placeholder?: string,
): INodeProperties => ({
	displayName,
	name,
	type: 'string',
	default: '',
	...(placeholder ? { placeholder } : {}),
	description,
	routing: { send: { type: 'query', property: `filter_${name}` } },
});

export const reportFilters: INodeProperties = {
	displayName: 'Filters',
	name: 'filters',
	type: 'collection',
	placeholder: 'Add Filter',
	default: {},
	description:
		'Keep only visitors that match every filter. Values match the rows of the matching breakdown.',
	options: [
		reportFilter('Browser', 'browser', 'Browser name', 'e.g. Chrome'),
		reportFilter('Channel', 'channel', 'Acquisition channel, as shown in the channel breakdown'),
		reportFilter('City', 'city', 'City name', 'e.g. Berlin'),
		reportFilter('Country', 'country', 'Country, as shown in the country breakdown'),
		reportFilter('Device', 'device', 'Desktop, Mobile or Tablet', 'e.g. Mobile'),
		reportFilter('Entry Page', 'entry_page', 'Path of the first page in the session', 'e.g. /pricing'),
		reportFilter('Goal', 'goal', 'Goal name the visitor completed', 'e.g. signup'),
		reportFilter('Hostname', 'hostname', 'Hostname the page was served from', 'e.g. app.example.com'),
		reportFilter('Operating System', 'os', 'Operating system name', 'e.g. macOS'),
		reportFilter('Page', 'page', 'Page path', 'e.g. /blog'),
		reportFilter('Ref Parameter', 'ref', 'Value of the ref query parameter'),
		reportFilter('Referrer', 'referrer', 'Referrer source name, not a URL', 'e.g. Google'),
		reportFilter('Region', 'region', 'Full region name, not a code', 'e.g. California'),
		reportFilter('Source Parameter', 'source', 'Value of the source query parameter'),
		reportFilter('UTM Campaign', 'utm_campaign', 'Value of utm_campaign'),
		reportFilter('UTM Content', 'utm_content', 'Value of utm_content'),
		reportFilter('UTM Medium', 'utm_medium', 'Value of utm_medium'),
		reportFilter('UTM Source', 'utm_source', 'Value of utm_source'),
		reportFilter('UTM Term', 'utm_term', 'Value of utm_term'),
		reportFilter('Via Parameter', 'via', 'Value of the via query parameter'),
	],
};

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
