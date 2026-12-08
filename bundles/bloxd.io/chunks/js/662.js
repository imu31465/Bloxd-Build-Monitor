export const id = 662;
export const ids = [662];
export const modules = {
  57556: (PP, JP, RP) => {
    RP.d(JP, {
      collectImportedWorldCodePluginNames: () => wP
    });
    var AP = RP(3859),
      fP = RP(40716),
      sP = RP(57314),
      SP = RP.n(sP);

    function GP(PP) {
      return SP().isImportDeclaration(PP) && SP().isStringLiteral(PP.moduleSpecifier) && function(PP) {
        const JP = PP.importClause;
        if (!JP) return !0;
        if (JP.isTypeOnly) return !1;
        const RP = JP.namedBindings;
        return !(RP && !SP().isNamespaceImport(RP)) || !!JP.name || RP.elements.some((PP => !PP.isTypeOnly))
      }(PP) || SP().isExportDeclaration(PP) && PP.moduleSpecifier && SP().isStringLiteral(PP.moduleSpecifier) && function(PP) {
        return !PP.isTypeOnly && (!PP.exportClause || !SP().isNamedExports(PP.exportClause) || 0 === PP.exportClause.elements.length || PP.exportClause.elements.some((PP => !PP.isTypeOnly)))
      }(PP) ? PP.moduleSpecifier.text : SP().isImportEqualsDeclaration(PP) && !PP.isTypeOnly && SP().isExternalModuleReference(PP.moduleReference) && PP.moduleReference.expression && SP().isStringLiteral(PP.moduleReference.expression) ? PP.moduleReference.expression.text : SP().isCallExpression(PP) && SP().isIdentifier(PP.expression) && "require" === PP.expression.text && 1 === PP.arguments.length && SP().isStringLiteral(PP.arguments[0]) ? PP.arguments[0].text : void 0
    }

    function lP(PP, JP, RP) {
      if (!JP.startsWith("./") && !JP.startsWith("../")) return;
      const fP = ((PP.includes("/") ? PP.slice(0, PP.lastIndexOf("/") + 1) : "") + JP).split("/"),
        sP = [];
      for (const AP of fP)
        if ("" !== AP && "." !== AP)
          if (".." !== AP) sP.push(AP);
          else {
            if (0 === sP.length) return;
            sP.pop()
          } const SP = sP.join("/");
      for (const GP of [SP, `${SP}.ts`, `${SP}.js`])
        if (GP in RP && !(0, AP.m)(GP)) return GP
    }

    function wP(PP) {
      const JP = new Set,
        RP = (0, fP.b)(PP);
      if (!RP) return [];
      const AP = [RP],
        sP = new Set;
      for (; AP.length > 0;) {
        const RP = AP.pop();
        if (!RP || sP.has(RP)) continue;
        sP.add(RP);
        const wP = SP().createSourceFile(RP, PP[RP], SP().ScriptTarget.Latest, !1),
          IP = wP => {
            const gP = GP(wP),
              jP = gP ? (0, fP.q)(gP) : null;
            if (jP) JP.add(jP);
            else if (gP) {
              const JP = lP(RP, gP, PP);
              JP && !sP.has(JP) && AP.push(JP)
            }
            SP().forEachChild(wP, IP)
          };
        IP(wP)
      }
      return [...JP].sort()
    }
  },
  57336: PP => {
    function JP(PP) {
      var JP = new Error("Cannot find module '" + PP + "'");
      throw JP.code = "MODULE_NOT_FOUND", JP
    }
    JP.keys = () => [], JP.resolve = JP, JP.id = 57336, PP.exports = JP
  },
  57332: () => {},
  57320: () => {},
  57341: () => {},
  57328: () => {},
  57325: () => {},
  57316: () => {},
  57334: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);