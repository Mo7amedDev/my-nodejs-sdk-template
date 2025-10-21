import * as axios from 'axios';

declare const apiClient: axios.AxiosInstance;
declare function getResponse(prompt: string): Promise<any>;

declare function initChatWidget(apiKey: string): void;

export { apiClient, getResponse, initChatWidget };
