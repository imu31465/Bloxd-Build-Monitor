export const id = 66;
export const ids = [66];
export const modules = {
  41984: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SkyblockEntityFacing: () => Xs,
      needsSkyblockEntityFacing: () => Ys
    });
    var fs = xs(735),
      Bs = xs(3409),
      Gs = xs(41991);

    function Ys(ss, ds) {
      if (ss.metaInfo === fs.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let xs = null === ds || void 0 === ds ? void 0 : ds.get(ss.meshOpts);
      if (void 0 === xs) {
        var Gs, Ys;
        const fs = (0, Bs.g)(ss);
        xs = !1, "pig_napoleon" === (null === fs || void 0 === fs || null === (Gs = fs.opts.textures) || void 0 === Gs ? void 0 : Gs.head) ? xs = !0 : "npc_pig_head" === (null === fs || void 0 === fs || null === (Ys = fs.opts.textures) || void 0 === Ys ? void 0 : Ys.head) && (xs = "sitting" === fs.opts.pose || "sitting"), ds && (ds.size >= 256 && ds.clear(), ds.set(ss.meshOpts, xs))
      }
      return "sitting" === xs ? "sitting" === ss.pose : xs
    }(0, Gs.e)("skyblock", ((ss, ds) => {
      ds.setFacingTolerance(Ys(ss) ? 0 : null)
    }));
    class Xs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = ds, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var ds;
          const xs = this.api.getEntityInfo(ss);
          xs && (Ys(xs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (ds = this.alsoVisit) || void 0 === ds || ds.call(this, ss, xs))
        }
      }
      zE() {
        const {
          api: ss
        } = this, ds = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const xs of this.facing) ds.has(xs) || ss.setFacingTolerance(xs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ds
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);