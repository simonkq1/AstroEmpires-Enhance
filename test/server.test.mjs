import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSupportedServer } from '../src/server.ts';

test('只辨識 Borealis 與 Cosmos 的完整主機名稱', () => {
    assert.equal(getSupportedServer('borealis.astroempires.com'), 'borealis');
    assert.equal(getSupportedServer('cosmos.astroempires.com'), 'cosmos');
    for (const hostname of ['altair.astroempires.com', 'astroempires.com', 'cosmos.astroempires.com.example.org',
        'fakecosmos.astroempires.com', 'cosmos.example.org', '']) {
        assert.equal(getSupportedServer(hostname), null, hostname);
    }
});
