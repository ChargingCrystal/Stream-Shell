require('../../tools/architecture/test-ports.cjs').install(require('node:vm'));
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

test('Display publishes an immutable profile and synchronous cached reads', async () => {
    const source = fs.readFileSync(path.join(__dirname, '../src/00b-display-profile.js'), 'utf8');
    const bounds = {left: 80, top: 0, width: 3840, height: 1080};
    const workArea = { ...bounds, top: 40, height: 1040 };
    let hasDisplay = true;
    let override = 'auto';
    let probes = 0;
    const context = vm.createContext({
        recordFlightEvent: async () => {},
        chrome: {
            storage: {
                onChanged: {addListener() {}},
                local: {get: async key => ({[key]: override})}
            },
            system: {display: {getInfo: async () => {
                probes++;
                return hasDisplay ? [{id: 'main', bounds, workArea, isPrimary: true}] : [];
            }}}
        }
    });
    vm.runInContext(source, context);
    const pane = side => vm.runInContext(`ssBackgroundPorts.display.${side}`, context);
    assert.deepEqual({ ...pane('LEFT') }, { left: 0, top: 0, width: 1920, height: 1080 });
    assert.equal(pane('RIGHT').left, 1920);
    assert.equal(Reflect.set(pane('LEFT'), 'width', 1), false);
    assert.equal(context.getCachedStreamShellDisplayMode(), null);
    assert.equal(context.getCachedStreamShellDisplayProfile(), null);
    assert.equal(probes, 0, 'Cached reads never inspect browser displays');

    const wide = await context.getStreamShellDisplayProfile();
    assert.equal(wide.mode, 'wide');
    assert.equal(context.getCachedStreamShellDisplayProfile(), wide);
    assert.equal(await context.getStreamShellDisplayProfile(), wide);
    assert.equal(probes, 1, 'Cached reads reuse the published profile');
    assert.ok(Object.isFrozen(wide));
    assert.ok(Object.isFrozen(wide.displays));
    assert.ok(Object.isFrozen(wide.displays[0].workArea));
    assert.equal(Reflect.set(wide.targetDisplay.bounds, 'width', 1), false);
    assert.equal(Reflect.set(wide.plannedLayout.left, 'width', 1), false);
    assert.equal(Reflect.set(wide.appliedGeometry.right, 'width', 1), false);
    assert.equal(wide.targetDisplay.bounds.width, 3840);

    const wideLeft = pane('LEFT');
    const wideRight = pane('RIGHT');
    assert.deepEqual({ ...wideLeft }, { left: 80, top: 0, width: 1920, height: 1080 });
    assert.deepEqual({ ...wideRight }, { left: 2000, top: 0, width: 1920, height: 1080 });
    assert.equal(Reflect.set(wideRight, 'left', 1), false);

    override = 'compact';
    const compact = await context.refreshStreamShellDisplayProfile('test');
    assert.equal(compact.mode, 'compact');
    assert.equal(context.getCachedStreamShellDisplayMode(), 'compact');
    assert.equal(context.getCachedStreamShellDisplayProfile(), compact);
    assert.equal(wide.mode, 'wide', 'Refresh publishes a new snapshot');
    assert.equal(wide.appliedGeometry.left.width, 1920);
    assert.deepEqual({ ...pane('LEFT') }, workArea);
    assert.deepEqual({ ...pane('RIGHT') }, workArea);
    assert.equal(wideLeft.width, 1920, 'Published pane snapshots do not change across layout switches');
    assert.equal(wideRight.left, 2000);

    hasDisplay = false;
    const fallback = await context.refreshStreamShellDisplayProfile('test');
    assert.equal(fallback.appliedGeometry.source, 'legacy-fallback');
    assert.deepEqual({ ...pane('LEFT') }, workArea);
    assert.deepEqual({ ...pane('RIGHT') }, workArea);
});
