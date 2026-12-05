/* Test fixture adapter: old unit fixtures provide named stubs/lexical state.
 * Expose those same stubs through the production port contracts without
 * rewriting the production source under test. Full bundle tests use their
 * generated facades instead. */
const fs = require("node:fs");
const contracts = JSON.parse(
  fs.readFileSync(
    require("node:path").join(__dirname, "contracts.json"),
    "utf8",
  ),
);
const root = require("node:path").resolve(__dirname, "../..");
for (const bundle of Object.values(contracts.bundles)) {
  for (const [domain, reference] of Object.entries(bundle.modules || {})) {
    bundle.modules[domain] = JSON.parse(fs.readFileSync(require("node:path").join(root, reference.$ref), "utf8"));
  }
}
exports.install = function (vm) {
  if (vm.__streamShellPortFixtures) return;
  vm.__streamShellPortFixtures = true;
  const create = vm.createContext.bind(vm),
    run = vm.runInContext.bind(vm);
  function attach(context) {
    if (!vm.isContext(context)) create(context);
    for (const b of Object.values(contracts.bundles)) {
      if (b.reuse || Object.hasOwn(context, b.root)) continue;
      const ports = {};
      for (const [domain, m] of Object.entries(b.modules)) {
        const api = {};
        for (const name of Object.keys(m.exports))
          Object.defineProperty(api, name, {
            get() {
              return run(name, context);
            },
          });
        ports[domain] = Object.freeze(api);
      }
      context[b.root] = Object.freeze(ports);
    }
    return context;
  }
  vm.createContext = function (object = {}, options) {
    return attach(create(object, options));
  };
  vm.runInContext = function (code, context, options) {
    attach(context);
    return run(code, context, options);
  };
  vm.runInNewContext = function (code, object = {}, options) {
    const context = attach(create(object, options));
    return run(code, context, options);
  };
};
