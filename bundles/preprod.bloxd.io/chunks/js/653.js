export const id = 653;
export const ids = [653];
export const modules = {
  56403: (II, RI, sI) => {
    sI.d(RI, {
      collectImportedWorldCodePluginNames: () => OI
    });
    var WI = sI(3843),
      QI = sI(39984),
      TI = sI(56145),
      eI = sI.n(TI);

    function gI(II) {
      return eI().isImportDeclaration(II) && eI().isStringLiteral(II.moduleSpecifier) && function(II) {
        const RI = II.importClause;
        if (!RI) return !0;
        if (RI.isTypeOnly) return !1;
        const sI = RI.namedBindings;
        return !(sI && !eI().isNamespaceImport(sI)) || !!RI.name || sI.elements.some((II => !II.isTypeOnly))
      }(II) || eI().isExportDeclaration(II) && II.moduleSpecifier && eI().isStringLiteral(II.moduleSpecifier) && function(II) {
        return !II.isTypeOnly && (!II.exportClause || !eI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
      }(II) ? II.moduleSpecifier.text : eI().isImportEqualsDeclaration(II) && !II.isTypeOnly && eI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && eI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : eI().isCallExpression(II) && eI().isIdentifier(II.expression) && "require" === II.expression.text && 1 === II.arguments.length && eI().isStringLiteral(II.arguments[0]) ? II.arguments[0].text : void 0
    }

    function MI(II, RI, sI) {
      if (!RI.startsWith("./") && !RI.startsWith("../")) return;
      const QI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + RI).split("/"),
        TI = [];
      for (const WI of QI)
        if ("" !== WI && "." !== WI)
          if (".." !== WI) TI.push(WI);
          else {
            if (0 === TI.length) return;
            TI.pop()
          } const eI = TI.join("/");
      for (const gI of [eI, `${eI}.ts`, `${eI}.js`])
        if (gI in sI && !(0, WI.m)(gI)) return gI
    }

    function OI(II) {
      const RI = new Set,
        sI = (0, QI.c)(II);
      if (!sI) return [];
      const WI = [sI],
        TI = new Set;
      for (; WI.length > 0;) {
        const sI = WI.pop();
        if (!sI || TI.has(sI)) continue;
        TI.add(sI);
        const OI = eI().createSourceFile(sI, II[sI], eI().ScriptTarget.Latest, !1),
          lI = OI => {
            const AI = gI(OI),
              cI = AI ? (0, QI.o)(AI) : null;
            if (cI) RI.add(cI);
            else if (AI) {
              const RI = MI(sI, AI, II);
              RI && !TI.has(RI) && WI.push(RI)
            }
            eI().forEachChild(OI, lI)
          };
        lI(OI)
      }
      return [...RI].sort()
    }
  },
  56179: II => {
    function RI(II) {
      var RI = new Error("Cannot find module '" + II + "'");
      throw RI.code = "MODULE_NOT_FOUND", RI
    }
    RI.keys = () => [], RI.resolve = RI, RI.id = 56179, II.exports = RI
  },
  56170: () => {},
  56155: () => {},
  56187: () => {},
  56163: () => {},
  56161: () => {},
  56149: () => {},
  56175: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);