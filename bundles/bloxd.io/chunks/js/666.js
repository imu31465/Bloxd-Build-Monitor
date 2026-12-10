export const id = 666;
export const ids = [666];
export const modules = {
  57381: (ss, ws, Gs) => {
    Gs.d(ws, {
      collectImportedWorldCodePluginNames: () => os
    });
    var us = Gs(3877),
      ns = Gs(40832),
      cs = Gs(57144),
      Es = Gs.n(cs);

    function Ks(ss) {
      return Es().isImportDeclaration(ss) && Es().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        const ws = ss.importClause;
        if (!ws) return !0;
        if (ws.isTypeOnly) return !1;
        const Gs = ws.namedBindings;
        return !(Gs && !Es().isNamespaceImport(Gs)) || !!ws.name || Gs.elements.some((ss => !ss.isTypeOnly))
      }(ss) || Es().isExportDeclaration(ss) && ss.moduleSpecifier && Es().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        return !ss.isTypeOnly && (!ss.exportClause || !Es().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
      }(ss) ? ss.moduleSpecifier.text : Es().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Es().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Es().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Es().isCallExpression(ss) && Es().isIdentifier(ss.expression) && "require" === ss.expression.text && 1 === ss.arguments.length && Es().isStringLiteral(ss.arguments[0]) ? ss.arguments[0].text : void 0
    }

    function bs(ss, ws, Gs) {
      if (!ws.startsWith("./") && !ws.startsWith("../")) return;
      const ns = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + ws).split("/"),
        cs = [];
      for (const us of ns)
        if ("" !== us && "." !== us)
          if (".." !== us) cs.push(us);
          else {
            if (0 === cs.length) return;
            cs.pop()
          } const Es = cs.join("/");
      for (const Ks of [Es, `${Es}.ts`, `${Es}.js`])
        if (Ks in Gs && !(0, us.m)(Ks)) return Ks
    }

    function os(ss) {
      const ws = new Set,
        Gs = (0, ns.c)(ss);
      if (!Gs) return [];
      const us = [Gs],
        cs = new Set;
      for (; us.length > 0;) {
        const Gs = us.pop();
        if (!Gs || cs.has(Gs)) continue;
        cs.add(Gs);
        const os = Es().createSourceFile(Gs, ss[Gs], Es().ScriptTarget.Latest, !1),
          Zs = os => {
            const Us = Ks(os),
              Ps = Us ? (0, ns.u)(Us) : null;
            if (Ps) ws.add(Ps);
            else if (Us) {
              const ws = bs(Gs, Us, ss);
              ws && !cs.has(ws) && us.push(ws)
            }
            Es().forEachChild(os, Zs)
          };
        Zs(os)
      }
      return [...ws].sort()
    }
  },
  57186: ss => {
    function ws(ss) {
      var ws = new Error("Cannot find module '" + ss + "'");
      throw ws.code = "MODULE_NOT_FOUND", ws
    }
    ws.keys = () => [], ws.resolve = ws, ws.id = 57186, ss.exports = ws
  },
  57172: () => {},
  57156: () => {},
  57191: () => {},
  57167: () => {},
  57159: () => {},
  57153: () => {},
  57180: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);