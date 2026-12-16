export const id = 375;
export const ids = [375];
export const modules = {
  56512: (II, JI, iI) => {
    iI.d(JI, {
      collectImportedWorldCodePluginNames: () => MI
    });
    var pI = iI(4373),
      rI = iI(42630),
      mI = iI(56242),
      EI = iI.n(mI);

    function gI(II) {
      return EI().isImportDeclaration(II) && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
        const JI = II.importClause;
        if (!JI) return !0;
        if (JI.isTypeOnly) return !1;
        const iI = JI.namedBindings;
        return !(iI && !EI().isNamespaceImport(iI)) || !!JI.name || iI.elements.some((II => !II.isTypeOnly))
      }(II) || EI().isExportDeclaration(II) && II.moduleSpecifier && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
        return !II.isTypeOnly && (!II.exportClause || !EI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
      }(II) ? II.moduleSpecifier.text : EI().isImportEqualsDeclaration(II) && !II.isTypeOnly && EI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && EI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : EI().isCallExpression(II) && EI().isIdentifier(II.expression) && "require" === II.expression.text && 1 === II.arguments.length && EI().isStringLiteral(II.arguments[0]) ? II.arguments[0].text : void 0
    }

    function wI(II, JI, iI) {
      if (!JI.startsWith("./") && !JI.startsWith("../")) return;
      const rI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + JI).split("/"),
        mI = [];
      for (const pI of rI)
        if ("" !== pI && "." !== pI)
          if (".." !== pI) mI.push(pI);
          else {
            if (0 === mI.length) return;
            mI.pop()
          } const EI = mI.join("/");
      for (const gI of [EI, `${EI}.ts`, `${EI}.js`])
        if (gI in iI && !(0, pI.p)(gI)) return gI
    }

    function MI(II) {
      const JI = new Set,
        iI = (0, rI.e)(II);
      if (!iI) return [];
      const pI = [iI],
        mI = new Set;
      for (; pI.length > 0;) {
        const iI = pI.pop();
        if (!iI || mI.has(iI)) continue;
        mI.add(iI);
        const MI = EI().createSourceFile(iI, II[iI], EI().ScriptTarget.Latest, !1),
          uI = MI => {
            const xI = gI(MI),
              kI = xI ? (0, rI.q)(xI) : null;
            if (kI) JI.add(kI);
            else if (xI) {
              const JI = wI(iI, xI, II);
              JI && !mI.has(JI) && pI.push(JI)
            }
            EI().forEachChild(MI, uI)
          };
        uI(MI)
      }
      return [...JI].sort()
    }
  },
  56284: II => {
    function JI(II) {
      var JI = new Error("Cannot find module '" + II + "'");
      throw JI.code = "MODULE_NOT_FOUND", JI
    }
    JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
  },
  56271: () => {},
  56249: () => {},
  56289: () => {},
  56263: () => {},
  56256: () => {},
  56247: () => {},
  56279: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);