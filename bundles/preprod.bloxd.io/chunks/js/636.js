export const id = 636;
export const ids = [636];
export const modules = {
  55290: (VV, XV, PV) => {
    PV.d(XV, {
      collectImportedWorldCodePluginNames: () => jV
    });
    var tV = PV(3723),
      pV = PV(39723),
      fV = PV(55213),
      IV = PV.n(fV);

    function SV(VV) {
      return IV().isImportDeclaration(VV) && IV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
        const XV = VV.importClause;
        if (!XV) return !0;
        if (XV.isTypeOnly) return !1;
        const PV = XV.namedBindings;
        return !(PV && !IV().isNamespaceImport(PV)) || !!XV.name || PV.elements.some((VV => !VV.isTypeOnly))
      }(VV) || IV().isExportDeclaration(VV) && VV.moduleSpecifier && IV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
        return !VV.isTypeOnly && (!VV.exportClause || !IV().isNamedExports(VV.exportClause) || 0 === VV.exportClause.elements.length || VV.exportClause.elements.some((VV => !VV.isTypeOnly)))
      }(VV) ? VV.moduleSpecifier.text : IV().isImportEqualsDeclaration(VV) && !VV.isTypeOnly && IV().isExternalModuleReference(VV.moduleReference) && VV.moduleReference.expression && IV().isStringLiteral(VV.moduleReference.expression) ? VV.moduleReference.expression.text : IV().isCallExpression(VV) && IV().isIdentifier(VV.expression) && "require" === VV.expression.text && 1 === VV.arguments.length && IV().isStringLiteral(VV.arguments[0]) ? VV.arguments[0].text : void 0
    }

    function gV(VV, XV, PV) {
      if (!XV.startsWith("./") && !XV.startsWith("../")) return;
      const pV = ((VV.includes("/") ? VV.slice(0, VV.lastIndexOf("/") + 1) : "") + XV).split("/"),
        fV = [];
      for (const tV of pV)
        if ("" !== tV && "." !== tV)
          if (".." !== tV) fV.push(tV);
          else {
            if (0 === fV.length) return;
            fV.pop()
          } const IV = fV.join("/");
      for (const SV of [IV, `${IV}.ts`, `${IV}.js`])
        if (SV in PV && !(0, tV.o)(SV)) return SV
    }

    function jV(VV) {
      const XV = new Set,
        PV = (0, pV.b)(VV);
      if (!PV) return [];
      const tV = [PV],
        fV = new Set;
      for (; tV.length > 0;) {
        const PV = tV.pop();
        if (!PV || fV.has(PV)) continue;
        fV.add(PV);
        const jV = IV().createSourceFile(PV, VV[PV], IV().ScriptTarget.Latest, !1),
          ZV = jV => {
            const cV = SV(jV),
              bV = cV ? (0, pV.o)(cV) : null;
            if (bV) XV.add(bV);
            else if (cV) {
              const XV = gV(PV, cV, VV);
              XV && !fV.has(XV) && tV.push(XV)
            }
            IV().forEachChild(jV, ZV)
          };
        ZV(jV)
      }
      return [...XV].sort()
    }
  },
  55244: VV => {
    function XV(VV) {
      var XV = new Error("Cannot find module '" + VV + "'");
      throw XV.code = "MODULE_NOT_FOUND", XV
    }
    XV.keys = () => [], XV.resolve = XV, XV.id = 55244, VV.exports = XV
  },
  55236: () => {},
  55225: () => {},
  55249: () => {},
  55230: () => {},
  55227: () => {},
  55221: () => {},
  55242: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);