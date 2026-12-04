export const id = 66;
export const ids = [66];
export const modules = {
  41696: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SkyblockEntityFacing: () => iF,
      needsSkyblockEntityFacing: () => uF
    });
    var KF = IF(736),
      sF = IF(3339),
      AF = IF(41699);

    function uF(FF, cF) {
      if (FF.metaInfo === KF.c || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let IF = null === cF || void 0 === cF ? void 0 : cF.get(FF.meshOpts);
      if (void 0 === IF) {
        var AF, uF;
        const KF = (0, sF.i)(FF);
        IF = !1, "pig_napoleon" === (null === KF || void 0 === KF || null === (AF = KF.opts.textures) || void 0 === AF ? void 0 : AF.head) ? IF = !0 : "npc_pig_head" === (null === KF || void 0 === KF || null === (uF = KF.opts.textures) || void 0 === uF ? void 0 : uF.head) && (IF = "sitting" === KF.opts.pose || "sitting"), cF && (cF.size >= 256 && cF.clear(), cF.set(FF.meshOpts, IF))
      }
      return "sitting" === IF ? "sitting" === FF.pose : IF
    }(0, AF.f)("skyblock", ((FF, cF) => {
      cF.setFacingTolerance(uF(FF) ? 0 : null)
    }));
    class iF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = cF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var cF;
          const IF = this.api.getEntityInfo(FF);
          IF && (uF(IF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (cF = this.alsoVisit) || void 0 === cF || cF.call(this, FF, IF))
        }
      }
      mG() {
        const {
          api: FF
        } = this, cF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const IF of this.facing) cF.has(IF) || FF.setFacingTolerance(IF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = cF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);