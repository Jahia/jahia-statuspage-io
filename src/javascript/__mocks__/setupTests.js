import '@testing-library/jest-dom/vitest';

// The config panel reads window.contextJsParameters.contextPath at module load.
if (!window.contextJsParameters) {
    window.contextJsParameters = {contextPath: ''};
}
