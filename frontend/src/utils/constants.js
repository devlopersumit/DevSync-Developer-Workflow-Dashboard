/**
 * Application constants and configuration
 * Centralized constants for the Synclly frontend
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000
}

// GitHub OAuth Configuration
export const GITHUB_CONFIG = {
  CLIENT_ID: import.meta.env.VITE_GITHUB_CLIENT_ID,
  SCOPE: 'repo,user,read:org',
  REDIRECT_URI: `${window.location.origin}/auth/callback`
}

// Application Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  REPOSITORY: '/repo/:owner/:repo',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  ABOUT: '/about',
  CONTACT: '/contact'
}

// Theme Configuration
export const THEME_CONFIG = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto',
  STORAGE_KEY: 'synclly-theme'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'synclly-token',
  USER: 'synclly-user',
  THEME: 'synclly-theme',
  PREFERENCES: 'synclly-preferences',
  RECENT_REPOS: 'synclly-recent-repos'
}

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    GITHUB: '/auth/github',
    CALLBACK: '/auth/github/callback',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh'
  },
  USER: {
    PROFILE: '/api/user',
    UPDATE: '/api/user',
    PREFERENCES: '/api/user/preferences'
  },
  REPOS: {
    LIST: '/api/repos',
    DETAIL: '/api/repos/:owner/:repo',
    COMMITS: '/api/repos/:owner/:repo/commits',
    PULLS: '/api/repos/:owner/:repo/pulls',
    BRANCHES: '/api/repos/:owner/:repo/branches'
  },
  DEPLOYMENTS: {
    LIST: '/api/deployments',
    STATUS: '/api/deployments/:id',
    LOGS: '/api/deployments/:id/logs'
  }
}

// Repository Status
export const REPO_STATUS = {
  ACTIVE: 'active',
  ARCHIVED: 'archived',
  FORK: 'fork',
  TEMPLATE: 'template'
}

// Pull Request Status
export const PR_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  MERGED: 'merged',
  DRAFT: 'draft'
}

// Deployment Status
export const DEPLOYMENT_STATUS = {
  READY: 'ready',
  BUILDING: 'building',
  ERROR: 'error',
  CANCELED: 'canceled'
}

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
}

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  TIME: 'HH:mm',
  DATETIME: 'MMM dd, yyyy HH:mm',
  RELATIVE: 'relative'
}

// File Sizes
export const FILE_SIZES = {
  BYTE: 1,
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024
}

// Languages
export const LANGUAGES = {
  JAVASCRIPT: 'javascript',
  TYPESCRIPT: 'typescript',
  PYTHON: 'python',
  JAVA: 'java',
  CSHARP: 'csharp',
  CPP: 'cpp',
  GO: 'go',
  RUST: 'rust',
  PHP: 'php',
  RUBY: 'ruby',
  SWIFT: 'swift',
  KOTLIN: 'kotlin',
  HTML: 'html',
  CSS: 'css',
  SCSS: 'scss',
  SASS: 'sass',
  LESS: 'less',
  JSON: 'json',
  YAML: 'yaml',
  XML: 'xml',
  MARKDOWN: 'markdown',
  SHELL: 'shell',
  POWERSHELL: 'powershell',
  DOCKERFILE: 'dockerfile',
  SQL: 'sql',
  R: 'r',
  MATLAB: 'matlab',
  SCALA: 'scala',
  CLOSURE: 'closure',
  PERL: 'perl',
  LUA: 'lua',
  HASKELL: 'haskell',
  ELIXIR: 'elixir',
  ERLANG: 'erlang',
  OCAML: 'ocaml',
  FSHARP: 'fsharp',
  DART: 'dart',
  FLUTTER: 'flutter',
  REACT: 'react',
  VUE: 'vue',
  ANGULAR: 'angular',
  NODE: 'node',
  EXPRESS: 'express',
  NEST: 'nest',
  NEXT: 'next',
  NUXT: 'nuxt',
  SVELTE: 'svelte',
  SOLID: 'solid',
  QWIK: 'qwik',
  LIT: 'lit',
  STENCIL: 'stencil',
  ALPINE: 'alpine',
  STIMULUS: 'stimulus',
  TURBO: 'turbo',
  HOTWIRE: 'hotwire',
  PHOENIX: 'phoenix',
  RAILS: 'rails',
  SINATRA: 'sinatra',
  HANAMI: 'hanami',
  PADRONI: 'padroni',
  GRAPE: 'grape',
  RACK: 'rack',
  MIDDLEMAN: 'middleman',
  JEKYLL: 'jekyll',
  HUGO: 'hugo',
  GATSBY: 'gatsby',
  GRIDDLE: 'griddle',
  ELEVENTY: 'eleventy',
  ASTRO: 'astro',
  SVELTEKIT: 'sveltekit',
  REMIX: 'remix',
  T3: 't3',
  TURBOREPO: 'turborepo',
  TURBOPACK: 'turbopack',
  VITE: 'vite',
  ROLLUP: 'rollup',
  WEBPACK: 'webpack',
  ESBUILD: 'esbuild',
  SWC: 'swc',
  BUN: 'bun',
  DENO: 'deno',
  BUNN: 'bunn',
  NODEJS: 'nodejs',
  NPM: 'npm',
  YARN: 'yarn',
  PNPM: 'pnpm',
  BUNNPM: 'bunnpm',
  PACKAGE: 'package',
  MODULE: 'module',
  COMMONJS: 'commonjs',
  ESM: 'esm',
  UMD: 'umd',
  AMD: 'amd',
  SYSTEMJS: 'systemjs',
  REQUIREJS: 'requirejs',
  BROWSERIFY: 'browserify',
  PARCEL: 'parcel',
  SNOWPACK: 'snowpack',
  UNPKG: 'unpkg',
  JSDELIVR: 'jsdelivr',
  SKYPACK: 'skypack',
  ESBUILD_WASM: 'esbuild-wasm',
  SWC_WASM: 'swc-wasm',
  BUN_WASM: 'bun-wasm',
  DENO_WASM: 'deno-wasm',
  NODE_WASM: 'node-wasm',
  BROWSER_WASM: 'browser-wasm',
  WORKER: 'worker',
  SERVICE_WORKER: 'service-worker',
  SHARED_WORKER: 'shared-worker',
  DEDICATED_WORKER: 'dedicated-worker',
  WEB_WORKER: 'web-worker',
  WORKLET: 'worklet',
  PAINT_WORKLET: 'paint-worklet',
  LAYOUT_WORKLET: 'layout-worklet',
  ANIMATION_WORKLET: 'animation-worklet',
  AUDIO_WORKLET: 'audio-worklet',
  CSS_WORKLET: 'css-worklet',
  JS_WORKLET: 'js-worklet',
  WASM_WORKLET: 'wasm-worklet',
  WEBGL_WORKLET: 'webgl-worklet',
  WEBGPU_WORKLET: 'webgpu-worklet',
  WEBXR_WORKLET: 'webxr-worklet',
  WEBASSEMBLY: 'webassembly',
  WASM: 'wasm',
  WAT: 'wat',
  WAST: 'wast',
  WAT2WASM: 'wat2wasm',
  WAST2WASM: 'wast2wasm',
  WASM2WAT: 'wasm2wat',
  WASM2WAST: 'wasm2wast',
  BINARYEN: 'binaryen',
  WABT: 'wabt',
  WASM_PACK: 'wasm-pack',
  WASM_BINDGEN: 'wasm-bindgen',
  WASM_BINDGEN_CLI: 'wasm-bindgen-cli',
  WASM_BINDGEN_WEB_SYS: 'wasm-bindgen-web-sys',
  WASM_BINDGEN_JS_SYS: 'wasm-bindgen-js-sys',
  WASM_BINDGEN_FUTURES: 'wasm-bindgen-futures',
  WASM_BINDGEN_MACRO: 'wasm-bindgen-macro',
  WASM_BINDGEN_MACRO_SUPPORT: 'wasm-bindgen-macro-support',
  WASM_BINDGEN_SHARED: 'wasm-bindgen-shared',
  WASM_BINDGEN_TEST: 'wasm-bindgen-test',
  WASM_BINDGEN_TEST_MACRO: 'wasm-bindgen-test-macro',
  WASM_BINDGEN_TEST_MACRO_SUPPORT: 'wasm-bindgen-test-macro-support',
  WASM_BINDGEN_TEST_SHARED: 'wasm-bindgen-test-shared',
  WASM_BINDGEN_TEST_WEB_SYS: 'wasm-bindgen-test-web-sys',
  WASM_BINDGEN_TEST_JS_SYS: 'wasm-bindgen-test-js-sys',
  WASM_BINDGEN_TEST_FUTURES: 'wasm-bindgen-test-futures',
  WASM_BINDGEN_TEST_MACRO_SUPPORT: 'wasm-bindgen-test-macro-support',
  WASM_BINDGEN_TEST_SHARED: 'wasm-bindgen-test-shared',
  WASM_BINDGEN_TEST_WEB_SYS: 'wasm-bindgen-test-web-sys',
  WASM_BINDGEN_TEST_JS_SYS: 'wasm-bindgen-test-js-sys',
  WASM_BINDGEN_TEST_FUTURES: 'wasm-bindgen-test-futures'
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  RATE_LIMIT: 'Too many requests. Please try again later.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNKNOWN_ERROR: 'An unknown error occurred.'
}

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  LOGOUT_SUCCESS: 'Successfully logged out!',
  UPDATE_SUCCESS: 'Successfully updated!',
  DELETE_SUCCESS: 'Successfully deleted!',
  CREATE_SUCCESS: 'Successfully created!',
  SAVE_SUCCESS: 'Successfully saved!',
  IMPORT_SUCCESS: 'Successfully imported!',
  EXPORT_SUCCESS: 'Successfully exported!',
  SYNC_SUCCESS: 'Successfully synchronized!',
  REFRESH_SUCCESS: 'Successfully refreshed!'
}

// Animation Durations
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000
}

// Breakpoints
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536
}

// Z-Index Values
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
  TOAST: 1080
}

export default {
  API_CONFIG,
  GITHUB_CONFIG,
  ROUTES,
  THEME_CONFIG,
  STORAGE_KEYS,
  API_ENDPOINTS,
  REPO_STATUS,
  PR_STATUS,
  DEPLOYMENT_STATUS,
  NOTIFICATION_TYPES,
  PAGINATION,
  DATE_FORMATS,
  FILE_SIZES,
  LANGUAGES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  ANIMATION_DURATIONS,
  BREAKPOINTS,
  Z_INDEX
}
