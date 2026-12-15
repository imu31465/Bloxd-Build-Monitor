export const id = 356;
export const ids = [356];
export const modules = {
  54815: (OO, yO, EO) => {
    EO.d(yO, {
      collectImportedWorldCodePluginNames: () => HO
    });
    var kO = EO(4074),
      LO = EO(41551),
      zO = EO(54534),
      nO = EO.n(zO);

    function dO(OO) {
      return nO().isImportDeclaration(OO) && nO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
        const yO = OO.importClause;
        if (!yO) return !0;
        if (yO.isTypeOnly) return !1;
        const EO = yO.namedBindings;
        return !(EO && !nO().isNamespaceImport(EO)) || !!yO.name || EO.elements.some((OO => !OO.isTypeOnly))
      }(OO) || nO().isExportDeclaration(OO) && OO.moduleSpecifier && nO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
        return !OO.isTypeOnly && (!OO.exportClause || !nO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
      }(OO) ? OO.moduleSpecifier.text : nO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && nO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && nO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : nO().isCallExpression(OO) && nO().isIdentifier(OO.expression) && "require" === OO.expression.text && 1 === OO.arguments.length && nO().isStringLiteral(OO.arguments[0]) ? OO.arguments[0].text : void 0
    }

    function BO(OO, yO, EO) {
      if (!yO.startsWith("./") && !yO.startsWith("../")) return;
      const LO = ((OO.includes("/") ? OO.slice(0, OO.lastIndexOf("/") + 1) : "") + yO).split("/"),
        zO = [];
      for (const kO of LO)
        if ("" !== kO && "." !== kO)
          if (".." !== kO) zO.push(kO);
          else {
            if (0 === zO.length) return;
            zO.pop()
          } const nO = zO.join("/");
      for (const dO of [nO, `${nO}.ts`, `${nO}.js`])
        if (dO in EO && !(0, kO.k)(dO)) return dO
    }

    function HO(OO) {
      const yO = new Set,
        EO = (0, LO.e)(OO);
      if (!EO) return [];
      const kO = [EO],
        zO = new Set;
      for (; kO.length > 0;) {
        const EO = kO.pop();
        if (!EO || zO.has(EO)) continue;
        zO.add(EO);
        const HO = nO().createSourceFile(EO, OO[EO], nO().ScriptTarget.Latest, !1),
          QO = HO => {
            const hO = dO(HO),
              VO = hO ? (0, LO.s)(hO) : null;
            if (VO) yO.add(VO);
            else if (hO) {
              const yO = BO(EO, hO, OO);
              yO && !zO.has(yO) && kO.push(yO)
            }
            nO().forEachChild(HO, QO)
          };
        QO(HO)
      }
      return [...yO].sort()
    }
  },
  54572: OO => {
    function yO(OO) {
      var yO = new Error("Cannot find module '" + OO + "'");
      throw yO.code = "MODULE_NOT_FOUND", yO
    }
    yO.keys = () => [], yO.resolve = yO, yO.id = 54572, OO.exports = yO
  },
  54558: () => {},
  54547: () => {},
  54579: () => {},
  54556: () => {},
  54550: () => {},
  54541: () => {},
  54563: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);