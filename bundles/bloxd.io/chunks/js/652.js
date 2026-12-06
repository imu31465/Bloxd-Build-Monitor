export const id = 652;
export const ids = [652];
export const modules = {
  56401: (ss, Cs, ts) => {
    ts.d(Cs, {
      collectImportedWorldCodePluginNames: () => hs
    });
    var ks = ts(3840),
      os = ts(39930),
      Es = ts(56123),
      Ps = ts.n(Es);

    function Os(ss) {
      return Ps().isImportDeclaration(ss) && Ps().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        const Cs = ss.importClause;
        if (!Cs) return !0;
        if (Cs.isTypeOnly) return !1;
        const ts = Cs.namedBindings;
        return !(ts && !Ps().isNamespaceImport(ts)) || !!Cs.name || ts.elements.some((ss => !ss.isTypeOnly))
      }(ss) || Ps().isExportDeclaration(ss) && ss.moduleSpecifier && Ps().isStringLiteral(ss.moduleSpecifier) && function(ss) {
        return !ss.isTypeOnly && (!ss.exportClause || !Ps().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
      }(ss) ? ss.moduleSpecifier.text : Ps().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Ps().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Ps().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Ps().isCallExpression(ss) && Ps().isIdentifier(ss.expression) && "require" === ss.expression.text && 1 === ss.arguments.length && Ps().isStringLiteral(ss.arguments[0]) ? ss.arguments[0].text : void 0
    }

    function zs(ss, Cs, ts) {
      if (!Cs.startsWith("./") && !Cs.startsWith("../")) return;
      const os = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + Cs).split("/"),
        Es = [];
      for (const ks of os)
        if ("" !== ks && "." !== ks)
          if (".." !== ks) Es.push(ks);
          else {
            if (0 === Es.length) return;
            Es.pop()
          } const Ps = Es.join("/");
      for (const Os of [Ps, `${Ps}.ts`, `${Ps}.js`])
        if (Os in ts && !(0, ks.l)(Os)) return Os
    }

    function hs(ss) {
      const Cs = new Set,
        ts = (0, os.d)(ss);
      if (!ts) return [];
      const ks = [ts],
        Es = new Set;
      for (; ks.length > 0;) {
        const ts = ks.pop();
        if (!ts || Es.has(ts)) continue;
        Es.add(ts);
        const hs = Ps().createSourceFile(ts, ss[ts], Ps().ScriptTarget.Latest, !1),
          ps = hs => {
            const xs = Os(hs),
              Ds = xs ? (0, os.n)(xs) : null;
            if (Ds) Cs.add(Ds);
            else if (xs) {
              const Cs = zs(ts, xs, ss);
              Cs && !Es.has(Cs) && ks.push(Cs)
            }
            Ps().forEachChild(hs, ps)
          };
        ps(hs)
      }
      return [...Cs].sort()
    }
  },
  56157: ss => {
    function Cs(ss) {
      var Cs = new Error("Cannot find module '" + ss + "'");
      throw Cs.code = "MODULE_NOT_FOUND", Cs
    }
    Cs.keys = () => [], Cs.resolve = Cs, Cs.id = 56157, ss.exports = Cs
  },
  56148: () => {},
  56127: () => {},
  56164: () => {},
  56141: () => {},
  56135: () => {},
  56125: () => {},
  56155: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);