export const id = 633;
export const ids = [633];
export const modules = {
  54907: (FF, jF, pF) => {
    pF.d(jF, {
      collectImportedWorldCodePluginNames: () => zF
    });
    var HF = pF(3546),
      oF = pF(39161),
      vF = pF(54815),
      WF = pF.n(vF);

    function tF(FF) {
      return WF().isImportDeclaration(FF) && WF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        const jF = FF.importClause;
        if (!jF) return !0;
        if (jF.isTypeOnly) return !1;
        const pF = jF.namedBindings;
        return !(pF && !WF().isNamespaceImport(pF)) || !!jF.name || pF.elements.some((FF => !FF.isTypeOnly))
      }(FF) || WF().isExportDeclaration(FF) && FF.moduleSpecifier && WF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
        return !FF.isTypeOnly && (!FF.exportClause || !WF().isNamedExports(FF.exportClause) || 0 === FF.exportClause.elements.length || FF.exportClause.elements.some((FF => !FF.isTypeOnly)))
      }(FF) ? FF.moduleSpecifier.text : WF().isImportEqualsDeclaration(FF) && !FF.isTypeOnly && WF().isExternalModuleReference(FF.moduleReference) && FF.moduleReference.expression && WF().isStringLiteral(FF.moduleReference.expression) ? FF.moduleReference.expression.text : WF().isCallExpression(FF) && WF().isIdentifier(FF.expression) && "require" === FF.expression.text && 1 === FF.arguments.length && WF().isStringLiteral(FF.arguments[0]) ? FF.arguments[0].text : void 0
    }

    function KF(FF, jF, pF) {
      if (!jF.startsWith("./") && !jF.startsWith("../")) return;
      const oF = ((FF.includes("/") ? FF.slice(0, FF.lastIndexOf("/") + 1) : "") + jF).split("/"),
        vF = [];
      for (const HF of oF)
        if ("" !== HF && "." !== HF)
          if (".." !== HF) vF.push(HF);
          else {
            if (0 === vF.length) return;
            vF.pop()
          } const WF = vF.join("/");
      for (const tF of [WF, `${WF}.ts`, `${WF}.js`])
        if (tF in pF && !(0, HF.p)(tF)) return tF
    }

    function zF(FF) {
      const jF = new Set,
        pF = (0, oF.b)(FF);
      if (!pF) return [];
      const HF = [pF],
        vF = new Set;
      for (; HF.length > 0;) {
        const pF = HF.pop();
        if (!pF || vF.has(pF)) continue;
        vF.add(pF);
        const zF = WF().createSourceFile(pF, FF[pF], WF().ScriptTarget.Latest, !1),
          CF = zF => {
            const qF = tF(zF),
              gF = qF ? (0, oF.r)(qF) : null;
            if (gF) jF.add(gF);
            else if (qF) {
              const jF = KF(pF, qF, FF);
              jF && !vF.has(jF) && HF.push(jF)
            }
            WF().forEachChild(zF, CF)
          };
        CF(zF)
      }
      return [...jF].sort()
    }
  },
  54849: FF => {
    function jF(FF) {
      var jF = new Error("Cannot find module '" + FF + "'");
      throw jF.code = "MODULE_NOT_FOUND", jF
    }
    jF.keys = () => [], jF.resolve = jF, jF.id = 54849, FF.exports = jF
  },
  54840: () => {},
  54827: () => {},
  54851: () => {},
  54831: () => {},
  54829: () => {},
  54821: () => {},
  54842: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);