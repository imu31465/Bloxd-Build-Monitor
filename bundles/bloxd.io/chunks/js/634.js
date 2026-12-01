export const id = 634;
export const ids = [634];
export const modules = {
  54795: (rr, Lr, tr) => {
    tr.d(Lr, {
      collectImportedWorldCodePluginNames: () => Sr
    });
    var pr = tr(3641),
      sr = tr(39009),
      Kr = tr(54704),
      Cr = tr.n(Kr);

    function br(rr) {
      return Cr().isImportDeclaration(rr) && Cr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
        const Lr = rr.importClause;
        if (!Lr) return !0;
        if (Lr.isTypeOnly) return !1;
        const tr = Lr.namedBindings;
        return !(tr && !Cr().isNamespaceImport(tr)) || !!Lr.name || tr.elements.some((rr => !rr.isTypeOnly))
      }(rr) || Cr().isExportDeclaration(rr) && rr.moduleSpecifier && Cr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
        return !rr.isTypeOnly && (!rr.exportClause || !Cr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
      }(rr) ? rr.moduleSpecifier.text : Cr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Cr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Cr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Cr().isCallExpression(rr) && Cr().isIdentifier(rr.expression) && "require" === rr.expression.text && 1 === rr.arguments.length && Cr().isStringLiteral(rr.arguments[0]) ? rr.arguments[0].text : void 0
    }

    function kr(rr, Lr, tr) {
      if (!Lr.startsWith("./") && !Lr.startsWith("../")) return;
      const sr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Lr).split("/"),
        Kr = [];
      for (const pr of sr)
        if ("" !== pr && "." !== pr)
          if (".." !== pr) Kr.push(pr);
          else {
            if (0 === Kr.length) return;
            Kr.pop()
          } const Cr = Kr.join("/");
      for (const br of [Cr, `${Cr}.ts`, `${Cr}.js`])
        if (br in tr && !(0, pr.q)(br)) return br
    }

    function Sr(rr) {
      const Lr = new Set,
        tr = (0, sr.b)(rr);
      if (!tr) return [];
      const pr = [tr],
        Kr = new Set;
      for (; pr.length > 0;) {
        const tr = pr.pop();
        if (!tr || Kr.has(tr)) continue;
        Kr.add(tr);
        const Sr = Cr().createSourceFile(tr, rr[tr], Cr().ScriptTarget.Latest, !1),
          Rr = Sr => {
            const Nr = br(Sr),
              yr = Nr ? (0, sr.t)(Nr) : null;
            if (yr) Lr.add(yr);
            else if (Nr) {
              const Lr = kr(tr, Nr, rr);
              Lr && !Kr.has(Lr) && pr.push(Lr)
            }
            Cr().forEachChild(Sr, Rr)
          };
        Rr(Sr)
      }
      return [...Lr].sort()
    }
  },
  54746: rr => {
    function Lr(rr) {
      var Lr = new Error("Cannot find module '" + rr + "'");
      throw Lr.code = "MODULE_NOT_FOUND", Lr
    }
    Lr.keys = () => [], Lr.resolve = Lr, Lr.id = 54746, rr.exports = Lr
  },
  54736: () => {},
  54713: () => {},
  54754: () => {},
  54728: () => {},
  54721: () => {},
  54708: () => {},
  54741: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);