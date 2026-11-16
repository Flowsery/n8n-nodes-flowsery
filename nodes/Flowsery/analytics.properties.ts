import type { INodeProperties } from 'n8n-workflow';

import { dateWindowFields, reportFilters, unwrapData, websiteSelect } from './shared';

const onlyAnalytics = { resource: ['analytics'] };

const windowed = (operations: string[]): INodeProperties[] =>
	[websiteSelect, ...dateWindowFields, reportFilters].map((field) => ({
		...field,
		displayOptions: { show: { resource: ['analytics'], operation: operations } },
	}));

export const analyticsProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: onlyAnalytics },
		options: [
			{
				name: 'Get Breakdown',
				value: 'getBreakdown',
				action: 'Get a breakdown',
				description: 'Split visitors by page, referrer, country, device, campaign or another dimension',
				routing: { request: { method: 'GET', url: '/breakdown' }, ...unwrapData },
			},
			{
				name: 'Get Overview',
				value: 'getOverview',
				action: 'Get an overview',
				description: 'Visitors, sessions, bounce rate, revenue and conversion rate for a date range',
				routing: { request: { method: 'GET', url: '/overview' }, ...unwrapData },
			},
			{
				name: 'Get Realtime Visitors',
				value: 'getRealtime',
				action: 'Get realtime visitors',
				description: 'Count the visitors on the site right now',
				routing: { request: { method: 'GET', url: '/realtime' }, ...unwrapData },
			},
			{
				name: 'Get Timeseries',
				value: 'getTimeseries',
				action: 'Get a timeseries',
				description: 'Visitors, sessions and revenue bucketed by hour, day, week or month',
				routing: { request: { method: 'GET', url: '/timeseries' }, ...unwrapData },
			},
		],
		default: 'getOverview',
	},
	{
		displayName: 'Dimension',
		name: 'dimension',
		type: 'options',
		options: [
			{ name: 'All Query Parameters', value: 'all_params' },
			{ name: 'Browser', value: 'browser' },
			{ name: 'Browser Version', value: 'browser_version' },
			{ name: 'Campaign', value: 'campaign' },
			{ name: 'Channel', value: 'channel' },
			{ name: 'City', value: 'city' },
			{ name: 'Country', value: 'country' },
			{ name: 'Device', value: 'device' },
			{ name: 'Entry Page', value: 'entry_page' },
			{ name: 'Exit Link', value: 'exit_link' },
			{ name: 'Goal', value: 'goal' },
			{ name: 'Hostname', value: 'hostname' },
			{ name: 'Operating System', value: 'os' },
			{ name: 'OS Version', value: 'os_version' },
			{ name: 'Page', value: 'page' },
			{ name: 'Ref Parameter', value: 'ref' },
			{ name: 'Referrer', value: 'referrer' },
			{ name: 'Region', value: 'region' },
			{ name: 'Source Parameter', value: 'source' },
			{ name: 'UTM Campaign', value: 'utm_campaign' },
			{ name: 'UTM Content', value: 'utm_content' },
			{ name: 'UTM Medium', value: 'utm_medium' },
			{ name: 'UTM Source', value: 'utm_source' },
			{ name: 'UTM Term', value: 'utm_term' },
			{ name: 'Via Parameter', value: 'via' },
		],
		default: 'page',
		required: true,
		displayOptions: { show: { resource: ['analytics'], operation: ['getBreakdown'] } },
		routing: { send: { type: 'query', property: 'dimension' } },
	},
	{
		displayName: 'Interval',
		name: 'interval',
		type: 'options',
		options: [
			{ name: 'Day', value: 'day' },
			{ name: 'Hour', value: 'hour' },
			{ name: 'Month', value: 'month' },
			{ name: 'Week', value: 'week' },
		],
		default: 'day',
		displayOptions: { show: { resource: ['analytics'], operation: ['getTimeseries'] } },
		routing: { send: { type: 'query', property: 'interval' } },
	},
	{
		...websiteSelect,
		displayOptions: { show: { resource: ['analytics'], operation: ['getRealtime'] } },
	},
	...windowed(['getBreakdown', 'getOverview', 'getTimeseries']),
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 1000 },
		default: 50,
		displayOptions: { show: { resource: ['analytics'], operation: ['getBreakdown', 'getTimeseries'] } },
		description: 'Max number of results to return',
		routing: { send: { type: 'query', property: 'limit' } },
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		default: 0,
		displayOptions: { show: { resource: ['analytics'], operation: ['getBreakdown', 'getTimeseries'] } },
		description: 'Number of results to skip before returning results, for paging past the limit',
		routing: { send: { type: 'query', property: 'offset' } },
	},
];
