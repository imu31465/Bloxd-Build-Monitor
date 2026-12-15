export const id = 67;
export const ids = [67];
export const modules = {
  65174: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      SkyblockEntityFacing: () => dO,
      needsSkyblockEntityFacing: () => nO
    });
    var kO = EO(690),
      LO = EO(3784),
      zO = EO(54005);

    function nO(OO, yO) {
      if (OO.metaInfo === kO.e || "Iron Guardian" === OO.type || "Gold Guardian" === OO.type) return !0;
      if ("Pig" === OO.type) return "sitting" === OO.pose;
      if ("Person" !== OO.meshKind || void 0 === OO.meshOpts) return !1;
      let EO = null === yO || void 0 === yO ? void 0 : yO.get(OO.meshOpts);
      if (void 0 === EO) {
        var zO, nO;
        const kO = (0, LO.g)(OO);
        EO = !1, "pig_napoleon" === (null === kO || void 0 === kO || null === (zO = kO.opts.textures) || void 0 === zO ? void 0 : zO.head) ? EO = !0 : "npc_pig_head" === (null === kO || void 0 === kO || null === (nO = kO.opts.textures) || void 0 === nO ? void 0 : nO.head) && (EO = "sitting" === kO.opts.pose || "sitting"), yO && (yO.size >= 256 && yO.clear(), yO.set(OO.meshOpts, EO))
      }
      return "sitting" === EO ? "sitting" === OO.pose : EO
    }(0, zO.g)("skyblock", ((OO, yO) => {
      yO.setFacingTolerance(nO(OO) ? 0 : null)
    }));
    class dO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = OO, this.alsoVisit = yO, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = OO => {
          var yO;
          const EO = this.api.getEntityInfo(OO);
          EO && (nO(EO, this.meshFacingCache) && (this.api.setFacingTolerance(OO, 0), this.nextFacing.add(OO)), null === (yO = this.alsoVisit) || void 0 === yO || yO.call(this, OO, EO))
        }
      }
      xh() {
        const {
          api: OO
        } = this, yO = this.nextFacing;
        OO.forEachEntity(this.visit);
        for (const EO of this.facing) yO.has(EO) || OO.setFacingTolerance(EO, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = yO
      }
      dispose() {
        for (const OO of this.facing) this.api.setFacingTolerance(OO, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);