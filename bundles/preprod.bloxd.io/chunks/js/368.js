export const id = 368;
export const ids = [368];
export const modules = {
  55759: (kk, ek, Ck) => {
    Ck.d(ek, {
      collectImportedWorldCodePluginNames: () => Vk
    });
    var Xk = Ck(4758),
      Sk = Ck(43222),
      Tk = Ck(55462),
      wk = Ck.n(Tk);

    function ik(kk) {
      return wk().isImportDeclaration(kk) && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        const ek = kk.importClause;
        if (!ek) return !0;
        if (ek.isTypeOnly) return !1;
        const Ck = ek.namedBindings;
        return !(Ck && !wk().isNamespaceImport(Ck)) || !!ek.name || Ck.elements.some((kk => !kk.isTypeOnly))
      }(kk) || wk().isExportDeclaration(kk) && kk.moduleSpecifier && wk().isStringLiteral(kk.moduleSpecifier) && function(kk) {
        return !kk.isTypeOnly && (!kk.exportClause || !wk().isNamedExports(kk.exportClause) || 0 === kk.exportClause.elements.length || kk.exportClause.elements.some((kk => !kk.isTypeOnly)))
      }(kk) ? kk.moduleSpecifier.text : wk().isImportEqualsDeclaration(kk) && !kk.isTypeOnly && wk().isExternalModuleReference(kk.moduleReference) && kk.moduleReference.expression && wk().isStringLiteral(kk.moduleReference.expression) ? kk.moduleReference.expression.text : wk().isCallExpression(kk) && wk().isIdentifier(kk.expression) && "require" === kk.expression.text && 1 === kk.arguments.length && wk().isStringLiteral(kk.arguments[0]) ? kk.arguments[0].text : void 0
    }

    function Gk(kk, ek, Ck) {
      if (!ek.startsWith("./") && !ek.startsWith("../")) return;
      const Sk = ((kk.includes("/") ? kk.slice(0, kk.lastIndexOf("/") + 1) : "") + ek).split("/"),
        Tk = [];
      for (const Xk of Sk)
        if ("" !== Xk && "." !== Xk)
          if (".." !== Xk) Tk.push(Xk);
          else {
            if (0 === Tk.length) return;
            Tk.pop()
          } const wk = Tk.join("/");
      for (const ik of [wk, `${wk}.ts`, `${wk}.js`])
        if (ik in Ck && !(0, Xk.o)(ik)) return ik
    }

    function Vk(kk) {
      const ek = new Set,
        Ck = (0, Sk.d)(kk);
      if (!Ck) return [];
      const Xk = [Ck],
        Tk = new Set;
      for (; Xk.length > 0;) {
        const Ck = Xk.pop();
        if (!Ck || Tk.has(Ck)) continue;
        Tk.add(Ck);
        const Vk = wk().createSourceFile(Ck, kk[Ck], wk().ScriptTarget.Latest, !1),
          Yk = Vk => {
            const dk = ik(Vk),
              uk = dk ? (0, Sk.q)(dk) : null;
            if (uk) ek.add(uk);
            else if (dk) {
              const ek = Gk(Ck, dk, kk);
              ek && !Tk.has(ek) && Xk.push(ek)
            }
            wk().forEachChild(Vk, Yk)
          };
        Yk(Vk)
      }
      return [...ek].sort()
    }
  },
  55505: kk => {
    function ek(kk) {
      var ek = new Error("Cannot find module '" + kk + "'");
      throw ek.code = "MODULE_NOT_FOUND", ek
    }
    ek.keys = () => [], ek.resolve = ek, ek.id = 55505, kk.exports = ek
  },
  55494: () => {},
  55473: () => {},
  55513: () => {},
  55490: () => {},
  55482: () => {},
  55470: () => {},
  55498: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);