export const id = 372;
export const ids = [372];
export const modules = {
  56127: (UU, jU, eU) => {
    eU.d(jU, {
      collectImportedWorldCodePluginNames: () => wU
    });
    var nU = eU(4335),
      FU = eU(42618),
      OU = eU(55847),
      pU = eU.n(OU);

    function KU(UU) {
      return pU().isImportDeclaration(UU) && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
        const jU = UU.importClause;
        if (!jU) return !0;
        if (jU.isTypeOnly) return !1;
        const eU = jU.namedBindings;
        return !(eU && !pU().isNamespaceImport(eU)) || !!jU.name || eU.elements.some((UU => !UU.isTypeOnly))
      }(UU) || pU().isExportDeclaration(UU) && UU.moduleSpecifier && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
        return !UU.isTypeOnly && (!UU.exportClause || !pU().isNamedExports(UU.exportClause) || 0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly)))
      }(UU) ? UU.moduleSpecifier.text : pU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && pU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && pU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : pU().isCallExpression(UU) && pU().isIdentifier(UU.expression) && "require" === UU.expression.text && 1 === UU.arguments.length && pU().isStringLiteral(UU.arguments[0]) ? UU.arguments[0].text : void 0
    }

    function TU(UU, jU, eU) {
      if (!jU.startsWith("./") && !jU.startsWith("../")) return;
      const FU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + jU).split("/"),
        OU = [];
      for (const nU of FU)
        if ("" !== nU && "." !== nU)
          if (".." !== nU) OU.push(nU);
          else {
            if (0 === OU.length) return;
            OU.pop()
          } const pU = OU.join("/");
      for (const KU of [pU, `${pU}.ts`, `${pU}.js`])
        if (KU in eU && !(0, nU.n)(KU)) return KU
    }

    function wU(UU) {
      const jU = new Set,
        eU = (0, FU.e)(UU);
      if (!eU) return [];
      const nU = [eU],
        OU = new Set;
      for (; nU.length > 0;) {
        const eU = nU.pop();
        if (!eU || OU.has(eU)) continue;
        OU.add(eU);
        const wU = pU().createSourceFile(eU, UU[eU], pU().ScriptTarget.Latest, !1),
          qU = wU => {
            const uU = KU(wU),
              AU = uU ? (0, FU.s)(uU) : null;
            if (AU) jU.add(AU);
            else if (uU) {
              const jU = TU(eU, uU, UU);
              jU && !OU.has(jU) && nU.push(jU)
            }
            pU().forEachChild(wU, qU)
          };
        qU(wU)
      }
      return [...jU].sort()
    }
  },
  55881: UU => {
    function jU(UU) {
      var jU = new Error("Cannot find module '" + UU + "'");
      throw jU.code = "MODULE_NOT_FOUND", jU
    }
    jU.keys = () => [], jU.resolve = jU, jU.id = 55881, UU.exports = jU
  },
  55868: () => {},
  55858: () => {},
  55885: () => {},
  55863: () => {},
  55861: () => {},
  55856: () => {},
  55872: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);