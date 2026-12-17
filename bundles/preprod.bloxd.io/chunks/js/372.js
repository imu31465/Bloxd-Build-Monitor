export const id = 372;
export const ids = [372];
export const modules = {
  55880: (OO, DO, MO) => {
    MO.d(DO, {
      collectImportedWorldCodePluginNames: () => aO
    });
    var TO = MO(4232),
      SO = MO(42254),
      HO = MO(55583),
      IO = MO.n(HO);

    function uO(OO) {
      return IO().isImportDeclaration(OO) && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
        const DO = OO.importClause;
        if (!DO) return !0;
        if (DO.isTypeOnly) return !1;
        const MO = DO.namedBindings;
        return !(MO && !IO().isNamespaceImport(MO)) || !!DO.name || MO.elements.some((OO => !OO.isTypeOnly))
      }(OO) || IO().isExportDeclaration(OO) && OO.moduleSpecifier && IO().isStringLiteral(OO.moduleSpecifier) && function(OO) {
        return !OO.isTypeOnly && (!OO.exportClause || !IO().isNamedExports(OO.exportClause) || 0 === OO.exportClause.elements.length || OO.exportClause.elements.some((OO => !OO.isTypeOnly)))
      }(OO) ? OO.moduleSpecifier.text : IO().isImportEqualsDeclaration(OO) && !OO.isTypeOnly && IO().isExternalModuleReference(OO.moduleReference) && OO.moduleReference.expression && IO().isStringLiteral(OO.moduleReference.expression) ? OO.moduleReference.expression.text : IO().isCallExpression(OO) && IO().isIdentifier(OO.expression) && "require" === OO.expression.text && 1 === OO.arguments.length && IO().isStringLiteral(OO.arguments[0]) ? OO.arguments[0].text : void 0
    }

    function kO(OO, DO, MO) {
      if (!DO.startsWith("./") && !DO.startsWith("../")) return;
      const SO = ((OO.includes("/") ? OO.slice(0, OO.lastIndexOf("/") + 1) : "") + DO).split("/"),
        HO = [];
      for (const TO of SO)
        if ("" !== TO && "." !== TO)
          if (".." !== TO) HO.push(TO);
          else {
            if (0 === HO.length) return;
            HO.pop()
          } const IO = HO.join("/");
      for (const uO of [IO, `${IO}.ts`, `${IO}.js`])
        if (uO in MO && !(0, TO.n)(uO)) return uO
    }

    function aO(OO) {
      const DO = new Set,
        MO = (0, SO.d)(OO);
      if (!MO) return [];
      const TO = [MO],
        HO = new Set;
      for (; TO.length > 0;) {
        const MO = TO.pop();
        if (!MO || HO.has(MO)) continue;
        HO.add(MO);
        const aO = IO().createSourceFile(MO, OO[MO], IO().ScriptTarget.Latest, !1),
          QO = aO => {
            const LO = uO(aO),
              gO = LO ? (0, SO.r)(LO) : null;
            if (gO) DO.add(gO);
            else if (LO) {
              const DO = kO(MO, LO, OO);
              DO && !HO.has(DO) && TO.push(DO)
            }
            IO().forEachChild(aO, QO)
          };
        QO(aO)
      }
      return [...DO].sort()
    }
  },
  55618: OO => {
    function DO(OO) {
      var DO = new Error("Cannot find module '" + OO + "'");
      throw DO.code = "MODULE_NOT_FOUND", DO
    }
    DO.keys = () => [], DO.resolve = DO, DO.id = 55618, OO.exports = DO
  },
  55609: () => {},
  55597: () => {},
  55620: () => {},
  55603: () => {},
  55600: () => {},
  55590: () => {},
  55615: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);