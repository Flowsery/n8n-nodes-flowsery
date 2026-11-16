import type { INodeProperties } from 'n8n-workflow';

import { ISSUE_SEVERITY_OPTIONS, ISSUE_STATUS_OPTIONS, unwrapData, websiteSelect } from './shared';

const onlyIssues = { resource: ['issue'] };

export const issueProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: onlyIssues },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get an issue',
				description: 'Get one issue with its description, steps to replicate, sessions and comments',
				routing: {
					request: { method: 'GET', url: '=/issues/{{$parameter.issueId}}' },
					...unwrapData,
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many issues',
				description: 'List AI-detected issues',
				routing: { request: { method: 'GET', url: '/issues' }, ...unwrapData },
			},
			{
				name: 'Update Status',
				value: 'updateStatus',
				action: 'Update the status of an issue',
				description: 'Move an issue to open, in progress, resolved or suspended',
				routing: {
					request: { method: 'PATCH', url: '=/issues/{{$parameter.issueId}}' },
					...unwrapData,
				},
			},
		],
		default: 'getAll',
	},
	{
		...websiteSelect,
		displayOptions: { show: onlyIssues },
	},
	{
		displayName: 'Issue ID',
		name: 'issueId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['issue'], operation: ['get', 'updateStatus'] } },
		description: 'ID from Get Many or the Flowsery Trigger',
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'options',
		options: ISSUE_STATUS_OPTIONS,
		default: 'resolved',
		required: true,
		displayOptions: { show: { resource: ['issue'], operation: ['updateStatus'] } },
		routing: { send: { type: 'body', property: 'status' } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 1000 },
		default: 50,
		displayOptions: { show: { resource: ['issue'], operation: ['getAll'] } },
		description: 'Max number of results to return',
		routing: { send: { type: 'query', property: 'limit' } },
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		default: 0,
		displayOptions: { show: { resource: ['issue'], operation: ['getAll'] } },
		description: 'Number of results to skip before returning results, for paging past the limit',
		routing: { send: { type: 'query', property: 'offset' } },
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['issue'], operation: ['getAll'] } },
		options: [
			{
				displayName: 'Search',
				name: 'search',
				type: 'string',
				default: '',
				description: 'Match against the issue title and description',
				routing: { send: { type: 'query', property: 'search' } },
			},
			{
				displayName: 'Severity',
				name: 'severity',
				type: 'options',
				options: ISSUE_SEVERITY_OPTIONS,
				default: 'high',
				routing: { send: { type: 'query', property: 'severity' } },
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Recency', value: 'recency' },
					{ name: 'Severity', value: 'severity' },
				],
				default: 'recency',
				routing: { send: { type: 'query', property: 'sort' } },
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				options: ISSUE_STATUS_OPTIONS,
				default: 'open',
				routing: { send: { type: 'query', property: 'status' } },
			},
		],
	},
];
