export const id = 342;
export const ids = [342];
export const modules = {
  53755: (TT, wT, NT) => {
    NT.d(wT, {
      collectImportedWorldCodePluginNames: () => oT
    });
    var dT = NT(4075),
      yT = NT(40643),
      rT = NT(53460),
      xT = NT.n(rT);

    function YT(TT) {
      return xT().isImportDeclaration(TT) && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
        const wT = TT.importClause;
        if (!wT) return !0;
        if (wT.isTypeOnly) return !1;
        const NT = wT.namedBindings;
        return !(NT && !xT().isNamespaceImport(NT)) || !!wT.name || NT.elements.some((TT => !TT.isTypeOnly))
      }(TT) || xT().isExportDeclaration(TT) && TT.moduleSpecifier && xT().isStringLiteral(TT.moduleSpecifier) && function(TT) {
        return !TT.isTypeOnly && (!TT.exportClause || !xT().isNamedExports(TT.exportClause) || 0 === TT.exportClause.elements.length || TT.exportClause.elements.some((TT => !TT.isTypeOnly)))
      }(TT) ? TT.moduleSpecifier.text : xT().isImportEqualsDeclaration(TT) && !TT.isTypeOnly && xT().isExternalModuleReference(TT.moduleReference) && TT.moduleReference.expression && xT().isStringLiteral(TT.moduleReference.expression) ? TT.moduleReference.expression.text : xT().isCallExpression(TT) && xT().isIdentifier(TT.expression) && "require" === TT.expression.text && 1 === TT.arguments.length && xT().isStringLiteral(TT.arguments[0]) ? TT.arguments[0].text : void 0
    }

    function GT(TT, wT, NT) {
      if (!wT.startsWith("./") && !wT.startsWith("../")) return;
      const yT = ((TT.includes("/") ? TT.slice(0, TT.lastIndexOf("/") + 1) : "") + wT).split("/"),
        rT = [];
      for (const dT of yT)
        if ("" !== dT && "." !== dT)
          if (".." !== dT) rT.push(dT);
          else {
            if (0 === rT.length) return;
            rT.pop()
          } const xT = rT.join("/");
      for (const YT of [xT, `${xT}.ts`, `${xT}.js`])
        if (YT in NT && !(0, dT.m)(YT)) return YT
    }

    function oT(TT) {
      const wT = new Set,
        NT = (0, yT.b)(TT);
      if (!NT) return [];
      const dT = [NT],
        rT = new Set;
      for (; dT.length > 0;) {
        const NT = dT.pop();
        if (!NT || rT.has(NT)) continue;
        rT.add(NT);
        const oT = xT().createSourceFile(NT, TT[NT], xT().ScriptTarget.Latest, !1),
          VT = oT => {
            const hT = YT(oT),
              mT = hT ? (0, yT.o)(hT) : null;
            if (mT) wT.add(mT);
            else if (hT) {
              const wT = GT(NT, hT, TT);
              wT && !rT.has(wT) && dT.push(wT)
            }
            xT().forEachChild(oT, VT)
          };
        VT(oT)
      }
      return [...wT].sort()
    }
  },
  53501: TT => {
    function wT(TT) {
      var wT = new Error("Cannot find module '" + TT + "'");
      throw wT.code = "MODULE_NOT_FOUND", wT
    }
    wT.keys = () => [], wT.resolve = wT, wT.id = 53501, TT.exports = wT
  },
  53491: () => {},
  53470: () => {},
  53504: () => {},
  53484: () => {},
  53476: () => {},
  53464: () => {},
  53495: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);