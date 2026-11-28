export const id = 619;
export const ids = [619];
export const modules = {
  54074: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      collectImportedWorldCodePluginNames: () => FJ
    });
    var eJ = cJ(3479),
      sJ = cJ(38331),
      nJ = cJ(53989),
      WJ = cJ.n(nJ);

    function PJ(JJ) {
      return WJ().isImportDeclaration(JJ) && WJ().isStringLiteral(JJ.moduleSpecifier) && function(JJ) {
        const ZJ = JJ.importClause;
        if (!ZJ) return !0;
        if (ZJ.isTypeOnly) return !1;
        const cJ = ZJ.namedBindings;
        return !(cJ && !WJ().isNamespaceImport(cJ)) || !!ZJ.name || cJ.elements.some((JJ => !JJ.isTypeOnly))
      }(JJ) || WJ().isExportDeclaration(JJ) && JJ.moduleSpecifier && WJ().isStringLiteral(JJ.moduleSpecifier) && function(JJ) {
        return !JJ.isTypeOnly && (!JJ.exportClause || !WJ().isNamedExports(JJ.exportClause) || 0 === JJ.exportClause.elements.length || JJ.exportClause.elements.some((JJ => !JJ.isTypeOnly)))
      }(JJ) ? JJ.moduleSpecifier.text : WJ().isImportEqualsDeclaration(JJ) && !JJ.isTypeOnly && WJ().isExternalModuleReference(JJ.moduleReference) && JJ.moduleReference.expression && WJ().isStringLiteral(JJ.moduleReference.expression) ? JJ.moduleReference.expression.text : WJ().isCallExpression(JJ) && WJ().isIdentifier(JJ.expression) && "require" === JJ.expression.text && 1 === JJ.arguments.length && WJ().isStringLiteral(JJ.arguments[0]) ? JJ.arguments[0].text : void 0
    }

    function xJ(JJ, ZJ, cJ) {
      if (!ZJ.startsWith("./") && !ZJ.startsWith("../")) return;
      const sJ = ((JJ.includes("/") ? JJ.slice(0, JJ.lastIndexOf("/") + 1) : "") + ZJ).split("/"),
        nJ = [];
      for (const eJ of sJ)
        if ("" !== eJ && "." !== eJ)
          if (".." !== eJ) nJ.push(eJ);
          else {
            if (0 === nJ.length) return;
            nJ.pop()
          } const WJ = nJ.join("/");
      for (const PJ of [WJ, `${WJ}.ts`, `${WJ}.js`])
        if (PJ in cJ && !(0, eJ.l)(PJ)) return PJ
    }

    function FJ(JJ) {
      const ZJ = new Set,
        cJ = (0, sJ.b)(JJ);
      if (!cJ) return [];
      const eJ = [cJ],
        nJ = new Set;
      for (; eJ.length > 0;) {
        const cJ = eJ.pop();
        if (!cJ || nJ.has(cJ)) continue;
        nJ.add(cJ);
        const FJ = WJ().createSourceFile(cJ, JJ[cJ], WJ().ScriptTarget.Latest, !1),
          iJ = FJ => {
            const hJ = PJ(FJ),
              SJ = hJ ? (0, sJ.o)(hJ) : null;
            if (SJ) ZJ.add(SJ);
            else if (hJ) {
              const ZJ = xJ(cJ, hJ, JJ);
              ZJ && !nJ.has(ZJ) && eJ.push(ZJ)
            }
            WJ().forEachChild(FJ, iJ)
          };
        iJ(FJ)
      }
      return [...ZJ].sort()
    }
  },
  54045: JJ => {
    function ZJ(JJ) {
      var ZJ = new Error("Cannot find module '" + JJ + "'");
      throw ZJ.code = "MODULE_NOT_FOUND", ZJ
    }
    ZJ.keys = () => [], ZJ.resolve = ZJ, ZJ.id = 54045, JJ.exports = ZJ
  },
  54030: () => {},
  54006: () => {},
  54050: () => {},
  54021: () => {},
  54013: () => {},
  53997: () => {},
  54036: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);