export const id = 66;
export const ids = [66];
export const modules = {
  41765: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SkyblockEntityFacing: () => gs,
      needsSkyblockEntityFacing: () => bs
    });
    var Ps = qs(763),
      as = qs(3373),
      Ys = qs(41770);

    function bs(ss, Ms) {
      if (ss.metaInfo === Ps.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let qs = null === Ms || void 0 === Ms ? void 0 : Ms.get(ss.meshOpts);
      if (void 0 === qs) {
        var Ys, bs;
        const Ps = (0, as.e)(ss);
        qs = !1, "pig_napoleon" === (null === Ps || void 0 === Ps || null === (Ys = Ps.opts.textures) || void 0 === Ys ? void 0 : Ys.head) ? qs = !0 : "npc_pig_head" === (null === Ps || void 0 === Ps || null === (bs = Ps.opts.textures) || void 0 === bs ? void 0 : bs.head) && (qs = "sitting" === Ps.opts.pose || "sitting"), Ms && (Ms.size >= 256 && Ms.clear(), Ms.set(ss.meshOpts, qs))
      }
      return "sitting" === qs ? "sitting" === ss.pose : qs
    }(0, Ys.h)("skyblock", ((ss, Ms) => {
      Ms.setFacingTolerance(bs(ss) ? 0 : null)
    }));
    class gs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Ms, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Ms;
          const qs = this.api.getEntityInfo(ss);
          qs && (bs(qs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Ms = this.alsoVisit) || void 0 === Ms || Ms.call(this, ss, qs))
        }
      }
      iX() {
        const {
          api: ss
        } = this, Ms = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const qs of this.facing) Ms.has(qs) || ss.setFacingTolerance(qs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Ms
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