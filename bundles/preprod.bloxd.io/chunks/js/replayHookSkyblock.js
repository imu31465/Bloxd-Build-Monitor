export const id = 61;
export const ids = [61];
export const modules = {
  40783: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      SkyblockEntityFacing: () => KC,
      needsSkyblockEntityFacing: () => AC
    });
    var oC = lC(693),
      aC = lC(3176),
      PC = lC(40787);

    function AC(CC, DC) {
      if (CC.metaInfo === oC.e || "Iron Guardian" === CC.type || "Gold Guardian" === CC.type) return !0;
      if ("Pig" === CC.type) return "sitting" === CC.pose;
      if ("Person" !== CC.meshKind || void 0 === CC.meshOpts) return !1;
      let lC = null === DC || void 0 === DC ? void 0 : DC.get(CC.meshOpts);
      if (void 0 === lC) {
        var PC, AC;
        const oC = (0, aC.i)(CC);
        lC = !1, "pig_napoleon" === (null === oC || void 0 === oC || null === (PC = oC.opts.textures) || void 0 === PC ? void 0 : PC.head) ? lC = !0 : "npc_pig_head" === (null === oC || void 0 === oC || null === (AC = oC.opts.textures) || void 0 === AC ? void 0 : AC.head) && (lC = "sitting" === oC.opts.pose || "sitting"), DC && (DC.size >= 256 && DC.clear(), DC.set(CC.meshOpts, lC))
      }
      return "sitting" === lC ? "sitting" === CC.pose : lC
    }(0, PC.d)("skyblock", ((CC, DC) => {
      DC.setFacingTolerance(AC(CC) ? 0 : null)
    }));
    class KC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = CC, this.alsoVisit = DC, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = CC => {
          var DC;
          const lC = this.api.getEntityInfo(CC);
          lC && (AC(lC, this.meshFacingCache) && (this.api.setFacingTolerance(CC, 0), this.nextFacing.add(CC)), null === (DC = this.alsoVisit) || void 0 === DC || DC.call(this, CC, lC))
        }
      }
      jc() {
        const {
          api: CC
        } = this, DC = this.nextFacing;
        CC.forEachEntity(this.visit);
        for (const lC of this.facing) DC.has(lC) || CC.setFacingTolerance(lC, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = DC
      }
      dispose() {
        for (const CC of this.facing) this.api.setFacingTolerance(CC, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);