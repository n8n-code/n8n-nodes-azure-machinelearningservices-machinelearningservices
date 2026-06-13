import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMachinelearningservicesMachinelearningservicesApi implements ICredentialType {
        name = 'N8nDevAzureMachinelearningservicesMachinelearningservicesApi';

        displayName = 'Azure Machinelearningservices Machinelearningservices API';

        icon: Icon = { light: 'file:../nodes/AzureMachinelearningservicesMachinelearningservices/azure-machinelearningservices-machinelearningservices.png', dark: 'file:../nodes/AzureMachinelearningservicesMachinelearningservices/azure-machinelearningservices-machinelearningservices.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Machinelearningservices Machinelearningservices API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
