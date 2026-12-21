export const id = 374;
export const ids = [374];
export const modules = {
  55685: (kk, Rk, jk) => {
    jk.d(Rk, {
      collectImportedWorldCodePluginNames: () => yk
    });
    var rk = jk(4309),
      Yk = jk(42429),
      Qk = jk(55397),
      wk = jk.n(Qk);

    function Tk(kk) {
      return wk().isImportDeclaration(kk) && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        const Rk = kk.importClause;
        if (!Rk) return !0;
        if (Rk.isTypeOnly) return !1;
        const jk = Rk.namedBindings;
        return !(jk && !wk().isNamespaceImport(jk)) || !!Rk.name || jk.elements.some((kk => !kk.isTypeOnly))
      }(kk) || wk().isExportDeclaration(kk) && kk.moduleSpecifier && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        return !kk.isTypeOnly && (!kk.exportClause || !wk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
      }(kk) ? kk.moduleSpecifier.text : wk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && wk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && wk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : wk().isCallExpression(kk) && wk().isIdentifier(kk.expression) && "require" === kk.expression.text && 1 === kk.arguments.length && wk().isStringLiteral(kk.arguments[0]) ? kk.arguments[0].text : void 0
    }

    function ck(kk, Rk, jk) {
      if (!Rk.startsWith("./") && !Rk.startsWith("../")) return;
      const Yk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + Rk).split("/"),
        Qk = [];
      for (const rk of Yk)
        if ("" !== rk && "." !== rk)
          if (".." !== rk) Qk.push(rk);
          else {
            if (0 === Qk.length) return;
            Qk.pop()
          } const wk = Qk.join("/");
      for (const Tk of [wk, `${wk}.ts`, `${wk}.js`])
        if (Tk in jk && !(0, rk.n)(Tk)) return Tk
    }

    function yk(kk) {
      const Rk = new Set,
        jk = (0, Yk.e)(kk);
      if (!jk) return [];
      const rk = [jk],
        Qk = new Set;
      for (; rk.length > 0;) {
        const jk = rk.pop();
        if (!jk || Qk.has(jk)) continue;
        Qk.add(jk);
        const yk = wk().createSourceFile(jk, kk[jk], wk().ScriptTarget.Latest, !1),
          Uk = yk => {
            const Ak = Tk(yk),
              Ck = Ak ? (0, Yk.u)(Ak) : null;
            if (Ck) Rk.add(Ck);
            else if (Ak) {
              const Rk = ck(jk, Ak, kk);
              Rk && !Qk.has(Rk) && rk.push(Rk)
            }
            wk().forEachChild(yk, Uk)
          };
        Uk(yk)
      }
      return [...Rk].sort()
    }
  },
  55439: kk => {
    function Rk(kk) {
      var Rk = new Error("Cannot find module '" + kk + "'");
      throw Rk.code = "MODULE_NOT_FOUND", Rk
    }
    Rk.keys = () => [], Rk.resolve = Rk, Rk.id = 55439, kk.exports = Rk
  },
  55429: () => {},
  55413: () => {},
  55446: () => {},
  55421: () => {},
  55417: () => {},
  55406: () => {},
  55437: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);