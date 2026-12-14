export const id = 356;
export const ids = [356];
export const modules = {
  54972: (pp, op, gp) => {
    gp.d(op, {
      collectImportedWorldCodePluginNames: () => Bp
    });
    var Zp = gp(4234),
      Tp = gp(41674),
      zp = gp(54693),
      Op = gp.n(zp);

    function Dp(pp) {
      return Op().isImportDeclaration(pp) && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
        const op = pp.importClause;
        if (!op) return !0;
        if (op.isTypeOnly) return !1;
        const gp = op.namedBindings;
        return !(gp && !Op().isNamespaceImport(gp)) || !!op.name || gp.elements.some((pp => !pp.isTypeOnly))
      }(pp) || Op().isExportDeclaration(pp) && pp.moduleSpecifier && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
        return !pp.isTypeOnly && (!pp.exportClause || !Op().isNamedExports(pp.exportClause) || 0 === pp.exportClause.elements.length || pp.exportClause.elements.some((pp => !pp.isTypeOnly)))
      }(pp) ? pp.moduleSpecifier.text : Op().isImportEqualsDeclaration(pp) && !pp.isTypeOnly && Op().isExternalModuleReference(pp.moduleReference) && pp.moduleReference.expression && Op().isStringLiteral(pp.moduleReference.expression) ? pp.moduleReference.expression.text : Op().isCallExpression(pp) && Op().isIdentifier(pp.expression) && "require" === pp.expression.text && 1 === pp.arguments.length && Op().isStringLiteral(pp.arguments[0]) ? pp.arguments[0].text : void 0
    }

    function ap(pp, op, gp) {
      if (!op.startsWith("./") && !op.startsWith("../")) return;
      const Tp = ((pp.includes("/") ? pp.slice(0, pp.lastIndexOf("/") + 1) : "") + op).split("/"),
        zp = [];
      for (const Zp of Tp)
        if ("" !== Zp && "." !== Zp)
          if (".." !== Zp) zp.push(Zp);
          else {
            if (0 === zp.length) return;
            zp.pop()
          } const Op = zp.join("/");
      for (const Dp of [Op, `${Op}.ts`, `${Op}.js`])
        if (Dp in gp && !(0, Zp.k)(Dp)) return Dp
    }

    function Bp(pp) {
      const op = new Set,
        gp = (0, Tp.b)(pp);
      if (!gp) return [];
      const Zp = [gp],
        zp = new Set;
      for (; Zp.length > 0;) {
        const gp = Zp.pop();
        if (!gp || zp.has(gp)) continue;
        zp.add(gp);
        const Bp = Op().createSourceFile(gp, pp[gp], Op().ScriptTarget.Latest, !1),
          Ip = Bp => {
            const lp = Dp(Bp),
              bp = lp ? (0, Tp.p)(lp) : null;
            if (bp) op.add(bp);
            else if (lp) {
              const op = ap(gp, lp, pp);
              op && !zp.has(op) && Zp.push(op)
            }
            Op().forEachChild(Bp, Ip)
          };
        Ip(Bp)
      }
      return [...op].sort()
    }
  },
  54737: pp => {
    function op(pp) {
      var op = new Error("Cannot find module '" + pp + "'");
      throw op.code = "MODULE_NOT_FOUND", op
    }
    op.keys = () => [], op.resolve = op, op.id = 54737, pp.exports = op
  },
  54723: () => {},
  54708: () => {},
  54746: () => {},
  54715: () => {},
  54711: () => {},
  54699: () => {},
  54730: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);