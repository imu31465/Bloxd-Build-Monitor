export const id = 66;
export const ids = [66];
export const modules = {
  42664: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SkyblockEntityFacing: () => GP,
      needsSkyblockEntityFacing: () => SP
    });
    var AP = RP(762),
      fP = RP(3587),
      sP = RP(42671);

    function SP(PP, JP) {
      if (PP.metaInfo === AP.b || "Iron Guardian" === PP.type || "Gold Guardian" === PP.type) return !0;
      if ("Pig" === PP.type) return "sitting" === PP.pose;
      if ("Person" !== PP.meshKind || void 0 === PP.meshOpts) return !1;
      let RP = null === JP || void 0 === JP ? void 0 : JP.get(PP.meshOpts);
      if (void 0 === RP) {
        var sP, SP;
        const AP = (0, fP.j)(PP);
        RP = !1, "pig_napoleon" === (null === AP || void 0 === AP || null === (sP = AP.opts.textures) || void 0 === sP ? void 0 : sP.head) ? RP = !0 : "npc_pig_head" === (null === AP || void 0 === AP || null === (SP = AP.opts.textures) || void 0 === SP ? void 0 : SP.head) && (RP = "sitting" === AP.opts.pose || "sitting"), JP && (JP.size >= 256 && JP.clear(), JP.set(PP.meshOpts, RP))
      }
      return "sitting" === RP ? "sitting" === PP.pose : RP
    }(0, sP.e)("skyblock", ((PP, JP) => {
      JP.setFacingTolerance(SP(PP) ? 0 : null)
    }));
    class GP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = PP, this.alsoVisit = JP, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = PP => {
          var JP;
          const RP = this.api.getEntityInfo(PP);
          RP && (SP(RP, this.meshFacingCache) && (this.api.setFacingTolerance(PP, 0), this.nextFacing.add(PP)), null === (JP = this.alsoVisit) || void 0 === JP || JP.call(this, PP, RP))
        }
      }
      cg() {
        const {
          api: PP
        } = this, JP = this.nextFacing;
        PP.forEachEntity(this.visit);
        for (const RP of this.facing) JP.has(RP) || PP.setFacingTolerance(RP, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JP
      }
      dispose() {
        for (const PP of this.facing) this.api.setFacingTolerance(PP, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);