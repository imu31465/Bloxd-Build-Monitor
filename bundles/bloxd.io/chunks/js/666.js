export const id = 666;
export const ids = [666];
export const modules = {
  57759: (NN, nN, eN) => {
    eN.d(nN, {
      collectImportedWorldCodePluginNames: () => FN
    });
    var tN = eN(3996),
      ON = eN(41011),
      VN = eN(57509),
      uN = eN.n(VN);

    function KN(NN) {
      return uN().isImportDeclaration(NN) && uN().isStringLiteral(NN.moduleSpecifier) && function(NN) {
        const nN = NN.importClause;
        if (!nN) return !0;
        if (nN.isTypeOnly) return !1;
        const eN = nN.namedBindings;
        return !(eN && !uN().isNamespaceImport(eN)) || !!nN.name || eN.elements.some((NN => !NN.isTypeOnly))
      }(NN) || uN().isExportDeclaration(NN) && NN.moduleSpecifier && uN().isStringLiteral(NN.moduleSpecifier) && function(NN) {
        return !NN.isTypeOnly && (!NN.exportClause || !uN().isNamedExports(NN.exportClause) || 0 === NN.exportClause.elements.length || NN.exportClause.elements.some((NN => !NN.isTypeOnly)))
      }(NN) ? NN.moduleSpecifier.text : uN().isImportEqualsDeclaration(NN) && !NN.isTypeOnly && uN().isExternalModuleReference(NN.moduleReference) && NN.moduleReference.expression && uN().isStringLiteral(NN.moduleReference.expression) ? NN.moduleReference.expression.text : uN().isCallExpression(NN) && uN().isIdentifier(NN.expression) && "require" === NN.expression.text && 1 === NN.arguments.length && uN().isStringLiteral(NN.arguments[0]) ? NN.arguments[0].text : void 0
    }

    function HN(NN, nN, eN) {
      if (!nN.startsWith("./") && !nN.startsWith("../")) return;
      const ON = ((NN.includes("/") ? NN.slice(0, NN.lastIndexOf("/") + 1) : "") + nN).split("/"),
        VN = [];
      for (const tN of ON)
        if ("" !== tN && "." !== tN)
          if (".." !== tN) VN.push(tN);
          else {
            if (0 === VN.length) return;
            VN.pop()
          } const uN = VN.join("/");
      for (const KN of [uN, `${uN}.ts`, `${uN}.js`])
        if (KN in eN && !(0, tN.p)(KN)) return KN
    }

    function FN(NN) {
      const nN = new Set,
        eN = (0, ON.c)(NN);
      if (!eN) return [];
      const tN = [eN],
        VN = new Set;
      for (; tN.length > 0;) {
        const eN = tN.pop();
        if (!eN || VN.has(eN)) continue;
        VN.add(eN);
        const FN = uN().createSourceFile(eN, NN[eN], uN().ScriptTarget.Latest, !1),
          fN = FN => {
            const rN = KN(FN),
              dN = rN ? (0, ON.o)(rN) : null;
            if (dN) nN.add(dN);
            else if (rN) {
              const nN = HN(eN, rN, NN);
              nN && !VN.has(nN) && tN.push(nN)
            }
            uN().forEachChild(FN, fN)
          };
        fN(FN)
      }
      return [...nN].sort()
    }
  },
  57548: NN => {
    function nN(NN) {
      var nN = new Error("Cannot find module '" + NN + "'");
      throw nN.code = "MODULE_NOT_FOUND", nN
    }
    nN.keys = () => [], nN.resolve = nN, nN.id = 57548, NN.exports = nN
  },
  57534: () => {},
  57522: () => {},
  57557: () => {},
  57529: () => {},
  57525: () => {},
  57516: () => {},
  57541: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);