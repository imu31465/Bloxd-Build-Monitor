export const id = 375;
export const ids = [375];
export const modules = {
  55785: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      collectImportedWorldCodePluginNames: () => Lw
    });
    var Fw = Uw(4323),
      Dw = Uw(42167),
      uw = Uw(55495),
      jw = Uw.n(uw);

    function pw(ww) {
      return jw().isImportDeclaration(ww) && jw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
        const Pw = ww.importClause;
        if (!Pw) return !0;
        if (Pw.isTypeOnly) return !1;
        const Uw = Pw.namedBindings;
        return !(Uw && !jw().isNamespaceImport(Uw)) || !!Pw.name || Uw.elements.some((ww => !ww.isTypeOnly))
      }(ww) || jw().isExportDeclaration(ww) && ww.moduleSpecifier && jw().isStringLiteral(ww.moduleSpecifier) && function(ww) {
        return !ww.isTypeOnly && (!ww.exportClause || !jw().isNamedExports(ww.exportClause) || 0 === ww.exportClause.elements.length || ww.exportClause.elements.some((ww => !ww.isTypeOnly)))
      }(ww) ? ww.moduleSpecifier.text : jw().isImportEqualsDeclaration(ww) && !ww.isTypeOnly && jw().isExternalModuleReference(ww.moduleReference) && ww.moduleReference.expression && jw().isStringLiteral(ww.moduleReference.expression) ? ww.moduleReference.expression.text : jw().isCallExpression(ww) && jw().isIdentifier(ww.expression) && "require" === ww.expression.text && 1 === ww.arguments.length && jw().isStringLiteral(ww.arguments[0]) ? ww.arguments[0].text : void 0
    }

    function ow(ww, Pw, Uw) {
      if (!Pw.startsWith("./") && !Pw.startsWith("../")) return;
      const Dw = ((ww.includes("/") ? ww.slice(0, ww.lastIndexOf("/") + 1) : "") + Pw).split("/"),
        uw = [];
      for (const Fw of Dw)
        if ("" !== Fw && "." !== Fw)
          if (".." !== Fw) uw.push(Fw);
          else {
            if (0 === uw.length) return;
            uw.pop()
          } const jw = uw.join("/");
      for (const pw of [jw, `${jw}.ts`, `${jw}.js`])
        if (pw in Uw && !(0, Fw.k)(pw)) return pw
    }

    function Lw(ww) {
      const Pw = new Set,
        Uw = (0, Dw.e)(ww);
      if (!Uw) return [];
      const Fw = [Uw],
        uw = new Set;
      for (; Fw.length > 0;) {
        const Uw = Fw.pop();
        if (!Uw || uw.has(Uw)) continue;
        uw.add(Uw);
        const Lw = jw().createSourceFile(Uw, ww[Uw], jw().ScriptTarget.Latest, !1),
          Kw = Lw => {
            const tw = pw(Lw),
              ew = tw ? (0, Dw.s)(tw) : null;
            if (ew) Pw.add(ew);
            else if (tw) {
              const Pw = ow(Uw, tw, ww);
              Pw && !uw.has(Pw) && Fw.push(Pw)
            }
            jw().forEachChild(Lw, Kw)
          };
        Kw(Lw)
      }
      return [...Pw].sort()
    }
  },
  55541: ww => {
    function Pw(ww) {
      var Pw = new Error("Cannot find module '" + ww + "'");
      throw Pw.code = "MODULE_NOT_FOUND", Pw
    }
    Pw.keys = () => [], Pw.resolve = Pw, Pw.id = 55541, ww.exports = Pw
  },
  55528: () => {},
  55508: () => {},
  55548: () => {},
  55521: () => {},
  55516: () => {},
  55502: () => {},
  55536: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);