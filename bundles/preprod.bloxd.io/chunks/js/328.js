export const id = 328;
export const ids = [328];
export const modules = {
  53611: (rr, Wr, or) => {
    or.d(Wr, {
      collectImportedWorldCodePluginNames: () => gr
    });
    var mr = or(3945),
      xr = or(40667),
      Vr = or(53320),
      Zr = or.n(Vr);

    function dr(rr) {
      return Zr().isImportDeclaration(rr) && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
        const Wr = rr.importClause;
        if (!Wr) return !0;
        if (Wr.isTypeOnly) return !1;
        const or = Wr.namedBindings;
        return !(or && !Zr().isNamespaceImport(or)) || !!Wr.name || or.elements.some((rr => !rr.isTypeOnly))
      }(rr) || Zr().isExportDeclaration(rr) && rr.moduleSpecifier && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
        return !rr.isTypeOnly && (!rr.exportClause || !Zr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
      }(rr) ? rr.moduleSpecifier.text : Zr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Zr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Zr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Zr().isCallExpression(rr) && Zr().isIdentifier(rr.expression) && "require" === rr.expression.text && 1 === rr.arguments.length && Zr().isStringLiteral(rr.arguments[0]) ? rr.arguments[0].text : void 0
    }

    function Rr(rr, Wr, or) {
      if (!Wr.startsWith("./") && !Wr.startsWith("../")) return;
      const xr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Wr).split("/"),
        Vr = [];
      for (const mr of xr)
        if ("" !== mr && "." !== mr)
          if (".." !== mr) Vr.push(mr);
          else {
            if (0 === Vr.length) return;
            Vr.pop()
          } const Zr = Vr.join("/");
      for (const dr of [Zr, `${Zr}.ts`, `${Zr}.js`])
        if (dr in or && !(0, mr.m)(dr)) return dr
    }

    function gr(rr) {
      const Wr = new Set,
        or = (0, xr.c)(rr);
      if (!or) return [];
      const mr = [or],
        Vr = new Set;
      for (; mr.length > 0;) {
        const or = mr.pop();
        if (!or || Vr.has(or)) continue;
        Vr.add(or);
        const gr = Zr().createSourceFile(or, rr[or], Zr().ScriptTarget.Latest, !1),
          Xr = gr => {
            const nr = dr(gr),
              Sr = nr ? (0, xr.u)(nr) : null;
            if (Sr) Wr.add(Sr);
            else if (nr) {
              const Wr = Rr(or, nr, rr);
              Wr && !Vr.has(Wr) && mr.push(Wr)
            }
            Zr().forEachChild(gr, Xr)
          };
        Xr(gr)
      }
      return [...Wr].sort()
    }
  },
  53363: rr => {
    function Wr(rr) {
      var Wr = new Error("Cannot find module '" + rr + "'");
      throw Wr.code = "MODULE_NOT_FOUND", Wr
    }
    Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53363, rr.exports = Wr
  },
  53351: () => {},
  53336: () => {},
  53366: () => {},
  53348: () => {},
  53343: () => {},
  53328: () => {},
  53355: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);