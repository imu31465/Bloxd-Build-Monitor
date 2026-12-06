export const id = 66;
export const ids = [66];
export const modules = {
  41845: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      SkyblockEntityFacing: () => Os,
      needsSkyblockEntityFacing: () => Ps
    });
    var ks = ts(702),
      os = ts(3402),
      Es = ts(41850);

    function Ps(ss, Cs) {
      if (ss.metaInfo === ks.e || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let ts = null === Cs || void 0 === Cs ? void 0 : Cs.get(ss.meshOpts);
      if (void 0 === ts) {
        var Es, Ps;
        const ks = (0, os.i)(ss);
        ts = !1, "pig_napoleon" === (null === ks || void 0 === ks || null === (Es = ks.opts.textures) || void 0 === Es ? void 0 : Es.head) ? ts = !0 : "npc_pig_head" === (null === ks || void 0 === ks || null === (Ps = ks.opts.textures) || void 0 === Ps ? void 0 : Ps.head) && (ts = "sitting" === ks.opts.pose || "sitting"), Cs && (Cs.size >= 256 && Cs.clear(), Cs.set(ss.meshOpts, ts))
      }
      return "sitting" === ts ? "sitting" === ss.pose : ts
    }(0, Es.f)("skyblock", ((ss, Cs) => {
      Cs.setFacingTolerance(Ps(ss) ? 0 : null)
    }));
    class Os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Cs, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Cs;
          const ts = this.api.getEntityInfo(ss);
          ts && (Ps(ts, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Cs = this.alsoVisit) || void 0 === Cs || Cs.call(this, ss, ts))
        }
      }
      kD() {
        const {
          api: ss
        } = this, Cs = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const ts of this.facing) Cs.has(ts) || ss.setFacingTolerance(ts, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Cs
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