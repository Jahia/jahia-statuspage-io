// Mock @apollo/client so the config panel can be unit-tested without a network.
import {vi} from 'vitest';
import React from 'react';

export class InMemoryCache {}

export class ApolloClient {
    constructor(opts) {
        this.opts = opts;
    }
}

export const ApolloProvider = ({children}) => <>{children}</>;

// Default no-op implementations; individual tests override via vi.spyOn / mockReturnValue.
export const useQuery = vi.fn(() => ({data: undefined, loading: false, error: undefined}));

export const useMutation = vi.fn(() => [vi.fn(() => Promise.resolve({data: {}})), {loading: false}]);
