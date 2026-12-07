export const id = 66;
export const ids = [66];
export const modules = {
  42339: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SkyblockEntityFacing: () => rb,
      needsSkyblockEntityFacing: () => Sb
    });
    var Yb = Qb(740),
      Vb = Qb(3524),
      Hb = Qb(42343);

    function Sb(bb, Lb) {
      if (bb.metaInfo === Yb.e || "Iron Guardian" === bb.type || "Gold Guardian" === bb.type) return !0;
      if ("Pig" === bb.type) return "sitting" === bb.pose;
      if ("Person" !== bb.meshKind || void 0 === bb.meshOpts) return !1;
      let Qb = null === Lb || void 0 === Lb ? void 0 : Lb.get(bb.meshOpts);
      if (void 0 === Qb) {
        var Hb, Sb;
        const Yb = (0, Vb.i)(bb);
        Qb = !1, "pig_napoleon" === (null === Yb || void 0 === Yb || null === (Hb = Yb.opts.textures) || void 0 === Hb ? void 0 : Hb.head) ? Qb = !0 : "npc_pig_head" === (null === Yb || void 0 === Yb || null === (Sb = Yb.opts.textures) || void 0 === Sb ? void 0 : Sb.head) && (Qb = "sitting" === Yb.opts.pose || "sitting"), Lb && (Lb.size >= 256 && Lb.clear(), Lb.set(bb.meshOpts, Qb))
      }
      return "sitting" === Qb ? "sitting" === bb.pose : Qb
    }(0, Hb.f)("skyblock", ((bb, Lb) => {
      Lb.setFacingTolerance(Sb(bb) ? 0 : null)
    }));
    class rb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = bb, this.alsoVisit = Lb, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = bb => {
          var Lb;
          const Qb = this.api.getEntityInfo(bb);
          Qb && (Sb(Qb, this.meshFacingCache) && (this.api.setFacingTolerance(bb, 0), this.nextFacing.add(bb)), null === (Lb = this.alsoVisit) || void 0 === Lb || Lb.call(this, bb, Qb))
        }
      }
      pF() {
        const {
          api: bb
        } = this, Lb = this.nextFacing;
        bb.forEachEntity(this.visit);
        for (const Qb of this.facing) Lb.has(Qb) || bb.setFacingTolerance(Qb, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Lb
      }
      dispose() {
        for (const bb of this.facing) this.api.setFacingTolerance(bb, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);