export const id = 660;
export const ids = [660];
export const modules = {
  57131: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      collectImportedWorldCodePluginNames: () => mb
    });
    var Yb = Qb(3808),
      Vb = Qb(40364),
      Hb = Qb(56862),
      Sb = Qb.n(Hb);

    function rb(bb) {
      return Sb().isImportDeclaration(bb) && Sb().isStringLiteral(bb.moduleSpecifier) && function(bb) {
        const Lb = bb.importClause;
        if (!Lb) return !0;
        if (Lb.isTypeOnly) return !1;
        const Qb = Lb.namedBindings;
        return !(Qb && !Sb().isNamespaceImport(Qb)) || !!Lb.name || Qb.elements.some((bb => !bb.isTypeOnly))
      }(bb) || Sb().isExportDeclaration(bb) && bb.moduleSpecifier && Sb().isStringLiteral(bb.moduleSpecifier) && function(bb) {
        return !bb.isTypeOnly && (!bb.exportClause || !Sb().isNamedExports(bb.exportClause) || 0 === bb.exportClause.elements.length || bb.exportClause.elements.some((bb => !bb.isTypeOnly)))
      }(bb) ? bb.moduleSpecifier.text : Sb().isImportEqualsDeclaration(bb) && !bb.isTypeOnly && Sb().isExternalModuleReference(bb.moduleReference) && bb.moduleReference.expression && Sb().isStringLiteral(bb.moduleReference.expression) ? bb.moduleReference.expression.text : Sb().isCallExpression(bb) && Sb().isIdentifier(bb.expression) && "require" === bb.expression.text && 1 === bb.arguments.length && Sb().isStringLiteral(bb.arguments[0]) ? bb.arguments[0].text : void 0
    }

    function fb(bb, Lb, Qb) {
      if (!Lb.startsWith("./") && !Lb.startsWith("../")) return;
      const Vb = ((bb.includes("/") ? bb.slice(0, bb.lastIndexOf("/") + 1) : "") + Lb).split("/"),
        Hb = [];
      for (const Yb of Vb)
        if ("" !== Yb && "." !== Yb)
          if (".." !== Yb) Hb.push(Yb);
          else {
            if (0 === Hb.length) return;
            Hb.pop()
          } const Sb = Hb.join("/");
      for (const rb of [Sb, `${Sb}.ts`, `${Sb}.js`])
        if (rb in Qb && !(0, Yb.k)(rb)) return rb
    }

    function mb(bb) {
      const Lb = new Set,
        Qb = (0, Vb.d)(bb);
      if (!Qb) return [];
      const Yb = [Qb],
        Hb = new Set;
      for (; Yb.length > 0;) {
        const Qb = Yb.pop();
        if (!Qb || Hb.has(Qb)) continue;
        Hb.add(Qb);
        const mb = Sb().createSourceFile(Qb, bb[Qb], Sb().ScriptTarget.Latest, !1),
          Ab = mb => {
            const Fb = rb(mb),
              wb = Fb ? (0, Vb.n)(Fb) : null;
            if (wb) Lb.add(wb);
            else if (Fb) {
              const Lb = fb(Qb, Fb, bb);
              Lb && !Hb.has(Lb) && Yb.push(Lb)
            }
            Sb().forEachChild(mb, Ab)
          };
        Ab(mb)
      }
      return [...Lb].sort()
    }
  },
  56905: bb => {
    function Lb(bb) {
      var Lb = new Error("Cannot find module '" + bb + "'");
      throw Lb.code = "MODULE_NOT_FOUND", Lb
    }
    Lb.keys = () => [], Lb.resolve = Lb, Lb.id = 56905, bb.exports = Lb
  },
  56893: () => {},
  56876: () => {},
  56914: () => {},
  56887: () => {},
  56880: () => {},
  56869: () => {},
  56899: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);