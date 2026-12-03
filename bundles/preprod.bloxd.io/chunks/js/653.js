export const id = 653;
export const ids = [653];
export const modules = {
  56588: (UU, uU, FU) => {
    FU.d(uU, {
      collectImportedWorldCodePluginNames: () => dU
    });
    var tU = FU(3884),
      aU = FU(40149),
      gU = FU(56337),
      pU = FU.n(gU);

    function nU(UU) {
      return pU().isImportDeclaration(UU) && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
        const uU = UU.importClause;
        if (!uU) return !0;
        if (uU.isTypeOnly) return !1;
        const FU = uU.namedBindings;
        return !(FU && !pU().isNamespaceImport(FU)) || !!uU.name || FU.elements.some((UU => !UU.isTypeOnly))
      }(UU) || pU().isExportDeclaration(UU) && UU.moduleSpecifier && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
        return !UU.isTypeOnly && (!UU.exportClause || !pU().isNamedExports(UU.exportClause) || 0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly)))
      }(UU) ? UU.moduleSpecifier.text : pU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && pU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && pU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : pU().isCallExpression(UU) && pU().isIdentifier(UU.expression) && "require" === UU.expression.text && 1 === UU.arguments.length && pU().isStringLiteral(UU.arguments[0]) ? UU.arguments[0].text : void 0
    }

    function NU(UU, uU, FU) {
      if (!uU.startsWith("./") && !uU.startsWith("../")) return;
      const aU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + uU).split("/"),
        gU = [];
      for (const tU of aU)
        if ("" !== tU && "." !== tU)
          if (".." !== tU) gU.push(tU);
          else {
            if (0 === gU.length) return;
            gU.pop()
          } const pU = gU.join("/");
      for (const nU of [pU, `${pU}.ts`, `${pU}.js`])
        if (nU in FU && !(0, tU.i)(nU)) return nU
    }

    function dU(UU) {
      const uU = new Set,
        FU = (0, aU.e)(UU);
      if (!FU) return [];
      const tU = [FU],
        gU = new Set;
      for (; tU.length > 0;) {
        const FU = tU.pop();
        if (!FU || gU.has(FU)) continue;
        gU.add(FU);
        const dU = pU().createSourceFile(FU, UU[FU], pU().ScriptTarget.Latest, !1),
          AU = dU => {
            const oU = nU(dU),
              WU = oU ? (0, aU.r)(oU) : null;
            if (WU) uU.add(WU);
            else if (oU) {
              const uU = NU(FU, oU, UU);
              uU && !gU.has(uU) && tU.push(uU)
            }
            pU().forEachChild(dU, AU)
          };
        AU(dU)
      }
      return [...uU].sort()
    }
  },
  56376: UU => {
    function uU(UU) {
      var uU = new Error("Cannot find module '" + UU + "'");
      throw uU.code = "MODULE_NOT_FOUND", uU
    }
    uU.keys = () => [], uU.resolve = uU, uU.id = 56376, UU.exports = uU
  },
  56365: () => {},
  56351: () => {},
  56381: () => {},
  56363: () => {},
  56358: () => {},
  56346: () => {},
  56368: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);