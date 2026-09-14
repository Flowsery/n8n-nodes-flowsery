import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

import { analyticsProperties } from './analytics.properties';
import { issueProperties } from './issue.properties';
import { getWebsites, unwrapData, websiteSelect } from './shared';
import { goalProperties, paymentProperties } from './tracking.properties';
import { API_BASE_URL } from './transport';

export class Flowsery implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Flowsery',
		name: 'flowsery',
		icon: { light: 'file:../../icons/flowsery.svg', dark: 'file:../../icons/flowsery.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Read web analytics, AI-detected issues and revenue from Flowsery',
		defaults: {
			name: 'Flowsery',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'flowseryApi', required: true }],
		requestDefaults: {
			baseURL: API_BASE_URL,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Analytics', value: 'analytics' },
					{ name: 'Goal', value: 'goal' },
					{ name: 'Issue', value: 'issue' },
					{ name: 'Payment', value: 'payment' },
					{ name: 'Visitor', value: 'visitor' },
					{ name: 'Website', value: 'website' },
				],
				default: 'analytics',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['website'] } },
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many websites',
						description: 'List the websites this token can read',
						routing: { request: { method: 'GET', url: '/websites' }, ...unwrapData },
					},
				],
				default: 'getAll',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['visitor'] } },
				options: [
					{
						name: 'Get',
						value: 'get',
						action: 'Get a visitor',
						description: 'Get one visitor profile with its activity timeline',
						routing: {
							request: { method: 'GET', url: '=/visitors/{{$parameter.visitorId}}' },
							...unwrapData,
						},
					},
				],
				default: 'get',
			},
			{
				displayName: 'Visitor ID',
				name: 'visitorId',
				type: 'string',
				required: true,
				default: '',
				displayOptions: { show: { resource: ['visitor'] } },
				description: 'The visitor ID shown in the Flowsery dashboard or in issue sessions',
			},
			{
				...websiteSelect,
				displayOptions: { show: { resource: ['visitor'] } },
			},
			...analyticsProperties,
			...issueProperties,
			...goalProperties,
			...paymentProperties,
		],
	};

	methods = {
		loadOptions: {
			getWebsites,
		},
	};
}
