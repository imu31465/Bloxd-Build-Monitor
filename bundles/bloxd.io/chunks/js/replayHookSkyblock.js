export const id = 60;
export const ids = [60];
export const modules = {
  40224: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      SkyblockEntityFacing: () => PJ,
      needsSkyblockEntityFacing: () => WJ
    });
    var eJ = cJ(638),
      sJ = cJ(3034),
      nJ = cJ(40227);

    function WJ(JJ, ZJ) {
      if (JJ.metaInfo === eJ.c || "Iron Guardian" === JJ.type || "Gold Guardian" === JJ.type) return !0;
      if ("Pig" === JJ.type) return "sitting" === JJ.pose;
      if ("Person" !== JJ.meshKind || void 0 === JJ.meshOpts) return !1;
      let cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.get(JJ.meshOpts);
      if (void 0 === cJ) {
        var nJ, WJ;
        const eJ = (0, sJ.j)(JJ);
        cJ = !1, "pig_napoleon" === (null === eJ || void 0 === eJ || null === (nJ = eJ.opts.textures) || void 0 === nJ ? void 0 : nJ.head) ? cJ = !0 : "npc_pig_head" === (null === eJ || void 0 === eJ || null === (WJ = eJ.opts.textures) || void 0 === WJ ? void 0 : WJ.head) && (cJ = "sitting" === eJ.opts.pose || "sitting"), ZJ && (ZJ.size >= 256 && ZJ.clear(), ZJ.set(JJ.meshOpts, cJ))
      }
      return "sitting" === cJ ? "sitting" === JJ.pose : cJ
    }(0, nJ.e)("skyblock", ((JJ, ZJ) => {
      ZJ.setFacingTolerance(WJ(JJ) ? 0 : null)
    }));
    class PJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = JJ, this.alsoVisit = ZJ, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = JJ => {
          var ZJ;
          const cJ = this.api.getEntityInfo(JJ);
          cJ && (WJ(cJ, this.meshFacingCache) && (this.api.setFacingTolerance(JJ, 0), this.nextFacing.add(JJ)), null === (ZJ = this.alsoVisit) || void 0 === ZJ || ZJ.call(this, JJ, cJ))
        }
      }
      rh() {
        const {
          api: JJ
        } = this, ZJ = this.nextFacing;
        JJ.forEachEntity(this.visit);
        for (const cJ of this.facing) ZJ.has(cJ) || JJ.setFacingTolerance(cJ, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ZJ
      }
      dispose() {
        for (const JJ of this.facing) this.api.setFacingTolerance(JJ, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);