export const id = 67;
export const ids = [67];
export const modules = {
  65323: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      SkyblockEntityFacing: () => Dp,
      needsSkyblockEntityFacing: () => Op
    });
    var Zp = gp(773),
      Tp = gp(3944),
      zp = gp(54225);

    function Op(pp, op) {
      if (pp.metaInfo === Zp.e || "Iron Guardian" === pp.type || "Gold Guardian" === pp.type) return !0;
      if ("Pig" === pp.type) return "sitting" === pp.pose;
      if ("Person" !== pp.meshKind || void 0 === pp.meshOpts) return !1;
      let gp = null === op || void 0 === op ? void 0 : op.get(pp.meshOpts);
      if (void 0 === gp) {
        var zp, Op;
        const Zp = (0, Tp.i)(pp);
        gp = !1, "pig_napoleon" === (null === Zp || void 0 === Zp || null === (zp = Zp.opts.textures) || void 0 === zp ? void 0 : zp.head) ? gp = !0 : "npc_pig_head" === (null === Zp || void 0 === Zp || null === (Op = Zp.opts.textures) || void 0 === Op ? void 0 : Op.head) && (gp = "sitting" === Zp.opts.pose || "sitting"), op && (op.size >= 256 && op.clear(), op.set(pp.meshOpts, gp))
      }
      return "sitting" === gp ? "sitting" === pp.pose : gp
    }(0, zp.e)("skyblock", ((pp, op) => {
      op.setFacingTolerance(Op(pp) ? 0 : null)
    }));
    class Dp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = pp, this.alsoVisit = op, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = pp => {
          var op;
          const gp = this.api.getEntityInfo(pp);
          gp && (Op(gp, this.meshFacingCache) && (this.api.setFacingTolerance(pp, 0), this.nextFacing.add(pp)), null === (op = this.alsoVisit) || void 0 === op || op.call(this, pp, gp))
        }
      }
      Ll() {
        const {
          api: pp
        } = this, op = this.nextFacing;
        pp.forEachEntity(this.visit);
        for (const gp of this.facing) op.has(gp) || pp.setFacingTolerance(gp, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = op
      }
      dispose() {
        for (const pp of this.facing) this.api.setFacingTolerance(pp, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);