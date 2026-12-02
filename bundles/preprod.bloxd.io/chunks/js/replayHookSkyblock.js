export const id = 63;
export const ids = [63];
export const modules = {
  41643: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SkyblockEntityFacing: () => SV,
      needsSkyblockEntityFacing: () => IV
    });
    var tV = PV(672),
      pV = PV(3333),
      fV = PV(41651);

    function IV(VV, XV) {
      if (VV.metaInfo === tV.e || "Iron Guardian" === VV.type || "Gold Guardian" === VV.type) return !0;
      if ("Pig" === VV.type) return "sitting" === VV.pose;
      if ("Person" !== VV.meshKind || void 0 === VV.meshOpts) return !1;
      let PV = null === XV || void 0 === XV ? void 0 : XV.get(VV.meshOpts);
      if (void 0 === PV) {
        var fV, IV;
        const tV = (0, pV.h)(VV);
        PV = !1, "pig_napoleon" === (null === tV || void 0 === tV || null === (fV = tV.opts.textures) || void 0 === fV ? void 0 : fV.head) ? PV = !0 : "npc_pig_head" === (null === tV || void 0 === tV || null === (IV = tV.opts.textures) || void 0 === IV ? void 0 : IV.head) && (PV = "sitting" === tV.opts.pose || "sitting"), XV && (XV.size >= 256 && XV.clear(), XV.set(VV.meshOpts, PV))
      }
      return "sitting" === PV ? "sitting" === VV.pose : PV
    }(0, fV.f)("skyblock", ((VV, XV) => {
      XV.setFacingTolerance(IV(VV) ? 0 : null)
    }));
    class SV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = VV, this.alsoVisit = XV, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = VV => {
          var XV;
          const PV = this.api.getEntityInfo(VV);
          PV && (IV(PV, this.meshFacingCache) && (this.api.setFacingTolerance(VV, 0), this.nextFacing.add(VV)), null === (XV = this.alsoVisit) || void 0 === XV || XV.call(this, VV, PV))
        }
      }
      rc() {
        const {
          api: VV
        } = this, XV = this.nextFacing;
        VV.forEachEntity(this.visit);
        for (const PV of this.facing) XV.has(PV) || VV.setFacingTolerance(PV, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = XV
      }
      dispose() {
        for (const VV of this.facing) this.api.setFacingTolerance(VV, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);