export const id = 66;
export const ids = [66];
export const modules = {
  42019: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SkyblockEntityFacing: () => nU,
      needsSkyblockEntityFacing: () => pU
    });
    var tU = FU(717),
      aU = FU(3436),
      gU = FU(42027);

    function pU(UU, uU) {
      if (UU.metaInfo === tU.d || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let FU = null === uU || void 0 === uU ? void 0 : uU.get(UU.meshOpts);
      if (void 0 === FU) {
        var gU, pU;
        const tU = (0, aU.j)(UU);
        FU = !1, "pig_napoleon" === (null === tU || void 0 === tU || null === (gU = tU.opts.textures) || void 0 === gU ? void 0 : gU.head) ? FU = !0 : "npc_pig_head" === (null === tU || void 0 === tU || null === (pU = tU.opts.textures) || void 0 === pU ? void 0 : pU.head) && (FU = "sitting" === tU.opts.pose || "sitting"), uU && (uU.size >= 256 && uU.clear(), uU.set(UU.meshOpts, FU))
      }
      return "sitting" === FU ? "sitting" === UU.pose : FU
    }(0, gU.e)("skyblock", ((UU, uU) => {
      uU.setFacingTolerance(pU(UU) ? 0 : null)
    }));
    class nU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = uU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var uU;
          const FU = this.api.getEntityInfo(UU);
          FU && (pU(FU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (uU = this.alsoVisit) || void 0 === uU || uU.call(this, UU, FU))
        }
      }
      Bo() {
        const {
          api: UU
        } = this, uU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const FU of this.facing) uU.has(FU) || UU.setFacingTolerance(FU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = uU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);