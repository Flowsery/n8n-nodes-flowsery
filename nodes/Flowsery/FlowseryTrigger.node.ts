import type {
	IDataObject,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IPollFunctions,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { getWebsites, ISSUE_SEVERITY_OPTIONS } from './shared';
import { flowseryApiRequest } from './transport';

interface Issue extends IDataObject {
	id: string;
	firstSeenAt?: string;
}

const MANUAL_SAMPLE_SIZE = 3;
const REMEMBERED_IDS = 500;

export class FlowseryTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Flowsery Trigger',
		name: 'flowseryTrigger',
		icon: { light: 'file:../../icons/flowsery.svg', dark: 'file:../../icons/flowsery.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '=New Issue',
		description: 'Starts the workflow when Flowsery detects a new issue in session recordings',
		defaults: {
			name: 'Flowsery Trigger',
		},
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'flowseryApi', required: true }],
		properties: [
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				noDataExpression: true,
				options: [{ name: 'New Issue', value: 'newIssue' }],
				default: 'newIssue',
			},
			{
				displayName: 'Website Name or ID',
				name: 'websiteId',
				type: 'options',
				typeOptions: { loadOptionsMethod: 'getWebsites' },
				default: '',
				description:
					'Required with a workspace token, implied by a single-website key. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
			},
			{
				displayName: 'Severity',
				name: 'severity',
				type: 'options',
				options: [{ name: 'Any', value: '' }, ...ISSUE_SEVERITY_OPTIONS],
				default: '',
				description: 'Only fire for issues at this severity',
			},
		],
	};

	methods = {
		loadOptions: {
			getWebsites,
		},
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const staticData = this.getWorkflowStaticData('node');
		const seenIds = new Set((staticData.seenIssueIds as string[] | undefined) ?? []);
		const { data } = await flowseryApiRequest.call(this, 'GET', '/issues', {
			websiteId: (this.getNodeParameter('websiteId') as string) || undefined,
			severity: (this.getNodeParameter('severity') as string) || undefined,
			status: 'open',
			sort: 'recency',
			limit: 100,
		});
		const issues = data as Issue[];

		if (this.getMode() === 'manual') {
			const sample = issues.slice(0, MANUAL_SAMPLE_SIZE);
			return sample.length ? [this.helpers.returnJsonArray(sample)] : null;
		}

		const isFirstPoll = staticData.seenIssueIds === undefined;
		const fresh = isFirstPoll ? [] : issues.filter((issue) => !seenIds.has(issue.id));

		staticData.seenIssueIds = [...issues.map((issue) => issue.id), ...seenIds].slice(
			0,
			REMEMBERED_IDS,
		);

		return fresh.length ? [this.helpers.returnJsonArray(fresh)] : null;
	}
}
