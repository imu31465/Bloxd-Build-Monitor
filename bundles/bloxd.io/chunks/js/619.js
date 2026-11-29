export const id = 619;
export const ids = [619];
export const modules = {
  53885: (XX, RX, CX) => {
    CX.d(RX, {
      collectImportedWorldCodePluginNames: () => LX
    });
    var fX = CX(3455),
      aX = CX(38320),
      nX = CX(53821),
      AX = CX.n(nX);

    function oX(XX) {
      return AX().isImportDeclaration(XX) && AX().isStringLiteral(XX.moduleSpecifier) && function(XX) {
        const RX = XX.importClause;
        if (!RX) return !0;
        if (RX.isTypeOnly) return !1;
        const CX = RX.namedBindings;
        return !(CX && !AX().isNamespaceImport(CX)) || !!RX.name || CX.elements.some((XX => !XX.isTypeOnly))
      }(XX) || AX().isExportDeclaration(XX) && XX.moduleSpecifier && AX().isStringLiteral(XX.moduleSpecifier) && function(XX) {
        return !XX.isTypeOnly && (!XX.exportClause || !AX().isNamedExports(XX.exportClause) || 0 === XX.exportClause.elements.length || XX.exportClause.elements.some((XX => !XX.isTypeOnly)))
      }(XX) ? XX.moduleSpecifier.text : AX().isImportEqualsDeclaration(XX) && !XX.isTypeOnly && AX().isExternalModuleReference(XX.moduleReference) && XX.moduleReference.expression && AX().isStringLiteral(XX.moduleReference.expression) ? XX.moduleReference.expression.text : AX().isCallExpression(XX) && AX().isIdentifier(XX.expression) && "require" === XX.expression.text && 1 === XX.arguments.length && AX().isStringLiteral(XX.arguments[0]) ? XX.arguments[0].text : void 0
    }

    function iX(XX, RX, CX) {
      if (!RX.startsWith("./") && !RX.startsWith("../")) return;
      const aX = ((XX.includes("/") ? XX.slice(0, XX.lastIndexOf("/") + 1) : "") + RX).split("/"),
        nX = [];
      for (const fX of aX)
        if ("" !== fX && "." !== fX)
          if (".." !== fX) nX.push(fX);
          else {
            if (0 === nX.length) return;
            nX.pop()
          } const AX = nX.join("/");
      for (const oX of [AX, `${AX}.ts`, `${AX}.js`])
        if (oX in CX && !(0, fX.l)(oX)) return oX
    }

    function LX(XX) {
      const RX = new Set,
        CX = (0, aX.c)(XX);
      if (!CX) return [];
      const fX = [CX],
        nX = new Set;
      for (; fX.length > 0;) {
        const CX = fX.pop();
        if (!CX || nX.has(CX)) continue;
        nX.add(CX);
        const LX = AX().createSourceFile(CX, XX[CX], AX().ScriptTarget.Latest, !1),
          cX = LX => {
            const dX = oX(LX),
              hX = dX ? (0, aX.q)(dX) : null;
            if (hX) RX.add(hX);
            else if (dX) {
              const RX = iX(CX, dX, XX);
              RX && !nX.has(RX) && fX.push(RX)
            }
            AX().forEachChild(LX, cX)
          };
        cX(LX)
      }
      return [...RX].sort()
    }
  },
  53858: XX => {
    function RX(XX) {
      var RX = new Error("Cannot find module '" + XX + "'");
      throw RX.code = "MODULE_NOT_FOUND", RX
    }
    RX.keys = () => [], RX.resolve = RX, RX.id = 53858, XX.exports = RX
  },
  53847: () => {},
  53830: () => {},
  53864: () => {},
  53843: () => {},
  53837: () => {},
  53827: () => {},
  53851: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);