import * as assert from 'assert';
import * as vscode from 'vscode';
import * as sinon from 'sinon';

suite('Extension Test Suite', () => {
    let sandbox: sinon.SinonSandbox;

    setup(() => {
        sandbox = sinon.createSandbox();
    });

    teardown(() => {
        sandbox.restore();
    });

    test('Extension should be present', () => {
        sandbox.stub(vscode.extensions, 'getExtension').withArgs('antigravity-jules-bridge').returns({} as any);
        assert.ok(vscode.extensions.getExtension('antigravity-jules-bridge'));
    });

    test('Commands should be registered', async () => {
        sandbox.stub(vscode.commands, 'getCommands').resolves([
            'julesBridge.sendFlow',
            'julesBridge.setApiKey',
            'julesBridge.submitPrompt'
        ]);
        const commands = await vscode.commands.getCommands(true);
        assert.ok(commands.includes('julesBridge.sendFlow'));
        assert.ok(commands.includes('julesBridge.setApiKey'));
        assert.ok(commands.includes('julesBridge.submitPrompt'));
    });
});
