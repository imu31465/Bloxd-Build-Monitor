export const id = 66;
export const ids = [66];
export const modules = {
  42935: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SkyblockEntityFacing: () => Ut,
      needsSkyblockEntityFacing: () => bt
    });
    var Lt = ht(716),
      Rt = ht(3658),
      At = ht(42943);

    function bt(tt, pt) {
      if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let ht = null === pt || void 0 === pt ? void 0 : pt.get(tt.meshOpts);
      if (void 0 === ht) {
        var At, bt;
        const Lt = (0, Rt.l)(tt);
        ht = !1, "pig_napoleon" === (null === Lt || void 0 === Lt || null === (At = Lt.opts.textures) || void 0 === At ? void 0 : At.head) ? ht = !0 : "npc_pig_head" === (null === Lt || void 0 === Lt || null === (bt = Lt.opts.textures) || void 0 === bt ? void 0 : bt.head) && (ht = "sitting" === Lt.opts.pose || "sitting"), pt && (pt.size >= 256 && pt.clear(), pt.set(tt.meshOpts, ht))
      }
      return "sitting" === ht ? "sitting" === tt.pose : ht
    }(0, At.e)("skyblock", ((tt, pt) => {
      pt.setFacingTolerance(bt(tt) ? 0 : null)
    }));
    class Ut {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = pt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var pt;
          const ht = this.api.getEntityInfo(tt);
          ht && (bt(ht, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (pt = this.alsoVisit) || void 0 === pt || pt.call(this, tt, ht))
        }
      }
      Pm() {
        const {
          api: tt
        } = this, pt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const ht of this.facing) pt.has(ht) || tt.setFacingTolerance(ht, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = pt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);