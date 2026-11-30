export const id = 61;
export const ids = [61];
export const modules = {
  40730: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      SkyblockEntityFacing: () => ls,
      needsSkyblockEntityFacing: () => Ks
    });
    var Ts = fs(636),
      ws = fs(3052),
      Ds = fs(40736);

    function Ks(ss, Qs) {
      if (ss.metaInfo === Ts.e || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let fs = null === Qs || void 0 === Qs ? void 0 : Qs.get(ss.meshOpts);
      if (void 0 === fs) {
        var Ds, Ks;
        const Ts = (0, ws.j)(ss);
        fs = !1, "pig_napoleon" === (null === Ts || void 0 === Ts || null === (Ds = Ts.opts.textures) || void 0 === Ds ? void 0 : Ds.head) ? fs = !0 : "npc_pig_head" === (null === Ts || void 0 === Ts || null === (Ks = Ts.opts.textures) || void 0 === Ks ? void 0 : Ks.head) && (fs = "sitting" === Ts.opts.pose || "sitting"), Qs && (Qs.size >= 256 && Qs.clear(), Qs.set(ss.meshOpts, fs))
      }
      return "sitting" === fs ? "sitting" === ss.pose : fs
    }(0, Ds.g)("skyblock", ((ss, Qs) => {
      Qs.setFacingTolerance(Ks(ss) ? 0 : null)
    }));
    class ls {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Qs, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Qs;
          const fs = this.api.getEntityInfo(ss);
          fs && (Ks(fs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Qs = this.alsoVisit) || void 0 === Qs || Qs.call(this, ss, fs))
        }
      }
      kH() {
        const {
          api: ss
        } = this, Qs = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const fs of this.facing) Qs.has(fs) || ss.setFacingTolerance(fs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Qs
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