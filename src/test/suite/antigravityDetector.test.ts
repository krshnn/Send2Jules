import * as assert from 'assert';
import * as sinon from 'sinon';
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { AntigravityDetector } from '../../antigravityDetector';

suite('AntigravityDetector Test Suite', () => {
    let sandbox: sinon.SinonSandbox;
    let detector: AntigravityDetector;

    setup(() => {
        sandbox = sinon.createSandbox();
        // Reset process.env before each test
        sandbox.stub(process, 'env').value({});
        // Default mock for os.homedir
        sandbox.stub(os, 'homedir').returns('/home/user');
    });

    teardown(() => {
        sandbox.restore();
    });

    test('isAntigravityEnvironment - returns true when brain directory exists', () => {
        const existsSyncStub = sandbox.stub(fs, 'existsSync');
        const statSyncStub = sandbox.stub(fs, 'statSync');

        const expectedPath = path.join('/home/user', '.gemini', 'antigravity', 'brain');
        existsSyncStub.withArgs(expectedPath).returns(true);
        statSyncStub.withArgs(expectedPath).returns({ isDirectory: () => true } as fs.Stats);

        detector = new AntigravityDetector();
        assert.strictEqual(detector.isAntigravityEnvironment(), true);
    });

    test('isAntigravityEnvironment - returns true when app name contains Antigravity', () => {
        sandbox.stub(vscode.env, 'appName').value('Antigravity IDE');
        sandbox.stub(fs, 'existsSync').returns(false);

        detector = new AntigravityDetector();
        assert.strictEqual(detector.isAntigravityEnvironment(), true);
    });

    test('isAntigravityEnvironment - returns true when environment variables are set', () => {
        sandbox.stub(process, 'env').value({ ANTIGRAVITY_MODE: 'true' });
        sandbox.stub(fs, 'existsSync').returns(false);
        sandbox.stub(vscode.env, 'appName').value('VS Code');

        detector = new AntigravityDetector();
        assert.strictEqual(detector.isAntigravityEnvironment(), true);
    });

    test('isAntigravityEnvironment - returns false when no criteria are met', () => {
        sandbox.stub(fs, 'existsSync').returns(false);
        sandbox.stub(vscode.env, 'appName').value('VS Code');
        sandbox.stub(process, 'env').value({});

        detector = new AntigravityDetector();
        assert.strictEqual(detector.isAntigravityEnvironment(), false);
    });

    test('getDetectionDetails - returns correct details', () => {
        const expectedPath = path.join('/home/user', '.gemini', 'antigravity', 'brain');
        sandbox.stub(fs, 'existsSync').withArgs(expectedPath).returns(true);
        sandbox.stub(fs, 'statSync').withArgs(expectedPath).returns({ isDirectory: () => true } as fs.Stats);
        sandbox.stub(vscode.env, 'appName').value('Antigravity IDE');
        sandbox.stub(process, 'env').value({ ANTIGRAVITY_MODE: 'true' });

        detector = new AntigravityDetector();
        const details = detector.getDetectionDetails();

        assert.strictEqual(details.isAntigravity, true);
        assert.strictEqual(details.appName, 'Antigravity IDE');
        assert.strictEqual(details.brainDirectoryPath, expectedPath);
        assert.strictEqual(details.hasBrainDirectory, true);
        assert.strictEqual(details.isAntigravityAppName, true);
        assert.strictEqual(details.hasAntigravityEnvVars, true);
    });

    test('getBrainDirectory - returns path when exists', () => {
        const expectedPath = path.join('/home/user', '.gemini', 'antigravity', 'brain');
        sandbox.stub(fs, 'existsSync').withArgs(expectedPath).returns(true);
        sandbox.stub(fs, 'statSync').withArgs(expectedPath).returns({ isDirectory: () => true } as fs.Stats);

        detector = new AntigravityDetector();
        assert.strictEqual(detector.getBrainDirectory(), expectedPath);
    });

    test('getBrainDirectory - returns null when does not exist', () => {
        sandbox.stub(fs, 'existsSync').returns(false);

        detector = new AntigravityDetector();
        assert.strictEqual(detector.getBrainDirectory(), null);
    });

    test('getWarningMessage - returns expected string', () => {
        detector = new AntigravityDetector();
        assert.ok(detector.getWarningMessage().includes('requires the Antigravity IDE'));
    });
});
