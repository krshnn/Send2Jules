import * as mock from 'mock-require';
import * as sinon from 'sinon';

// Mock vscode module
const vscodeMock: any = {
    window: {
        createOutputChannel: () => ({
            append: () => { },
            appendLine: () => { },
            replace: () => { },
            clear: () => { },
            show: () => { },
            hide: () => { },
            dispose: () => { },
            name: 'Mock Channel'
        }),
        showInformationMessage: () => { },
        showErrorMessage: () => { },
        showWarningMessage: () => Promise.resolve(undefined),
        showQuickPick: () => Promise.resolve(undefined),
        showInputBox: () => Promise.resolve(undefined),
        activeTextEditor: undefined,
        tabGroups: { all: [] },
        createStatusBarItem: () => ({
            show: () => { },
            command: '',
            text: '',
            tooltip: ''
        }),
        visibleTextEditors: []
    },
    workspace: {
        workspaceFolders: [],
        getConfiguration: () => ({
            get: () => { },
            update: () => { }
        }),
        openTextDocument: () => Promise.resolve({}),
        onDidCloseTextDocument: () => ({ dispose: () => { } })
    },
    extensions: {
        getExtension: () => { }
    },
    languages: {
        getDiagnostics: () => []
    },
    commands: {
        getCommands: () => Promise.resolve([]),
        registerCommand: () => ({ dispose: () => { } }),
        executeCommand: () => Promise.resolve([])
    },
    Uri: {
        file: (path: string) => ({ fsPath: path, scheme: 'file', toString: () => `file://${path}` }),
        parse: (path: string) => ({ fsPath: path, scheme: 'file', toString: () => path })
    },
    Position: class {
        constructor(public line: number, public character: number) { }
    },
    Range: class {
        constructor(public start: any, public end: any) { }
    },
    Diagnostic: class {
        constructor(public range: any, public message: string, public severity: number) { }
    },
    DiagnosticSeverity: {
        Error: 0,
        Warning: 1,
        Information: 2,
        Hint: 3
    },
    StatusBarAlignment: {
        Left: 1,
        Right: 2
    },
    SymbolKind: {
        Class: 4,
        Method: 5
        // Add more if needed
    },
    env: {
        openExternal: () => Promise.resolve(true),
        appName: 'VS Code'
    },
    OutputChannel: class { }
};

mock('vscode', vscodeMock);
