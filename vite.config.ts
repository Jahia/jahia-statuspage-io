/// <reference types="vitest/config" />
import {defineConfig} from 'vite';
import jahiaFederationPlugin from '@jahia/vite-federation-plugin';
import sbom from 'rollup-plugin-sbom';

// The federation plugin builds the remote for the app-shell (production React, emitted assets):
// Vitest runs the sources as they are, without it.
const isVitest = Boolean(process.env.VITEST);
const mocks = new URL('./src/javascript/__mocks__/', import.meta.url).pathname;

export default defineConfig({
    build: {
        outDir: 'src/main/resources/javascript/apps'
    },
    plugins: isVitest ? [] : [
        jahiaFederationPlugin({
            exposes: {
                './init': './src/javascript/init.js'
            }
        }),
        sbom({specVersion: '1.4', rootComponentType: 'library', outDir: 'bom'})
    ],
    test: {
        environment: 'jsdom',
        globals: true,
        include: ['src/javascript/**/__tests__/**/*.test.{js,jsx}'],
        setupFiles: ['./src/javascript/__mocks__/setupTests.js'],
        // Jahia and third-party modules that are not available under jsdom
        alias: {
            '@jahia/moonstone': mocks + 'jahiaMoonstone.jsx',
            'react-i18next': mocks + 'reactI18next.js',
            '@apollo/client': mocks + 'apolloClient.jsx'
        },
        // `styles.foo` is the class name 'foo', as identity-obj-proxy gave under Jest
        css: {
            modules: {classNameStrategy: 'non-scoped'}
        },
        coverage: {
            provider: 'v8',
            include: ['src/javascript/**/*.{js,jsx}'],
            exclude: [
                'src/javascript/__mocks__/**',
                'src/javascript/index.js',
                'src/javascript/init.js'
            ]
        }
    }
});
