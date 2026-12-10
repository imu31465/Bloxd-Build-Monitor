export const id = 67;
export const ids = [67];
export const modules = {
  63924: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      SkyblockEntityFacing: () => dr,
      needsSkyblockEntityFacing: () => Zr
    });
    var mr = or(697),
      xr = or(3673),
      Vr = or(52836);

    function Zr(rr, Wr) {
      if (rr.metaInfo === mr.b || "Iron Guardian" === rr.type || "Gold Guardian" === rr.type) return !0;
      if ("Pig" === rr.type) return "sitting" === rr.pose;
      if ("Person" !== rr.meshKind || void 0 === rr.meshOpts) return !1;
      let or = null === Wr || void 0 === Wr ? void 0 : Wr.get(rr.meshOpts);
      if (void 0 === or) {
        var Vr, Zr;
        const mr = (0, xr.g)(rr);
        or = !1, "pig_napoleon" === (null === mr || void 0 === mr || null === (Vr = mr.opts.textures) || void 0 === Vr ? void 0 : Vr.head) ? or = !0 : "npc_pig_head" === (null === mr || void 0 === mr || null === (Zr = mr.opts.textures) || void 0 === Zr ? void 0 : Zr.head) && (or = "sitting" === mr.opts.pose || "sitting"), Wr && (Wr.size >= 256 && Wr.clear(), Wr.set(rr.meshOpts, or))
      }
      return "sitting" === or ? "sitting" === rr.pose : or
    }(0, Vr.c)("skyblock", ((rr, Wr) => {
      Wr.setFacingTolerance(Zr(rr) ? 0 : null)
    }));
    class dr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = rr, this.alsoVisit = Wr, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = rr => {
          var Wr;
          const or = this.api.getEntityInfo(rr);
          or && (Zr(or, this.meshFacingCache) && (this.api.setFacingTolerance(rr, 0), this.nextFacing.add(rr)), null === (Wr = this.alsoVisit) || void 0 === Wr || Wr.call(this, rr, or))
        }
      }
      yn() {
        const {
          api: rr
        } = this, Wr = this.nextFacing;
        rr.forEachEntity(this.visit);
        for (const or of this.facing) Wr.has(or) || rr.setFacingTolerance(or, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Wr
      }
      dispose() {
        for (const rr of this.facing) this.api.setFacingTolerance(rr, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);