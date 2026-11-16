import type { INodeProperties } from 'n8n-workflow';

import { dateWindowFields, reportFilters, unwrapData, websiteSelect } from './shared';

const bodyString = (property: string) => ({
	send: { type: 'body' as const, property, value: '={{ $value || undefined }}' },
});

const attribution: INodeProperties[] = [
	{
		displayName: 'Session UID',
		name: 'sessionUid',
		type: 'string',
		default: '',
		description: 'Attribute the event to a session captured by the tracking script',
		routing: bodyString('sessionUid'),
	},
	{
		displayName: 'Visitor UID',
		name: 'visitorUid',
		type: 'string',
		default: '',
		description: 'Attribute the event to a visitor identified through the tracking script',
		routing: bodyString('visitorUid'),
	},
];

export const goalProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['goal'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many goals',
				description: 'List goals with completion counts for a date range',
				routing: { request: { method: 'GET', url: '/goals' }, ...unwrapData },
			},
			{
				name: 'Track',
				value: 'track',
				action: 'Track a goal completion',
				description: 'Record a goal completion',
				routing: { request: { method: 'POST', url: '/goals' }, ...unwrapData },
			},
		],
		default: 'track',
	},
	{
		displayName: 'Goal Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. signup',
		displayOptions: { show: { resource: ['goal'], operation: ['track'] } },
		description: 'Lowercase letters, digits, underscores and hyphens, up to 64 characters',
		routing: { send: { type: 'body', property: 'name' } },
	},
	{
		...websiteSelect,
		displayOptions: { show: { resource: ['goal'], operation: ['getAll'] } },
	},
	{
		...websiteSelect,
		displayOptions: { show: { resource: ['goal'], operation: ['track'] } },
		routing: bodyString('websiteId'),
	},
	...[...dateWindowFields, reportFilters].map((field) => ({
		...field,
		displayOptions: { show: { resource: ['goal'], operation: ['getAll'] } },
	})),
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 1000 },
		default: 50,
		displayOptions: { show: { resource: ['goal'], operation: ['getAll'] } },
		description: 'Max number of results to return',
		routing: { send: { type: 'query', property: 'limit' } },
	},
	{
		displayName: 'Offset',
		name: 'offset',
		type: 'number',
		typeOptions: { minValue: 0 },
		default: 0,
		displayOptions: { show: { resource: ['goal'], operation: ['getAll'] } },
		description: 'Number of results to skip before returning results, for paging past the limit',
		routing: { send: { type: 'query', property: 'offset' } },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource: ['goal'], operation: ['track'] } },
		options: [
			{
				displayName: 'Metadata',
				name: 'metadata',
				type: 'fixedCollection',
				typeOptions: { multipleValues: true },
				default: {},
				placeholder: 'Add Property',
				options: [
					{
						name: 'property',
						displayName: 'Property',
						values: [
							{ displayName: 'Key', name: 'key', type: 'string', default: '' },
							{ displayName: 'Value', name: 'value', type: 'string', default: '' },
						],
					},
				],
				routing: {
					send: {
						type: 'body',
						property: 'metadata',
						value:
							'={{ Object.fromEntries(($value.property || []).map((p) => [p.key, p.value])) }}',
					},
				},
			},
			...attribution,
			{
				displayName: 'Timezone',
				name: 'timezone',
				type: 'string',
				default: '',
				routing: bodyString('timezone'),
			},
		],
	},
];

export const paymentProperties: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['payment'] } },
		options: [
			{
				name: 'Track',
				value: 'track',
				action: 'Track a payment',
				description: 'Record a payment, renewal or refund',
				routing: { request: { method: 'POST', url: '/payments' }, ...unwrapData },
			},
		],
		default: 'track',
	},
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: { show: { resource: ['payment'] } },
		description: 'In major units, for example 49.00',
		routing: { send: { type: 'body', property: 'amount' } },
	},
	{
		...websiteSelect,
		displayOptions: { show: { resource: ['payment'] } },
		routing: bodyString('websiteId'),
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: { resource: ['payment'] } },
		options: [
			{
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: '',
				description: 'ISO 4217 code such as EUR, defaults to USD',
				routing: bodyString('currency'),
			},
			{
				displayName: 'Customer Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
				routing: bodyString('email'),
			},
			{
				displayName: 'Customer IP',
				name: 'customerIp',
				type: 'string',
				default: '',
				description:
					"The buyer's IP address at checkout, for a server-side call that cannot match the payment to a visitor. Flowsery keeps only the country it resolves from it.",
				routing: bodyString('customerIp'),
			},
			{
				displayName: 'Customer Name',
				name: 'name',
				type: 'string',
				default: '',
				routing: bodyString('name'),
			},
			{
				displayName: 'Customer Reference',
				name: 'customerId',
				type: 'string',
				default: '',
				routing: bodyString('customerId'),
			},
			{
				displayName: 'Customer User Agent',
				name: 'customerUserAgent',
				type: 'string',
				default: '',
				description:
					"The buyer's User-Agent at checkout, up to 1024 characters, for the same case. Flowsery keeps the browser, OS and device it resolves from it.",
				routing: bodyString('customerUserAgent'),
			},
			{
				displayName: 'Paid At',
				name: 'timestamp',
				type: 'dateTime',
				default: '',
				description: 'Defaults to now',
				routing: bodyString('timestamp'),
			},
			{
				displayName: 'Refund',
				name: 'isRefund',
				type: 'boolean',
				default: false,
				description: 'Whether this amount was refunded rather than paid',
				routing: { send: { type: 'body', property: 'isRefund' } },
			},
			{
				displayName: 'Renewal',
				name: 'isRenewal',
				type: 'boolean',
				default: false,
				description: 'Whether this is a recurring charge rather than new revenue',
				routing: { send: { type: 'body', property: 'isRenewal' } },
			},
			...attribution,
			{
				displayName: 'Timezone',
				name: 'timezone',
				type: 'string',
				default: '',
				description: "The buyer's IANA timezone, such as Europe/Berlin. Helps place them in a country when the call comes from a server.",
				routing: bodyString('timezone'),
			},
			{
				displayName: 'Transaction Reference',
				name: 'transactionId',
				type: 'string',
				default: '',
				description:
					'Your invoice, charge or order number. Needed to delete the payment later. Sending one that was already recorded fails with a 409 error.',
				routing: bodyString('transactionId'),
			},
		],
	},
];
