export const id = 652;
export const ids = [652];
export const modules = {
  56334: (FF, cF, IF) => {
    IF.d(cF, {
      collectImportedWorldCodePluginNames: () => oF
    });
    var KF = IF(3753),
      sF = IF(39854),
      AF = IF(56054),
      uF = IF.n(AF);

    function iF(FF) {
      return uF().isImportDeclaration(FF) && uF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        const cF = FF.importClause;
        if (!cF) return !0;
        if (cF.isTypeOnly) return !1;
        const IF = cF.namedBindings;
        return !(IF && !uF().isNamespaceImport(IF)) || !!cF.name || IF.elements.some((FF => !FF.isTypeOnly))
      }(FF) || uF().isExportDeclaration(FF) && FF.moduleSpecifier && uF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        return !FF.isTypeOnly && (!FF.exportClause || !uF().isNamedExports(FF.exportClause) || 0 === FF.exportClause.elements.length || FF.exportClause.elements.some((FF => !FF.isTypeOnly)))
      }(FF) ? FF.moduleSpecifier.text : uF().isImportEqualsDeclaration(FF) && !FF.isTypeOnly && uF().isExternalModuleReference(FF.moduleReference) && FF.moduleReference.expression && uF().isStringLiteral(FF.moduleReference.expression) ? FF.moduleReference.expression.text : uF().isCallExpression(FF) && uF().isIdentifier(FF.expression) && "require" === FF.expression.text && 1 === FF.arguments.length && uF().isStringLiteral(FF.arguments[0]) ? FF.arguments[0].text : void 0
    }

    function bF(FF, cF, IF) {
      if (!cF.startsWith("./") && !cF.startsWith("../")) return;
      const sF = ((FF.includes("/") ? FF.slice(0, FF.lastIndexOf("/") + 1) : "") + cF).split("/"),
        AF = [];
      for (const KF of sF)
        if ("" !== KF && "." !== KF)
          if (".." !== KF) AF.push(KF);
          else {
            if (0 === AF.length) return;
            AF.pop()
          } const uF = AF.join("/");
      for (const iF of [uF, `${uF}.ts`, `${uF}.js`])
        if (iF in IF && !(0, KF.k)(iF)) return iF
    }

    function oF(FF) {
      const cF = new Set,
        IF = (0, sF.c)(FF);
      if (!IF) return [];
      const KF = [IF],
        AF = new Set;
      for (; KF.length > 0;) {
        const IF = KF.pop();
        if (!IF || AF.has(IF)) continue;
        AF.add(IF);
        const oF = uF().createSourceFile(IF, FF[IF], uF().ScriptTarget.Latest, !1),
          rF = oF => {
            const GF = iF(oF),
              kF = GF ? (0, sF.q)(GF) : null;
            if (kF) cF.add(kF);
            else if (GF) {
              const cF = bF(IF, GF, FF);
              cF && !AF.has(cF) && KF.push(cF)
            }
            uF().forEachChild(oF, rF)
          };
        rF(oF)
      }
      return [...cF].sort()
    }
  },
  56092: FF => {
    function cF(FF) {
      var cF = new Error("Cannot find module '" + FF + "'");
      throw cF.code = "MODULE_NOT_FOUND", cF
    }
    cF.keys = () => [], cF.resolve = cF, cF.id = 56092, FF.exports = cF
  },
  56086: () => {},
  56067: () => {},
  56099: () => {},
  56084: () => {},
  56076: () => {},
  56062: () => {},
  56088: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);