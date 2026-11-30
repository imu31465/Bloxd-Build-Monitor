export const id = 623;
export const ids = [623];
export const modules = {
  54332: (ss, Qs, fs) => {
    fs.d(Qs, {
      collectImportedWorldCodePluginNames: () => vs
    });
    var Ts = fs(3515),
      ws = fs(38831),
      Ds = fs(54239),
      Ks = fs.n(Ds);

    function ls(ss) {
      return Ks().isImportDeclaration(ss) && Ks().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        const Qs = ss.importClause;
        if (!Qs) return !0;
        if (Qs.isTypeOnly) return !1;
        const fs = Qs.namedBindings;
        return !(fs && !Ks().isNamespaceImport(fs)) || !!Qs.name || fs.elements.some((ss => !ss.isTypeOnly))
      }(ss) || Ks().isExportDeclaration(ss) && ss.moduleSpecifier && Ks().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        return !ss.isTypeOnly && (!ss.exportClause || !Ks().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
      }(ss) ? ss.moduleSpecifier.text : Ks().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Ks().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Ks().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Ks().isCallExpression(ss) && Ks().isIdentifier(ss.expression) && "require" === ss.expression.text && 1 === ss.arguments.length && Ks().isStringLiteral(ss.arguments[0]) ? ss.arguments[0].text : void 0
    }

    function Fs(ss, Qs, fs) {
      if (!Qs.startsWith("./") && !Qs.startsWith("../")) return;
      const ws = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + Qs).split("/"),
        Ds = [];
      for (const Ts of ws)
        if ("" !== Ts && "." !== Ts)
          if (".." !== Ts) Ds.push(Ts);
          else {
            if (0 === Ds.length) return;
            Ds.pop()
          } const Ks = Ds.join("/");
      for (const ls of [Ks, `${Ks}.ts`, `${Ks}.js`])
        if (ls in fs && !(0, Ts.r)(ls)) return ls
    }

    function vs(ss) {
      const Qs = new Set,
        fs = (0, ws.b)(ss);
      if (!fs) return [];
      const Ts = [fs],
        Ds = new Set;
      for (; Ts.length > 0;) {
        const fs = Ts.pop();
        if (!fs || Ds.has(fs)) continue;
        Ds.add(fs);
        const vs = Ks().createSourceFile(fs, ss[fs], Ks().ScriptTarget.Latest, !1),
          Us = vs => {
            const Hs = ls(vs),
              as = Hs ? (0, ws.t)(Hs) : null;
            if (as) Qs.add(as);
            else if (Hs) {
              const Qs = Fs(fs, Hs, ss);
              Qs && !Ds.has(Qs) && Ts.push(Qs)
            }
            Ks().forEachChild(vs, Us)
          };
        Us(vs)
      }
      return [...Qs].sort()
    }
  },
  54283: ss => {
    function Qs(ss) {
      var Qs = new Error("Cannot find module '" + ss + "'");
      throw Qs.code = "MODULE_NOT_FOUND", Qs
    }
    Qs.keys = () => [], Qs.resolve = Qs, Qs.id = 54283, ss.exports = Qs
  },
  54274: () => {},
  54250: () => {},
  54289: () => {},
  54266: () => {},
  54257: () => {},
  54245: () => {},
  54280: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);