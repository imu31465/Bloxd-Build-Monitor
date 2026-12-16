export const id = 72;
export const ids = [72];
export const modules = {
  66263: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SkyblockEntityFacing: () => pw,
      needsSkyblockEntityFacing: () => jw
    });
    var Fw = Uw(789),
      Dw = Uw(4014),
      uw = Uw(55275);

    function jw(ww, Pw) {
      if (ww.metaInfo === Fw.e || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
      if ("Pig" === ww.type) return "sitting" === ww.pose;
      if ("Person" !== ww.meshKind || void 0 === ww.meshOpts) return !1;
      let Uw = null === Pw || void 0 === Pw ? void 0 : Pw.get(ww.meshOpts);
      if (void 0 === Uw) {
        var uw, jw;
        const Fw = (0, Dw.h)(ww);
        Uw = !1, "pig_napoleon" === (null === Fw || void 0 === Fw || null === (uw = Fw.opts.textures) || void 0 === uw ? void 0 : uw.head) ? Uw = !0 : "npc_pig_head" === (null === Fw || void 0 === Fw || null === (jw = Fw.opts.textures) || void 0 === jw ? void 0 : jw.head) && (Uw = "sitting" === Fw.opts.pose || "sitting"), Pw && (Pw.size >= 256 && Pw.clear(), Pw.set(ww.meshOpts, Uw))
      }
      return "sitting" === Uw ? "sitting" === ww.pose : Uw
    }(0, uw.f)("skyblock", ((ww, Pw) => {
      Pw.setFacingTolerance(jw(ww) ? 0 : null)
    }));
    class pw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ww, this.alsoVisit = Pw, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ww => {
          var Pw;
          const Uw = this.api.getEntityInfo(ww);
          Uw && (jw(Uw, this.meshFacingCache) && (this.api.setFacingTolerance(ww, 0), this.nextFacing.add(ww)), null === (Pw = this.alsoVisit) || void 0 === Pw || Pw.call(this, ww, Uw))
        }
      }
      yt() {
        const {
          api: ww
        } = this, Pw = this.nextFacing;
        ww.forEachEntity(this.visit);
        for (const Uw of this.facing) Pw.has(Uw) || ww.setFacingTolerance(Uw, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Pw
      }
      dispose() {
        for (const ww of this.facing) this.api.setFacingTolerance(ww, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);