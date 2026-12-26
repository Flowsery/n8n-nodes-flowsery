import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class FlowseryApi implements ICredentialType {
	name = 'flowseryApi';

	displayName = 'Flowsery API';

	icon: Icon = { light: 'file:../icons/flowsery.svg', dark: 'file:../icons/flowsery.dark.svg' };

	documentationUrl = 'https://github.com/Flowsery/n8n-nodes-flowsery?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'An API token from flowsery.com/api-tokens (starts with flow_ws_, covers every website in one account) or a single-website key from Settings > API (starts with flow_)',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://analytics.flowsery.com/analytics/api/v1',
			url: '/websites',
		},
	};
}
